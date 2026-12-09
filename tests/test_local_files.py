"""v0.13.0 local-only library rows (`lc:<hex>`): files without a platform id are imported as
local files with a stable id, are never queued/downloaded/archived, are skipped by platform
logic, and a platform copy with the same audio is linked to them instead of duplicating."""

from __future__ import annotations

import pytest

from app.core import fingerprint, importer, librarycheck, platforms, ytclient
from app.core.db import Database
from tests.audio_fixtures import make_mp3
from tests.test_fingerprint import fake_decoder
from tests.test_import_care import YT, _lib, _settings, _tag


@pytest.fixture
def setup(tmp_path):
    d = Database(tmp_path / "t.db")
    s = _settings(tmp_path)
    src = tmp_path / "collection"
    yield d, s, src
    d.close()


def _scan(d, s, src, **kw):
    kw.setdefault("use_fingerprint", False)
    return importer.scan(d, s, src, **kw)


def _only_row(d, s):
    rows = importer.preview(d, s)["rows"]
    assert len(rows) == 1
    return rows[0]


def test_platform_helpers_for_local_ids():
    lid = "lc:0123456789abcdef0123"
    assert platforms.platform_of(lid) == platforms.LOCAL
    assert platforms.is_local(lid) and platforms.is_valid_db_id(lid)
    assert not platforms.is_remote(lid) and platforms.is_remote(YT)
    assert platforms.file_id(lid) == "lc-0123456789abcdef0123"
    assert platforms.archive_line(lid) == ""
    assert platforms.LOCAL not in platforms.PLATFORMS and platforms.LOCAL in platforms.KINDS
    assert not platforms.valid(platforms.LOCAL)  # no search/watchlist/settings section
    assert platforms.tag_name(platforms.LOCAL) == "HCLOADER_LOCAL_ID"
    assert platforms.label(platforms.LOCAL) == "Local file"
    assert importer.ids_from_name("Set [lc-0123456789abcdef0123].mp3") == [lid]
    # never resolved or downloaded
    assert ytclient.extract_video_id(lid) is None


def test_local_id_is_stable_across_renames_and_independent_of_the_name(setup):
    d, s, src = setup
    f = _tag(make_mp3(src / "old name.mp3"), title="My Own Recording", artist="DJ Me")
    _scan(d, s, src)
    first = _only_row(d, s)["id"]
    f.rename(src / "completely different.mp3")
    importer.discard(d)
    _scan(d, s, src)
    assert _only_row(d, s)["id"] == first
    # other tags -> another set
    importer.discard(d)
    _tag(src / "completely different.mp3", title="Another Recording", artist="DJ Me")
    _scan(d, s, src)
    assert _only_row(d, s)["id"] != first


def test_commit_local_row_offline_never_archived_or_queued(setup, tmp_path):
    d, s, src = setup
    archive = tmp_path / "archive.txt"
    f = _tag(make_mp3(src / "x.mp3"), title="Uptempo Session Vol. 1", artist="DJ Local")
    before = f.read_bytes()
    _scan(d, s, src)
    row = _only_row(d, s)
    assert row["category"] == "new" and row["reason"] == "local" and row["can_include"]
    res = importer.commit(d, s, [str(f)], archive=archive)
    assert res["added"] == 1 and res["archived"] == 0
    lid = row["id"]
    v = d.get_video(lid)
    assert v["status"] == "done" and v["platform"] == "local" and v["file_path"] == str(f)
    assert v["genre"] == "Uptempo" and not v.get("url")  # offline genre detection, no web page
    assert not archive.exists() or archive.read_text() == ""
    assert f.read_bytes() == before
    # never queued, even from a status that normally can be queued
    d.set_status(lid, "failed")
    assert d.enqueue([lid]) == []
    assert d.get_video(lid)["status"] == "failed"
    d.set_status(lid, "done", file_path=str(f))
    # importing the same folder again finds it in the library
    _scan(d, s, src)
    again = _only_row(d, s)
    assert again["id"] == lid and again["category"] == "match" and again["reason"] == "same_file"
    assert not again["can_include"]
    # the same file renamed while the library path is gone -> relink
    f.rename(src / "renamed.mp3")
    importer.discard(d)
    _scan(d, s, src)
    rl = _only_row(d, s)
    assert rl["id"] == lid and rl["action"] == "relink"


