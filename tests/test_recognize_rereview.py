"""v0.16.0 re-review: the backup of the original CUE / ID3 chapters is only dropped once the
restore verifiably worked (missing file, failed CUE or chapter write keep it), the raw chapter
frames are always backed up for MP3s whatever the «write chapters» setting, a later acceptance
over chapters or a CUE HCLoader did not write asks again, a locked file aborts instead of
backing up «no chapters», and a removed item drops its backup. No ffmpeg, no network."""

from __future__ import annotations

import json
from pathlib import Path

from mutagen.id3 import CHAP, ID3, TIT2, WXXX
from test_recognize import (  # noqa: F401  (fixtures)
    _mix_env,
    _scanned,
    env,
    tracks,
)

from app.core import library, recognize, tagging


def _path(env):  # noqa: F811
    return Path(env.db.get_video("mix1")["file_path"])


def _chapters(path):
    return [(round(c.start), c.title) for c in recognize._file_chapters(path)]


def _accept_all(env, **kw):  # noqa: F811
    return recognize.accept(
        env.db, env.settings, "mix1", accept_open=True, in_use=lambda v: False, **kw
    )


ORIGINAL_CUE = 'TITLE "Hand made"\nFILE "mix1.mp3" MP3\n  TRACK 01 AUDIO\n'


def _originals(path):
    path.with_suffix(".cue").write_text(ORIGINAL_CUE, encoding="utf-8-sig")
    tagging.write_id3_chapters(
        path, [tagging.Chapter(0, "Intro", 60), tagging.Chapter(60, "My ID", 120)]
    )


# --------------------------------------------------------------------------- 1: failed restore


def test_restore_with_missing_file_keeps_the_backup_and_retries(env):  # noqa: F811
    _scanned(env)
    path = _path(env)
    _originals(path)
    assert _accept_all(env, confirmed=True)["ok"]
    away = path.with_name("moved.mp3")
    path.rename(away)  # drive unplugged / moved outside HCLoader

    out = recognize.discard(env.db, "mix1")
    assert out["ok"] and out["restored"] is False and out["restore_error"]
    assert env.db.get_state(recognize._backup_key("mix1")) is not None
    view = recognize.view(env.db, env.settings, "mix1")
    assert view["restore_pending"] is True  # the UI keeps «Discard» available

    away.rename(path)
    out = recognize.discard(env.db, "mix1")
    assert out == {"ok": True, "restored": True}
    assert path.with_suffix(".cue").read_text(encoding="utf-8-sig") == ORIGINAL_CUE
    assert _chapters(path) == [(0, "Intro"), (60, "My ID")]
    assert env.db.get_state(recognize._backup_key("mix1")) is None


def test_failed_cue_restore_keeps_the_backup(env, monkeypatch):  # noqa: F811
    _scanned(env)
    path = _path(env)
    _originals(path)
    assert _accept_all(env, confirmed=True)["ok"]

    def boom(*a, **k):
        raise OSError("access denied")

    monkeypatch.setattr(tagging, "atomic_write_text", boom)
    out = recognize.discard(env.db, "mix1")
    assert out["restored"] is False and "access denied" in out["restore_error"]
    assert env.db.get_state(recognize._backup_key("mix1")) is not None

    monkeypatch.undo()
    assert recognize.discard(env.db, "mix1")["restored"] is True
    assert path.with_suffix(".cue").read_text(encoding="utf-8-sig") == ORIGINAL_CUE


def test_failed_chapter_restore_keeps_the_backup(env, monkeypatch):  # noqa: F811
    _scanned(env)
    path = _path(env)
    _originals(path)
    assert _accept_all(env, confirmed=True)["ok"]
    monkeypatch.setattr(tagging, "put_chapter_frames", lambda *a, **k: None)  # silently lost
    out = recognize.discard(env.db, "mix1")
    assert out["restored"] is False and path.name in out["restore_error"]
    assert env.db.get_state(recognize._backup_key("mix1")) is not None
    monkeypatch.undo()
    assert recognize.discard(env.db, "mix1")["restored"] is True
    assert _chapters(path) == [(0, "Intro"), (60, "My ID")]


# --------------------------------------------------------------------------- 2: always back up


