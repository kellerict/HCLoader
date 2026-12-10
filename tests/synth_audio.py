"""Synthetic «tracks» and «mixes» for the track recognition tests (v0.16.0, no ffmpeg).

A track is a random melody/chord sequence (sine partials with envelopes, a kick below the
fingerprint range, a little noise); every seed gives another track. A mix stitches tracks
with crossfades, optional speed changes (resampled = pitch and tempo, like a DJ without key
lock) and noise.
"""

from __future__ import annotations

import numpy as np

from app.core import landmarks

RATE = landmarks.RATE


def track(seed: int, seconds: float = 60.0, *, rate: int = RATE, speed: float = 1.0) -> np.ndarray:
    """`speed` != 1 renders the same notes faster/slower at the same pitch (= key lock)."""
    rng = np.random.default_rng(seed)
    n = int(seconds / speed * rate)
    out = np.zeros(n, dtype=np.float64)
    step = int(0.25 / speed * rate)
    t = np.arange(step) / rate
    env = np.minimum(1.0, t / 0.01) * np.exp(-t * 6.0)
    for start in range(0, n - step, step):
        for _ in range(3):
            f = float(np.exp(rng.uniform(np.log(140.0), np.log(3000.0))))
            amp = rng.uniform(0.2, 1.0)
            out[start : start + step] += amp * env * np.sin(2 * np.pi * f * t + rng.uniform(0, 6))
    beat = int(rate * 60 / (150 * speed))
    kt = np.arange(int(0.12 * rate)) / rate
    kick = np.sin(2 * np.pi * (50 + 80 * np.exp(-kt * 30)) * kt) * np.exp(-kt * 20)
    for start in range(0, n - len(kick), beat):
        out[start : start + len(kick)] += 1.2 * kick
    out += rng.normal(0, 0.02, n)
    return (out / np.max(np.abs(out)) * 0.8).astype(np.float64)


def resample(x: np.ndarray, factor: float) -> np.ndarray:
    """Play `x` `factor` times faster (pitch and tempo up by the same factor)."""
    n = int(len(x) / factor)
    pos = np.arange(n) * factor
    return np.interp(pos, np.arange(len(x)), x)


def mix(
    parts: list[tuple[np.ndarray, float, float]],
    *,
    crossfade: float = 8.0,
    noise: float = 0.0,
    seed: int = 0,
    rate: int = RATE,
) -> tuple[np.ndarray, list[tuple[float, float]]]:
    """parts: (track samples, offset into the track in s, length in s, after speed change).
    Returns the mix and the (start, end) of every part in the mix (end of the fade-in to start
    of the fade-out counts as the part's «own» time; crossfades overlap)."""
    xf = int(crossfade * rate)
    pieces: list[np.ndarray] = []
    spans: list[tuple[float, float]] = []
    pos = 0
    total = sum(int(length * rate) for _x, _o, length in parts) - xf * (len(parts) - 1)
    out = np.zeros(total + rate, dtype=np.float64)
    for i, (x, offset, length) in enumerate(parts):
        a = int(offset * rate)
        seg = x[a : a + int(length * rate)].copy()
        if i > 0:
            seg[:xf] *= np.linspace(0, 1, xf)
        if i < len(parts) - 1:
            seg[-xf:] *= np.linspace(1, 0, xf)
        out[pos : pos + len(seg)] += seg
        spans.append((pos / rate, (pos + len(seg)) / rate))
        pieces.append(seg)
        pos += len(seg) - xf
    out = out[: pos + xf]
    if noise:
        out += np.random.default_rng(seed).normal(0, noise, len(out))
    return out, spans
