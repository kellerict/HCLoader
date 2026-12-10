"""Tags, cover and chapters (SPEC §7) with mutagen.

MP3: ID3v2.4 (TIT2, TPE1, TPE2, TALB, TRCK, TCON, TDRC, COMM, TXXX:YOUTUBE_ID, TXXX:SOURCE,
APIC, optional CHAP/CTOC). `audio_format == original`: `.m4a` (MP4 atoms) and `.opus` (Vorbis
comments + METADATA_BLOCK_PICTURE) are tagged accordingly; any other container is left
untouched with a log message (tagging is skipped, the file is still moved). ID3 chapters only
exist for MP3; for other formats the `.cue` file is the only chapter output.
"""

from __future__ import annotations

import base64
import hashlib
import io
import logging
import os
import re
import shutil
import subprocess
import tempfile
import time
from collections.abc import Iterable, Mapping
from dataclasses import dataclass
from pathlib import Path
from typing import Any

from mutagen import MutagenError
from mutagen.id3 import (
    APIC,
    CHAP,
    COMM,
    CTOC,
    ID3,
    TALB,
    TBPM,
    TCON,
    TDRC,
    TIT2,
    TKEY,
    TPE1,
    TPE2,
    TRCK,
    TXXX,
    CTOCFlags,
    ID3NoHeaderError,
)

from . import platforms
from .binaries import _NO_WINDOW, ffmpeg_path
from .i18n import tr
from .paths import normalize_date

log = logging.getLogger(__name__)

COVER_MAX_SIZE = 1200
FFMPEG_TIMEOUT_S = 60


class TaggingError(RuntimeError):
    pass


@dataclass
class Chapter:
    start: float  # seconds
    title: str
    end: float | None = None


# --------------------------------------------------------------------------- chapters

_TS = r"(?:\d{1,2}:)?\d{1,2}:\d{2}"
_LEAD_RE = re.compile(rf"^\s*[\[(]?\s*(?P<ts>{_TS})\s*[\])]?\s*(?P<rest>.*)$")
_TRAIL_RE = re.compile(rf"^(?P<rest>.*?)\s*[\[(]?\s*(?P<ts>{_TS})\s*[\])]?\s*$")
_SEP_STRIP = " \t-–—:.|>)]•*"
_SEP_TRAIL = " \t-–—:|>•*"


def parse_timestamp(text: str) -> int:
    """'1:02:03' -> 3723, '05:30' -> 330."""
    parts = [int(p) for p in text.split(":")]
    secs = 0
    for p in parts:
        secs = secs * 60 + p
    return secs


def parse_timestamps(description: str | None, duration: float | None = None) -> list[Chapter]:
    """Chapters from timestamp lines of a description.

    Accepts `00:00 Artist - Track`, `[1:02:03] Track`, `(12:30) Track` and `Track 12:30`
    (timestamp at the end). Lines that do not increase strictly or lie beyond `duration`
    are dropped. Fewer than two valid lines give [].
    """
    found: list[Chapter] = []
    last = -1
    for line in (description or "").splitlines():
        m = _LEAD_RE.match(line)
        if not m:
            m = _TRAIL_RE.match(line)
        if not m:
            continue
        start = parse_timestamp(m.group("ts"))
        # v0.6.0: never strip a closing bracket at the end («Title (X Remix)» stays whole)
        title = m.group("rest").strip().lstrip(_SEP_STRIP).rstrip(_SEP_TRAIL).strip()
        if start <= last or (duration and start >= duration):
            continue
        found.append(Chapter(float(start), title or f"Track {len(found) + 1:02d}"))
        last = start
    return _fill_ends(found, duration) if len(found) >= 2 else []


def _fill_ends(chapters: list[Chapter], duration: float | None) -> list[Chapter]:
    for i, ch in enumerate(chapters):
        if i + 1 < len(chapters):
            ch.end = chapters[i + 1].start
        elif duration:
            ch.end = float(duration)
    return chapters


def _clean_chapters(chapters: list[Chapter], duration: float | None) -> list[Chapter]:
    """Sorted, strictly increasing starts; chapters at/after the end of the media are dropped
    (a wrong description or chapter list must not produce a broken CUE/CHAP)."""
    out: list[Chapter] = []
    last = -1.0
    for ch in sorted(chapters, key=lambda c: c.start):
        if ch.start <= last or (duration and ch.start >= duration):
            continue
        out.append(ch)
        last = ch.start
    return out


