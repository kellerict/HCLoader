"""Landmark audio fingerprint for recognising tracks inside a DJ mix (v0.16.0).

Pure numpy, no I/O (docs/decisions.md «Recognise tracks in a mix»). The classic
constellation idea (Wang 2003, «Shazam»), tuned for DJ mixes:

- **Peaks.** Mono PCM at `RATE` Hz -> STFT (Hann, `NFFT`, hop `HOP` = 32 ms) -> log
  magnitude between `F_MIN` and `F_MAX`. A bin is a peak if it is the maximum of its
  neighbourhood (+-`NB_F` bins, +-`NB_T` frames) and clearly above the frame mean; per
  `BLOCK_S` block only the strongest `PEAKS_PER_BLOCK` survive (even density, independent of
  loudness). Each peak keeps a *continuous* frequency on a logarithmic scale
  (`LOG_STEPS` per octave, parabolic interpolation between FFT bins).
- **Hashes.** Every peak is paired with the next `FANOUT` peaks within `MAX_DT` frames; a pair
  becomes a 20-bit hash of (log frequency of the anchor, log-frequency difference, time
  difference). The time of the anchor goes with it.
- **Tempo/pitch.** DJs play tracks faster or slower (pitch fader, typically up to +-8 %).
  Without key lock this resamples the audio: every frequency is multiplied and every time is
  divided by the same factor `r` - on a log scale a constant shift. With key lock only the
  time changes. The *query* (a window of the mix) is hashed in several variants that undo a
  factor from `variants()` (times scaled by `r`, log frequencies shifted by `-log2(r)`); the
  stored track hashes stay as they are. The log scale makes a pitch shift a plain offset,
  so the residual error of the nearest variant is below a quarter of a frequency step.
- **Match.** For the hashes a window shares with the index, the offset `track time - query
  time` piles up in one bin for the right track and variant. Score = hits in the best bin
  (+ its neighbour); a window counts when it is well ahead of the second-best track.
- **Segments.** Consecutive windows of the same track whose implied start in the mix agrees
  are merged into a time range; overlaps (crossfades) are split in the middle.

Everything works on numpy arrays; tests use synthetic signals (no ffmpeg).
"""

from __future__ import annotations

import math
from collections.abc import Iterable, Sequence
from dataclasses import dataclass, field
from typing import Any

VERSION = 2  # algorithm/hash format: a new version re-indexes (2: chunked STFT, sliding density)
RATE = 8000  # Hz of the decoded mono PCM
NFFT = 1024  # 128 ms frames, 7.8 Hz bins
HOP = 256  # 32 ms
FRAME_S = HOP / RATE
F_MIN = 110.0  # Hz; below: kick and sub bass (too few distinct peaks)
F_MAX = 3400.0
LOG_STEPS = 24  # log-frequency steps per octave (2.9 % each)
N_LOG = int(math.ceil(LOG_STEPS * math.log2(F_MAX / F_MIN))) + 1  # 120 -> 7 bits
NB_F = 10  # neighbourhood for a peak (FFT bins either side)
NB_T = 4  # neighbourhood for a peak (frames either side)
PEAK_DB = 6.0  # a peak must be this much above the frame mean (dB)
BLOCK_S = 0.5
PEAKS_PER_BLOCK = 4  # within any 0.5 s -> about 8 peaks per second
CHUNK_FRAMES = 1875  # STFT chunk: 60 s of frames (bounded memory)
FANOUT = 3
MAX_DT = 40  # pair a peak with later peaks up to ~1.3 s
MAX_DF = 63  # log steps (about 2.6 octaves)
OFFSET_BIN = 2  # frames per offset histogram bin
MAX_FANIN = 400  # index entries per hash above this say nothing (skipped)
WINDOW_S = 15.0  # mix scan window
HOP_S = 10.0  # mix scan step
MIN_HITS = 10  # aligned hits a window needs
MIN_RATIO = 1.8  # best track must have this many times the hits of the second best
PITCH_STEP = 0.015  # variant spacing (1.5 %): residual error <= 0.75 %


# --------------------------------------------------------------------------- helpers


def _np() -> Any:
    import numpy  # lazy: the app starts without numpy (the feature then reports it)

    return numpy


