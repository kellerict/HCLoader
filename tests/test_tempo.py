"""v0.14.0 BPM and key detection (core/tempo.py) on synthetic signals generated with numpy:
click tracks at hard dance tempos, half-/double-time feels, a mix that changes tempo, sine
chords for keys, noise without key. No ffmpeg (Windows CI has none): the decoder is replaced
by the analyser on in-memory arrays. Also DB pass, tags (TBPM/TKEY), «own files» rule, the
worker queue and the bridge methods."""

from __future__ import annotations

import threading

import pytest

np = pytest.importorskip("numpy")

from app.core import sidecar, tagging, tempo  # noqa: E402
from app.core.config import Settings  # noqa: E402
from app.worker import EventBus, TempoQueue  # noqa: E402

R = tempo.RATE


# --------------------------------------------------------------------------- signals


def kick(sr=R):
    n = int(0.12 * sr)
    t = np.arange(n) / sr
    f = 50 + 100 * np.exp(-t * 40)  # pitch sweep like a hard kick
    return np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t * 25)


def click_track(bpm, secs, *, every=1, hats=False, seed=0, noise=0.02, amp=1.0):
    """Kicks at `bpm` (every `every`-th beat), optional off-beat hats, light noise."""
    rng = np.random.default_rng(seed)
    x = rng.normal(0, noise, int(secs * R))
    k = kick() * amp
    period = 60 / bpm
    n = 0
    while (n * period) * R + len(k) < x.size:
        i = int(round(n * period * R))
        if n % every == 0:
            x[i : i + len(k)] += k
        if hats:
            j = int(round((n * period + period / 2) * R))
            h = rng.normal(0, 0.3, int(0.02 * R)) * np.exp(-np.arange(int(0.02 * R)) / (0.004 * R))
            if j + len(h) < x.size:
                x[j : j + len(h)] += h
        n += 1
    return x


def midi(m):
    return 440 * 2 ** ((m - 69) / 12)


def chord(notes, root, secs):
    t = np.arange(int(secs * R)) / R
    freqs = [midi(60 + n) for n in notes] + [midi(48 + root)]
    return sum(0.2 * np.sin(2 * np.pi * f * t) for f in freqs)


PROGRESSIONS = {
    # i - iv - V - i (harmonic minor: the raised 7th makes the minor key unambiguous)
    "Am": [([9, 12, 16], 9), ([2, 5, 9], 2), ([4, 8, 11], 4), ([9, 12, 16], 9)],
    "F#m": [([6, 9, 13], 6), ([11, 14, 18], 11), ([1, 5, 8], 1), ([6, 9, 13], 6)],
    # I - IV - V - I
    "C": [([0, 4, 7], 0), ([5, 9, 12], 5), ([7, 11, 14], 7), ([0, 4, 7], 0)],
    "Eb": [([3, 7, 10], 3), ([8, 12, 15], 8), ([10, 14, 17], 10), ([3, 7, 10], 3)],
}


def progression(key, reps=2, secs=8):
    return np.concatenate([chord(n, r, secs) for n, r in PROGRESSIONS[key]] * reps)


# --------------------------------------------------------------------------- tempo


@pytest.mark.parametrize("bpm", [150, 175, 200])
def test_click_tracks_at_hard_dance_tempos(bpm):
    res = tempo.analyse_samples(click_track(bpm, 90))
    assert res.bpm == pytest.approx(bpm, abs=0.5)
    assert res.bpm_min == pytest.approx(bpm, abs=0.5) and res.bpm_max == pytest.approx(bpm, abs=0.5)
    assert res.bpm_conf >= 0.5
    assert len(res.windows) == 3 and res.seconds == pytest.approx(90, abs=1)


@pytest.mark.parametrize("bpm", [142, 160, 190, 228])
def test_tempo_precision_across_the_range(bpm):
    assert tempo.analyse_samples(click_track(bpm, 60)).bpm == pytest.approx(bpm, abs=0.5)


def test_half_time_feel_reads_as_full_tempo():
    """Kick on every second beat (half-time drop) with hats on the off-beats: still 150."""
    res = tempo.analyse_samples(click_track(150, 90, every=2, hats=True))
    assert res.bpm == pytest.approx(150, abs=0.5)