def chapters_from_info(info: Mapping[str, Any]) -> list[Chapter]:
    """Chapters from yt-dlp `chapters` or, failing that, from the description."""
    duration = info.get("duration")
    raw = info.get("chapters")
    if isinstance(raw, list) and raw:
        out = [
            Chapter(
                float(c.get("start_time") or 0),
                str(c.get("title") or "").strip() or f"Track {i + 1:02d}",
                float(c["end_time"]) if c.get("end_time") is not None else None,
            )
            for i, c in enumerate(raw)
            if isinstance(c, Mapping)
        ]
        out = _clean_chapters(out, duration)
        if out:
            return _fill_ends(out, duration) if out[-1].end is None else out
    return parse_timestamps(info.get("description"), duration)


MAX_CUE_TRACKS = 99  # CUE sheets know TRACK 01..99 only


def cue_chapters(chapters: Iterable[Chapter]) -> list[Chapter]:
    """Chapters as a valid CUE track list: sorted, strictly increasing INDEX 01 (compared on
    the 1/75 s frame grid), the first one at 00:00:00, at most 99 tracks."""
    out: list[Chapter] = []
    last_frame = -1
    for ch in sorted(chapters, key=lambda c: c.start):
        frame = int(round(max(0.0, ch.start) * 75))
        if frame <= last_frame:
            continue
        out.append(ch)
        last_frame = frame
    if out and out[0].start > 0:
        out[0] = Chapter(0.0, out[0].title, out[0].end)  # intro before the first stamp
    if len(out) > MAX_CUE_TRACKS:
        log.warning(tr("tag.cue_truncated", n=len(out), max=MAX_CUE_TRACKS))
        out = out[:MAX_CUE_TRACKS]
    return out


def format_cue_time(seconds: float) -> str:
    """mm:ss:ff (75 frames per second); mm may exceed 99."""
    total_frames = int(round(max(0.0, seconds) * 75))
    mm, rest = divmod(total_frames, 75 * 60)
    ss, ff = divmod(rest, 75)
    return f"{mm:02d}:{ss:02d}:{ff:02d}"


def _q(text: str) -> str:
    return str(text).replace('"', "'").replace("\r", " ").replace("\n", " ").strip()


def write_cue(
    audio_path: Path,
    chapters: Iterable[Chapter],
    *,
    performer: str = "",
    title: str = "",
) -> Path:
    """Write `<audio>.cue` next to the audio file and return its path."""
    audio_path = Path(audio_path)
    chapters = cue_chapters(chapters)
    if not chapters:
        raise TaggingError(tr("tag.no_chapters"))
    ftype = "MP3" if audio_path.suffix.lower() == ".mp3" else "WAVE"
    lines: list[str] = []
    if performer:
        lines.append(f'PERFORMER "{_q(performer)}"')
    if title:
        lines.append(f'TITLE "{_q(title)}"')
    lines.append(f'FILE "{_q(audio_path.name)}" {ftype}')
    for i, ch in enumerate(chapters, 1):
        track_title, track_performer = ch.title, performer
        if " - " in ch.title:
            artist, _, rest = ch.title.partition(" - ")
            if artist.strip() and rest.strip():
                track_performer, track_title = artist.strip(), rest.strip()
        lines.append(f"  TRACK {i:02d} AUDIO")
        lines.append(f'    TITLE "{_q(track_title)}"')
        if track_performer:
            lines.append(f'    PERFORMER "{_q(track_performer)}"')
        lines.append(f"    INDEX 01 {format_cue_time(ch.start)}")
    cue = audio_path.with_suffix(".cue")
    # UTF-8 with BOM: foobar2000 & co. read BOM-less CUE files as ANSI and garble umlauts
    atomic_write_text(cue, "\n".join(lines) + "\n", encoding="utf-8-sig")
    return cue


def atomic_write_text(target: Path, text: str, *, encoding: str = "utf-8") -> None:
    """Write via a temp file in the same folder + `os.replace`: a full disk or a crash never
    leaves a half-written file (v0.16.0 review: CUE files)."""
    target = Path(target)
    fd, tmp = tempfile.mkstemp(prefix=".hcl-", suffix=".tmp", dir=str(target.parent))
    try:
        with os.fdopen(fd, "w", encoding=encoding, newline="\n") as fh:
            fh.write(text)
        os.replace(tmp, target)
    except BaseException:
        Path(tmp).unlink(missing_ok=True)
        raise


