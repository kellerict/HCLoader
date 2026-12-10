"""v0.16.0 «Recognise tracks in a mix»: landmark fingerprint and matching on synthetic signals,
track index, resumable mix scan, review/merge rules and accept (core/landmarks.py,
core/recognize.py). No ffmpeg: decoders are replaced by synthetic numpy audio."""

from __future__ import annotations

import threading
from pathlib import Path

import numpy as np
import pytest

from app.core import config, landmarks, recognize, tracklist
from app.core.db import Database
from tests.audio_fixtures import make_mp3
from tests.synth_audio import mix, resample, track

R = landmarks.RATE


# --------------------------------------------------------------------------- fixtures


@pytest.fixture(scope="module")
def tracks():
    return {i: track(i, 90) for i in range(10)}


@pytest.fixture(scope="module")
def index(tracks):
    return landmarks.Index((i, *landmarks.track_hashes(x)) for i, x in tracks.items())


def scan(index, samples, *, pitch=8.0, key_lock=True):
    out, s = [], 0.0
    while s + 5 < len(samples) / R:
        a = int(s * R)
        w = samples[a : a + int(landmarks.WINDOW_S * R)]
        out.append(landmarks.match_window(index, w, s, pitch_pct=pitch, key_lock=key_lock))
        s += landmarks.HOP_S
    return out


def tracks_of(segs):
    return [s.track for s in segs]


# --------------------------------------------------------------------------- algorithm


def test_variants_cover_the_pitch_range():
    v = landmarks.variants(8)
    rates = sorted({round(r, 4) for r, _p in v})
    assert v[0] == (1.0, True)
    assert min(rates) == pytest.approx(0.92) and max(rates) == pytest.approx(1.08)
    assert max(np.diff(rates)) <= landmarks.PITCH_STEP + 1e-6
    assert landmarks.variants(0) == [(1.0, True)]
    assert all(p for _r, p in landmarks.variants(4, key_lock=False))


def test_hashes_survive_pack_roundtrip(tracks):
    h, t = landmarks.track_hashes(tracks[0])
    assert len(h) > 1000 and h.dtype == np.uint32
    hb, tb = landmarks.pack(h, t)
    h2, t2 = landmarks.unpack(hb, tb)
    assert np.array_equal(h, h2) and np.array_equal(t, t2)
    # density: about 20-30 hashes per second (DB size estimate in docs/decisions.md)
    assert 15 < len(h) / 90 < 35


def test_mix_with_crossfades_noise_and_resampled_track(tracks, index):
    """The core case: three known tracks, one played 4 % faster (pitch fader), crossfades of
    8 s, noise; an unknown track at the end stays unrecognised."""
    parts = [
        (tracks[1], 10, 50),
        (resample(tracks[5], 1.04), 5, 60),
        (tracks[9], 0, 50),
        (track(99, 60), 0, 45),
    ]
    m, spans = mix(parts, crossfade=8, noise=0.1)
    segs = landmarks.segments(scan(index, m), durations=[90] * 10, mix_duration=len(m) / R)
    assert tracks_of(segs) == [1, 5, 9]
    # boundaries within one window hop of the middle of each crossfade
    assert segs[0].start == 0
    assert abs(segs[0].end - (spans[1][0] + 4)) <= landmarks.HOP_S
    assert abs(segs[1].end - (spans[2][0] + 4)) <= landmarks.HOP_S
    assert segs[2].end <= spans[3][0] + 8 + landmarks.HOP_S  # the unknown track is a gap
    assert abs(segs[1].rate - 1.04) < 0.01 and segs[1].pitch
    assert all(s.confidence > 0.6 for s in segs)
    # the unknown part is left as a gap for the service
    gaps = landmarks.gaps(segs, len(m) / R, min_len=20)
    assert gaps and gaps[-1][1] == pytest.approx(len(m) / R)


