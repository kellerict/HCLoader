"""v0.13.0 import & library care (core): reading files (tags, file names, URLs), matching to the
library (id, title/length, fingerprint on synthetic audio - no ffmpeg), duplicates, resumable
scan, commit (DB status, archive, genre, move), library check and repair, backup round trip incl.
an older schema, diagnostics redaction."""

from __future__ import annotations

import json
import sqlite3
import threading
import zipfile
from pathlib import Path

import pytest
from mutagen.id3 import COMM, ID3, TIT2, TPE1, TXXX

from app.core import backup, config, diagnostics, importer, librarycheck, platforms, tagging
from app.core import db as dbmod
from app.core.db import Database
from app.core.redact import redact_paths, strip_secrets
from tests.audio_fixtures import make_m4a, make_mp3, make_opus
from tests.test_fingerprint import fake_decoder

YT = "abcdefghijk"
YT2 = "ABCDEFGHIJK"


def _settings(tmp_path: Path) -> config.Settings:
    s = config.defaults()
    s.storage.target_dir = str(tmp_path / "music")
    s.reupload.head_minutes = 1
    s.reupload.windows = 2
    return s


def _tag(path: Path, *, title="", artist="", ids=None, comment="") -> Path:
    tags = ID3()
    if title:
        tags.add(TIT2(encoding=3, text=[title]))
    if artist:
        tags.add(TPE1(encoding=3, text=[artist]))
    for desc, value in (ids or {}).items():
        tags.add(TXXX(encoding=3, desc=desc, text=[value]))
    if comment:
        tags.add(COMM(encoding=3, lang="eng", desc="", text=[comment]))
    tags.save(path)
    return path


def _lib(db: Database, path: Path | None, vid: str, title: str, *, duration=3600, artist="DJ"):
    db.upsert_video({"id": vid, "title": title, "duration": duration, "channel_name": artist})
    db.set_status(vid, "done", file_path=str(path) if path else None)


# --------------------------------------------------------------------------- reading


def test_read_file_ids_from_tags_name_and_url(tmp_path):
    a = _tag(make_mp3(tmp_path / "a.mp3"), title="Set A", artist="DJ A", ids={"YOUTUBE_ID": YT})
    info = importer.read_file(a)
    assert info["readable"] and info["has_tags"] and info["title"] == "Set A"
    assert importer.identify(a, info) == (YT, "tag")
    b = make_mp3(tmp_path / "2026-10-03 - Masters of Hardcore [yt-ABCDEFGHIJK].mp3")
    assert importer.identify(b, importer.read_file(b)) == (YT2, "filename")
    assert importer.display_title(b, importer.read_file(b)) == "Masters of Hardcore"
    c = _tag(make_mp3(tmp_path / "c.mp3"), comment="https://youtu.be/" + YT2 + "?t=3")
    assert importer.identify(c, importer.read_file(c)) == (YT2, "url")
    assert importer.ids_from_name("x [sc-12345].mp3") == ["sc:12345"]
    assert importer.ids_from_name("x [mc-dj_set-1].mp3") == ["mc:dj_set-1"]
    assert importer.ids_from_name("x [2026] [short].mp3") == []  # no 11-character id
    assert importer.id_from_urls(["https://www.mixcloud.com/dj/set-1/"]) == "mc:dj_set-1"


def test_read_file_m4a_opus_and_broken(tmp_path):
    m = make_m4a(tmp_path / "m.m4a")
    tagging.write_tags(m, {"title": "M", "artist": "A", "id": "123", "platform": "soundcloud"})
    assert importer.identify(m, importer.read_file(m)) == ("sc:123", "tag")
    o = make_opus(tmp_path / "o.opus")
    tagging.write_tags(o, {"title": "O", "artist": "A", "id": YT, "platform": "youtube"})
    info = importer.read_file(o)
    assert info["title"] == "O" and importer.identify(o, info) == (YT, "tag")
    bad = tmp_path / "bad.mp3"
    bad.write_bytes(b"not audio")
    assert importer.read_file(bad)["readable"] is False
    assert importer.upload_date("2026-10-03") == ("20261003", False)
    assert importer.upload_date("2019") == ("20190101", True)
    assert importer.upload_date("") == ("", False)