def write_id3_chapters(
    mp3_path: Path, chapters: Iterable[Chapter], total_duration: float | None = None
) -> None:
    """Add CHAP/CTOC frames to an MP3 (keeps the other tags)."""
    chapters = list(chapters)
    if not chapters:
        return
    try:
        tags = ID3(mp3_path)
    except ID3NoHeaderError:
        tags = ID3()
    _add_chapter_frames(tags, chapters, total_duration)
    tags.save(mp3_path, v2_version=4)


def remove_id3_chapters(mp3_path: Path) -> None:
    """Remove all CHAP/CTOC frames (keeps the other tags)."""
    try:
        tags = ID3(mp3_path)
    except ID3NoHeaderError:
        return
    if not tags.getall("CHAP") and not tags.getall("CTOC"):
        return
    tags.delall("CHAP")
    tags.delall("CTOC")
    tags.save(mp3_path, v2_version=4)


def read_chapter_frames(mp3_path: Path) -> bytes:
    """The raw CHAP/CTOC frames of an MP3 as a small ID3 tag (b"" when it has none), with all
    sub-frames (titles, URLs, images). Raises TaggingError if the file cannot be read, so a
    locked file is never mistaken for «no chapters»."""
    try:
        tags = ID3(mp3_path)
    except ID3NoHeaderError:
        return b""
    except (OSError, MutagenError) as exc:
        raise TaggingError(str(exc)) from exc
    frames = tags.getall("CHAP") + tags.getall("CTOC")
    if not frames:
        return b""
    out = ID3()
    for frame in frames:
        out.add(frame)
    buf = io.BytesIO()
    out.save(buf, v2_version=4, padding=lambda _info: 0)
    return buf.getvalue()


def _frames_of(blob: bytes) -> list[Any]:
    if not blob:
        return []
    tags = ID3(io.BytesIO(blob))
    return tags.getall("CHAP") + tags.getall("CTOC")


def chapter_frames_count(blob: bytes) -> int:
    return sum(1 for f in _frames_of(blob) if f.FrameID == "CHAP")


def chapter_frames_key(blob: bytes) -> str:
    """Order-independent fingerprint of the chapter frames (to compare after a write)."""
    reprs = sorted(repr(f) for f in _frames_of(blob))
    return hashlib.sha256("\n".join(reprs).encode("utf-8")).hexdigest()


def put_chapter_frames(mp3_path: Path, blob: bytes) -> None:
    """Replace the CHAP/CTOC frames of an MP3 with those from `read_chapter_frames` (b"" removes
    them). The other tags stay."""
    frames = _frames_of(blob)
    try:
        tags = ID3(mp3_path)
    except ID3NoHeaderError:
        if not frames:
            return
        tags = ID3()
    tags.delall("CHAP")
    tags.delall("CTOC")
    for frame in frames:
        tags.add(frame)
    tags.save(mp3_path, v2_version=4)


def _add_chapter_frames(tags: ID3, chapters: list[Chapter], total: float | None) -> None:
    tags.delall("CHAP")
    tags.delall("CTOC")
    ids: list[str] = []
    for i, ch in enumerate(chapters):
        end = ch.end
        if end is None:
            end = chapters[i + 1].start if i + 1 < len(chapters) else (total or ch.start)
        eid = f"chp{i}"
        ids.append(eid)
        tags.add(
            CHAP(
                element_id=eid,
                start_time=int(ch.start * 1000),
                end_time=int(max(end, ch.start) * 1000),
                start_offset=0xFFFFFFFF,
                end_offset=0xFFFFFFFF,
                sub_frames=[TIT2(encoding=3, text=[ch.title])],
            )
        )
    tags.add(
        CTOC(
            element_id="toc",
            flags=CTOCFlags.TOP_LEVEL | CTOCFlags.ORDERED,
            child_element_ids=ids,
            sub_frames=[TIT2(encoding=3, text=["Kapitel"])],
        )
    )


# --------------------------------------------------------------------------- cover


