"""Offline tempo (BPM) and key detection (v0.14.0) for library files.

Principles (docs/decisions.md «BPM and key detection»):
- **Local only.** ffmpeg decodes the file to mono PCM (8 kHz, s16le) on a pipe; no network,
  nothing through the throttle. One file at a time, ffmpeg with `-threads 1` and lowered
  process priority, cancellable between chunks.
- **numpy, nothing heavier.** The analysis is plain numpy (FFT, autocorrelation); numpy is
  imported lazily so the app starts without it (the pass then reports «numpy missing»).
- **Windows.** The audio is cut into windows of `WINDOW_S` seconds. Per window: an onset
  envelope (spectral flux of the log spectrum, 125 frames/s) -> autocorrelation -> a comb
  score over BPM candidates (several beat multiples, fractional lags) -> the best tempo and a
  confidence. The mix tempo is the weighted median of the confident windows, its range the
  10th-90th percentile of the windows near the median or shared by several windows (gradual
  and abrupt tempo changes show; single odd windows - breaks, intros - do not widen it).
  Without a beat (pads, drones: almost no onset flux) or outside the hard dance range or below
  `MIN_STORE_CONF` the tempo is stored as unknown.
- **Hard dance range.** Tempos are folded by octaves into `PREFERRED` (140-230 BPM): a
  half-time or double-time reading becomes the hard dance tempo. A tempo with no octave inside
  the range (e.g. 120 or 260) keeps its strongest raw reading.
- **Key.** A chroma vector (12 pitch classes, 55 Hz - 2 kHz, magnitude summed over the whole
  file) correlated with the Krumhansl-Kessler major/minor profiles (24 keys). Confidence =
  distance of the best correlation to the runner-up.
- **Tags.** TBPM (integer, ID3 convention) and TKEY («Am», «F#») are written with a copy +
  `os.replace` like the ReplayGain tags (`tagging.write_tempo_atomic`), never under the player,
  by default only into files HCLoader downloaded itself (`tempo.write_tags = "own"`).
  A tag is never removed: when a re-analysis gives «unknown» or is too unsure, an older TBPM/TKEY
  stays in the file (also in our own files) and may differ from the DB, which the UI shows.
"""

from __future__ import annotations

import logging
import math
import os
import subprocess
import sys
import threading
from collections.abc import Callable, Iterable, Mapping, Sequence
from dataclasses import dataclass, field
from datetime import datetime
from pathlib import Path
from typing import Any

from . import config, library, sidecar, tagging
from .binaries import _NO_WINDOW, ffmpeg_path
from .db import Database, now_iso
from .i18n import tr

log = logging.getLogger(__name__)

VERSION = 1  # algorithm version: a new version analyses again
RATE = 8000  # Hz of the decoded mono PCM
HOP = 64  # onset frame step -> 125 frames/s
NFFT_ONSET = 256
FRAME_RATE = RATE / HOP
NFFT_CHROMA = 8192  # ~1 Hz bins (semitones at 55 Hz are 3.3 Hz apart)
HOP_CHROMA = 4096
CHROMA_FMIN = 55.0
CHROMA_FMAX = 2000.0
WINDOW_S = 30.0
MIN_WINDOW_S = 8.0  # a shorter tail window is ignored
BPM_LOW, BPM_HIGH = 60.0, 300.0  # search range of the raw tempo
BPM_STEP = 0.25
PREFERRED = (140.0, 230.0)  # hard dance: fold half/double time into this range
MULTIPLES = 8  # beat multiples of the comb score
MIN_KEY_CONTRAST = 0.05  # flatter chroma (noise, drums only) has no key
AGREE = 0.15  # share around the median that still counts as the same set tempo
MIN_WINDOW_CONF = 0.15  # windows below are not counted (breaks, ambient intros)
MIN_STORE_CONF = 0.4  # QA v0.14.0: a weaker mix tempo (pads, noise, no beat) is «unknown»
MIN_TAG_CONF = 0.15  # BPM and key are only written as tags from this confidence on
MIN_FLUX_RATIO = 0.03  # onset flux / spectral level below this = no beat (pads, drones)
CLUSTER = 0.03  # windows within ±3 % count as the same tempo
FFMPEG_TIMEOUT_S = 45 * 60
CHUNK = 64 * 1024
K_LAST_PASS = "tempo.last_pass"
K_SINCE = "tempo.since"
_BELOW_NORMAL = getattr(subprocess, "BELOW_NORMAL_PRIORITY_CLASS", 0)
TAG_MODES = ("off", "own", "all")
TAGGABLE = (".mp3", ".m4a", ".mp4", ".opus")