def variants(pitch_pct: float, *, key_lock: bool = True) -> list[tuple[float, bool]]:
    """Speed factors to try for a query window: [(r, pitch)], r = mix speed / original speed;
    `pitch` True = resampled (pitch and tempo change together), False = key lock (time only).
    r = 1.0 comes first. 0 % = exact speed only."""
    pct = max(0.0, min(float(pitch_pct or 0), 12.0)) / 100.0
    out: list[tuple[float, bool]] = [(1.0, True)]
    if pct <= 0:
        return out
    n = int(math.floor(pct / PITCH_STEP + 1e-9))
    steps = [k * PITCH_STEP for k in range(1, n + 1)]
    if not steps or steps[-1] < pct - 1e-9:
        steps.append(pct)  # the end of the range itself (the pitch fader's ±8 % mark)
    for s in steps:
        for r in (1.0 + s, 1.0 - s):
            out.append((r, True))
            if key_lock:
                out.append((r, False))
    return out


# --------------------------------------------------------------------------- peaks


def _sliding_max(a: Any, radius: int, axis: int) -> Any:
    np = _np()
    out = a.copy()
    n = a.shape[axis]
    for k in range(1, radius + 1):
        if k >= n:
            break
        src_hi = [slice(None)] * a.ndim
        dst_lo = [slice(None)] * a.ndim
        src_hi[axis] = slice(k, None)
        dst_lo[axis] = slice(None, n - k)
        np.maximum(out[tuple(dst_lo)], a[tuple(src_hi)], out=out[tuple(dst_lo)])
        src_lo = [slice(None)] * a.ndim
        dst_hi = [slice(None)] * a.ndim
        src_lo[axis] = slice(None, n - k)
        dst_hi[axis] = slice(k, None)
        np.maximum(out[tuple(dst_hi)], a[tuple(src_lo)], out=out[tuple(dst_hi)])
    return out


_BIN_LO = int(math.floor(F_MIN * NFFT / RATE))
_BIN_HI = int(math.ceil(F_MAX * NFFT / RATE)) + 1


def peaks(samples: Any, rate: int = RATE, *, chunk_frames: int = CHUNK_FRAMES) -> Any:
    """Spectral peaks of a mono signal -> float array (N, 2): [frame, log frequency], sorted
    by frame then frequency. Log frequency = LOG_STEPS * log2(f / F_MIN).
    The STFT runs in chunks of `chunk_frames` frames (with `NB_T` frames overlap), so the peak
    memory stays bounded for a 30-minute track or a long mix (review M1)."""
    np = _np()
    x = np.asarray(samples, dtype=np.float32)
    if rate != RATE:
        raise ValueError("rate")
    if x.ndim != 1 or len(x) < NFFT:
        return np.zeros((0, 2), dtype=np.float64)
    peak = float(np.max(np.abs(x))) if len(x) else 0.0
    if peak <= 0:
        return np.zeros((0, 2), dtype=np.float64)
    n_frames = 1 + (len(x) - NFFT) // HOP
    frames = np.lib.stride_tricks.sliding_window_view(x, NFFT)[::HOP]  # a view, no copy
    win = np.hanning(NFFT).astype(np.float32)
    chunk = max(4 * NB_T + 1, int(chunk_frames))
    parts_t, parts_f, parts_s = [], [], []
    for a in range(0, n_frames, chunk):
        b = min(n_frames, a + chunk)
        lo, hi = max(0, a - NB_T), min(n_frames, b + NB_T)
        spec = np.abs(np.fft.rfft(frames[lo:hi] * win, axis=1))[:, _BIN_LO:_BIN_HI]
        db = (20.0 * np.log10(spec + 1e-6 * peak)).astype(np.float32)
        del spec
        loc = _sliding_max(_sliding_max(db, NB_F, 1), NB_T, 0)
        mean = db.mean(axis=1, keepdims=True)
        cand = (db >= loc) & (db > mean + PEAK_DB)
        del loc
        cand[:, 0] = False
        cand[:, -1] = False
        cand[: a - lo] = False  # overlap frames belong to the neighbouring chunk
        cand[b - lo :] = False
        t_idx, f_idx = np.nonzero(cand)
        if not len(t_idx):
            continue
        # parabolic interpolation between FFT bins
        p_a, p_b, p_c = db[t_idx, f_idx - 1], db[t_idx, f_idx], db[t_idx, f_idx + 1]
        den = p_a - 2 * p_b + p_c
        delta = np.where(np.abs(den) > 1e-9, 0.5 * (p_a - p_c) / np.where(den == 0, 1, den), 0.0)
        delta = np.clip(delta, -0.5, 0.5)
        hz = (f_idx + _BIN_LO + delta) * RATE / NFFT
        parts_t.append(t_idx + lo)
        parts_f.append(LOG_STEPS * np.log2(np.maximum(hz, 1.0) / F_MIN))
        parts_s.append(p_b - mean[t_idx, 0])
    if not parts_t:
        return np.zeros((0, 2), dtype=np.float64)
    t_all = np.concatenate(parts_t)
    f_all = np.concatenate(parts_f)
    s_all = np.concatenate(parts_s).astype(np.float64)
    keep = _densest(t_all, s_all)
    t_k, logf = t_all[keep], f_all[keep]
    out = np.stack([t_k.astype(np.float64), logf.astype(np.float64)], axis=1)
    out = out[(logf >= 0) & (logf < N_LOG)]
    return out[np.lexsort((out[:, 1], out[:, 0]))]