def make_square_cover(
    src: Path, *, ffmpeg: Path | str | None = None, max_size: int = COVER_MAX_SIZE
) -> bytes:
    """Crop `src` (webp/jpg/png) to a centred square via ffmpeg and return JPEG bytes."""
    exe = str(ffmpeg or ffmpeg_path())
    with tempfile.TemporaryDirectory() as tmp:
        out = Path(tmp) / "cover.jpg"
        vf = f"crop='min(iw,ih)':'min(iw,ih)',scale='min({max_size},iw)':-2"
        cmd = [exe, "-y", "-v", "error", "-i", str(src), "-vf", vf, "-frames:v", "1", "-q:v", "2"]
        try:
            proc = subprocess.run(
                [*cmd, str(out)],
                capture_output=True,
                timeout=FFMPEG_TIMEOUT_S,
                creationflags=_NO_WINDOW,
                check=False,
            )
        except (OSError, subprocess.SubprocessError) as exc:
            raise TaggingError(tr("tag.cover_failed", error=exc)) from exc
        if proc.returncode != 0 or not out.exists():
            err = (proc.stderr or b"").decode("utf-8", "replace").strip()[:300]
            raise TaggingError(tr("tag.cover_failed", error=err))
        return out.read_bytes()


# --------------------------------------------------------------------------- tags


def _tag_text(meta: Mapping[str, Any], key: str) -> str:
    return str(meta.get(key) or "").strip()


def _id_tag(meta: Mapping[str, Any]) -> str:
    """TXXX description of the platform id: YOUTUBE_ID (default) / SOUNDCLOUD_ID (Phase 7a) /
    MIXCLOUD_ID / HEARTHIS_ID (v0.10.0).
    `meta['id']` is the native id of the platform (SoundCloud without `sc:`)."""
    return platforms.tag_name(_tag_text(meta, "platform") or "youtube")


def write_tags(
    path: Path,
    meta: Mapping[str, Any],
    *,
    cover_jpeg: bytes | None = None,
    chapters: Iterable[Chapter] = (),
    id3_chapters: bool = True,
    total_duration: float | None = None,
    keep_existing: bool = False,
) -> bool:
    """Write tags for `path` according to its extension. Returns False if the format is skipped.

    `keep_existing` (re-tagging): MP3 keeps every ID3 frame the app does not write itself (BPM,
    key, rating, ReplayGain, lyrics ...); a first download starts from an empty tag.

    meta keys: title, artist, albumartist (default artist), album (default title), genre,
    date (upload date), url, id (native id of the platform), platform ('youtube' default /
    'soundcloud': TXXX:SOUNDCLOUD_ID instead of TXXX:YOUTUBE_ID), source (default 'YouTube'),
    v0.3.0 (optional, empty = frame not written / removed on re-tag): festival, event_year,
    stage, set_type, episode -> TXXX:FESTIVAL, TXXX:EVENT_YEAR, TXXX:STAGE, TXXX:SET_TYPE,
    TXXX:EPISODE (MP4: freeform atoms, Opus: Vorbis comments of the same name).
    """
    ext = Path(path).suffix.lower()
    chapters = list(chapters)
    if ext == ".mp3":
        _write_id3(
            Path(path),
            meta,
            cover_jpeg,
            chapters if id3_chapters else [],
            total_duration,
            keep_existing=keep_existing,
        )
        return True
    if ext in (".m4a", ".mp4"):
        _write_mp4(Path(path), meta, cover_jpeg)
        return True
    if ext == ".opus":
        _write_opus(Path(path), meta, cover_jpeg)
        return True
    log.info(tr("tag.skipped", path=ext or "?"))
    return False


# frames the app writes itself; everything else in an existing tag is left alone on re-tag
_OWN_FRAMES = (
    "TIT2",
    "TPE1",
    "TPE2",
    "TALB",
    "TRCK",
    "TCON",
    "TDRC",
    "COMM::eng",
    "TXXX:YOUTUBE_ID",
    "TXXX:SOUNDCLOUD_ID",
    "TXXX:MIXCLOUD_ID",
    "TXXX:HEARTHIS_ID",
    "TXXX:SOURCE",
    # v0.3.0 festivals & series: removed on re-tag when the assignment is gone
    "TXXX:FESTIVAL",
    "TXXX:EVENT_YEAR",
    "TXXX:STAGE",
    "TXXX:SET_TYPE",
    "TXXX:EPISODE",
)

# meta key -> TXXX description / MP4 freeform name / Vorbis comment (lower case)
FESTIVAL_TAGS = (
    ("festival", "FESTIVAL"),
    ("event_year", "EVENT_YEAR"),
    ("stage", "STAGE"),
    ("set_type", "SET_TYPE"),
    ("episode", "EPISODE"),
)