@pytest.mark.parametrize("factor", [0.96, 1.04])
def test_slower_and_faster_pitch_both_match(tracks, index, factor):
    m, _ = mix([(tracks[2], 0, 40), (resample(tracks[3], factor), 0, 60)], noise=0.05)
    segs = landmarks.segments(scan(index, m), durations=[90] * 10, mix_duration=len(m) / R)
    assert tracks_of(segs) == [2, 3]
    assert abs(segs[1].rate - factor) < 0.012


def test_key_lock_tempo_change_matches(tracks, index):
    """Key lock: same notes 4 % faster at the same pitch (time-only variant)."""
    m, _ = mix([(tracks[4], 0, 40), (track(6, 90, speed=1.04), 0, 50)], noise=0.05)
    segs = landmarks.segments(scan(index, m), durations=[90] * 10, mix_duration=len(m) / R)
    assert tracks_of(segs) == [4, 6]
    assert not segs[1].pitch and abs(segs[1].rate - 1.04) < 0.012
    # without key-lock variants the time-stretched track is found much less clearly
    segs2 = landmarks.segments(
        scan(index, m, key_lock=False), durations=[90] * 10, mix_duration=len(m) / R
    )
    weak = [s.confidence for s in segs2 if s.track == 6]
    assert not weak or weak[0] < segs[1].confidence


def test_pitch_beyond_the_range_is_not_recognised(tracks, index):
    """Documented limit: a speed change outside `pitch_range` is not found (no false hit)."""
    m, _ = mix([(tracks[7], 0, 40), (resample(tracks[8], 1.06), 0, 60)], noise=0.05)
    segs = landmarks.segments(scan(index, m, pitch=3), durations=[90] * 10, mix_duration=len(m) / R)
    assert tracks_of(segs) == [7]


def test_silence_and_noise_give_no_match(index):
    rng = np.random.default_rng(5)
    assert landmarks.match_window(index, np.zeros(15 * R), 0).track is None
    assert landmarks.match_window(index, rng.normal(0, 0.3, 15 * R), 0).track is None


def test_segments_merge_rules():
    W = landmarks.WindowMatch

    def w(start, tr, hits=80, second=2):
        return W(start, start + 15, tr, hits, second, 300, 0.0, 1.0)  # track starts at mix 0

    stray = w(30, 1, hits=12, second=9)  # weak single window of another track in between
    segs = landmarks.segments(
        [w(0, 0), w(10, 0), w(20, 0), stray, w(40, 0), w(50, 0)],
        durations=[120, 90],
        mix_duration=200,
    )
    assert [s.track for s in segs] == [0]
    assert segs[0].start == 0 and segs[0].end == pytest.approx(65)
    # a confident single window counts, a weak one does not
    assert landmarks.segments([w(0, 2, hits=90, second=1)])
    assert not landmarks.segments([w(0, 2, hits=12, second=6)])


def test_gaps():
    assert landmarks.gaps([(0, 100), (200, 300)], 400, min_len=45) == [(100, 200), (300, 400)]
    assert landmarks.gaps([(0, 100), (120, 400)], 400, min_len=45) == []


# --------------------------------------------------------------------------- index (DB)