# --------------------------------------------------------------------------- scan + preview


@pytest.fixture
def setup(tmp_path):
    d = Database(tmp_path / "t.db")
    s = _settings(tmp_path)
    src = tmp_path / "collection"
    yield d, s, src
    d.close()


def _scan(d, s, src, **kw):
    return importer.scan(d, s, src, use_fingerprint=False, **kw)


def _rows(pv):
    return {Path(r["path"]).name: r for r in pv["rows"]}


def test_preview_categories(setup, tmp_path):
    d, s, src = setup
    # library: one item with its file present, one whose file is gone
    present = make_mp3(tmp_path / "music" / "kept [AAAAAAAAAAA].mp3")
    _lib(d, present, "AAAAAAAAAAA", "Kept set")
    _lib(d, tmp_path / "music" / "gone.mp3", "BBBBBBBBBBB", "Gone set")
    _lib(d, None, "CCCCCCCCCCC", "Defqon.1 2025 Closing Ceremony", duration=None)
    d.upsert_video({"id": "DDDDDDDDDDD", "title": "inbox one"})  # status new
    make_mp3(src / "a" / "new one [yt-EEEEEEEEEEE].mp3")
    make_mp3(src / "b" / "copy1 [yt-FFFFFFFFFFF].mp3", frames=10)
    make_mp3(src / "c" / "copy2 [yt-FFFFFFFFFFF].mp3", frames=30)  # bigger: this one is kept
    make_mp3(src / "relink [yt-BBBBBBBBBBB].mp3")
    make_mp3(src / "dupe of lib [yt-AAAAAAAAAAA].mp3")
    make_mp3(src / "known [yt-DDDDDDDDDDD].mp3")
    _tag(make_mp3(src / "untitled.mp3"), title="Something else entirely")
    (src / "broken.mp3").write_bytes(b"not audio at all")
    (src / "notes.txt").write_text("x")
    res = _scan(d, s, src)
    assert res["ok"] and res["total"] == 8 and res["scanned"] == 8
    pv = importer.preview(d, s)
    rows = _rows(pv)
    assert rows["new one [yt-EEEEEEEEEEE].mp3"]["category"] == "new"
    assert rows["new one [yt-EEEEEEEEEEE].mp3"]["include"] is True
    assert rows["copy2 [yt-FFFFFFFFFFF].mp3"]["category"] == "new"
    dup = rows["copy1 [yt-FFFFFFFFFFF].mp3"]
    assert dup["category"] == "duplicate" and dup["reason"] == "same_id_in_folder"
    assert dup["can_include"] is False and dup["match"]["path"].endswith(
        "copy2 [yt-FFFFFFFFFFF].mp3"
    )
    rl = rows["relink [yt-BBBBBBBBBBB].mp3"]
    assert rl["category"] == "match" and rl["action"] == "relink" and rl["include"]
    dl = rows["dupe of lib [yt-AAAAAAAAAAA].mp3"]
    assert dl["category"] == "duplicate" and dl["reason"] == "in_library"
    assert rows["known [yt-DDDDDDDDDDD].mp3"]["category"] == "new"
    local = rows["untitled.mp3"]  # v0.13.0: no platform id, no match -> local file
    assert local["category"] == "new" and local["reason"] == "local" and local["include"]
    assert local["platform"] == "local" and platforms.is_local(local["id"])
    assert rows["broken.mp3"]["category"] == "unknown"
    assert rows["broken.mp3"]["reason"] == "unreadable"
    assert pv["counts"] == {"new": 4, "match": 1, "duplicate": 2, "unknown": 1}