def _write_id3(
    path: Path,
    meta: Mapping[str, Any],
    cover: bytes | None,
    chapters: list[Chapter],
    total: float | None,
    *,
    keep_existing: bool = False,
) -> None:
    title = _tag_text(meta, "title")
    artist = _tag_text(meta, "artist")
    tags = ID3()
    if keep_existing:
        try:
            tags = ID3(path)
        except ID3NoHeaderError:
            pass
        for key in _OWN_FRAMES:
            tags.delall(key)
        if cover:
            tags.delall("APIC")
        if not chapters:  # chapters switched off: the old ones must not linger
            tags.delall("CHAP")
            tags.delall("CTOC")
    tags.add(TIT2(encoding=3, text=[title]))
    tags.add(TPE1(encoding=3, text=[artist]))
    tags.add(TPE2(encoding=3, text=[_tag_text(meta, "albumartist") or artist]))
    tags.add(TALB(encoding=3, text=[_tag_text(meta, "album") or title]))
    tags.add(TRCK(encoding=3, text=["1"]))
    if genre := _tag_text(meta, "genre"):
        tags.add(TCON(encoding=3, text=[genre]))
    if date := normalize_date(_tag_text(meta, "date")):
        tags.add(TDRC(encoding=3, text=[date]))
    if url := _tag_text(meta, "url"):
        tags.add(COMM(encoding=3, lang="eng", desc="", text=[url]))
    if vid := _tag_text(meta, "id"):
        tags.add(TXXX(encoding=3, desc=_id_tag(meta), text=[vid]))
    tags.add(TXXX(encoding=3, desc="SOURCE", text=[_tag_text(meta, "source") or "YouTube"]))
    for key, desc in FESTIVAL_TAGS:
        if value := _tag_text(meta, key):
            tags.add(TXXX(encoding=3, desc=desc, text=[value]))
    if cover:
        tags.add(APIC(encoding=3, mime="image/jpeg", type=3, desc="Cover", data=cover))
    if chapters:
        _add_chapter_frames(tags, chapters, total)
    tags.save(path, v2_version=4)


def _write_mp4(path: Path, meta: Mapping[str, Any], cover: bytes | None) -> None:
    from mutagen.mp4 import MP4, MP4Cover, MP4FreeForm

    audio = MP4(path)
    title = _tag_text(meta, "title")
    artist = _tag_text(meta, "artist")
    if audio.tags is None:
        audio.add_tags()
    tags = audio.tags
    tags["\xa9nam"] = [title]
    tags["\xa9ART"] = [artist]
    tags["aART"] = [_tag_text(meta, "albumartist") or artist]
    tags["\xa9alb"] = [_tag_text(meta, "album") or title]
    tags["trkn"] = [(1, 1)]
    if genre := _tag_text(meta, "genre"):
        tags["\xa9gen"] = [genre]
    if date := normalize_date(_tag_text(meta, "date")):
        tags["\xa9day"] = [date]
    if url := _tag_text(meta, "url"):
        tags["\xa9cmt"] = [url]
    if vid := _tag_text(meta, "id"):
        tags[f"----:com.apple.iTunes:{_id_tag(meta)}"] = [MP4FreeForm(vid.encode("utf-8"))]
    source = (_tag_text(meta, "source") or "YouTube").encode("utf-8")
    tags["----:com.apple.iTunes:SOURCE"] = [MP4FreeForm(source)]
    for key, desc in FESTIVAL_TAGS:
        name = f"----:com.apple.iTunes:{desc}"
        if value := _tag_text(meta, key):
            tags[name] = [MP4FreeForm(value.encode("utf-8"))]
        elif name in tags:
            del tags[name]
    if cover:
        tags["covr"] = [MP4Cover(cover, imageformat=MP4Cover.FORMAT_JPEG)]
    audio.save()