def _densest(t: Any, strength: Any) -> Any:
    """Indices of the peaks kept for density: a peak stays if fewer than `PEAKS_PER_BLOCK`
    stronger peaks lie within ±BLOCK_S/2 around it. A sliding neighbourhood instead of fixed
    blocks: the query (window start) and the index (track start) select the same peaks
    (review m7)."""
    np = _np()
    order = np.argsort(t, kind="stable")
    ts, ss = t[order], strength[order]
    half = max(1, int(round(BLOCK_S / FRAME_S / 2)))
    lo = np.searchsorted(ts, ts - half, side="left")
    hi = np.searchsorted(ts, ts + half, side="right")
    width = int((hi - lo).max()) if len(ts) else 0
    n = len(ts)
    idx = np.arange(n)
    stronger = np.zeros(n, dtype=np.int64)
    for k in range(-width, width + 1):
        if k == 0:
            continue
        j = idx + k
        ok = (j >= lo) & (j < hi)
        jj = np.clip(j, 0, n - 1)
        # ties: the earlier peak wins (stable, deterministic)
        beat = (ss[jj] > ss) | ((ss[jj] == ss) & (jj < idx))
        stronger += ok & beat
    return np.sort(order[stronger < PEAKS_PER_BLOCK])


# --------------------------------------------------------------------------- hashes


def hashes(pk: Any, *, scale_t: float = 1.0, shift_f: float = 0.0) -> tuple[Any, Any]:
    """Peak pairs -> (hash uint32 array, anchor time float array in scaled frames).
    `scale_t`/`shift_f` undo a speed variant (see module doc); the stored side uses 1/0."""
    np = _np()
    if pk is None or len(pk) < 2:
        return np.zeros(0, dtype=np.uint32), np.zeros(0, dtype=np.float64)
    t = pk[:, 0] * scale_t
    fq = np.rint(pk[:, 1] - shift_f).astype(np.int64)
    ok = (fq >= 0) & (fq < N_LOG)
    t, fq = t[ok], fq[ok]
    n = len(t)
    taken = np.zeros(n, dtype=np.int64)
    out_h: list[Any] = []
    out_t: list[Any] = []
    tq = np.rint(t).astype(np.int64)
    k = 1
    while k < n:
        i = np.arange(n - k)
        j = i + k
        dt = tq[j] - tq[i]
        if not np.any(dt <= MAX_DT):
            break
        df = fq[j] - fq[i]
        sel = (dt >= 1) & (dt <= MAX_DT) & (np.abs(df) <= MAX_DF) & (taken[i] < FANOUT)
        if np.any(sel):
            ii = i[sel]
            taken[ii] += 1
            h = (fq[ii] << 13) | ((df[sel] + 64) << 6) | dt[sel]
            out_h.append(h.astype(np.uint32))
            out_t.append(t[ii])
        k += 1
        if k > 4 * FANOUT + 16 and not np.any(taken < FANOUT):
            break
    if not out_h:
        return np.zeros(0, dtype=np.uint32), np.zeros(0, dtype=np.float64)
    return np.concatenate(out_h), np.concatenate(out_t)