def test_medium_match_by_title_and_length(setup, tmp_path):
    d, s, src = setup
    _lib(
        d, tmp_path / "music" / "gone.mp3", "BBBBBBBBBBB", "Partyraiser @ Masters of Hardcore 2026"
    )
    f = _tag(make_mp3(src / "x.mp3"), title="Partyraiser @ Masters of Hardcore 2026 (Liveset)")
    _scan(d, s, src, reader=lambda p: {**importer.read_file(p), "duration": 3602})
    row = importer.preview(d, s)["rows"][0]
    assert row["path"] == str(f)
    assert row["category"] == "match" and row["confidence"] == "medium" and row["via"] == "title"
    assert row["include"] is False and row["can_include"] is True  # only a suggestion


def test_fingerprint_matches_library_and_folder_copies(setup, tmp_path):
    from app.core import fingerprint

    d, s, src = setup
    lib_file = tmp_path / "music" / "orig.mp3"
    _lib(d, None, YT, "Original", duration=600)
    d.set_file_path(YT, str(lib_file))
    dec = fake_decoder(
        {
            "orig.mp3": {"seed": 1},
            "renamed copy.mp3": {"seed": 1, "shift": 1.5, "deg": True},
            "other.mp3": {"seed": 7},
            "other again.mp3": {"seed": 7, "deg": True},
        }
    )
    lib_file.parent.mkdir(parents=True)
    lib_file.write_bytes(b"x")
    assert fingerprint.process(d, s, YT, decoder=dec)["ok"]
    lib_file.unlink()  # the library file is gone: the fingerprint match offers a relink
    for name in ("renamed copy.mp3", "other.mp3", "other again.mp3"):
        make_mp3(src / name)
    res = importer.scan(
        d,
        s,
        src,
        decoder=dec,
        reader=lambda p: {**importer.read_file(p), "duration": 600.0},
    )
    assert res["fingerprint"] is True
    rows = _rows(importer.preview(d, s))
    m = rows["renamed copy.mp3"]
    assert m["category"] == "match" and m["via"] == "fingerprint" and m["confidence"] == "strong"
    assert m["id"] == YT and m["include"] is True
    a, b = rows["other.mp3"], rows["other again.mp3"]
    assert {a["category"], b["category"]} == {"new", "duplicate"}  # new = local file
    dup = a if a["category"] == "duplicate" else b
    assert dup["reason"] == "same_audio_in_folder"


def test_scan_is_resumable_and_cancellable(setup):
    d, s, src = setup
    for i in range(5):
        make_mp3(src / f"f{i} [{'K' * 10}{i}].mp3")
    cancel = threading.Event()
    seen = []

    def progress(ev):
        seen.append(ev)
        if ev.get("scanned") == 2:
            cancel.set()

    res = _scan(d, s, src, cancel=cancel, progress=progress)
    assert res["cancelled"] and importer.status(d)["resumable"]
    read = []

    def reader(p):
        read.append(p.name)
        return importer.read_file(p)

    res = _scan(d, s, src, reader=reader)
    assert not res["cancelled"] and res["skipped"] == 2 and len(read) == 3
    st = importer.status(d)
    assert st["has_result"] and not st["resumable"] and st["scanned"] == 5
    # another folder starts afresh
    other = src.parent / "other"
    make_mp3(other / "z [yt-ZZZZZZZZZZZ].mp3")
    _scan(d, s, other)
    assert importer.status(d)["scanned"] == 1


# --------------------------------------------------------------------------- commit