def _write_opus(path: Path, meta: Mapping[str, Any], cover: bytes | None) -> None:
    from mutagen.flac import Picture
    from mutagen.oggopus import OggOpus

    audio = OggOpus(path)
    title = _tag_text(meta, "title")
    artist = _tag_text(meta, "artist")
    values: dict[str, str] = {
        "title": title,
        "artist": artist,
        "albumartist": _tag_text(meta, "albumartist") or artist,
        "album": _tag_text(meta, "album") or title,
        "tracknumber": "1",
        "genre": _tag_text(meta, "genre"),
        "date": normalize_date(_tag_text(meta, "date")),
        "comment": _tag_text(meta, "url"),
        _id_tag(meta).lower(): _tag_text(meta, "id"),
        "source": _tag_text(meta, "source") or "YouTube",
    }
    for key, desc in FESTIVAL_TAGS:
        values[desc.lower()] = _tag_text(meta, key)
    for key, value in values.items():
        if value:
            audio[key] = [value]
        elif key in {d.lower() for _k, d in FESTIVAL_TAGS} and audio.tags and key in audio.tags:
            del audio[key]
    if cover:
        pic = Picture()
        pic.type = 3
        pic.mime = "image/jpeg"
        pic.desc = "Cover"
        pic.data = cover
        audio["metadata_block_picture"] = [base64.b64encode(pic.write()).decode("ascii")]
    audio.save()


# --------------------------------------------------------------------------- ReplayGain (v0.7.0)

RG_REFERENCE_LUFS = -18.0  # ReplayGain 2.0 reference loudness
R128_REFERENCE_LUFS = -23.0  # Opus R128_TRACK_GAIN (RFC 7845) is relative to EBU R128
RG_GAIN = "REPLAYGAIN_TRACK_GAIN"
RG_PEAK = "REPLAYGAIN_TRACK_PEAK"
R128_GAIN = "R128_TRACK_GAIN"
_MP4_FREEFORM = "----:com.apple.iTunes:"


@dataclass
class ReplayGain:
    """Track gain in dB relative to the ReplayGain 2.0 reference (-18 LUFS) and the linear
    true peak (1.0 = full scale; None = unknown)."""

    gain: float
    peak: float | None = None

    @property
    def lufs(self) -> float:
        return RG_REFERENCE_LUFS - self.gain


def replaygain_for(lufs: float, true_peak_db: float | None) -> ReplayGain:
    """ReplayGain 2.0 values from a measurement: gain = -18 - I, peak = 10^(TP/20)."""
    peak = None if true_peak_db is None else round(10 ** (true_peak_db / 20.0), 6)
    return ReplayGain(round(RG_REFERENCE_LUFS - lufs, 2), peak)


def format_gain(gain: float) -> str:
    return f"{gain:+.2f} dB"


def format_peak(peak: float) -> str:
    return f"{peak:.6f}"


def r128_gain(lufs: float) -> int:
    """Opus R128_TRACK_GAIN: Q7.8 fixed point (1/256 dB) relative to -23 LUFS, int16 range."""
    return max(-32768, min(32767, round((R128_REFERENCE_LUFS - lufs) * 256)))


_GAIN_RE = re.compile(r"^\s*([+-]?\d+(?:[.,]\d+)?)\s*(?:dB)?\s*$", re.I)


def parse_gain(text: Any) -> float | None:
    m = _GAIN_RE.match(str(text or ""))
    return float(m.group(1).replace(",", ".")) if m else None


def parse_peak(text: Any) -> float | None:
    try:
        value = float(str(text).strip().replace(",", "."))
    except (TypeError, ValueError):
        return None
    return value if value >= 0 else None