# Krumhansl-Kessler key profiles (C = index 0)
MAJOR_PROFILE = (6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88)
MINOR_PROFILE = (6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17)
NOTE_NAMES = ("C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B")
MINOR_NAMES = ("C", "C#", "D", "Eb", "E", "F", "F#", "G", "G#", "A", "Bb", "B")
# Camelot wheel: major keys «B», minor keys «A»
_CAMELOT_MAJOR = (8, 3, 10, 5, 12, 7, 2, 9, 4, 11, 6, 1)
_CAMELOT_MINOR = (5, 12, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10)
KEYS = tuple(NOTE_NAMES) + tuple(f"{n}m" for n in MINOR_NAMES)


class TempoError(Exception):
    """User-facing error (translated). `permanent=False`: not the file's fault (ffmpeg or
    numpy missing) - the item is tried again by the next pass."""

    def __init__(self, message: str, *, permanent: bool = True) -> None:
        super().__init__(message)
        self.permanent = permanent


def _np() -> Any:
    try:
        import numpy

        return numpy
    except ImportError as exc:  # old venv before v0.14.0: pip install -r requirements.txt
        raise TempoError(tr("tempo.no_numpy"), permanent=False) from exc


def numpy_available() -> bool:
    try:
        _np()
        return True
    except TempoError:
        return False


# --------------------------------------------------------------------------- keys


def key_name(index: int) -> str:
    """0..11 = C..B major, 12..23 = Cm..Bm."""
    return KEYS[int(index) % 24]


def camelot(key: str | None) -> str | None:
    """«Am» -> «8A», «C» -> «8B»; None for unknown names."""
    k = normalize_key(key)
    if k is None:
        return None
    minor = k.endswith("m")
    root = k[:-1] if minor else k
    root = {"G#": "Ab"}.get(root, root)
    i = NOTE_NAMES.index(root)
    return f"{_CAMELOT_MINOR[i]}A" if minor else f"{_CAMELOT_MAJOR[i]}B"


def normalize_key(key: Any) -> str | None:
    """A key as stored («Am», «F#», «Eb», «G#m»), spelled either way («D#m», «Bbm», «a#»);
    None if it is not a key name."""
    k = str(key or "").strip().replace("\u266f", "#").replace("\u266d", "b")
    if not k:
        return None
    minor = len(k) > 1 and k[-1] == "m"
    root = k[:-1] if minor else k
    if not root or root[0].upper() not in "ABCDEFG" or len(root) > 2:
        return None
    root = root[0].upper() + root[1:]
    if len(root) == 2 and root[1] not in "#b":
        return None
    alias = {"Db": "C#", "D#": "Eb", "Gb": "F#", "G#": "Ab", "A#": "Bb", "Cb": "B", "Fb": "E"}
    alias.update({"E#": "F", "B#": "C"})
    root = alias.get(root, root)
    if root not in NOTE_NAMES:
        return None
    i = NOTE_NAMES.index(root)
    return f"{MINOR_NAMES[i]}m" if minor else NOTE_NAMES[i]


# --------------------------------------------------------------------------- analysis


@dataclass
class WindowTempo:
    start: float
    bpm: float | None
    conf: float


@dataclass
class Result:
    bpm: float | None = None  # median tempo (hard dance range preferred)
    bpm_min: float | None = None
    bpm_max: float | None = None
    bpm_conf: float = 0.0  # 0..1
    key: str | None = None  # «Am», «F#»
    key_conf: float = 0.0  # 0..1
    windows: list[WindowTempo] = field(default_factory=list)
    seconds: float = 0.0


def fold_bpm(bpm: float, preferred: tuple[float, float] = PREFERRED) -> float:
    """Half/double time into the preferred range when an octave of it lies there."""
    lo, hi = preferred
    b = float(bpm)
    for cand in (b, b * 2, b / 2, b * 4, b / 4):
        if lo <= cand <= hi:
            return cand
    return b


def onset_envelope(samples: Any, rate: int = RATE) -> Any:
    """Spectral flux of the log magnitude spectrum, one value per HOP samples, local mean
    removed and half-wave rectified."""
    np = _np()
    x = np.asarray(samples, dtype=np.float32)
    hop = max(1, int(round(rate / FRAME_RATE)))
    n = NFFT_ONSET
    if x.size < n + hop:
        return np.zeros(0, dtype=np.float32)
    frames = 1 + (x.size - n) // hop
    idx = np.arange(n)[None, :] + hop * np.arange(frames)[:, None]
    win = np.hanning(n).astype(np.float32)
    spec = np.abs(np.fft.rfft(x[idx] * win, axis=1))
    logspec = np.log1p(spec * (1000.0 / (np.max(spec) + 1e-9)))
    flux = np.maximum(0.0, np.diff(logspec, axis=0)).sum(axis=1)
    # QA v0.14.0: a stationary sound (pads, held chords) has almost no flux - its tiny
    # frame-to-frame ripple is periodic and must not read as a beat
    level = float(logspec.sum(axis=1).mean())
    if level <= 0 or float(flux.mean()) / level < MIN_FLUX_RATIO:
        return np.zeros(frames, dtype=np.float32)
    flux = np.concatenate(([0.0], flux))
    k = int(FRAME_RATE)  # 1 s moving mean
    if flux.size > k:
        mean = np.convolve(flux, np.ones(k) / k, mode="same")
        flux = np.maximum(0.0, flux - mean)
    return flux.astype(np.float32)