class Env:
    def __init__(self, tmp_path, tracks):
        self.db = Database(tmp_path / "hc.db")
        self.settings = config.defaults()
        self.settings.recognition.max_track_minutes = 3  # the synthetic mixes are ~3.3 min
        self.tmp = tmp_path
        self.audio: dict[str, np.ndarray] = {}
        self.decoded: list[str] = []
        self.tracks = tracks
        recognize.clear_cache()

    def add_item(self, vid, samples, *, title, channel="", ext=".mp3"):
        p = self.tmp / "lib" / f"{vid}{ext}"
        make_mp3(p)  # the audio comes from the fake decoders
        self.audio[str(p)] = samples
        self.db.upsert_video(
            {
                "id": vid,
                "title": title,
                "channel_name": channel,
                "duration": round(len(samples) / R),
                "status": "done",
                "file_path": str(p),
            }
        )
        self.db.execute("UPDATE videos SET status='done', file_path=? WHERE id=?", (str(p), vid))
        return p

    def track_decoder(self, path, *, cancel=None):
        self.decoded.append(Path(path).name)
        return self.audio[str(path)].astype(np.float32)

    def stream(self, cancel_after=None):
        calls = {"n": 0}

        def decoder(path, on_block, *, start=0.0, cancel=None):
            x = self.audio[str(path)]
            pcm = np.clip(x * 32767, -32768, 32767).astype(np.int16)
            pos = int(start * R)
            while pos < len(pcm):
                if cancel is not None and cancel.is_set():
                    return False
                on_block(pcm[pos : pos + 4 * R])
                pos += 4 * R
                calls["n"] += 1
                if cancel_after is not None and calls["n"] >= cancel_after and cancel is not None:
                    cancel.set()
            return True

        decoder.calls = calls
        return decoder

    def index(self, **kw):
        return recognize.index_pass(
            self.db, lambda: self.settings, decoder=self.track_decoder, **kw
        )


@pytest.fixture
def env(tmp_path, tracks):
    e = Env(tmp_path, tracks)
    yield e
    e.db.close()


def _mix_env(env):
    for i in (1, 5, 9):
        env.add_item(f"trk{i}", env.tracks[i], title=f"Artist {i} - Track {i}", channel="Label")
    m, spans = mix(
        [
            (env.tracks[1], 10, 50),
            (resample(env.tracks[5], 1.04), 5, 60),
            (env.tracks[9], 0, 50),
            (track(77, 70), 0, 60),
        ],
        noise=0.1,
    )
    env.add_item("mix1", m, title="DJ X @ Festival 2026", channel="DJ X")
    return m, spans


def test_index_pass_is_incremental_and_follows_files(env):
    _mix_env(env)
    folder = env.tmp / "singles"
    folder.mkdir()
    extra = folder / "Other Artist - Other Track.mp3"
    make_mp3(extra, frames=3446)  # ~90 s for mutagen
    env.audio[str(extra)] = env.tracks[3]
    env.settings.recognition.tracks_folder = str(folder)
    res = env.index()
    # the mix (> 12 min? no: short synthetic mix) - only items up to max_track_minutes count
    assert res["ok"] and res["failed"] == 0
    names = sorted(env.decoded)
    assert "trk1.mp3" in names and "Other Artist - Other Track.mp3" in names
    rows = {r["path"]: r for r in env.db.query("SELECT * FROM track_prints")}
    row = rows[str(extra)]
    assert (row["artist"], row["title"], row["video_id"]) == ("Other Artist", "Other Track", None)
    assert rows[str(env.tmp / "lib" / "trk1.mp3")]["artist"] == "Artist 1"
    st = recognize.index_status(env.db)
    assert st["tracks"] == len(rows) and st["folder"] == 1 and st["last_build"]
    # DB size: about 6 bytes per hash, ~25 hashes/s -> roughly 8 KB per minute of audio
    per_min = sum(len(r["hashes"]) + len(r["frames"]) for r in rows.values() if r["hashes"])
    per_min /= sum(r["duration"] for r in rows.values()) / 60
    assert 4_000 < per_min < 14_000
    # second run: nothing decoded again
    env.decoded.clear()
    stamp = env.db.get_state(recognize.K_STAMP)
    res = env.index()
    assert res["total"] == 0 and env.decoded == []
    assert env.db.get_state(recognize.K_STAMP) == stamp
    # a removed folder file leaves the index, the stamp changes
    extra.unlink()
    res = env.index()
    assert res["removed"] == 1 and env.db.get_state(recognize.K_STAMP) != stamp
    # «all» fingerprints everything again
    res = env.index(scope="all")
    assert res["indexed"] == res["total"] == 3