def write_replaygain(path: Path, rg: ReplayGain, *, kind: str | None = None) -> bool:
    """Write ReplayGain tags without touching the audio data (mutagen tag write only).

    MP3: ID3 TXXX:REPLAYGAIN_TRACK_GAIN / TXXX:REPLAYGAIN_TRACK_PEAK (other frames kept).
    M4A: freeform atoms `----:com.apple.iTunes:replaygain_track_gain/_peak` (foobar2000 /
    iTunes convention). Opus: R128_TRACK_GAIN (RFC 7845: Opus players ignore REPLAYGAIN_*;
    no peak tag exists for Opus). Returns False for other containers (nothing written)."""
    path = Path(path)
    ext = (kind or path.suffix).lower()
    if ext == ".mp3":
        try:
            tags = ID3(path)
        except ID3NoHeaderError:
            tags = ID3()
        for frame in list(tags.getall("TXXX")):
            if frame.desc.upper() in (RG_GAIN, RG_PEAK):
                tags.delall(frame.HashKey)
        tags.add(TXXX(encoding=3, desc=RG_GAIN, text=[format_gain(rg.gain)]))
        if rg.peak is not None:
            tags.add(TXXX(encoding=3, desc=RG_PEAK, text=[format_peak(rg.peak)]))
        tags.save(path, v2_version=4)
        return True
    if ext in (".m4a", ".mp4"):
        from mutagen.mp4 import MP4, MP4FreeForm

        audio = MP4(path)
        if audio.tags is None:
            audio.add_tags()
        for key in list(audio.tags.keys()):
            if key.lower() in (
                f"{_MP4_FREEFORM}{RG_GAIN}".lower(),
                f"{_MP4_FREEFORM}{RG_PEAK}".lower(),
            ):
                del audio.tags[key]
        audio.tags[f"{_MP4_FREEFORM}replaygain_track_gain"] = [
            MP4FreeForm(format_gain(rg.gain).encode("utf-8"))
        ]
        if rg.peak is not None:
            audio.tags[f"{_MP4_FREEFORM}replaygain_track_peak"] = [
                MP4FreeForm(format_peak(rg.peak).encode("utf-8"))
            ]
        audio.save()
        return True
    if ext == ".opus":
        from mutagen.oggopus import OggOpus

        audio = OggOpus(path)
        audio[R128_GAIN.lower()] = [str(r128_gain(rg.lufs))]
        audio.save()
        return True
    return False


class FileBusyError(OSError):
    """The file could not be replaced (Windows sharing violation: open in another program,
    e.g. the player). Nothing was changed; the caller tries again later."""


TMP_SUFFIX = ".hcltmp"
REPLACE_RETRIES = 5
REPLACE_DELAY_S = 0.2


def write_replaygain_atomic(
    path: Path,
    rg: ReplayGain,
    *,
    retries: int = REPLACE_RETRIES,
    delay: float = REPLACE_DELAY_S,
    replace: Any = None,
    sleep: Any = None,
) -> bool:
    """`write_replaygain` on a copy next to the file, then `os.replace` (atomic on the same
    volume). mutagen may have to move the whole audio data (MP3 padding too small, M4A with
    `moov` in front) - done in place that is neither atomic nor safe for a reader of the
    file. A sharing violation on the replace is retried a few times, then `FileBusyError`
    (original untouched, copy removed)."""
    return _atomic(
        path,
        lambda tmp, ext: write_replaygain(tmp, rg, kind=ext),
        retries=retries,
        delay=delay,
        replace=replace,
        sleep=sleep,
    )


def _atomic(
    path: Path,
    writer: Any,
    *,
    retries: int = REPLACE_RETRIES,
    delay: float = REPLACE_DELAY_S,
    replace: Any = None,
    sleep: Any = None,
) -> bool:
    replace = replace or os.replace
    sleep = sleep or time.sleep
    path = Path(path)
    ext = path.suffix.lower()
    if ext not in (".mp3", ".m4a", ".mp4", ".opus"):
        return False
    tmp = path.with_name(path.name + TMP_SUFFIX)
    try:
        tmp.unlink(missing_ok=True)  # leftover of a crash
        shutil.copy2(path, tmp)
        if not writer(tmp, ext):
            return False
        for attempt in range(max(1, retries)):
            try:
                replace(tmp, path)
                return True
            except PermissionError as exc:  # WinError 5/32: open without FILE_SHARE_DELETE
                if attempt + 1 >= max(1, retries):
                    raise FileBusyError(str(exc)) from exc
                sleep(delay * (attempt + 1))
        return False  # pragma: no cover
    finally:
        try:
            tmp.unlink(missing_ok=True)
        except OSError:
            pass