def track_hashes(samples: Any) -> tuple[Any, Any]:
    """Hashes of a whole single track for the index: (uint32 hashes, uint16 frames)."""
    np = _np()
    h, t = hashes(peaks(samples))
    t = np.clip(np.rint(t), 0, 65535).astype(np.uint16)
    return h, t


def pack(h: Any, t: Any) -> tuple[bytes, bytes]:
    np = _np()
    return (
        np.asarray(h, dtype="<u4").tobytes(),
        np.asarray(t, dtype="<u2").tobytes(),
    )


def unpack(hb: bytes, tb: bytes) -> tuple[Any, Any]:
    np = _np()
    h = np.frombuffer(hb or b"", dtype="<u4")
    t = np.frombuffer(tb or b"", dtype="<u2")
    n = min(len(h), len(t))
    return h[:n], t[:n]


# --------------------------------------------------------------------------- index


class Index:
    """In-memory inverted index over the stored track hashes: sorted hash array with the
    track number and frame of every entry. Built once per recognition job (cached while the
    stored index does not change)."""

    def __init__(self, tracks: Iterable[tuple[Any, Any, Any]], total: int | None = None) -> None:
        """tracks: (key, hashes uint32, frames uint16) per indexed track, consumed one by one
        (a generator keeps only one track's BLOBs in memory). `total` = expected number of
        entries: the arrays are allocated once and filled (about 10 bytes per entry, about 26 while
        sorting) instead of a list of parts plus a concatenated copy (review M2)."""
        np = _np()
        self.keys: list[Any] = []
        cap = int(total or 0)
        h_all = np.zeros(cap, dtype=np.uint32)
        t_all = np.zeros(cap, dtype=np.uint16)
        id_all = np.zeros(cap, dtype=np.int32)
        pos = 0
        for key, h, t in tracks:
            n = min(len(h), len(t))
            if not n:
                continue
            if pos + n > len(h_all):  # no (or a too small) hint: grow geometrically
                grow = max(pos + n, 2 * len(h_all), 1024)
                h_all = np.resize(h_all, grow)
                t_all = np.resize(t_all, grow)
                id_all = np.resize(id_all, grow)
            h_all[pos : pos + n] = h[:n]
            t_all[pos : pos + n] = np.minimum(np.asarray(t[:n]), 65535)
            id_all[pos : pos + n] = len(self.keys)
            self.keys.append(key)
            pos += n
        order = np.argsort(h_all[:pos], kind="stable")
        self.h = h_all[:pos][order]
        del h_all
        self.tid = id_all[:pos][order]
        del id_all
        self.t = t_all[:pos][order]
        del t_all, order

    @property
    def nbytes(self) -> int:
        return int(self.h.nbytes + self.tid.nbytes + self.t.nbytes)

    def __len__(self) -> int:
        return len(self.keys)

    @property
    def entries(self) -> int:
        return int(len(self.h))

    def lookup(self, qh: Any, qt: Any) -> tuple[Any, Any]:
        """Index entries sharing a hash with the query -> (track numbers, offsets in frames
        = track frame - query time). Hashes with more than MAX_FANIN entries are skipped."""
        np = _np()
        if not len(qh) or not len(self.h):
            return np.zeros(0, dtype=np.int32), np.zeros(0, dtype=np.float64)
        lo = np.searchsorted(self.h, qh, side="left")
        hi = np.searchsorted(self.h, qh, side="right")
        cnt = hi - lo
        keep = (cnt > 0) & (cnt <= MAX_FANIN)
        lo, cnt, qt = lo[keep], cnt[keep], qt[keep]
        total = int(cnt.sum())
        if not total:
            return np.zeros(0, dtype=np.int32), np.zeros(0, dtype=np.float64)
        starts = np.repeat(lo - np.r_[0, np.cumsum(cnt)[:-1]], cnt)
        pos = starts + np.arange(total)
        return self.tid[pos], self.t[pos] - np.repeat(qt, cnt)