def _acf(env: Any) -> Any:
    np = _np()
    e = env - env.mean()
    n = e.size
    size = 1 << int(math.ceil(math.log2(max(2, 2 * n))))
    f = np.fft.rfft(e, size)
    acf = np.fft.irfft(f * np.conj(f), size)[:n]
    if acf[0] <= 0:
        return None
    return acf / acf[0]


def _interp(acf: Any, lags: Any) -> Any:
    np = _np()
    return np.interp(lags, np.arange(acf.size), acf, left=0.0, right=0.0)


def tempo_of_envelope(env: Any, frame_rate: float = FRAME_RATE) -> tuple[float | None, float]:
    """(bpm in the preferred range or None, confidence 0..1) of one onset envelope."""
    np = _np()
    if env is None or env.size < frame_rate * MIN_WINDOW_S / 2 or not np.any(env > 0):
        return None, 0.0
    smooth = np.convolve(env, np.array([0.25, 0.5, 1.0, 0.5, 0.25]) / 2.5, mode="same")
    acf = _acf(smooth)
    if acf is None:
        return None, 0.0
    bpms = np.arange(BPM_LOW, BPM_HIGH + BPM_STEP / 2, BPM_STEP)
    lag = 60.0 * frame_rate / bpms
    score = np.zeros_like(bpms)
    for k in range(1, MULTIPLES + 1):
        score += _interp(acf, lag * k) / k**0.5
    # the off-beat between two beats must be weaker than the beat (a comb at half the true
    # period - double time - would sit on off-beats and beats alike)
    score -= 0.5 * np.maximum(0.0, _interp(acf, lag * 0.5))
    best = int(np.argmax(score))
    if score[best] <= 0:
        return None, 0.0
    raw = float(bpms[best])
    if 0 < best < bpms.size - 1:  # parabolic refinement
        a, b, c = score[best - 1], score[best], score[best + 1]
        d = a - 2 * b + c
        if d < 0:
            raw += float(0.5 * (a - c) / d) * BPM_STEP
    # octave choice inside the preferred range: the strongest octave reading that lies there
    lo, hi = PREFERRED
    cands = [raw * m for m in (0.25, 0.5, 1.0, 2.0, 4.0) if lo <= raw * m <= hi]
    if cands:

        def sc(b: float) -> float:
            return float(np.interp(b, bpms, score))

        bpm = max(cands, key=sc) if len(cands) > 1 else cands[0]
    else:
        bpm = raw
    spread = float(np.median(score)) if score.size else 0.0
    peak = float(score[best])
    conf = max(0.0, min(1.0, (peak - spread) / (abs(peak) + 1e-9)))
    # a periodic envelope has a tall autocorrelation at the beat: weight by it
    beat = float(_interp(acf, np.array([60.0 * frame_rate / raw]))[0])
    conf *= max(0.0, min(1.0, beat * 1.5))
    return bpm, round(conf, 3)


def chroma(samples: Any, rate: int = RATE) -> Any:
    """12-bin pitch class energy (C..B) of a signal."""
    np = _np()
    x = np.asarray(samples, dtype=np.float32)
    n = NFFT_CHROMA
    out = np.zeros(12, dtype=np.float64)
    if x.size < n:
        if x.size < n // 4:
            return out
        x = np.pad(x, (0, n - x.size))
    frames = 1 + (x.size - n) // HOP_CHROMA
    freqs = np.fft.rfftfreq(n, 1.0 / rate)
    band = (freqs >= CHROMA_FMIN) & (freqs <= CHROMA_FMAX)
    pc = (np.round(12 * np.log2(freqs[band] / 440.0)).astype(int) + 9) % 12
    per_class = np.bincount(pc, minlength=12).astype(np.float64)  # white noise -> flat
    win = np.hanning(n).astype(np.float32)
    for i in range(frames):
        seg = x[i * HOP_CHROMA : i * HOP_CHROMA + n]
        mag = np.abs(np.fft.rfft(seg * win))[band]
        mag = np.sqrt(mag)  # compress: the kick's fundamental must not drown everything
        out += np.bincount(pc, weights=mag, minlength=12)
    return out / np.maximum(per_class, 1.0)