def test_commit_adds_relinks_archives_and_detects(setup, tmp_path):
    d, s, src = setup
    archive = tmp_path / "archive.txt"
    archive.write_text("youtube AAAAAAAAAAA\n")
    _lib(d, tmp_path / "music" / "gone.mp3", "BBBBBBBBBBB", "Gone set")
    new = _tag(
        make_mp3(src / "Uptempo set [yt-EEEEEEEEEEE].mp3"),
        title="Uptempo Terror Mix 2026",
        artist="DJ Q",
    )
    sc = make_mp3(src / "cloud [sc-777].mp3")
    rl = make_mp3(src / "relink [yt-BBBBBBBBBBB].mp3")
    before = {p: p.read_bytes() for p in (new, sc, rl)}
    _scan(d, s, src)
    res = importer.commit(d, s, [str(new), str(sc), str(rl)], archive=archive)
    assert res["ok"] and res["added"] == 2 and res["relinked"] == 1 and res["failed"] == 0
    row = d.get_video("EEEEEEEEEEE")
    assert row["status"] == "done" and row["file_path"] == str(new)
    assert row["title"] == "Uptempo Terror Mix 2026" and row["channel_name"] == "DJ Q"
    assert row["genre"] == "Uptempo"  # offline genre detection
    assert d.get_video("sc:777")["platform"] == "soundcloud"
    assert d.get_video("BBBBBBBBBBB")["file_path"] == str(rl)
    lines = archive.read_text().splitlines()
    assert lines == [
        "youtube AAAAAAAAAAA",
        "youtube EEEEEEEEEEE",
        "soundcloud 777",
        "youtube BBBBBBBBBBB",
    ]
    assert all(p.read_bytes() == b for p, b in before.items())  # files untouched
    assert importer.status(d)["scanned"] == 0  # scan consumed
    assert json.loads(d.get_state(importer.K_LAST))["added"] == 2


def test_commit_keeps_platform_metadata_of_known_rows(setup, tmp_path):
    d, s, src = setup
    d.upsert_video({"id": YT, "title": "Real YouTube title", "channel_name": "Real channel"})
    f = _tag(make_mp3(src / f"x [{YT}].mp3"), title="tag title", artist="tag artist")
    _scan(d, s, src)
    importer.commit(d, s, [str(f)], archive=tmp_path / "a.txt")
    row = d.get_video(YT)
    assert row["status"] == "done" and row["title"] == "Real YouTube title"


def test_commit_move_into_music_folder(setup, tmp_path):
    d, s, src = setup
    f = _tag(make_mp3(src / f"x [{YT}].mp3"), title="Hardcore Mix", artist="DJ H")
    cue = f.with_suffix(".cue")
    cue.write_text("FILE x\n")
    _scan(d, s, src)
    res = importer.commit(d, s, [str(f)], archive=tmp_path / "a.txt", move=True)
    assert res["moved"] == 1
    path = Path(d.get_video(YT)["file_path"])
    assert path.is_file() and not f.exists() and path.with_suffix(".cue").is_file()
    assert path.is_relative_to(tmp_path / "music") and f"[{YT}]" in path.name


def test_commit_skips_rows_that_cannot_be_included(setup, tmp_path):
    d, s, src = setup
    present = make_mp3(tmp_path / "music" / "k.mp3")
    _lib(d, present, "AAAAAAAAAAA", "Kept")
    dupe = make_mp3(src / "d [yt-AAAAAAAAAAA].mp3")
    unknown = src / "u.mp3"
    unknown.write_bytes(b"not audio")
    _scan(d, s, src)
    res = importer.commit(d, s, [str(dupe), str(unknown)], archive=tmp_path / "a.txt")
    assert res["added"] == res["relinked"] == 0
    assert d.get_video("AAAAAAAAAAA")["file_path"] == str(present)


# --------------------------------------------------------------------------- library check