@dataclass
class WindowMatch:
    start: float  # mix seconds of the window
    end: float
    track: int | None = None  # index number (Index.keys) or None
    hits: int = 0
    second: int = 0
    query: int = 0  # hashes of the window (variant 1.0)
    offset: float = 0.0  # track seconds at mix second 0 for this match: track_t = mix_t*r + offset
    rate: float = 1.0
    pitch: bool = True

    @property
    def confidence(self) -> float:
        if self.track is None or not self.query:
            return 0.0
        share = min(1.0, self.hits / max(1.0, 0.12 * self.query))
        margin = 1.0 - min(1.0, self.second / max(1, self.hits))
        return round(max(0.0, min(1.0, share * (0.4 + 0.6 * margin))), 3)

    def to_dict(self) -> dict[str, Any]:
        return {
            "start": self.start,
            "end": self.end,
            "track": self.track,
            "hits": self.hits,
            "second": self.second,
            "query": self.query,
            "offset": self.offset,
            "rate": self.rate,
            "pitch": self.pitch,
        }

    @classmethod
    def from_dict(cls, d: dict[str, Any]) -> WindowMatch:
        return cls(
            start=float(d.get("start") or 0),
            end=float(d.get("end") or 0),
            track=d.get("track"),
            hits=int(d.get("hits") or 0),
            second=int(d.get("second") or 0),
            query=int(d.get("query") or 0),
            offset=float(d.get("offset") or 0),
            rate=float(d.get("rate") or 1.0),
            pitch=bool(d.get("pitch", True)),
        )


def match_window(
    index: Index,
    samples: Any,
    start_s: float,
    *,
    pitch_pct: float = 8.0,
    key_lock: bool = True,
    exclude: Any = None,
) -> WindowMatch:
    """Best track for one mix window (samples at RATE, starting at mix second `start_s`).
    `exclude`: index numbers that never count (the mix itself, if it is short enough to be
    indexed as a track)."""
    np = _np()
    end_s = start_s + len(samples) / RATE
    res = WindowMatch(start=start_s, end=end_s)
    pk = peaks(samples)
    if len(pk) < 4 or not len(index):
        return res
    base_frame = start_s / FRAME_S
    pk = pk.copy()
    pk[:, 0] += base_frame  # absolute mix frames
    best: dict[int, tuple[int, float, float, bool]] = {}
    n_query = 0
    for r, pitch in variants(pitch_pct, key_lock=key_lock):
        shift = LOG_STEPS * math.log2(r) if pitch else 0.0
        qh, qt = hashes(pk, scale_t=r, shift_f=shift)
        if r == 1.0:
            n_query = len(qh)
        tid, off = index.lookup(qh, qt)
        if exclude is not None and len(exclude) and len(tid):
            keep = ~np.isin(tid, np.asarray(list(exclude), dtype=np.int32))
            tid, off = tid[keep], off[keep]
        if not len(tid):
            continue
        b = np.floor(off / OFFSET_BIN).astype(np.int64)
        b -= b.min()
        span = int(b.max()) + 2
        key = tid.astype(np.int64) * span + b
        uniq, counts = np.unique(key, return_counts=True)
        # neighbour bin: an offset on a bin border splits its hits
        nxt = np.searchsorted(uniq, uniq + 1)
        has = (nxt < len(uniq)) & (uniq[np.minimum(nxt, len(uniq) - 1)] == uniq + 1)
        pair = counts + np.where(has, counts[np.minimum(nxt, len(uniq) - 1)], 0)
        tracks = uniq // span
        for tr_no in np.unique(tracks):
            m = tracks == tr_no
            i = int(np.argmax(np.where(m, pair, -1)))
            hits = int(pair[i])
            cur = best.get(int(tr_no))
            if cur is None or hits > cur[0]:
                bin_no = int(uniq[i] % span)
                sel = (tid == tr_no) & ((b == bin_no) | (b == bin_no + 1))
                offset_frames = float(np.median(off[sel])) if np.any(sel) else 0.0
                best[int(tr_no)] = (hits, offset_frames * FRAME_S, r, pitch)
    res.query = n_query
    if not best:
        return res
    ranked = sorted(best.items(), key=lambda kv: kv[1][0], reverse=True)
    tr_no, (hits, offset, r, pitch) = ranked[0]
    second = ranked[1][1][0] if len(ranked) > 1 else 0
    res.second = second
    if hits >= MIN_HITS and hits >= MIN_RATIO * second:
        res.track, res.hits, res.offset, res.rate, res.pitch = tr_no, hits, offset, r, pitch
    return res


# --------------------------------------------------------------------------- segments