def key_of_chroma(c: Sequence[float]) -> tuple[str | None, float]:
    """(key name, confidence 0..1) from a chroma vector (Krumhansl-Kessler)."""
    np = _np()
    v = np.asarray(c, dtype=np.float64)
    if v.size != 12 or not np.any(v > 0):
        return None, 0.0
    # contrast between the pitch classes: noise (or drums only) is flat -> no key
    contrast = float((v.max() - v.min()) / (v.mean() + 1e-12))
    v = v - v.mean()
    if not np.any(v):
        return None, 0.0
    scores = []
    for prof in (MAJOR_PROFILE, MINOR_PROFILE):
        p = np.asarray(prof) - np.mean(prof)
        for i in range(12):
            scores.append(float(np.corrcoef(v, np.roll(p, i))[0, 1]))
    order = sorted(range(24), key=lambda i: -scores[i])
    best, second = scores[order[0]], scores[order[1]]
    if not math.isfinite(best) or best <= 0:
        return None, 0.0
    conf = min(1.0, best) * min(1.0, (best - second) / 0.1) * min(1.0, contrast / 0.3)
    if contrast < MIN_KEY_CONTRAST:
        return None, 0.0
    return key_name(order[0]), round(max(0.0, conf), 3)


def _weighted_median(values: list[float], weights: list[float]) -> float:
    pairs = sorted(zip(values, weights, strict=True))
    total = sum(w for _, w in pairs)
    acc = 0.0
    for v, w in pairs:
        acc += w
        if acc >= total / 2:
            return v
    return pairs[-1][0]


def _percentile(sorted_vals: list[float], q: float) -> float:
    if len(sorted_vals) == 1:
        return sorted_vals[0]
    pos = q * (len(sorted_vals) - 1)
    lo = int(math.floor(pos))
    hi = min(lo + 1, len(sorted_vals) - 1)
    return sorted_vals[lo] + (sorted_vals[hi] - sorted_vals[lo]) * (pos - lo)


class Analyzer:
    """Feed PCM blocks (int16 or float arrays) in order; `result()` at the end."""

    def __init__(self, rate: int = RATE, window_s: float = WINDOW_S) -> None:
        self.np = _np()
        self.rate = rate
        self.window = int(window_s * rate)
        self._buf: list[Any] = []
        self._len = 0
        self._pos = 0  # samples analysed so far
        self.windows: list[WindowTempo] = []
        self._chroma = self.np.zeros(12)

    def feed(self, block: Any) -> None:
        np = self.np
        a = np.asarray(block)
        if a.dtype != np.float32:
            a = a.astype(np.float32) / 32768.0 if a.dtype.kind == "i" else a.astype(np.float32)
        if not a.size:
            return
        self._buf.append(a)
        self._len += a.size
        while self._len >= self.window:
            joined = np.concatenate(self._buf)
            self._window(joined[: self.window])
            rest = joined[self.window :]
            self._buf = [rest] if rest.size else []
            self._len = rest.size

    def _window(self, x: Any) -> None:
        start = self._pos / self.rate
        self._pos += x.size
        rms = float(self.np.sqrt(self.np.mean(x * x))) if x.size else 0.0
        if rms < 1e-4:  # silence
            self.windows.append(WindowTempo(start, None, 0.0))
            return
        bpm, conf = tempo_of_envelope(onset_envelope(x, self.rate), self.rate / HOP)
        self.windows.append(WindowTempo(start, bpm, conf))
        self._chroma += chroma(x, self.rate)

    def result(self) -> Result:
        np = self.np
        if self._len >= MIN_WINDOW_S * self.rate:
            self._window(np.concatenate(self._buf))
        else:
            self._pos += self._len
        self._buf, self._len = [], 0
        res = Result(windows=self.windows, seconds=round(self._pos / self.rate, 1))
        good = [w for w in self.windows if w.bpm and w.conf >= MIN_WINDOW_CONF]
        if good:
            med = _weighted_median([w.bpm for w in good], [w.conf for w in good])
            # QA v0.14.0: the range comes from the windowed estimates. A window counts when it
            # is near the median (±AGREE: gradual tempo changes) or when enough other windows
            # share its tempo (an abrupt 150 -> 200 jump); single odd windows (breaks, octave
            # errors) still do not widen the range.
            need = max(2, math.ceil(0.2 * len(good)))

            def supported(w: WindowTempo) -> bool:
                same = sum(1 for o in good if abs(o.bpm - w.bpm) <= w.bpm * CLUSTER)
                return abs(w.bpm - med) <= med * AGREE or same >= need

            agree = [w for w in good if supported(w)]
            vals = sorted(w.bpm for w in agree) or [med]
            share = len(agree) / max(1, len([w for w in self.windows if w.bpm is not None]))
            mean_conf = sum(w.conf for w in agree) / max(1, len(agree))
            conf = round(max(0.0, min(1.0, mean_conf * (0.4 + 0.6 * share))), 3)
            lo, hi = PREFERRED
            # QA v0.14.0: no beat (pads, noise) or a tempo outside the hard dance range is
            # stored as unknown instead of a misleading number
            if conf >= MIN_STORE_CONF and lo <= med <= hi:
                res.bpm = round(med, 1)
                res.bpm_min = round(max(lo, _percentile(vals, 0.1)), 1)
                res.bpm_max = round(min(hi, _percentile(vals, 0.9)), 1)
                res.bpm_conf = conf
        key, kconf = key_of_chroma(self._chroma)
        res.key, res.key_conf = key, kconf
        return res


