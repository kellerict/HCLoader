"""v0.16.0 review fixes for «Recognise tracks in a mix»: accepting never replaces a CUE / ID3
chapters / tracklist without confirmation and keeps the originals for «Discard» (B1), only the
accepted proposals are written (B1), bounded memory for the STFT and the in-memory index (M1,
M2), a discard during a running scan sticks (M3), an unreachable tracks folder keeps its prints
(m1), peak selection does not depend on where a window starts (m7), a larger index gives no
false hits, and the prints stay out of backups (m8). No ffmpeg, no network."""

from __future__ import annotations

import sqlite3
import tracemalloc
import zipfile
from pathlib import Path

import numpy as np
import pytest
from mutagen.id3 import ID3
from test_recognize import (  # noqa: F401  (fixtures)
    _mix_env,
    _scanned,
    env,
    tracks,
)

from app.core import backup, config, landmarks, recognize, tagging, tracklist
from tests.audio_fixtures import make_mp3
from tests.synth_audio import track

R = landmarks.RATE


def _path(env):  # noqa: F811
    return Path(env.db.get_video("mix1")["file_path"])


def _chapters(path):
    return [(round(c.start), c.title) for c in recognize._file_chapters(path)]


# --------------------------------------------------------------------------- B1: accept


def test_accept_asks_before_replacing_and_discard_restores(env):  # noqa: F811
    segs = _scanned(env)
    path = _path(env)
    original_cue = 'TITLE "Hand made"\nFILE "mix1.mp3" MP3\n  TRACK 01 AUDIO\n'
    path.with_suffix(".cue").write_text(original_cue, encoding="utf-8-sig")
    tagging.write_id3_chapters(
        path, [tagging.Chapter(0, "Intro", 60), tagging.Chapter(60, "My ID", 120)]
    )
    tracklist.store(env.db, "mix1", "description", [tracklist.Track(0.0, "A", "B")])
    for s in segs:
        recognize.update_segment(env.db, "mix1", s["id"], {"state": "accepted"})

    res = recognize.accept(env.db, env.settings, "mix1", in_use=lambda v: False)
    assert res == {
        "ok": False,
        "confirm": {
            "cue": True,
            "chapters": 2,
            "tracklist": {"source": "description", "count": 1},
        },
    }
    # nothing was touched
    assert path.with_suffix(".cue").read_text(encoding="utf-8-sig") == original_cue
    assert _chapters(path) == [(0, "Intro"), (60, "My ID")]
    assert tracklist.get_tracklist(env.db, "mix1")["source"] == "description"

    res = recognize.accept(env.db, env.settings, "mix1", confirmed=True, in_use=lambda v: False)
    assert res["ok"] and res["cue"] and res["chapters"]
    assert "Hand made" not in path.with_suffix(".cue").read_text(encoding="utf-8-sig")
    assert _chapters(path)[0][1] == "Artist 1 - Track 1"
    assert not list(path.parent.glob(".hcl-*.tmp"))  # atomic write left nothing behind
    # a second acceptance replaces only HCLoader's own files: no question
    again = recognize.accept(env.db, env.settings, "mix1", in_use=lambda v: False)
    assert again["ok"]

    out = recognize.discard(env.db, "mix1")
    assert out == {"ok": True, "restored": True}
    assert path.with_suffix(".cue").read_text(encoding="utf-8-sig") == original_cue
    assert _chapters(path) == [(0, "Intro"), (60, "My ID")]
    assert tracklist.get_tracklist(env.db, "mix1")["source"] != "recognised"
    assert env.db.get_state(recognize._backup_key("mix1")) is None


def test_discard_removes_a_cue_that_did_not_exist_before(env):  # noqa: F811
    segs = _scanned(env)
    path = _path(env)
    assert not path.with_suffix(".cue").exists()
    recognize.update_segment(env.db, "mix1", segs[0]["id"], {"state": "accepted"})
    assert recognize.accept(env.db, env.settings, "mix1", in_use=lambda v: False)["ok"]
    assert path.with_suffix(".cue").exists() and _chapters(path)
    recognize.discard(env.db, "mix1")
    assert not path.with_suffix(".cue").exists()
    assert _chapters(path) == []


def test_only_accepted_proposals_are_written_and_accept_all_is_explicit(env):  # noqa: F811
    segs = _scanned(env)
    recognize.update_segment(env.db, "mix1", segs[0]["id"], {"state": "accepted"})
    res = recognize.accept(env.db, env.settings, "mix1", in_use=lambda v: False)
    assert res["ok"] and res["count"] == 1
    states = [s["state"] for s in recognize.view(env.db, env.settings, "mix1")["segments"]]
    assert states == ["accepted", "open", "open"]  # the open ones stay open

    res = recognize.accept(env.db, env.settings, "mix1", accept_open=True, in_use=lambda v: False)
    assert res["ok"] and res["count"] == 3
    states = [s["state"] for s in recognize.view(env.db, env.settings, "mix1")["segments"]]
    assert states == ["accepted"] * 3