@dataclass
class Segment:
    start: float
    end: float
    track: int
    confidence: float
    windows: int = 1
    rate: float = 1.0
    pitch: bool = True
    track_start: float = 0.0  # seconds into the track where the segment begins
    starts: list[float] = field(default_factory=list)


def implied_start(w: WindowMatch) -> float:
    """Mix second where the track's 0:00 would be (may lie before the mix start)."""
    return -w.offset / w.rate if w.rate else 0.0


def segments(
    windows: Sequence[WindowMatch],
    *,
    durations: Sequence[float | None] | None = None,
    mix_duration: float | None = None,
    min_confidence: float = 0.0,
    tolerance_s: float = 8.0,
    max_gap: int = 1,
) -> list[Segment]:
    """Merge consecutive window matches of the same track (same implied start within
    `tolerance_s`, at most `max_gap` unmatched windows between) into segments; a single
    window only counts if it is confident (>= 0.5). Overlaps are split in the middle."""
    wins = sorted((w for w in windows if w.track is not None), key=lambda w: w.start)
    groups: list[list[WindowMatch]] = []
    step = HOP_S
    for w in wins:
        g = groups[-1] if groups else None
        if (
            g is not None
            and g[-1].track == w.track
            and abs(implied_start(g[-1]) - implied_start(w)) <= tolerance_s
            and w.start - g[-1].start <= step * (max_gap + 1) + 0.5
        ):
            g.append(w)
        else:
            groups.append([w])
    # a group interrupted by one stray window of another track is joined again
    merged: list[list[WindowMatch]] = []
    for g in groups:
        if (
            len(merged) >= 2
            and len(merged[-1]) == 1
            and merged[-2][-1].track == g[0].track
            and abs(implied_start(merged[-2][-1]) - implied_start(g[0])) <= tolerance_s
            and merged[-1][0].confidence < 0.5
        ):
            merged.pop()
            merged[-1].extend(g)
        else:
            merged.append(g)
    out: list[Segment] = []
    for g in merged:
        conf = sum(w.confidence for w in g) / len(g)
        if len(g) == 1 and conf < 0.5:
            continue
        if conf < min_confidence:
            continue
        start, end = g[0].start, g[-1].end
        # stretch to where the track itself begins/ends inside the windows' reach
        t0 = implied_start(g[0])
        if g[0].start - HOP_S <= t0 < g[0].start:
            start = t0
        elif g[0].start <= t0 < end:
            start = t0
        tr = g[0].track
        dur = (
            durations[tr]
            if durations is not None and tr is not None and tr < len(durations)
            else None
        )
        if dur:
            t1 = implied_start(g[-1]) + float(dur) / (g[-1].rate or 1.0)
            if start < t1 <= end + HOP_S:
                end = t1
        start = max(0.0, start)
        if mix_duration:
            end = min(end, float(mix_duration))
        rates = sorted(w.rate for w in g)
        rate = rates[len(rates) // 2]
        pitch = sum(1 for w in g if w.pitch) * 2 >= len(g)
        seg = Segment(
            start=start,
            end=end,
            track=int(tr),
            confidence=round(conf, 3),
            windows=len(g),
            rate=rate,
            pitch=pitch,
            starts=[w.start for w in g],
        )
        seg.track_start = max(0.0, (start - implied_start(g[0])) * (g[0].rate or 1.0))
        out.append(seg)
    out.sort(key=lambda s: s.start)
    for a, b in zip(out, out[1:], strict=False):
        if b.start < a.end:
            mid = (max(a.start, b.start) + min(a.end, b.end)) / 2
            a.end = max(a.start, mid)
            b.start = min(b.end, mid)
    return [s for s in out if s.end - s.start >= 1.0]


def gaps(
    segs: Sequence[Segment | tuple[float, float]],
    duration: float,
    *,
    min_len: float = 45.0,
) -> list[tuple[float, float]]:
    """Ranges of the mix that no segment covers (at least `min_len` seconds)."""
    spans = sorted(
        (s.start, s.end) if isinstance(s, Segment) else (float(s[0]), float(s[1])) for s in segs
    )
    out: list[tuple[float, float]] = []
    pos = 0.0
    for a, b in spans:
        if a - pos >= min_len:
            out.append((pos, a))
        pos = max(pos, b)
    if duration and duration - pos >= min_len:
        out.append((pos, float(duration)))
    return out