def analyse_samples(samples: Any, rate: int = RATE, window_s: float = WINDOW_S) -> Result:
    """Whole signal at once (tests, short files)."""
    a = Analyzer(rate, window_s)
    a.feed(samples)
    return a.result()


# --------------------------------------------------------------------------- ffmpeg


def build_command(exe: Path | str, path: Path | str) -> list[str]:
    return [
        str(exe),
        *("-hide_banner", "-nostdin", "-nostats", "-v", "error", "-threads", "1"),
        *("-i", str(path), "-map", "0:a:0", "-vn", "-sn", "-dn"),
        *("-ac", "1", "-ar", str(RATE), "-f", "s16le", "-"),
    ]


def decode_analyse(
    path: Path,
    *,
    cancel: threading.Event | None = None,
    exe: Path | str | None = None,
    popen: Callable[..., Any] = subprocess.Popen,
    timeout_s: float = FFMPEG_TIMEOUT_S,
) -> Result | None:
    """Decode the whole file with ffmpeg and analyse it while it streams. None = cancelled.
    A watchdog kills ffmpeg after `timeout_s` even if it hangs without output."""
    np = _np()
    exe = exe or ffmpeg_path()
    if not Path(exe).exists() and popen is subprocess.Popen:
        raise TempoError(tr("analysis.no_ffmpeg"), permanent=False)
    try:
        proc = popen(
            build_command(exe, path),
            stdin=subprocess.DEVNULL,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            creationflags=_NO_WINDOW | _BELOW_NORMAL,
        )
    except OSError as exc:
        raise TempoError(tr("analysis.ffmpeg_failed", error=exc)) from exc
    if sys.platform != "win32" and hasattr(os, "setpriority"):
        try:
            os.setpriority(os.PRIO_PROCESS, proc.pid, 10)
        except (OSError, AttributeError):
            pass
    err_chunks: list[bytes] = []

    def drain() -> None:
        try:
            for chunk in iter(lambda: proc.stderr.read(4096), b""):
                if len(err_chunks) < 64:
                    err_chunks.append(chunk)
        except (OSError, ValueError):
            pass

    t = threading.Thread(target=drain, name="hcloader-tempo-err", daemon=True)
    t.start()
    analyzer = Analyzer()
    rest = b""
    cancelled = False
    timed_out = threading.Event()

    def watchdog() -> None:  # review m8: a hung ffmpeg would block read() forever
        timed_out.set()
        try:
            proc.kill()
        except OSError:
            pass

    timer = threading.Timer(timeout_s, watchdog)
    timer.daemon = True
    timer.start()
    try:
        while True:
            if cancel is not None and cancel.is_set():
                cancelled = True
                break
            data = proc.stdout.read(CHUNK)
            if timed_out.is_set():
                raise TempoError(tr("analysis.ffmpeg_failed", error="timeout"))
            if not data:
                break
            data = rest + data
            cut = len(data) // 2 * 2
            rest = data[cut:]
            block = np.frombuffer(data[:cut], dtype="<i2")
            analyzer.feed(block)
    finally:
        timer.cancel()
        if cancelled or proc.poll() is None:
            try:
                if cancelled:
                    proc.kill()
                proc.wait(timeout=30)
            except Exception:
                try:
                    proc.kill()
                except OSError:
                    pass
        t.join(2)
    if cancelled:
        return None
    if timed_out.is_set():
        raise TempoError(tr("analysis.ffmpeg_failed", error="timeout"))
    if proc.returncode not in (0, None):
        text = b"".join(err_chunks).decode("utf-8", "replace").strip().splitlines()
        msg = tr("analysis.ffmpeg_failed", error=(text[-1] if text else proc.returncode))
        raise TempoError(msg, permanent=Path(path).is_file())
    return analyzer.result()