def test_half_tempo_is_folded_into_the_hard_dance_range():
    """A pulse at 87.5 BPM is the half-time reading of 175 (preferred range 140-230)."""
    assert tempo.analyse_samples(click_track(87.5, 90)).bpm == pytest.approx(175, abs=0.5)


def test_double_time_hats_do_not_double_the_tempo():
    res = tempo.analyse_samples(click_track(175, 90, hats=True))
    assert res.bpm == pytest.approx(175, abs=0.5)


def test_fold_bpm_rules():
    assert tempo.fold_bpm(75) == 150
    assert tempo.fold_bpm(400) == 200
    assert tempo.fold_bpm(180) == 180
    assert tempo.fold_bpm(120) == 120  # no octave in 140-230: kept
    assert tempo.fold_bpm(250) == 250


def test_mix_with_tempo_changes_stores_median_and_range():
    x = np.concatenate(
        [click_track(150, 120), click_track(160, 120, seed=1), click_track(170, 120, seed=2)]
    )
    res = tempo.analyse_samples(x)
    assert res.bpm == pytest.approx(160, abs=1)
    assert res.bpm_min == pytest.approx(150, abs=1)
    assert res.bpm_max == pytest.approx(170, abs=1)


def test_single_odd_window_does_not_widen_the_range():
    """A break at another tempo (one window of eight) is outside the 10-90 % range."""
    parts = [click_track(175, 30, seed=i) for i in range(7)]
    parts.insert(3, click_track(120, 30, seed=9))
    res = tempo.analyse_samples(np.concatenate(parts))
    assert res.bpm == pytest.approx(175, abs=0.5)
    assert res.bpm_min >= 170


def test_noise_and_silence_have_no_tempo_or_key():
    noise = tempo.analyse_samples(np.random.default_rng(3).normal(0, 0.3, R * 60))
    assert noise.bpm is None and noise.bpm_conf == 0 and noise.key is None
    silence = tempo.analyse_samples(np.zeros(R * 40))
    assert silence.bpm is None and silence.key is None


def test_streaming_blocks_give_the_same_result():
    x = (click_track(175, 70) * 12000).astype(np.int16)
    a = tempo.Analyzer()
    for i in range(0, x.size, 4096):
        a.feed(x[i : i + 4096])
    res = a.result()
    assert res.bpm == pytest.approx(175, abs=0.5)
    assert len(res.windows) == 3  # 30 + 30 + 10 s tail (>= 8 s counts)


# --------------------------------------------------------------------------- key


@pytest.mark.parametrize("key", list(PROGRESSIONS))
def test_sine_chord_progressions(key):
    res = tempo.analyse_samples(progression(key))
    assert res.key == key
    assert res.key_conf > 0.3


@pytest.mark.parametrize("key", ["Am", "C"])
def test_key_with_kicks_on_top(key):
    x = progression(key)
    x = x + click_track(175, x.size / R, amp=0.5)[: x.size]
    res = tempo.analyse_samples(x)
    assert res.key == key and res.bpm == pytest.approx(175, abs=0.5)


def test_key_names_and_camelot():
    assert tempo.normalize_key("a#m") == "Bbm"
    assert tempo.normalize_key("Db") == "C#"
    assert tempo.normalize_key("G#m") == "G#m"
    assert tempo.normalize_key("H") is None and tempo.normalize_key("") is None
    assert tempo.camelot("Am") == "8A" and tempo.camelot("C") == "8B"
    assert tempo.camelot("F#m") == "11A" and tempo.camelot("Eb") == "5B"
    assert len({tempo.camelot(k) for k in tempo.KEYS}) == 24