def test_a_failed_write_leaves_open_proposals_open(env, monkeypatch):  # noqa: F811
    _scanned(env)

    def broken(*a, **k):
        raise OSError("disk full")

    monkeypatch.setattr(tagging, "write_cue", broken)
    res = recognize.accept(env.db, env.settings, "mix1", accept_open=True, in_use=lambda v: False)
    assert not res["ok"] and "disk full" in res["error"]
    states = {s["state"] for s in recognize.view(env.db, env.settings, "mix1")["segments"]}
    assert states == {"open"}
    assert tracklist.get_tracklist(env.db, "mix1")["source"] != "recognised"


def test_atomic_cue_write_keeps_the_old_file_on_failure(tmp_path, monkeypatch):
    audio = make_mp3(tmp_path / "a.mp3")
    cue = audio.with_suffix(".cue")
    cue.write_text("old", encoding="utf-8")

    def boom(*a, **k):
        raise OSError("no space")

    monkeypatch.setattr("app.core.tagging.os.replace", boom)
    with pytest.raises(OSError):
        tagging.write_cue(audio, [tagging.Chapter(0, "A - B", 10), tagging.Chapter(10, "C - D")])
    assert cue.read_text(encoding="utf-8") == "old"
    assert not list(tmp_path.glob(".hcl-*.tmp"))


# --------------------------------------------------------------------------- M3: discard


def test_discard_during_a_running_scan_sticks(env):  # noqa: F811
    _mix_env(env)
    env.index()
    base = env.stream()
    blocks = {"n": 0}

    def decoder(path, on_block, *, start=0.0, cancel=None):
        def block(pcm):
            on_block(pcm)
            blocks["n"] += 1
            if blocks["n"] == 20:  # the user discards while the scan is still running
                recognize.discard(env.db, "mix1")

        return base(path, block, start=start, cancel=cancel)

    res = recognize.run_mix(env.db, env.settings, "mix1", decoder=decoder)
    assert res.get("cancelled")
    assert recognize.get_state(env.db, "mix1") is None
    assert recognize.view(env.db, env.settings, "mix1")["segments"] == []
    # the next run starts from scratch and works normally
    res = recognize.run_mix(env.db, env.settings, "mix1", decoder=env.stream())
    assert res["ok"] and not res.get("resumed") and res["segments"] == 3


# --------------------------------------------------------------------------- M1/M2: memory


def test_peaks_in_chunks_equal_the_whole_and_memory_is_bounded():
    x = track(3, 200)
    whole = landmarks.peaks(x, chunk_frames=10**9)
    small = landmarks.peaks(x, chunk_frames=300)
    assert len(whole) > 100
    np.testing.assert_allclose(small, whole)
    # 12 minutes: the STFT of the whole track at once needed ~0.5 GB; in chunks it stays small
    long = (np.random.default_rng(5).standard_normal(R * 60 * 12) * 0.2).astype(np.float32)
    tracemalloc.start()
    try:
        landmarks.peaks(long)
        _cur, peak = tracemalloc.get_traced_memory()
    finally:
        tracemalloc.stop()
    assert peak < 150 * 1024 * 1024


def test_index_is_built_page_by_page_and_freed(env, monkeypatch):  # noqa: F811
    _mix_env(env)
    env.index()
    monkeypatch.setattr(recognize, "INDEX_PAGE", 1)
    recognize.clear_cache()
    index, meta, _stamp = recognize.load_index(env.db)
    ref = landmarks.Index(
        (int(r["id"]), *landmarks.unpack(r["hashes"], r["frames"]))
        for r in env.db.query("SELECT * FROM track_prints WHERE count > 0 ORDER BY id")
    )
    assert sorted(meta) == [int(k) for k in ref.keys] == [int(k) for k in index.keys]
    np.testing.assert_array_equal(index.h, ref.h)
    np.testing.assert_array_equal(index.t, ref.t)
    assert index.nbytes == index.entries * recognize.RAM_PER_ENTRY
    st = recognize.index_status(env.db)
    assert st["ram_mb"] == round(index.entries * 10 / 1_048_576, 1)
    assert recognize._CACHE["index"] is index
    recognize.clear_cache()
    assert recognize._CACHE["index"] is None