# --------------------------------------------------------------------------- file in use


def _in_use(video_id: str) -> bool:
    from . import analysis  # the player's file (shared with the ReplayGain tag write)

    return analysis.in_use(video_id)


# --------------------------------------------------------------------------- DB


def get_row(db: Database, video_id: str) -> dict[str, Any] | None:
    return db.query_one("SELECT * FROM audio_tempo WHERE video_id = ?", (video_id,))


def tempo_map(db: Database) -> dict[str, dict[str, Any]]:
    """{video_id: {bpm, bpm_min, bpm_max, bpm_conf, key, key_conf}} of analysed items."""
    rows = db.query(
        "SELECT video_id, bpm, bpm_min, bpm_max, bpm_conf, key, key_conf FROM audio_tempo "
        "WHERE analysed IS NOT NULL AND (bpm IS NOT NULL OR key IS NOT NULL)"
    )
    return {r["video_id"]: r for r in rows}


def view(r: Mapping[str, Any] | None) -> dict[str, Any]:
    """Fields a library item carries (null when not analysed)."""
    r = r or {}
    bpm = r.get("bpm")
    key = r.get("key")
    return {
        "bpm": round(bpm, 1) if bpm else None,
        "bpm_min": r.get("bpm_min"),
        "bpm_max": r.get("bpm_max"),
        "bpm_conf": r.get("bpm_conf"),
        "key": key or None,
        "camelot": camelot(key),
        "key_conf": r.get("key_conf"),
    }


def _store(db: Database, video_id: str, **fields: Any) -> None:
    cols = list(fields)
    db.execute(
        f"INSERT INTO audio_tempo(video_id, {', '.join(cols)}) "
        f"VALUES (?, {', '.join('?' for _ in cols)}) "
        f"ON CONFLICT(video_id) DO UPDATE SET {', '.join(f'{c} = excluded.{c}' for c in cols)}",
        (video_id, *fields.values()),
    )


def forget(db: Database, video_id: str) -> None:
    db.execute("DELETE FROM audio_tempo WHERE video_id = ?", (video_id,))
    _forget_own(video_id)


def _iso_ts(value: Any) -> float | None:
    if not value:
        return None
    try:
        return datetime.fromisoformat(str(value)).timestamp()
    except ValueError:
        return None


_OWN_CACHE: dict[tuple[str, str], bool] = {}
_OWN_LOCK = threading.Lock()


def own_file(video_id: str, file_path: str | None = None) -> bool:
    """A file HCLoader downloaded itself: it has a metadata sidecar (written after every
    download, never by the import). Review m9: cached per (id, path) - `status()` and the
    catch-up check would otherwise read thousands of sidecars; `forget`/a new analysis clear it."""
    key = (video_id, str(file_path or ""))
    with _OWN_LOCK:
        if key in _OWN_CACHE:
            return _OWN_CACHE[key]
    try:
        own = sidecar.read(video_id) is not None
    except (ValueError, OSError):
        own = False
    with _OWN_LOCK:
        if len(_OWN_CACHE) > 50000:
            _OWN_CACHE.clear()
        _OWN_CACHE[key] = own
    return own


def _forget_own(video_id: str) -> None:
    with _OWN_LOCK:
        for k in [k for k in _OWN_CACHE if k[0] == video_id]:
            del _OWN_CACHE[k]


def may_tag(settings: config.Settings, video_id: str, file_path: str | None) -> bool:
    mode = settings.tempo.write_tags
    if mode == "off" or Path(str(file_path or "")).suffix.lower() not in TAGGABLE:
        return False
    return mode == "all" or own_file(video_id, file_path)


def needs(row: Mapping[str, Any], settings: config.Settings, *, scope: str = "new") -> dict:
    """{analyse, tags} of one item. row = videos joined with audio_tempo."""
    if scope == "all":
        return {"analyse": True, "tags": True}
    analysed = _iso_ts(row.get("analysed"))
    downloaded = _iso_ts(row.get("downloaded_at"))
    stale = (
        analysed is None
        or row.get("version") != VERSION
        or (downloaded is not None and downloaded > analysed)
    )
    if not stale and row.get("error") and row.get("bpm") is None and row.get("key") is None:
        return {"analyse": False, "tags": False}  # unreadable: not again until re-download
    found = row.get("bpm") is not None or row.get("key") is not None
    tags = bool(
        not stale
        and found
        and not row.get("tagged")
        and settings.tempo.write_tags != "off"
        and Path(str(row.get("file_path") or "")).suffix.lower() in TAGGABLE
    )
    return {"analyse": stale, "tags": tags}