def test_library_check_and_safe_repairs(setup, tmp_path):
    d, s, src = setup
    music = tmp_path / "music"
    archive = tmp_path / "archive.txt"
    ok = tagging_file(music / "ok [AAAAAAAAAAA].mp3", "AAAAAAAAAAA")
    _lib(d, ok, "AAAAAAAAAAA", "ok")
    moved = make_mp3(music / "elsewhere" / "moved [BBBBBBBBBBB].mp3")
    _lib(d, music / "old" / "moved [BBBBBBBBBBB].mp3", "BBBBBBBBBBB", "moved")
    _lib(d, music / "lost.mp3", "CCCCCCCCCCC", "lost")
    notags = make_mp3(music / "notags [DDDDDDDDDDD].mp3")
    _lib(d, notags, "DDDDDDDDDDD", "notags")
    orphan = make_mp3(music / "Hardcore" / "orphan.mp3")
    make_mp3(music / "Playlists" / "ignored.mp3")
    d.upsert_video({"id": "EEEEEEEEEEE", "title": "in inbox"})  # status new
    archive.write_text("youtube AAAAAAAAAAA\nyoutube EEEEEEEEEEE\nyoutube FFFFFFFFFFF\n")
    rep = librarycheck.check(d, s, archive=archive)
    c = rep["counts"]
    assert c["missing"] == 2 and c["orphans"] == 1 and c["tags"] == 1
    assert c["archive_only"] == 2 and c["archive_missing"] == 3
    miss = {e["id"]: e for e in rep["items"]["missing"]}
    assert miss["BBBBBBBBBBB"]["candidate"] == str(moved)
    assert miss["CCCCCCCCCCC"]["candidate"] is None
    assert rep["items"]["orphans"][0]["path"] == str(orphan)
    assert rep["items"]["tags"][0]["problem"] in ("no_tags", "unreadable")
    # review v0.13.0 M1: a file without our id tag is no safe re-tag (relink + 3 archive lines)
    assert rep["items"]["tags"][0]["ours"] is False
    assert rep["safe"] == 1 + 3
    retagged = []
    res = librarycheck.repair(
        d,
        s,
        librarycheck.safe_actions(rep),
        archive=archive,
        retag=lambda vid: retagged.append(vid) or {"ok": True},
    )
    assert res["failed"] == 0 and res["done"] == 4
    assert d.get_video("BBBBBBBBBBB")["file_path"] == str(moved)
    assert retagged == []
    after = librarycheck.check(d, s, archive=archive, check_tags=False)
    assert after["counts"]["archive_missing"] == 0 and after["counts"]["missing"] == 1
    assert orphan.is_file()  # never deleted


def test_repair_needs_explicit_actions_and_never_deletes_files(setup, tmp_path):
    d, s, src = setup
    archive = tmp_path / "archive.txt"
    present = make_mp3(tmp_path / "music" / "p.mp3")
    _lib(d, present, "AAAAAAAAAAA", "present")
    _lib(d, tmp_path / "music" / "lost.mp3", "CCCCCCCCCCC", "lost")
    archive.write_text("youtube AAAAAAAAAAA\nyoutube EEEEEEEEEEE\n")
    res = librarycheck.repair(
        d,
        s,
        [
            {"action": "forget", "id": "AAAAAAAAAAA"},  # file present: refused
            {"action": "forget", "id": "CCCCCCCCCCC"},
            {"action": "archive_remove", "id": "AAAAAAAAAAA"},  # done: needed, refused
            {"action": "archive_remove", "id": "EEEEEEEEEEE"},
            {"action": "relink", "id": "CCCCCCCCCCC", "path": str(present)},  # other id
            {"action": "rm -rf", "id": "x"},
        ],
        archive=archive,
    )
    assert res["done"] == 2 and res["failed"] == 4
    assert d.get_video("CCCCCCCCCCC")["status"] == "ignored"
    assert present.is_file() and d.get_video("AAAAAAAAAAA")["status"] == "done"
    assert archive.read_text().splitlines() == ["youtube AAAAAAAAAAA"]


def tagging_file(path: Path, vid: str) -> Path:
    make_mp3(path)
    tagging.write_tags(path, {"title": "t", "artist": "a", "id": vid, "platform": "youtube"})
    return path


def test_unreachable_root_reports_nothing_missing(setup, tmp_path):
    d, s, src = setup
    _lib(d, tmp_path / "music" / "x.mp3", "AAAAAAAAAAA", "x")
    rep = librarycheck.check(d, s, archive=tmp_path / "a.txt", root_ok=False)
    assert rep["counts"]["missing"] == 0 and rep["counts"]["orphans"] == 0


# --------------------------------------------------------------------------- backup