def test_long_files_are_mixes_not_tracks(env):
    env.settings.recognition.max_track_minutes = 3
    env.add_item("long", np.zeros(R * 10), title="Long")
    env.db.execute("UPDATE videos SET duration = 600 WHERE id='long'")
    env.add_item("short", env.tracks[0], title="A - B")
    env.index()
    assert [Path(r["path"]).stem for r in env.db.query("SELECT path FROM track_prints")] == [
        "short"
    ]


def test_index_cancel_keeps_finished_files(env):
    _mix_env(env)
    cancel = threading.Event()

    def dec(path, *, cancel=None):
        out = env.track_decoder(path, cancel=cancel)
        cancel.set()
        return out

    res = recognize.index_pass(env.db, lambda: env.settings, decoder=dec, cancel=cancel)
    assert res["cancelled"] and res["indexed"] == 1
    assert len(env.db.query("SELECT id FROM track_prints WHERE count > 0")) == 1


# --------------------------------------------------------------------------- mix scan


def test_run_mix_proposes_segments_and_resumes(env):
    m, spans = _mix_env(env)
    env.index()
    # full run for the reference
    full = recognize.run_mix(env.db, env.settings, "mix1", decoder=env.stream())
    assert full["ok"] and full["own"] == 3
    v = recognize.view(env.db, env.settings, "mix1")
    names = [(s["artist"], s["title"]) for s in v["segments"]]
    assert names == [("Artist 1", "Track 1"), ("Artist 5", "Track 5"), ("Artist 9", "Track 9")]
    assert v["state"] == "done" and v["progress"] == 1
    assert all(s["source"] == "own" and s["state"] == "open" for s in v["segments"])
    ref = [(s["start"], s["end"]) for s in v["segments"]]
    # a done scan with the same index is not repeated
    again = recognize.run_mix(env.db, env.settings, "mix1", decoder=env.stream())
    assert again.get("skipped")
    # restart, cancelled half-way: the state keeps the windows, the next run resumes
    cancel = threading.Event()
    dec = env.stream(cancel_after=12)
    part = recognize.run_mix(env.db, env.settings, "mix1", restart=True, cancel=cancel, decoder=dec)
    assert part.get("cancelled")
    st = recognize.get_state(env.db, "mix1")
    assert st["state"] == "running" and 0 < st["scanned"] < len(m) / R
    dec2 = env.stream()
    res = recognize.run_mix(env.db, env.settings, "mix1", decoder=dec2)
    assert res["ok"] and res["resumed"]
    assert dec2.calls["n"] < len(m) / R / 4  # did not decode from the start
    v = recognize.view(env.db, env.settings, "mix1")
    assert [(s["start"], s["end"]) for s in v["segments"]] == ref


def test_index_change_restarts_a_stopped_scan(env):
    _mix_env(env)
    env.index()
    cancel = threading.Event()
    recognize.run_mix(env.db, env.settings, "mix1", cancel=cancel, decoder=env.stream(4))
    env.db.set_state(recognize.K_STAMP, "other")
    recognize.clear_cache()
    dec = env.stream()
    res = recognize.run_mix(env.db, env.settings, "mix1", decoder=dec)
    assert res["ok"] and not res["resumed"]


def test_empty_index_is_reported(env):
    _mix_env(env)
    res = recognize.run_mix(env.db, env.settings, "mix1", decoder=env.stream())
    assert not res["ok"] and "index" in res["error"].lower()


# --------------------------------------------------------------------------- review rules


def _scanned(env):
    _mix_env(env)
    env.index()
    recognize.run_mix(env.db, env.settings, "mix1", decoder=env.stream())
    return recognize.view(env.db, env.settings, "mix1")["segments"]