def test_genre_hint_is_weak_and_needs_known_genres():
    names = ["Uptempo", "Hardcore", "Hardstyle", "Unsortiert"]
    assert tempo.genre_hint(200, 0.8, names) == "Uptempo"
    assert tempo.genre_hint(175, 0.8, names) == "Hardcore"
    assert tempo.genre_hint(150, 0.8, names) == "Hardstyle"
    assert tempo.genre_hint(150, 0.1, names) is None  # not confident
    assert tempo.genre_hint(128, 0.9, names) is None  # no hard dance tempo
    assert tempo.genre_hint(150, 0.9, ["Techno"]) is None
    items = [
        {"genre": "Unsortiert", "bpm": 176, "bpm_conf": 0.9},
        {"genre": "Unsortiert", "bpm": 176, "bpm_conf": 0.9, "genre_manual": True},
        {"genre": "Hardstyle", "bpm": 150, "bpm_conf": 0.9},
    ]
    tempo.annotate_genre_hints(items, names)
    assert items[0]["genre_hint"] == "Hardcore"
    assert "genre_hint" not in items[1] and "genre_hint" not in items[2]


# --------------------------------------------------------------------------- DB + tags


@pytest.fixture
def settings(tmp_path):
    s = Settings()
    s.storage.target_dir = str(tmp_path / "music")
    return s


def add(db, settings, vid, *, own=True, ext=".mp3", downloaded_at=None):
    path = settings.target_dir_path() / f"{vid}{ext}"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(b"")
    if ext == ".mp3":
        tagging.ID3().save(path)
    db.upsert_video({"id": vid, "title": f"Set {vid}", "channel_name": "Q", "duration": 3600})
    db.set_status(vid, "done", file_path=str(path))
    if downloaded_at:
        db.execute("UPDATE videos SET downloaded_at=? WHERE id=?", (downloaded_at, vid))
    if own:
        sidecar.write(vid, {"title": f"Set {vid}"})
    return path


def fake(bpm=175.0, key="Am"):
    calls = []

    def analyser(path, cancel=None):
        calls.append(str(path))
        r = tempo.Result(bpm=bpm, bpm_min=bpm - 2, bpm_max=bpm + 3, bpm_conf=0.9)
        r.key, r.key_conf = key, 0.7
        return r

    analyser.calls = calls
    return analyser


def test_process_stores_result_and_writes_tags_into_own_files(db, settings):
    path = add(db, settings, "own00000001")
    res = tempo.process(db, settings, "own00000001", analyser=fake())
    assert res["ok"] and res["bpm"] == 175 and res["key"] == "Am" and res["camelot"] == "8A"
    assert res["tagged"] is True
    assert tagging.read_tempo(path) == ("175", "Am")
    row = tempo.get_row(db, "own00000001")
    assert row["bpm_min"] == 173 and row["bpm_max"] == 178 and row["version"] == tempo.VERSION


def test_imported_files_are_not_tagged_by_default(db, settings):
    path = add(db, settings, "imp00000001", own=False)
    res = tempo.process(db, settings, "imp00000001", analyser=fake())
    assert res["ok"] and res["tagged"] is False and tagging.read_tempo(path) == (None, None)
    assert tempo.pending(db, settings) == []  # nothing left to do (not ours)
    settings.tempo.write_tags = "all"
    assert [x[0] for x in tempo.pending(db, settings)] == ["imp00000001"]
    tempo.process_pending(db, settings, "imp00000001", analyser=fake())
    assert tagging.read_tempo(path) == ("175", "Am")


def test_tags_off_and_file_in_player_is_deferred(db, settings):
    from app.core import analysis

    settings.tempo.write_tags = "off"
    path = add(db, settings, "off00000001")
    assert tempo.process(db, settings, "off00000001", analyser=fake())["tagged"] is False
    assert tagging.read_tempo(path) == (None, None)
    settings.tempo.write_tags = "own"
    analysis.set_in_use("off00000001")
    try:
        res = tempo.process_pending(db, settings, "off00000001", analyser=fake())
        assert res.get("tag_deferred") and tagging.read_tempo(path) == (None, None)
    finally:
        analysis.set_in_use(None)
    res = tempo.process_pending(db, settings, "off00000001", analyser=fake())
    assert res["tagged"] is True and tagging.read_tempo(path) == ("175", "Am")