def _home_files(tmp_path: Path):
    home = tmp_path / "home"
    return {
        "config_file": home / "config.yaml",
        "archive": home / "archive.txt",
        "meta_dir": home / "meta",
    }


def test_backup_round_trip_strips_secrets(tmp_path):
    files = _home_files(tmp_path)
    d = Database(tmp_path / "home" / "hcloader.db")
    try:
        s = config.defaults()
        s.network.proxy = "http://user:secret@proxy.local:8080"
        config.save(s, files["config_file"])
        files["archive"].write_text("youtube AAAAAAAAAAA\n")
        files["meta_dir"].mkdir(parents=True)
        (files["meta_dir"] / "AAAAAAAAAAA.1234abcd.json").write_text('{"id": "AAAAAAAAAAA"}')
        _lib(d, tmp_path / "x.mp3", "AAAAAAAAAAA", "Before")
        out = backup.create(tmp_path / "bk", db_path=Path(d.path), app_version="0.13.0", **files)
        zpath = Path(out["path"])
        with zipfile.ZipFile(zpath) as zf:
            names = set(zf.namelist())
            cfg = zf.read("config.yaml").decode()
        assert {"manifest.json", "hcloader.db", "config.yaml", "archive.txt"} <= names
        assert "meta/AAAAAAAAAAA.1234abcd.json" in names
        assert "secret" not in cfg and "proxy.local:8080" in cfg
        assert out["manifest"]["counts"]["library"] == 1
        assert out["manifest"]["stripped"] == ["network.proxy"]
        info = backup.inspect(zpath)
        assert info["ok"] and not info["migrate"] and not info["too_new"]
        # change everything, then restore
        _lib(d, tmp_path / "y.mp3", "BBBBBBBBBBB", "After")
        files["archive"].write_text("youtube BBBBBBBBBBB\n")
        s.general.language = "de"
        config.save(s, files["config_file"])
        res = backup.restore(
            zpath,
            db=d,
            safety_dir=tmp_path / "bk",
            app_version="0.13.0",
            **files,
        )
        assert res["ok"], res
        assert d.get_video("BBBBBBBBBBB") is None and d.get_video("AAAAAAAAAAA")
        assert Path(res["safety_backup"]).is_file()
        restored = config.load(files["config_file"])
        assert restored.general.language != "de"
        assert restored.network.proxy == "http://user:secret@proxy.local:8080"  # kept locally
        assert files["archive"].read_text().splitlines() == [
            "youtube BBBBBBBBBBB",
            "youtube AAAAAAAAAAA",
        ]
        # the safety backup brings the later state back
        res2 = backup.restore(
            Path(res["safety_backup"]),
            db=d,
            safety_dir=tmp_path / "bk",
            app_version="0.13.0",
            **files,
        )
        assert res2["ok"] and d.get_video("BBBBBBBBBBB")
    finally:
        d.close()


def test_restore_migrates_an_older_backup(tmp_path):
    files = _home_files(tmp_path)
    old = tmp_path / "old.db"
    conn = sqlite3.connect(old, isolation_level=None)
    dbmod.migrate(conn, dbmod.MIGRATIONS[:12])
    conn.execute(
        "INSERT INTO videos(id, title, status, file_path) VALUES ('AAAAAAAAAAA','Old','done','x')"
    )
    conn.close()
    zpath = tmp_path / "old.zip"
    manifest = {"app": "HCLoader", "format": 1, "schema_version": 12, "created": "2026-01-01"}
    with zipfile.ZipFile(zpath, "w") as zf:
        zf.writestr("manifest.json", json.dumps(manifest))
        zf.write(old, "hcloader.db")
    assert backup.inspect(zpath)["migrate"] is True
    d = Database(tmp_path / "home" / "hcloader.db")
    try:
        res = backup.restore(zpath, db=d, safety_dir=tmp_path / "bk", app_version="x", **files)
        assert res["ok"] and res["migrated_from"] == 12
        assert d.schema_version() == len(dbmod.MIGRATIONS)
        assert d.get_video("AAAAAAAAAAA")["title"] == "Old"
        d.execute("SELECT * FROM import_files")  # newest tables exist
    finally:
        d.close()