def test_chapters_backed_up_even_when_setting_off_and_later_accept_confirms(env):  # noqa: F811
    _scanned(env)
    path = _path(env)
    tagging.write_id3_chapters(
        path, [tagging.Chapter(0, "Intro", 60), tagging.Chapter(60, "My ID", 120)]
    )
    env.settings.download.write_id3_chapters = False
    res = _accept_all(env)  # no CUE yet, chapters not touched: no question
    assert res["ok"] and res["chapters"] is False
    data = json.loads(env.db.get_state(recognize._backup_key("mix1")))
    assert data["id3"]  # the original chapters are kept anyway
    assert _chapters(path) == [(0, "Intro"), (60, "My ID")]

    env.settings.download.write_id3_chapters = True
    res = _accept_all(env)
    assert res == {"ok": False, "confirm": {"cue": False, "chapters": 2, "tracklist": None}}
    assert _chapters(path) == [(0, "Intro"), (60, "My ID")]
    res = _accept_all(env, confirmed=True)
    assert res["ok"] and res["chapters"] is True
    assert _chapters(path)[0][1] == "Artist 1 - Track 1"
    assert _accept_all(env)["ok"]  # now HCLoader's own chapters: no question

    assert recognize.discard(env.db, "mix1")["restored"] is True
    assert _chapters(path) == [(0, "Intro"), (60, "My ID")]
    assert not path.with_suffix(".cue").exists()


def test_hand_edited_cue_between_accepts_asks_again(env):  # noqa: F811
    _scanned(env)
    path = _path(env)
    assert _accept_all(env)["ok"]
    cue = path.with_suffix(".cue")
    cue.write_text(cue.read_text(encoding="utf-8-sig") + "REM edited\n", encoding="utf-8-sig")
    res = _accept_all(env)
    assert res["ok"] is False and res["confirm"]["cue"] is True
    assert "REM edited" in cue.read_text(encoding="utf-8-sig")


def test_locked_file_aborts_instead_of_backing_up_no_chapters(env, monkeypatch):  # noqa: F811
    _scanned(env)
    path = _path(env)

    def locked(*a, **k):
        raise tagging.TaggingError("file is locked")

    monkeypatch.setattr(tagging, "read_chapter_frames", locked)
    res = _accept_all(env, confirmed=True)
    assert res["ok"] is False and "locked" in res["error"]
    assert env.db.get_state(recognize._backup_key("mix1")) is None
    assert not path.with_suffix(".cue").exists()


def test_raw_chapter_sub_frames_survive_the_round_trip(env):  # noqa: F811
    _scanned(env)
    path = _path(env)
    tags = ID3()
    tags.add(
        CHAP(
            element_id="c0",
            start_time=0,
            end_time=90000,
            sub_frames=[
                TIT2(encoding=3, text=["Intro"]),
                WXXX(encoding=3, desc="", url="https://example.invalid/intro"),
            ],
        )
    )
    tags.save(path, v2_version=4)
    before = tagging.chapter_frames_key(tagging.read_chapter_frames(path))
    assert _accept_all(env, confirmed=True)["ok"]
    assert recognize.discard(env.db, "mix1")["restored"] is True
    after = tagging.read_chapter_frames(path)
    assert tagging.chapter_frames_key(after) == before
    sub = ID3(path).getall("CHAP")[0].sub_frames
    assert sub["WXXX:"].url == "https://example.invalid/intro"


def test_backup_without_chapters_gets_them_before_the_first_chapter_write(env):  # noqa: F811
    _scanned(env)
    path = _path(env)
    tagging.write_id3_chapters(path, [tagging.Chapter(0, "Original", 100)])
    # a backup from before the raw frames, taken with the setting off
    env.db.set_state(recognize._backup_key("mix1"), json.dumps({"cue": None, "chapters": None}))
    assert _accept_all(env, confirmed=True)["chapters"] is True
    data = json.loads(env.db.get_state(recognize._backup_key("mix1")))
    assert data["id3"]
    assert recognize.discard(env.db, "mix1")["restored"] is True
    assert _chapters(path) == [(0, "Original")]


# --------------------------------------------------------------------------- minor 3


def test_removed_item_drops_its_backup(env):  # noqa: F811
    _scanned(env)
    path = _path(env)
    assert _accept_all(env)["ok"]
    assert env.db.get_state(recognize._backup_key("mix1")) is not None
    res = library.delete_item(env.db, env.settings, "mix1", delete_file=False)
    assert res["ok"] and "note" not in res  # restored: no CUE before, so it is gone again
    assert not path.with_suffix(".cue").exists()
    assert env.db.get_state(recognize._backup_key("mix1")) is None


# --------------------------------------------------------------------------- re-review 2