def test_two_identical_local_copies_in_the_folder(setup):
    d, s, src = setup
    for sub in ("a", "b"):
        _tag(make_mp3(src / sub / "same.mp3"), title="Same Tags", artist="DJ")
    _scan(d, s, src)
    cats = sorted(r["category"] for r in importer.preview(d, s)["rows"])
    assert cats == ["duplicate", "new"]


def test_library_check_ignores_local_rows_for_archive_and_tags(setup, tmp_path):
    d, s, src = setup
    music = tmp_path / "music"
    f = make_mp3(music / "own.mp3")  # no tags at all: would be «no_tags»/«no_id» on a download
    lid = "lc:00000000000000000001"
    d.upsert_video({"id": lid, "title": "Own", "platform": "local", "duration": 60})
    d.set_status(lid, "done", file_path=str(f))
    rep = librarycheck.check(d, s, archive=tmp_path / "archive.txt")
    assert rep["counts"]["archive_missing"] == 0
    assert rep["counts"]["tags"] == 0
    assert rep["counts"]["orphans"] == 0 and rep["counts"]["missing"] == 0


def test_platform_copy_with_the_same_audio_is_linked_to_the_local_row(setup, tmp_path):
    d, s, src = setup
    dec = fake_decoder(
        {
            "own recording.mp3": {"seed": 3},
            f"youtube rip [yt-{YT}].mp3": {"seed": 3, "shift": 1.0, "deg": True},
        }
    )
    reader = lambda p: {**importer.read_file(p), "duration": 600.0}  # noqa: E731
    own = make_mp3(src / "first" / "own recording.mp3")
    _scan(d, s, src / "first", use_fingerprint=True, decoder=dec, reader=reader)
    row = _only_row(d, s)
    assert row["reason"] == "local"
    importer.commit(d, s, [str(own)], archive=tmp_path / "a.txt")
    lid = row["id"]
    assert fingerprint.get(d, lid) is not None  # stored for re-upload detection

    rip = make_mp3(src / "second" / f"youtube rip [yt-{YT}].mp3")
    # with a fingerprinted local row, files WITH an id are fingerprinted as well
    _scan(d, s, src / "second", use_fingerprint=True, decoder=dec, reader=reader)
    pv = _only_row(d, s)
    assert pv["category"] == "match" and pv["reason"] == "local_match"
    assert pv["match"]["id"] == lid and pv["include"] and pv["action"] == "add"
    importer.commit(d, s, [str(rip)], archive=tmp_path / "a.txt")
    info = fingerprint.info_of(d, YT)
    assert info and info["of"]["id"] == lid and info["state"] == "linked"
    assert (tmp_path / "a.txt").read_text().splitlines() == [f"youtube {YT}"]


def test_download_matching_a_local_row_marks_the_download(setup, tmp_path):
    d, s, _src = setup
    lid = "lc:00000000000000000002"
    _lib(d, None, lid, "Own recording", duration=600)
    _lib(d, None, YT, "YouTube copy", duration=600)
    # the local row was imported AFTER the download - still the download carries the mark
    d.execute("UPDATE videos SET downloaded_at='2027-01-01T00:00:00' WHERE id=?", (lid,))
    d.execute("UPDATE videos SET downloaded_at='2026-01-01T00:00:00' WHERE id=?", (YT,))
    assert fingerprint._order(d, lid, YT) == (YT, lid)  # noqa: SLF001
    assert fingerprint._order(d, YT, lid) == (YT, lid)  # noqa: SLF001