def write_tempo(
    path: Path,
    *,
    bpm: float | None,
    key: str | None,
    kind: str | None = None,
    overwrite: bool = True,
) -> bool:
    """v0.14.0: tempo and key tags (mutagen tag write only, audio untouched). MP3: ID3 TBPM
    (integer, the ID3 convention) and TKEY («Am», «F#»); M4A: `tmpo` + freeform `initialkey`;
    Opus: Vorbis comments BPM / INITIALKEY. False for other containers.

    Review v0.14.0 M3: a None value never removes a tag (an uncertain estimate leaves what is
    there), and with `overwrite=False` an existing value (e.g. from Rekordbox or Mixed In Key)
    is kept - only missing tags are added."""
    path = Path(path)
    ext = (kind or path.suffix).lower()
    bpm_text = str(int(round(bpm))) if bpm else None
    key_text = str(key)[:3] if key else None
    if ext == ".mp3":
        try:
            tags = ID3(path)
        except ID3NoHeaderError:
            tags = ID3()
        changed = False
        for frame, cls, value in (("TBPM", TBPM, bpm_text), ("TKEY", TKEY, key_text)):
            if not value or (not overwrite and tags.getall(frame)):
                continue
            tags.delall(frame)
            tags.add(cls(encoding=3, text=[value]))
            changed = True
        if changed:
            tags.save(path, v2_version=4)
        return True
    if ext in (".m4a", ".mp4"):
        from mutagen.mp4 import MP4, MP4FreeForm

        audio = MP4(path)
        if audio.tags is None:
            audio.add_tags()
        changed = False
        if bpm_text and (overwrite or not audio.tags.get("tmpo")):
            audio.tags["tmpo"] = [int(bpm_text)]
            changed = True
        kname = f"{_MP4_FREEFORM}initialkey"
        if key_text and (overwrite or not audio.tags.get(kname)):
            audio.tags[kname] = [MP4FreeForm(key_text.encode("utf-8"))]
            changed = True
        if changed:
            audio.save()
        return True
    if ext == ".opus":
        from mutagen.oggopus import OggOpus

        audio = OggOpus(path)
        changed = False
        for name, value in (("bpm", bpm_text), ("initialkey", key_text)):
            if value and (overwrite or name not in audio):
                audio[name] = [value]
                changed = True
        if changed:
            audio.save()
        return True
    return False


def write_tempo_atomic(
    path: Path, *, bpm: float | None, key: str | None, overwrite: bool = True, **kw: Any
) -> bool:
    """`write_tempo` on a copy + `os.replace` (see `write_replaygain_atomic`)."""
    return _atomic(
        path,
        lambda tmp, ext: write_tempo(tmp, bpm=bpm, key=key, kind=ext, overwrite=overwrite),
        **kw,
    )


def read_tempo(path: Path) -> tuple[str | None, str | None]:
    """(TBPM text, TKEY text) of an MP3, else (None, None)."""
    try:
        tags = ID3(path)
    except Exception:
        return None, None
    b = tags.get("TBPM")
    k = tags.get("TKEY")
    return (str(b.text[0]) if b and b.text else None, str(k.text[0]) if k and k.text else None)


def read_replaygain(path: Path) -> ReplayGain | None:
    """ReplayGain of a file (our own tags or those of another tool), None if absent/unreadable.
    Opus: R128_TRACK_GAIN is converted to the -18 LUFS reference (+5 dB)."""
    path = Path(path)
    ext = path.suffix.lower()
    try:
        if ext == ".mp3":
            try:
                tags = ID3(path)
            except ID3NoHeaderError:
                return None
            vals = {f.desc.upper(): (f.text[0] if f.text else "") for f in tags.getall("TXXX")}
            gain = parse_gain(vals.get(RG_GAIN))
            return None if gain is None else ReplayGain(gain, parse_peak(vals.get(RG_PEAK)))
        if ext in (".m4a", ".mp4"):
            from mutagen.mp4 import MP4

            tags = MP4(path).tags or {}
            vals = {}
            for key, value in tags.items():
                if key.lower().startswith(_MP4_FREEFORM.lower()) and value:
                    raw = value[0]
                    vals[key[len(_MP4_FREEFORM) :].upper()] = bytes(raw).decode("utf-8", "replace")
            gain = parse_gain(vals.get(RG_GAIN))
            return None if gain is None else ReplayGain(gain, parse_peak(vals.get(RG_PEAK)))
        if ext in (".opus", ".ogg"):
            from mutagen import File as MutagenAny

            f = MutagenAny(path)
            tags = getattr(f, "tags", None) or {}
            vals = {
                str(k).upper(): (v[0] if isinstance(v, list) and v else v) for k, v in tags.items()
            }
            if (r128 := vals.get(R128_GAIN)) is not None:
                try:
                    return ReplayGain(round(int(str(r128).strip()) / 256 + 5.0, 2), None)
                except ValueError:
                    pass
            gain = parse_gain(vals.get(RG_GAIN))
            return None if gain is None else ReplayGain(gain, parse_peak(vals.get(RG_PEAK)))
    except Exception:  # damaged/foreign file: no ReplayGain, never an exception for the player
        log.debug("ReplayGain not readable: %s", path, exc_info=True)
    return None