def _rows(db: Database) -> list[dict[str, Any]]:
    return db.query(
        "SELECT v.id, v.file_path, v.downloaded_at, t.bpm, t.key, t.tagged, t.analysed, "
        "t.version, t.error FROM videos v LEFT JOIN audio_tempo t ON t.video_id = v.id "
        "WHERE v.status = 'done' AND v.file_path IS NOT NULL ORDER BY v.downloaded_at DESC, v.id"
    )


def pending(
    db: Database, settings: config.Settings, *, scope: str = "new"
) -> list[tuple[str, dict[str, bool]]]:
    out = []
    for r in _rows(db):
        n = needs(r, settings, scope=scope)
        if n["analyse"] or (n["tags"] and may_tag(settings, r["id"], r.get("file_path"))):
            out.append((r["id"], n))
    return out


def since_pending(db: Database, settings: config.Settings) -> list[str]:
    """Downloads since the first start with v0.14.0 (e.g. by the headless run) that were never
    analysed: the GUI queues them after the start. Older items are left to the catch-up pass."""
    since = db.get_state(K_SINCE)
    if not since:
        db.set_state(K_SINCE, now_iso())
        return []
    t0 = _iso_ts(since) or 0
    return [
        r["id"]
        for r in _rows(db)
        if r.get("analysed") is None
        and (_iso_ts(r.get("downloaded_at")) or 0) >= t0
        and needs(r, settings)["analyse"]
    ]


def status(db: Database, settings: config.Settings) -> dict[str, Any]:
    rows = _rows(db)
    return {
        "total": len(rows),
        "analysed": sum(1 for r in rows if r.get("bpm") is not None or r.get("key") is not None),
        "tagged": sum(1 for r in rows if r.get("tagged")),
        "failed": sum(1 for r in rows if r.get("error")),
        "pending": len(pending(db, settings)),
        "last_pass": db.get_state(K_LAST_PASS),
        "ffmpeg": ffmpeg_path().exists(),
        "numpy": numpy_available(),
    }


# --------------------------------------------------------------------------- one item


def process(
    db: Database,
    settings: config.Settings,
    video_id: str,
    *,
    analyse: bool = True,
    cancel: threading.Event | None = None,
    analyser: Callable[..., Result | None] = decode_analyse,
) -> dict[str, Any]:
    """Analyse one library item (and write the tags if allowed).
    -> {ok, id, bpm?, key?, tagged, cancelled?, error?}"""
    row = db.get_video(video_id)
    if not row or row.get("status") != "done" or not row.get("file_path"):
        return {"ok": False, "id": video_id, "error": tr("library.not_in_library")}
    path = Path(row["file_path"])
    out: dict[str, Any] = {"ok": True, "id": video_id, "tagged": False}
    if analyse:
        _forget_own(video_id)  # a fresh download may have brought a sidecar
        try:
            if not path.is_file():
                raise TempoError(tr("player.file_missing"), permanent=False)
            res = analyser(path, cancel=cancel)
        except TempoError as exc:
            if exc.permanent:
                _store(db, video_id, error=str(exc)[:500], analysed=now_iso(), version=VERSION)
            return {"ok": False, "id": video_id, "error": str(exc)}
        if res is None:
            return {"ok": True, "id": video_id, "cancelled": True}
        _store(
            db,
            video_id,
            bpm=res.bpm,
            bpm_min=res.bpm_min,
            bpm_max=res.bpm_max,
            bpm_conf=res.bpm_conf,
            key=res.key,
            key_conf=res.key_conf,
            version=VERSION,
            tagged=0,
            analysed=now_iso(),
            error=None,
        )
    cur = get_row(db, video_id) or {}
    out.update(view(cur))
    if (cur.get("bpm") or cur.get("key")) and not cur.get("tagged"):
        if may_tag(settings, video_id, row.get("file_path")):
            state = _write_tags(db, video_id, cur)
            out["tagged"] = state is True
            if state == "deferred":
                out["tag_deferred"] = True
    else:
        out["tagged"] = bool(cur.get("tagged"))
    return out