def test_pass_is_resumable_and_skips_done_items(db, settings):
    for i in range(3):
        add(db, settings, f"res0000000{i}", downloaded_at=f"2026-01-0{i + 1}T00:00:00+00:00")
    cancel = threading.Event()
    an = fake()

    def item_done(r):
        cancel.set()  # stop after the first file

    res = tempo.run_pass(db, lambda: settings, cancel=cancel, item_done=item_done, analyser=an)
    assert res["done"] == 1 and res["cancelled"] is True
    assert an.calls[0].endswith("res00000002.mp3")  # newest download first
    res = tempo.run_pass(db, lambda: settings, analyser=an)
    assert res["total"] == 2 and res["analysed"] == 2 and not res["cancelled"]
    assert tempo.pending(db, settings) == []
    assert tempo.status(db, settings)["analysed"] == 3
    assert (
        len(tempo.run_pass(db, lambda: settings, scope="all", analyser=an)) and len(an.calls) == 6
    )


def test_unreadable_file_is_not_retried_until_downloaded_again(db, settings):
    add(db, settings, "bad00000001")

    def broken(path, cancel=None):
        raise tempo.TempoError("garbage")

    assert tempo.process(db, settings, "bad00000001", analyser=broken)["ok"] is False
    assert tempo.pending(db, settings) == []
    db.execute("UPDATE videos SET downloaded_at='2999-01-01T00:00:00+00:00' WHERE id='bad00000001'")
    assert [x[0] for x in tempo.pending(db, settings)] == ["bad00000001"]


def test_library_items_carry_bpm_key_and_filter(db, settings):
    from app.core import library

    add(db, settings, "lib00000001")
    add(db, settings, "lib00000002")
    tempo.process(db, settings, "lib00000001", analyser=fake(150, "C"))
    items = {i["id"]: i for i in library.list_library(db)}
    assert items["lib00000001"]["bpm"] == 150 and items["lib00000001"]["camelot"] == "8B"
    assert items["lib00000002"]["bpm"] is None and items["lib00000002"]["plays"] == 0
    assert [i["id"] for i in library.list_library(db, {"bpm_min": 140, "bpm_max": 160})] == [
        "lib00000001"
    ]
    assert library.list_library(db, {"bpm_min": 160}) == []
    assert [i["id"] for i in library.list_library(db, {"key": "c"})] == ["lib00000001"]


def test_other_containers_are_not_tagged(tmp_path):
    assert tagging.write_tempo(tmp_path / "x.flac", bpm=170, key="Am") is False


def test_queue_emits_events_and_drop_stops_decoding(db, settings):
    add(db, settings, "que00000001")
    bus = EventBus()
    events = []
    bus.subscribe(lambda t, d: events.append((t, d)))
    q = TempoQueue(db, lambda: settings, bus, analyser=fake())
    q.request("que00000001")
    for _ in range(100):
        if any(t == "tempo_analysed" for t, _ in events):
            break
        threading.Event().wait(0.05)
    ev = next(d for t, d in events if t == "tempo_analysed")
    assert ev["id"] == "que00000001" and ev["bpm"] == 175 and ev["key"] == "Am"
    assert q.start_pass("all")
    for _ in range(100):
        if any(t == "tempo" and d["phase"] == "done" for t, d in events):
            break
        threading.Event().wait(0.05)
    done = next(d for t, d in events if t == "tempo" and d["phase"] == "done")
    assert done["analysed"] == 1 and done["total"] == 1
    q.stop()


# --------------------------------------------------------------------------- review/QA v0.14.0


def test_abrupt_tempo_jump_shows_a_range():
    """QA: a hard 150 -> 200 jump (five windows, then three) reports 150-200, not 150-150."""
    x = np.concatenate([click_track(150, 150), click_track(200, 90, seed=5)])
    res = tempo.analyse_samples(x)
    assert res.bpm == pytest.approx(150, abs=0.5)
    assert res.bpm_min == pytest.approx(150, abs=0.5)
    assert res.bpm_max == pytest.approx(200, abs=1)


@pytest.mark.parametrize("make", ["pad", "pad_noise", "pad_progression"])
def test_beatless_audio_has_no_bpm(make):
    """QA: a held Cm chord (also with hiss) or a chord progression has no beat: no BPM."""
    pad = chord([0, 3, 7], 0, 90)
    x = {
        "pad": pad,
        "pad_noise": pad + np.random.default_rng(7).normal(0, 0.05, pad.size),
        "pad_progression": progression("Am", reps=3),
    }[make]
    res = tempo.analyse_samples(x)
    assert res.bpm is None and res.bpm_min is None and res.bpm_max is None