def test_removing_but_keeping_the_file_restores_the_originals(env):  # noqa: F811
    _scanned(env)
    path = _path(env)
    _originals(path)
    assert _accept_all(env, confirmed=True)["ok"]
    res = library.delete_item(env.db, env.settings, "mix1", delete_file=False)
    assert res["ok"] and "note" not in res
    assert path.is_file()
    assert path.with_suffix(".cue").read_text(encoding="utf-8-sig") == ORIGINAL_CUE
    assert _chapters(path) == [(0, "Intro"), (60, "My ID")]
    assert env.db.get_state(recognize._backup_key("mix1")) is None


def test_failed_restore_on_remove_keeps_the_originals_beside_the_file(env, monkeypatch):  # noqa: F811
    _scanned(env)
    path = _path(env)
    _originals(path)
    blob = tagging.read_chapter_frames(path)
    assert _accept_all(env, confirmed=True)["ok"]
    monkeypatch.setattr(tagging, "put_chapter_frames", lambda *a, **k: None)  # restore fails
    res = library.delete_item(env.db, env.settings, "mix1", delete_file=False)
    assert res["ok"] and res["note"]
    cue_orig = path.with_name("mix1" + recognize.ORIG_CUE_SUFFIX)
    chap_orig = path.with_name("mix1" + recognize.ORIG_CHAPTERS_SUFFIX)
    assert "mix1.cue.orig" in res["note"]
    assert cue_orig.read_text(encoding="utf-8-sig") == ORIGINAL_CUE
    saved = chap_orig.read_bytes()
    assert tagging.chapter_frames_key(saved) == tagging.chapter_frames_key(blob)
    assert [c.FrameID for c in ID3(chap_orig).getall("CHAP")] == ["CHAP", "CHAP"]
    assert env.db.get_state(recognize._backup_key("mix1")) is None


def test_remove_with_unreachable_file_keeps_the_backup_in_the_store(env):  # noqa: F811
    _scanned(env)
    path = _path(env)
    _originals(path)
    assert _accept_all(env, confirmed=True)["ok"]
    path.unlink()
    path.with_suffix(".cue").unlink()
    path.parent.rename(path.parent.with_name("gone"))  # folder vanished
    res = library.delete_item(env.db, env.settings, "mix1", delete_file=False)
    assert res["ok"] and res["note"]
    data = json.loads(env.db.get_state(recognize._backup_key("mix1")))
    assert data["cue"] == ORIGINAL_CUE


def test_deleting_the_file_drops_the_backup(env):  # noqa: F811
    _scanned(env)
    path = _path(env)
    _originals(path)
    assert _accept_all(env, confirmed=True)["ok"]
    env.settings.storage.target_dir = str(path.parent)
    res = library.delete_item(env.db, env.settings, "mix1", delete_file=True)
    assert res["ok"], res
    assert not path.exists()
    assert env.db.get_state(recognize._backup_key("mix1")) is None
    assert not path.with_suffix(".cue").exists()
    assert not list(path.parent.glob("*.orig*"))


# --------------------------------------------------------------------------- re-review 3


def test_whole_app_restore_keeps_the_live_recognition_backups(tmp_path):
    from app.core import backup
    from app.core.db import Database
    from tests.test_import_care import YT, _home_files, _lib

    files = _home_files(tmp_path)
    d = Database(tmp_path / "home" / "hcloader.db")
    try:
        _lib(d, tmp_path / "x.mp3", YT, "Before")
        d.set_state(recognize._backup_key("old"), json.dumps({"cue": "snapshot only"}))
        d.set_state("ui_flag", "old")
        bk = backup.create(tmp_path / "bk", db_path=Path(d.path), app_version="t", **files)
        # after the snapshot: an acceptance kept the original of another mix
        live = json.dumps({"v": 2, "cue": ORIGINAL_CUE, "id3": "", "wrote": {}})
        d.set_state(recognize._backup_key(YT), live)
        d.delete_state(recognize._backup_key("old"))  # discarded since: the snapshot's stays
        d.set_state("ui_flag", "new")
        res = backup.restore(
            Path(bk["path"]), db=d, safety_dir=tmp_path / "bk", app_version="t", **files
        )
        assert res["ok"], res
        assert d.get_state("ui_flag") == "old"  # the rest of the state is the snapshot's
        assert d.get_state(recognize._backup_key(YT)) == live
        assert json.loads(d.get_state(recognize._backup_key("old")))["cue"] == "snapshot only"
    finally:
        d.close()