def test_restore_refuses_bad_files(tmp_path):
    files = _home_files(tmp_path)
    d = Database(tmp_path / "home" / "hcloader.db")
    try:
        evil = tmp_path / "evil.zip"
        with zipfile.ZipFile(evil, "w") as zf:
            zf.writestr("manifest.json", json.dumps({"app": "HCLoader", "format": 1}))
            zf.writestr("hcloader.db", b"x")
            zf.writestr("../../outside.txt", b"x")
        assert backup.inspect(evil)["ok"] is False
        newer = tmp_path / "newer.zip"
        with zipfile.ZipFile(newer, "w") as zf:
            zf.writestr("manifest.json", json.dumps({"app": "HCLoader", "format": 1}))
            zf.writestr("hcloader.db", b"not a database")
        res = backup.restore(newer, db=d, safety_dir=tmp_path / "bk", app_version="x", **files)
        assert res["ok"] is False
        assert not (tmp_path / "bk").exists()  # nothing changed, not even a safety backup
        assert backup.inspect(tmp_path / "missing.zip")["ok"] is False
    finally:
        d.close()


# --------------------------------------------------------------------------- diagnostics


def test_strip_secrets_and_path_redaction():
    clean, removed = strip_secrets(
        {
            "network": {"proxy": "socks5://u:p@h:1080", "cookies_from_browser": "edge"},
            "x": {"token": "t"},
        }
    )
    assert clean == {
        "network": {"proxy": "socks5://h:1080", "cookies_from_browser": "edge"},
        "x": {},
    }
    assert sorted(removed) == ["network.proxy", "x.token"]
    text = r"C:\Users\Pidi\Music\a.mp3 C:/Users/Other/x /home/bob/y"
    out = redact_paths(text, r"C:\Users\Pidi")
    assert "Pidi" not in out and "Other" not in out and "bob" not in out
    assert out.startswith(r"~\Music")


def test_diagnostics_bundle_is_redacted(tmp_path, db):
    logs = tmp_path / "logs"
    logs.mkdir()
    home = str(tmp_path / "Users" / "Pidi")
    (logs / "hcloader.log").write_text(
        "2026-12-09 10:00:00,001 ERROR   app.x: download failed via http://u:pw@proxy:8080 "
        f"for {home}/Music/a.mp3\n"
        "2026-12-09 10:00:01,001 ERROR   app.x: download failed via http://u:pw@proxy:8080 "
        f"for {home}/Music/a.mp3\n"
        "2026-12-09 10:00:02,001 INFO    app.x: fine\n"
    )
    s = config.defaults()
    s.network.proxy = "http://u:pw@proxy:8080"
    s.storage.target_dir = home + "/Music"
    path = diagnostics.build(
        tmp_path / "out",
        settings=s.to_dict(),
        logs_dir=logs,
        versions={"app": "0.13.0", "data_dir": home + "/AppData"},
        db=db,
        home=home,
    )
    with zipfile.ZipFile(path) as zf:
        everything = "\n".join(zf.read(n).decode() for n in zf.namelist())
        errors = zf.read("errors.txt").decode()
        assert {"README.txt", "versions.json", "settings.json", "summary.json"} <= set(
            zf.namelist()
        )
        assert "logs/hcloader.log" in zf.namelist()
    assert "pw@" not in everything and "Pidi" not in everything
    assert "x2" in errors and "download failed" in errors


def test_diagnostics_json_redacts_windows_paths(tmp_path, db):
    """Windows CI v0.13.0: json.dumps doubled the backslashes, so the user name stayed."""
    home = r"C:\Users\Pidi"
    s = config.defaults()
    s.storage.target_dir = home + r"\Music"
    path = diagnostics.build(
        tmp_path / "out",
        settings=s.to_dict(),
        logs_dir=tmp_path / "nologs",
        versions={"data_dir": Path(home) / "AppData", "other": r"D:\Users\Bob\x"},
        db=db,
        home=home,
    )
    with zipfile.ZipFile(path) as zf:
        everything = "\n".join(zf.read(n).decode() for n in zf.namelist())
    assert "Pidi" not in everything and "Bob" not in everything
    assert "~" in everything