def test_stored_bpm_is_inside_the_hard_dance_range_or_unknown():
    """QA: a tempo with no octave in 140-230 (120 BPM) is stored as unknown."""
    res = tempo.analyse_samples(click_track(120, 90))
    assert res.bpm is None
    for b in (150, 200):
        r = tempo.analyse_samples(click_track(b, 60))
        assert 140 <= r.bpm_min <= r.bpm <= r.bpm_max <= 230


def _set_tags(path, bpm, key):
    t = tagging.ID3(path)
    t.add(tagging.TBPM(encoding=3, text=[bpm]))
    t.add(tagging.TKEY(encoding=3, text=[key]))
    t.save(path)


def test_mode_all_keeps_existing_tags_of_other_software(db, settings):
    """Review M3: an imported file with TBPM/TKEY from DJ software keeps them in mode «all»;
    missing tags are added."""
    settings.tempo.write_tags = "all"
    path = add(db, settings, "imp00000009", own=False)
    _set_tags(path, "174", "8A")
    tempo.process(db, settings, "imp00000009", analyser=fake(bpm=176.0, key="Am"))
    assert tagging.read_tempo(path) == ("174", "8A")
    bare = add(db, settings, "imp00000010", own=False)
    tempo.process(db, settings, "imp00000010", analyser=fake(bpm=176.0, key="Am"))
    assert tagging.read_tempo(bare) == ("176", "Am")
    own = add(db, settings, "own00000010")
    _set_tags(own, "100", "C")
    tempo.process(db, settings, "own00000010", analyser=fake(bpm=176.0, key="Am"))
    assert tagging.read_tempo(own) == ("176", "Am")  # our own file: our value


def test_missing_estimate_never_removes_a_tag(tmp_path):
    """Review M3: None means «no value», not «delete»."""
    path = tmp_path / "x.mp3"
    tagging.ID3().save(path)
    _set_tags(path, "174", "Am")
    assert tagging.write_tempo(path, bpm=None, key=None) is True
    assert tagging.read_tempo(path) == ("174", "Am")
    assert tagging.write_tempo(path, bpm=180, key=None) is True
    assert tagging.read_tempo(path) == ("180", "Am")


def test_uncertain_key_is_not_tagged(db, settings):
    """Review m10: TKEY follows the same confidence rule as TBPM."""
    path = add(db, settings, "own00000011")

    def analyser(path, cancel=None):
        r = tempo.Result(bpm=176.0, bpm_min=175, bpm_max=177, bpm_conf=0.9)
        r.key, r.key_conf = "Am", 0.05
        return r

    tempo.process(db, settings, "own00000011", analyser=analyser)
    assert tagging.read_tempo(path) == ("176", None)


def test_own_file_check_is_cached(db, settings, monkeypatch):
    """Review m9: status() does not read the sidecar of every imported file again."""
    for i in range(3):
        add(db, settings, f"imp0000002{i}", own=False)
        tempo.process(db, settings, f"imp0000002{i}", analyser=fake())
    reads = []
    orig = sidecar.read
    monkeypatch.setattr(sidecar, "read", lambda vid: reads.append(vid) or orig(vid))
    tempo.status(db, settings)
    first = len(reads)
    tempo.status(db, settings)
    tempo.status(db, settings)
    assert len(reads) == first


def test_watchdog_kills_a_hanging_ffmpeg(tmp_path):
    """Review m8: ffmpeg that never writes and never exits is killed after the timeout."""
    import threading as _t

    class Hung:
        pid = 0
        returncode = None

        def __init__(self, *a, **k):
            self._dead = _t.Event()
            self.stdout = self
            self.stderr = self

        def read(self, n=-1):
            self._dead.wait(10)
            return b""

        def kill(self):
            self.returncode = -9
            self._dead.set()

        def poll(self):
            return self.returncode

        def wait(self, timeout=None):
            return self.returncode

    f = tmp_path / "a.mp3"
    f.write_bytes(b"x")
    with pytest.raises(tempo.TempoError):
        tempo.decode_analyse(f, exe=f, popen=Hung, timeout_s=0.2)