# --------------------------------------------------------------------------- m1: folder


def test_unreachable_tracks_folder_keeps_its_prints(env):  # noqa: F811
    _mix_env(env)
    folder = env.tmp / "usb"
    folder.mkdir()
    f = folder / "Some Artist - Some Track.mp3"
    make_mp3(f, frames=3446)
    env.audio[str(f)] = env.tracks[3]
    env.settings.recognition.tracks_folder = str(folder)
    env.index()
    assert recognize.index_status(env.db)["folder"] == 1
    gone = env.tmp / "usb-unplugged"
    folder.rename(gone)
    res = env.index()
    assert res["removed"] == 0
    st = recognize.index_status(env.db)
    assert st["folder"] == 1 and st["stale"] is True
    gone.rename(folder)
    env.index()
    assert recognize.index_status(env.db)["stale"] is False
    f.unlink()  # reachable folder, file really gone: now it leaves the index
    assert env.index()["removed"] == 1


# --------------------------------------------------------------------------- m7: density


def test_peak_selection_does_not_depend_on_the_window_start():
    x = track(8, 40)
    whole = landmarks.peaks(x)
    for shift in (3, 7, 11):  # frames, not a multiple of the 0.5 s block
        part = landmarks.peaks(x[shift * landmarks.HOP :])
        a = {(int(t), round(f, 1)) for t, f in whole if 30 < t < 1100}
        b = {(int(t) + shift, round(f, 1)) for t, f in part if 30 < t + shift < 1100}
        same = len(a & b) / max(1, len(a))
        assert same > 0.9, (shift, same)


def test_larger_index_gives_no_false_hits():
    own = {i: track(1000 + i, 20) for i in range(200)}
    index = landmarks.Index((i, *landmarks.track_hashes(x)) for i, x in own.items())
    hits = 0
    for seed in range(5):  # tracks the user does not own
        stranger = track(5000 + seed, 15)
        w = landmarks.match_window(index, stranger, 0.0, pitch_pct=8, key_lock=True)
        hits += w.track is not None
    assert hits == 0
    w = landmarks.match_window(index, own[123][R * 3 : R * 18], 3.0, pitch_pct=8, key_lock=True)
    assert w.track == 123 and w.confidence >= 0.5


# --------------------------------------------------------------------------- m8 / m10


def test_prints_stay_out_of_backups(env, tmp_path):  # noqa: F811
    _mix_env(env)
    env.index()
    assert env.db.query_one("SELECT COUNT(*) AS n FROM track_prints")["n"] > 0
    home = tmp_path / "home"
    home.mkdir()
    bk = backup.create(
        tmp_path / "bk",
        db_path=Path(env.db.path),
        config_file=home / "config.yaml",
        archive=home / "archive.txt",
        meta_dir=home / "meta",
        app_version="t",
    )
    with zipfile.ZipFile(bk["path"]) as zf:
        zf.extract(backup.DB_NAME, tmp_path / "x")
    conn = sqlite3.connect(str(tmp_path / "x" / backup.DB_NAME))
    try:
        assert conn.execute("SELECT COUNT(*) FROM track_prints").fetchone()[0] == 0
        assert conn.execute("SELECT COUNT(*) FROM videos").fetchone()[0] > 0
    finally:
        conn.close()
    # the live database still has them
    assert env.db.query_one("SELECT COUNT(*) AS n FROM track_prints")["n"] > 0


def test_switching_the_service_off_withdraws_consent():
    s = config.defaults().to_dict()
    s["recognition"].update({"service": "audd", "service_consent": True})
    on, err = config.parse_settings(s)
    assert not err and on.recognition.service_consent is True
    s["recognition"]["service"] = "off"
    off, _ = config.parse_settings(s)
    assert off.recognition.service_consent is False
    s = off.to_dict()
    s["recognition"]["service"] = "audd"
    again, _ = config.parse_settings(s)
    assert again.recognition.service_consent is False


def test_estimate_counts_tracks_still_to_index(env):  # noqa: F811
    _mix_env(env)
    est = recognize.estimate(env.db, env.settings, 3600)
    assert est["index_pending"] == 3 and est["index_s"] > 0
    env.index()
    assert recognize.estimate(env.db, env.settings, 3600)["index_pending"] == 0


def test_write_id3_chapters_removal(tmp_path):
    p = make_mp3(tmp_path / "c.mp3")
    tagging.write_id3_chapters(p, [tagging.Chapter(0, "A", 5)])
    assert ID3(p).getall("CHAP")
    tagging.remove_id3_chapters(p)
    assert not ID3(p).getall("CHAP") and not ID3(p).getall("CTOC")