def test_user_decisions_survive_a_new_run(env):
    segs = _scanned(env)
    a, b, c = segs
    assert recognize.update_segment(env.db, "mix1", a["id"], {"title": "Track 1 (VIP)"})["ok"]
    assert recognize.update_segment(env.db, "mix1", b["id"], {"state": "rejected"})["ok"]
    assert recognize.update_segment(env.db, "mix1", c["id"], {"state": "accepted"})["ok"]
    bad = recognize.update_segment(env.db, "mix1", a["id"], {"start": 50, "end": 10})
    assert not bad["ok"]
    recognize.run_mix(env.db, env.settings, "mix1", restart=True, decoder=env.stream())
    after = recognize.view(env.db, env.settings, "mix1")["segments"]
    by = {s["id"]: s for s in after}
    assert by[a["id"]]["title"] == "Track 1 (VIP)" and by[a["id"]]["edited"]
    assert by[b["id"]]["state"] == "rejected"
    assert by[c["id"]]["state"] == "accepted"
    assert len(after) == 3  # nothing doubled, the rejected one did not come back as «open»


def test_existing_tracklist_fills_gaps_and_marks_matches(env):
    segs = _scanned(env)
    end = segs[-1]["end"]
    tl = [
        tracklist.Track(0.0, "Artist 1", "Track 1"),
        tracklist.Track(end + 5, "Someone", "Unknown Gem"),
    ]
    tracklist.store(env.db, "mix1", "description", tl)
    recognize.run_mix(env.db, env.settings, "mix1", restart=True, decoder=env.stream())
    v = recognize.view(env.db, env.settings, "mix1")
    assert v["existing"] == {"source": "description", "count": 2, "timed": 2}
    by_src = {s["source"]: s for s in v["segments"]}
    assert by_src["tracklist"]["title"] == "Unknown Gem"
    assert by_src["tracklist"]["start"] == pytest.approx(end + 5)
    first = v["segments"][0]
    assert first["source"] == "own" and first["in_tracklist"]


def test_accept_writes_cue_chapters_and_keeps_the_tracklist(env):
    _scanned(env)
    added = recognize.add_segment(
        env.db, "mix1", {"start": 170, "end": 220, "artist": "Me", "title": "Edit"}
    )
    assert added["ok"] and added["segment"]["state"] == "accepted"
    res = recognize.accept(env.db, env.settings, "mix1", accept_open=True, in_use=lambda v: False)
    assert res["ok"] and res["cue"] and res["chapters"] and res["count"] == 4
    path = Path(env.db.get_video("mix1")["file_path"])
    cue = path.with_suffix(".cue").read_text(encoding="utf-8-sig")
    assert 'PERFORMER "Artist 5"' in cue and 'TITLE "Track 5"' in cue and "Edit" in cue
    tl = tracklist.get_tracklist(env.db, "mix1")
    assert tl["source"] == "recognised" and len(tl["tracks"]) == 4
    assert tl["tracks"][0]["artist"] == "Artist 1"
    # the tracklist pass does not replace an accepted recognition
    tracklist.index_pass(env.db, scope="all", read=lambda vid: {"description": "00:00 A - B"})
    assert tracklist.get_tracklist(env.db, "mix1")["source"] == "recognised"
    assert [c.title for c in recognize.accepted_chapters(env.db, "mix1")][0] == "Artist 1 - Track 1"
    # the player blocks writing
    blocked = recognize.accept(env.db, env.settings, "mix1", in_use=lambda v: True)
    assert not blocked["ok"]
    # discard: proposals gone, the tracklist is read again from the other sources
    recognize.discard(env.db, "mix1")
    assert recognize.view(env.db, env.settings, "mix1")["segments"] == []
    assert tracklist.get_tracklist(env.db, "mix1")["source"] != "recognised"


def test_accept_needs_accepted_tracks(env):
    _scanned(env)
    res = recognize.accept(env.db, env.settings, "mix1", in_use=lambda v: False)
    assert not res["ok"]


def test_estimate_learns_from_runs(env):
    est = recognize.estimate(env.db, env.settings, 3600)
    assert 30 <= est["offline_s"] <= 60
    assert 60 <= est["service_s"] <= 180
    recognize._note_speed(env.db, 120, 3600)
    assert recognize.estimate(env.db, env.settings, 3600)["offline_s"] > est["offline_s"]