def test_archive_add_and_platform_lines(tmp_path):
    a = tmp_path / "a.txt"
    assert importer.archive_add([YT, "sc:1", YT], a) == 2
    assert importer.archive_add([YT], a) == 0
    assert a.read_text().splitlines() == [platforms.archive_line(YT), "soundcloud 1"]


def test_cli_diagnostics_writes_bundle(tmp_path, capsys):
    from app import main

    assert main.main(["--diagnostics"]) == 0
    out = capsys.readouterr().out
    bundles = list((config.app_home() / "diagnostics").glob("HCLoader-diagnostics-*.zip"))
    assert len(bundles) == 1 and bundles[0].name in out


# --------------------------------------------------------------------------- API flow


def _wait(pred, timeout=10.0):
    import time

    end = time.monotonic() + timeout
    while time.monotonic() < end:
        if pred():
            return True
        time.sleep(0.02)
    return False


def test_api_import_check_backup_restore_flow(tmp_path):
    from app.api import Api
    from app.worker import EventBus
    from tests.test_api import FakeWindow, NullClient

    window = FakeWindow()
    bus = EventBus()
    a = Api(bus=bus, client_factory=NullClient, configure_logging=False, opener=lambda p: None)
    bus.attach(window, ready=True)
    try:
        s = a.get_settings()["values"]
        s["storage"]["target_dir"] = str(tmp_path / "music")
        s["maintenance"]["import_fingerprint"] = False
        assert a.save_settings(s)["ok"]
        src = tmp_path / "collection"
        f = _tag(make_mp3(src / f"Hardcore Set [yt-{YT}].mp3"), title="Hardcore Set", artist="DJ")
        assert a.start_import({"folder": str(src)})["ok"]
        assert _wait(lambda: not a.get_import_status()["running"])
        assert a._bus.flush(5)
        phases = [e["phase"] for e in window.events_of("import")]
        assert phases[0] == "listing" and phases[-1] == "done"
        pv = a.get_import_preview()
        assert pv["counts"]["new"] == 1 and pv["rows"][0]["include"]
        assert a.commit_import({"include": [str(f)]})["ok"]
        assert _wait(lambda: not a.get_import_status()["committing"])
        assert a._bus.flush(5)
        done = window.events_of("import")[-1]
        assert done["phase"] == "committed" and done["added"] == 1
        assert a._db.get_video(YT)["status"] == "done"
        assert platforms.archive_line(YT) in config.archive_path().read_text()
        # library check: the imported file lies outside the music folder - nothing missing
        assert a.start_library_check()["ok"]
        assert _wait(lambda: not a.get_library_check()["running"])
        rep = a.get_library_check()["report"]
        assert rep["counts"]["missing"] == 0 and rep["counts"]["archive_missing"] == 0
        # backup -> change -> restore
        bk = a.create_backup()
        assert bk["ok"] and Path(bk["path"]).is_file()
        assert a.inspect_backup(bk["path"])["manifest"]["counts"]["library"] == 1
        a._db.mark_removed(YT)
        # r3: the analysis/fingerprint/BPM requests of the import end first (v0.14: tempo too)
        assert _wait(lambda: a._analysis.idle() and a._fp.idle() and a._tempo.idle())
        res = a.restore_backup(bk["path"])
        assert res["ok"], res
        assert a._db.get_video(YT)["status"] == "done"
        assert a.get_settings()["values"]["storage"]["target_dir"] == str(tmp_path / "music")
        assert a._bus.flush(5) and window.events_of("restored")
        diag = a.create_diagnostics()
        assert diag["ok"] and Path(diag["path"]).is_file()
    finally:
        a.shutdown()