def _write_tags(db: Database, video_id: str, cur: Mapping[str, Any]) -> bool | str:
    """TBPM/TKEY under the library file lock (path re-read inside); "deferred" while the file
    is in the player or held open by another program."""
    with library.FS_LOCK:
        if _in_use(video_id):
            return "deferred"
        row = db.get_video(video_id)
        path = Path(row["file_path"]) if row and row.get("file_path") else None
        if path is None or path.suffix.lower() not in TAGGABLE:
            return False
        bpm = cur.get("bpm") if (cur.get("bpm_conf") or 0) >= MIN_TAG_CONF else None
        key = cur.get("key") if (cur.get("key_conf") or 0) >= MIN_TAG_CONF else None  # m10
        # review M3: files of others (imports, mode «all») only get missing tags; values from
        # DJ software stay. A missing estimate (None) never removes a tag.
        overwrite = own_file(video_id, str(path))
        try:
            ok = tagging.write_tempo_atomic(path, bpm=bpm, key=key, overwrite=overwrite)
        except tagging.FileBusyError:
            log.info(tr("analysis.tag_deferred", path=path.name))
            return "deferred"
        except Exception as exc:
            log.warning(tr("analysis.tag_failed", path=path.name, error=exc))
            _store(db, video_id, tagged=0)
            return False
    if ok:
        _store(db, video_id, tagged=1)
    return ok


def process_pending(
    db: Database,
    settings: config.Settings,
    video_id: str,
    *,
    cancel: threading.Event | None = None,
    analyser: Callable[..., Result | None] = decode_analyse,
) -> dict[str, Any]:
    rows = [r for r in _rows(db) if r["id"] == video_id]
    if not rows:
        return {"ok": False, "id": video_id, "error": tr("library.not_in_library")}
    n = needs(rows[0], settings)
    if not n["analyse"] and not n["tags"]:
        return {"ok": True, "id": video_id, "skipped": True}
    return process(db, settings, video_id, analyse=n["analyse"], cancel=cancel, analyser=analyser)


def run_pass(
    db: Database,
    settings_provider: Callable[[], config.Settings],
    *,
    scope: str = "new",
    progress: Callable[[dict[str, Any]], None] | None = None,
    cancel: threading.Event | None = None,
    between: Callable[[], None] | None = None,
    item_done: Callable[[dict[str, Any]], None] | None = None,
    analyser: Callable[..., Result | None] = decode_analyse,
    ids: Iterable[str] | None = None,
) -> dict[str, Any]:
    """Analyse the library one file at a time, newest download first. Resumable: an item that
    is done keeps its result, a cancelled one is analysed again next time."""
    settings = settings_provider()
    todo = pending(db, settings, scope=scope)
    if ids is not None:
        wanted = set(ids)
        todo = [x for x in todo if x[0] in wanted]
    total = len(todo)
    res = {"ok": True, "total": total, "done": 0, "analysed": 0, "failed": 0, "cancelled": False}
    if total and analyser is decode_analyse:
        if not ffmpeg_path().exists():
            return {**res, "ok": False, "error": tr("analysis.no_ffmpeg")}
        if not numpy_available():
            return {**res, "ok": False, "error": tr("tempo.no_numpy")}
    for i, (vid, n) in enumerate(todo, 1):
        if between is not None:
            between()
        if cancel is not None and cancel.is_set():
            res["cancelled"] = True
            break
        try:
            r = process(
                db, settings_provider(), vid, analyse=n["analyse"], cancel=cancel, analyser=analyser
            )
        except Exception as exc:
            log.warning("Tempo analysis failed: %s", vid, exc_info=True)
            r = {"ok": False, "id": vid, "error": str(exc)}
        if r.get("cancelled"):
            res["cancelled"] = True
            break
        res["done"] = i
        res["analysed" if r.get("ok") else "failed"] += 1
        if item_done is not None:
            item_done(r)
        if progress is not None:
            progress({k: res[k] for k in ("done", "total", "analysed", "failed")})
    if not res["cancelled"]:
        db.set_state(K_LAST_PASS, now_iso())
    return res


# --------------------------------------------------------------------------- genre hint


def genre_hint(bpm: float | None, conf: float | None, genre_names: Iterable[str]) -> str | None:
    """Weak hint for an unsorted set (docs/decisions.md): ≥ 190 BPM -> Uptempo, 160-190 ->
    Hardcore, 140-160 -> Hardstyle - only if such a genre exists in the settings and the tempo
    is confident. Never applied automatically."""
    if not bpm or (conf or 0) < 0.3:
        return None
    names = {n.casefold(): n for n in genre_names}
    want = "uptempo" if bpm >= 190 else "hardcore" if bpm >= 160 else "hardstyle"
    if bpm < 140 or bpm > 260:
        return None
    return names.get(want)


def annotate_genre_hints(items: list[dict[str, Any]], genre_names: Iterable[str]) -> None:
    """Library items of «Unsorted» (not set by hand) get `genre_hint` (or nothing)."""
    names = list(genre_names)
    for it in items:
        if it.get("genre") == config.UNSORTED and not it.get("genre_manual") and it.get("bpm"):
            hint = genre_hint(it["bpm"], it.get("bpm_conf"), names)
            if hint:
                it["genre_hint"] = hint
