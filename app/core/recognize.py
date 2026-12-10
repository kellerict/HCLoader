"""Recognise tracks in a mix (v0.16.0): index of own single tracks, mix scan, review, accept.

docs/decisions.md «Recognise tracks in a mix». Two ways, combined:

A) **Offline against the user's own tracks** (this module + core/landmarks.py). Single tracks
   (library items up to `recognition.max_track_minutes`, files of `recognition.tracks_folder`)
   are decoded by ffmpeg (mono, 8 kHz, low priority) and fingerprinted; the landmark hashes go
   into `track_prints` (SQLite). A mix is decoded as one stream and scanned in 15-s windows
   every 10 s; each window is matched against an in-memory index of all prints (with speed
   variants for DJ pitch/tempo changes). Consecutive window hits become segments
   «00:00-02:39 Artist - Title» with a confidence. The scan saves its windows every few
   windows: a cancelled or interrupted scan resumes where it stopped (as long as the index
   did not change in between).
B) **Recognition service for the gaps** (optional, core/recogservice.py does the network):
   short snippets from ranges A left open, at most `service_max_per_mix` per mix, through a
   quota with backoff. Snippets are cut here with ffmpeg (offline); only the bytes go to the
   service module.

Review: proposals are stored per mix (`recognition_segments`). The user edits, accepts or
rejects them; user decisions are never replaced by a later run. Timed tracks of an existing
tracklist (v0.6: chapters, description, CUE, ID3) fill ranges recognition left open, as
proposals of source `tracklist`. Accepting writes a CUE file next to the mix and ID3 chapters
(MP3, if `download.write_id3_chapters`) and stores the tracklist with source `recognised`,
which the tracklist pass keeps.

No GUI here, no yt-dlp, no network (except through recogservice).
"""

from __future__ import annotations

import base64
import hashlib
import json
import logging
import os
import subprocess
import sys
import threading
import time
from collections.abc import Callable, Iterable, Mapping, Sequence
from dataclasses import dataclass
from pathlib import Path
from typing import Any

from . import landmarks, tagging, tracklist
from .binaries import _NO_WINDOW, ffmpeg_path
from .db import Database, now_iso
from .i18n import tr
from .paths import long_path

log = logging.getLogger(__name__)

VERSION = landmarks.VERSION
K_STAMP = "recognition.index_stamp"  # changes whenever prints are added, changed or removed
K_LAST_INDEX = "recognition.index_last"
INDEX_PAGE = 200  # prints per page while building the in-memory index
RAM_PER_ENTRY = 10  # bytes per hash in the in-memory index (uint32 + int32 + uint16)
K_STALE = "recognition.folder_unreachable"  # tracks folder missing at the last pass
K_BACKUP = "recognition.backup."  # + video id: CUE/chapters before the first acceptance
K_SPEED = "recognition.speed"  # measured work seconds per hour of mix (runtime estimate)
DEFAULT_SPEED_S = 40.0  # offline: ~30-60 s for a one-hour mix (decode + match)
INDEX_TRACK_S = 2.0  # decode + fingerprint of one single track (rough)
SERVICE_REQUEST_S = 12.0  # snippet cut + upload + answer, plus the quota spacing
AUDIO_EXTS = (".mp3", ".m4a", ".opus", ".ogg", ".oga", ".flac", ".aac", ".wav", ".webm")
MIN_TRACK_S = 30.0
MAX_FOLDER_FILES = 20000
SAVE_EVERY = 6  # windows between two saves of the scan state
GAP_MIN_S = 40.0  # shorter open ranges are crossfades, not missing tracks
SERVICE_STEP_S = 150.0  # one snippet per this much of a gap
SERVICE_CONFIDENCE = 0.7  # the service gives no score; its hits rank below a clear own match
TRACKLIST_COVER = 0.5  # a timed tracklist entry is proposed if less than this is covered
FFMPEG_TIMEOUT_S = 45 * 60
CHUNK = 64 * 1024
SOURCES = ("own", "service", "tracklist", "manual")
STATES = ("open", "accepted", "rejected")
_BELOW_NORMAL = getattr(subprocess, "BELOW_NORMAL_PRIORITY_CLASS", 0)


class RecognitionError(Exception):
    """User-facing error (translated). `permanent=False`: not the file's fault."""

    def __init__(self, message: str, *, permanent: bool = True) -> None:
        super().__init__(message)
        self.permanent = permanent


def _np() -> Any:
    try:
        import numpy

        return numpy
    except ImportError as exc:
        raise RecognitionError(tr("recognition.no_numpy"), permanent=False) from exc


def numpy_available() -> bool:
    try:
        _np()
        return True
    except RecognitionError:
        return False


# --------------------------------------------------------------------------- ffmpeg


def pcm_command(exe: Path | str, path: Path | str, start: float = 0.0) -> list[str]:
    cmd = [str(exe), "-hide_banner", "-nostdin", "-nostats", "-v", "error", "-threads", "1"]
    if start > 0:
        cmd += ["-ss", f"{start:.3f}"]
    cmd += ["-i", long_path(path), "-map", "0:a:0", "-vn", "-sn", "-dn"]
    cmd += ["-ac", "1", "-ar", str(landmarks.RATE), "-f", "s16le", "-"]
    return cmd


def snippet_command(exe: Path | str, path: Path | str, start: float, length: float) -> list[str]:
    """A short MP3 snippet for the recognition service (mono, 44.1 kHz, 96 kbit/s)."""
    return [
        str(exe),
        *("-hide_banner", "-nostdin", "-nostats", "-v", "error", "-threads", "1"),
        *("-ss", f"{max(0.0, start):.3f}", "-t", f"{length:.3f}", "-i", long_path(path)),
        *("-map", "0:a:0", "-vn", "-sn", "-dn", "-ac", "1", "-ar", "44100"),
        *("-c:a", "libmp3lame", "-b:a", "96k", "-f", "mp3", "-"),
    ]


def _run_ffmpeg(
    cmd: list[str],
    on_data: Callable[[bytes], None],
    *,
    cancel: threading.Event | None,
    popen: Callable[..., Any],
    timeout_s: float,
    path: Path | str,
) -> bool:
    """Run ffmpeg at low priority and hand its stdout over in chunks. False = cancelled."""
    try:
        proc = popen(
            cmd,
            stdin=subprocess.DEVNULL,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            creationflags=_NO_WINDOW | _BELOW_NORMAL,
        )
    except OSError as exc:
        raise RecognitionError(tr("analysis.ffmpeg_failed", error=exc)) from exc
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

    t = threading.Thread(target=drain, name="hcloader-recognition-err", daemon=True)
    t.start()
    cancelled = False
    timed_out = threading.Event()

    def watchdog() -> None:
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
                raise RecognitionError(tr("analysis.ffmpeg_failed", error="timeout"))
            if not data:
                break
            on_data(data)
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
        return False
    if timed_out.is_set():
        raise RecognitionError(tr("analysis.ffmpeg_failed", error="timeout"))
    if proc.returncode not in (0, None):
        text = b"".join(err_chunks).decode("utf-8", "replace").strip().splitlines()
        msg = tr("analysis.ffmpeg_failed", error=(text[-1] if text else proc.returncode))
        raise RecognitionError(msg, permanent=Path(path).is_file())
    return True


def _ffmpeg(exe: Path | str | None, popen: Callable[..., Any]) -> Path | str:
    exe = exe or ffmpeg_path()
    if not Path(exe).exists() and popen is subprocess.Popen:
        raise RecognitionError(tr("analysis.no_ffmpeg"), permanent=False)
    return exe


def stream_pcm(
    path: Path,
    on_block: Callable[[Any], None],
    *,
    start: float = 0.0,
    cancel: threading.Event | None = None,
    exe: Path | str | None = None,
    popen: Callable[..., Any] = subprocess.Popen,
    timeout_s: float = FFMPEG_TIMEOUT_S,
) -> bool:
    """Decode `path` from `start` and pass int16 sample blocks to `on_block`. False =
    cancelled."""
    np = _np()
    exe = _ffmpeg(exe, popen)
    rest = [b""]

    def on_data(data: bytes) -> None:
        data = rest[0] + data
        cut = len(data) // 2 * 2
        rest[0] = data[cut:]
        if cut:
            on_block(np.frombuffer(data[:cut], dtype="<i2"))

    return _run_ffmpeg(
        pcm_command(exe, path, start),
        on_data,
        cancel=cancel,
        popen=popen,
        timeout_s=timeout_s,
        path=path,
    )


def decode_track(
    path: Path,
    *,
    cancel: threading.Event | None = None,
    exe: Path | str | None = None,
    popen: Callable[..., Any] = subprocess.Popen,
) -> Any | None:
    """The whole (short) track as float32 samples at landmarks.RATE. None = cancelled."""
    np = _np()
    blocks: list[Any] = []
    ok = stream_pcm(path, blocks.append, cancel=cancel, exe=exe, popen=popen, timeout_s=600)
    if not ok:
        return None
    if not blocks:
        return np.zeros(0, dtype=np.float32)
    return np.concatenate(blocks).astype(np.float32) / 32768.0


def extract_snippet(
    path: Path,
    start: float,
    length: float,
    *,
    cancel: threading.Event | None = None,
    exe: Path | str | None = None,
    popen: Callable[..., Any] = subprocess.Popen,
) -> bytes | None:
    """MP3 bytes of `length` seconds from `start` (for the service). None = cancelled."""
    exe = _ffmpeg(exe, popen)
    out = bytearray()
    ok = _run_ffmpeg(
        snippet_command(exe, path, start, length),
        out.extend,
        cancel=cancel,
        popen=popen,
        timeout_s=120,
        path=path,
    )
    return bytes(out) if ok else None


# --------------------------------------------------------------------------- names


def split_name(text: str, fallback_artist: str = "") -> tuple[str, str]:
    """«Artist - Title (Remix)» -> (artist, title incl. version); no artist -> fallback."""
    t = tracklist.parse_track(text or "")
    if t is None:
        return fallback_artist, (text or "").strip()
    title = t.title + (f" ({t.version})" if t.version else "")
    artist = t.artist if t.artist and t.artist != "ID" else fallback_artist
    return artist, title


def display(artist: str, title: str) -> str:
    return f"{artist} - {title}" if artist and title else (title or artist)


# --------------------------------------------------------------------------- index


@dataclass
class Candidate:
    path: str
    video_id: str | None
    artist: str
    title: str
    duration: float | None
    size: int | None = None
    mtime: float | None = None


def _stat(path: Path) -> tuple[int, float] | None:
    try:  # long_path: \\?\ prefix on Windows for paths over 260 characters
        st = Path(long_path(path)).stat()
    except OSError:
        return None
    return int(st.st_size), float(st.st_mtime)


def _norm(path: str | Path) -> str:
    return os.path.normcase(os.path.abspath(str(path)))


def library_candidates(db: Database, settings: Any) -> list[Candidate]:
    """Library items that are single tracks (known duration up to max_track_minutes)."""
    cfg = settings.recognition
    if not cfg.include_library:
        return []
    limit = float(cfg.max_track_minutes) * 60
    rows = db.query(
        "SELECT id, file_path, title, channel_name, duration FROM videos "
        "WHERE status = 'done' AND file_path IS NOT NULL AND duration IS NOT NULL "
        "AND duration >= ? AND duration <= ? ORDER BY id",
        (MIN_TRACK_S, limit),
    )
    out = []
    for r in rows:
        artist, title = split_name(r.get("title") or "", r.get("channel_name") or "")
        out.append(Candidate(r["file_path"], r["id"], artist, title, float(r["duration"])))
    return out


def folder_root(folder: str) -> Path | None:
    return Path(os.path.expandvars(os.path.expanduser(folder))) if folder else None


def folder_files(folder: str, cancel: threading.Event | None = None) -> list[Path]:
    root = folder_root(folder)
    if root is None or not root.is_dir():
        return []
    from .importer import iter_audio_files  # lazy: importer imports a lot

    out: list[Path] = []
    for p in iter_audio_files(root, cancel):
        out.append(p)
        if len(out) >= MAX_FOLDER_FILES:
            log.warning(tr("recognition.folder_capped", n=MAX_FOLDER_FILES))
            break
    return out


def _folder_candidate(
    path: Path, known: Mapping[str, Any] | None, limit: float
) -> Candidate | None:
    st = _stat(path)
    if st is None:
        return None
    size, mtime = st
    if known and known.get("size") == size and known.get("mtime") == mtime:
        dur = known.get("duration")
        if dur is not None and float(dur) > limit:
            return None
        return Candidate(
            str(path), None, known.get("artist") or "", known.get("title") or "", dur, size, mtime
        )
    from .importer import read_file

    info = read_file(path)
    dur = info.get("duration")
    if dur is not None and (float(dur) > limit or float(dur) < MIN_TRACK_S):
        return None  # a mix, or a jingle/sample too short to say anything
    artist, title = str(info.get("artist") or ""), str(info.get("title") or "")
    if not title:
        artist2, title = split_name(path.stem)
        artist = artist or artist2
    return Candidate(str(path), None, artist, title, dur, size, mtime)


def _print_rows(db: Database) -> dict[str, dict[str, Any]]:
    rows = db.query(
        "SELECT id, path, video_id, artist, title, duration, size, mtime, version, count, error "
        "FROM track_prints"
    )
    return {_norm(r["path"]): r for r in rows}


def _bump_stamp(db: Database) -> None:
    db.set_state(K_STAMP, f"{now_iso()}#{time.monotonic_ns()}")


def index_pass(
    db: Database,
    settings_provider: Callable[[], Any],
    *,
    scope: str = "new",
    progress: Callable[[dict[str, Any]], None] | None = None,
    cancel: threading.Event | None = None,
    between: Callable[[], None] | None = None,
    decoder: Callable[..., Any] = decode_track,
) -> dict[str, Any]:
    """Bring the track index up to date: new/changed single tracks are fingerprinted, prints
    of files that are gone (or no longer wanted) are removed. Resumable (every file is stored
    at once), cancellable between files. scope «all» fingerprints everything again."""
    settings = settings_provider()
    cfg = settings.recognition
    res: dict[str, Any] = {
        "ok": True,
        "total": 0,
        "done": 0,
        "indexed": 0,
        "failed": 0,
        "removed": 0,
        "cancelled": False,
    }
    known = _print_rows(db)
    cands: dict[str, Candidate] = {}
    for c in library_candidates(db, settings):
        cands.setdefault(_norm(c.path), c)
    limit = float(cfg.max_track_minutes) * 60
    for p in folder_files(cfg.tracks_folder, cancel):
        if cancel is not None and cancel.is_set():
            res["cancelled"] = True
            return res
        key = _norm(p)
        if key in cands:
            continue
        c = _folder_candidate(p, known.get(key), limit)
        if c is not None:
            cands[key] = c
    if cancel is not None and cancel.is_set():
        res["cancelled"] = True
        return res
    # review m1: a tracks folder that is configured but not reachable (USB/NAS unplugged)
    # keeps its prints; they are only removed when the folder itself is there
    root = folder_root(cfg.tracks_folder)
    reachable = root is None or root.is_dir()
    if reachable:
        db.delete_state(K_STALE)
    else:
        db.set_state(K_STALE, "1")
        log.warning(tr("recognition.folder_unreachable", folder=root.name or str(root)))
    gone = [
        r["id"]
        for k, r in known.items()
        if k not in cands and (reachable or r.get("video_id") is not None)
    ]
    if gone:
        with db.transaction():
            for pid in gone:
                db.execute("DELETE FROM track_prints WHERE id = ?", (pid,))
        res["removed"] = len(gone)
        _bump_stamp(db)
    todo: list[Candidate] = []
    for key, c in cands.items():
        st = (c.size, c.mtime) if c.size is not None else _stat(Path(c.path))
        if st is None:
            continue
        c.size, c.mtime = st
        r = known.get(key)
        if scope == "all" or r is None:
            todo.append(c)
            continue
        if r.get("size") != c.size or r.get("mtime") != c.mtime or r.get("version") != VERSION:
            todo.append(c)
            continue
        if (r.get("artist"), r.get("title"), r.get("video_id")) != (c.artist, c.title, c.video_id):
            db.execute(
                "UPDATE track_prints SET artist = ?, title = ?, video_id = ? WHERE id = ?",
                (c.artist, c.title, c.video_id, r["id"]),
            )
    res["total"] = len(todo)
    if todo and decoder is decode_track:
        if not ffmpeg_path().exists():
            return {**res, "ok": False, "error": tr("analysis.no_ffmpeg")}
        if not numpy_available():
            return {**res, "ok": False, "error": tr("recognition.no_numpy")}
    changed = False
    for i, c in enumerate(todo, 1):
        if between is not None:
            between()
        if cancel is not None and cancel.is_set():
            res["cancelled"] = True
            break
        try:
            samples = decoder(Path(c.path), cancel=cancel)
            if samples is None:
                res["cancelled"] = True
                break
            h, t = landmarks.track_hashes(samples)
            hb, tb = landmarks.pack(h, t)
            dur = c.duration or (len(samples) / landmarks.RATE if len(samples) else None)
            _store_print(db, c, dur, len(h), hb, tb, None)
            res["indexed"] += 1
        except RecognitionError as exc:
            if exc.permanent:
                _store_print(db, c, c.duration, 0, None, None, str(exc)[:300])
            res["failed"] += 1
            log.warning(tr("recognition.index_failed", path=Path(c.path).name, error=exc))
        except Exception as exc:
            log.warning(tr("recognition.index_failed", path=Path(c.path).name, error=exc))
            log.debug("Track print failed", exc_info=True)
            _store_print(db, c, c.duration, 0, None, None, str(exc)[:300])
            res["failed"] += 1
        changed = True
        res["done"] = i
        if progress is not None:
            progress({k: res[k] for k in ("done", "total", "indexed", "failed")})
    if changed:
        _bump_stamp(db)
    if not res["cancelled"]:
        db.set_state(K_LAST_INDEX, now_iso())
    return res


def _store_print(
    db: Database,
    c: Candidate,
    duration: float | None,
    count: int,
    hashes: bytes | None,
    frames: bytes | None,
    error: str | None,
) -> None:
    db.execute(
        "INSERT INTO track_prints(path, video_id, artist, title, duration, size, mtime, version,"
        " count, hashes, frames, indexed, error) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?) "
        "ON CONFLICT(path) DO UPDATE SET video_id = excluded.video_id, artist = excluded.artist,"
        " title = excluded.title, duration = excluded.duration, size = excluded.size,"
        " mtime = excluded.mtime, version = excluded.version, count = excluded.count,"
        " hashes = excluded.hashes, frames = excluded.frames, indexed = excluded.indexed,"
        " error = excluded.error",
        (
            c.path,
            c.video_id,
            c.artist[:200],
            c.title[:300],
            duration,
            c.size,
            c.mtime,
            VERSION,
            count,
            hashes,
            frames,
            now_iso(),
            error,
        ),
    )


def index_status(db: Database) -> dict[str, Any]:
    row = (
        db.query_one(
            "SELECT COUNT(*) AS n, SUM(CASE WHEN count > 0 THEN 1 ELSE 0 END) AS ok, "
            "SUM(CASE WHEN error IS NOT NULL THEN 1 ELSE 0 END) AS failed, "
            "SUM(COALESCE(LENGTH(hashes), 0) + COALESCE(LENGTH(frames), 0)) AS bytes, "
            "SUM(CASE WHEN video_id IS NULL THEN 1 ELSE 0 END) AS folder, "
            "SUM(CASE WHEN count > 0 THEN count ELSE 0 END) AS entries "
            "FROM track_prints"
        )
        or {}
    )
    return {
        "tracks": int(row.get("ok") or 0),
        "failed": int(row.get("failed") or 0),
        "folder": int(row.get("folder") or 0),
        "size_mb": round(int(row.get("bytes") or 0) / 1_048_576, 1),
        # memory while a recognition job runs (freed when the queue is idle)
        "ram_mb": round(int(row.get("entries") or 0) * RAM_PER_ENTRY / 1_048_576, 1),
        "stale": db.get_state(K_STALE) == "1",
        "last_build": db.get_state(K_LAST_INDEX),
    }


_CACHE: dict[str, Any] = {"stamp": None, "index": None, "meta": None}
_CACHE_LOCK = threading.Lock()


def load_index(db: Database) -> tuple[landmarks.Index, dict[int, dict[str, Any]], str]:
    """In-memory index of all prints (cached until the stored index changes)."""
    stamp = db.get_state(K_STAMP) or ""
    with _CACHE_LOCK:
        if _CACHE["stamp"] == stamp and _CACHE["index"] is not None:
            return _CACHE["index"], _CACHE["meta"], stamp
    total = db.query_one(
        "SELECT SUM(count) AS n FROM track_prints WHERE count > 0 AND version = ?", (VERSION,)
    )
    meta: dict[int, dict[str, Any]] = {}

    def prints() -> Iterable[tuple[int, Any, Any]]:
        # page by page: never all BLOBs at once, and the DB lock only per page (review M2)
        last = -1
        while True:
            page = db.query(
                "SELECT id, video_id, artist, title, duration, hashes, frames FROM track_prints "
                "WHERE count > 0 AND version = ? AND id > ? ORDER BY id LIMIT ?",
                (VERSION, last, INDEX_PAGE),
            )
            if not page:
                return
            for r in page:
                last = int(r["id"])
                meta[last] = {
                    "artist": r["artist"],
                    "title": r["title"],
                    "duration": r["duration"],
                    "video_id": r["video_id"],
                }
                yield (last, *landmarks.unpack(r["hashes"], r["frames"]))

    index = landmarks.Index(prints(), total=int((total or {}).get("n") or 0))
    with _CACHE_LOCK:
        _CACHE.update(stamp=stamp, index=index, meta=meta)
    return index, meta, stamp


def clear_cache() -> None:
    with _CACHE_LOCK:
        _CACHE.update(stamp=None, index=None, meta=None)


# --------------------------------------------------------------------------- estimates


def estimate(db: Database, settings: Any, duration: float | None) -> dict[str, int]:
    """Rough runtime in seconds: offline scan (measured speed of earlier scans, default
    ~40 s per hour of mix) and the service part (requests x spacing/answer time)."""
    try:
        speed = float(db.get_state(K_SPEED) or DEFAULT_SPEED_S)
    except ValueError:
        speed = DEFAULT_SPEED_S
    hours = max(0.1, float(duration or 3600) / 3600)
    offline = int(round(10 + speed * hours))
    n = int(settings.recognition.service_max_per_mix)
    service = int(round(n * SERVICE_REQUEST_S))
    pending = pending_library_tracks(db, settings)
    return {
        "offline_s": offline,
        "service_s": service,
        # review m4: library tracks not in the index yet are fingerprinted first
        "index_s": int(round(pending * INDEX_TRACK_S)),
        "index_pending": pending,
    }


def pending_library_tracks(db: Database, settings: Any) -> int:
    """Library single tracks that have no current print yet (the extra folder is not walked
    here: that would touch the disk for an estimate)."""
    known = {
        _norm(r["path"])
        for r in db.query("SELECT path FROM track_prints WHERE version = ?", (VERSION,))
    }
    return sum(1 for c in library_candidates(db, settings) if _norm(c.path) not in known)


def _note_speed(db: Database, seconds: float, duration: float) -> None:
    if duration < 600 or seconds <= 0:
        return
    speed = seconds / (duration / 3600)
    try:
        old = float(db.get_state(K_SPEED) or 0)
    except ValueError:
        old = 0.0
    new = speed if not old else 0.7 * old + 0.3 * speed
    db.set_state(K_SPEED, f"{max(5.0, min(new, 900.0)):.1f}")


# --------------------------------------------------------------------------- mix scan


def _mix_row(db: Database, video_id: str) -> dict[str, Any]:
    row = db.get_video(video_id)
    if not row or row.get("status") != "done" or not row.get("file_path"):
        raise RecognitionError(tr("library.not_in_library"), permanent=False)
    return row


def get_state(db: Database, video_id: str) -> dict[str, Any] | None:
    return db.query_one("SELECT * FROM recognitions WHERE video_id = ?", (video_id,))


def _save_state(db: Database, video_id: str, **fields: Any) -> None:
    cols = list(fields)
    db.execute(
        f"INSERT INTO recognitions(video_id, started, {', '.join(cols)}) "
        f"VALUES (?, ?, {', '.join('?' for _ in cols)}) "
        f"ON CONFLICT(video_id) DO UPDATE SET {', '.join(f'{c} = excluded.{c}' for c in cols)}",
        (video_id, now_iso(), *fields.values()),
    )


class _Scanner:
    """Cuts the decoded stream into windows (WINDOW_S long, every HOP_S) and matches each."""

    def __init__(
        self,
        index: landmarks.Index,
        start_s: float,
        *,
        pitch: float,
        key_lock: bool,
        on_window: Callable[[landmarks.WindowMatch], None],
        exclude: Any = None,
    ) -> None:
        np = _np()
        self._np = np
        self._index = index
        self._pos = start_s
        self._pitch = pitch
        self._key_lock = key_lock
        self._on = on_window
        self._exclude = exclude
        self._buf = np.zeros(0, dtype=np.int16)
        self._win = int(landmarks.WINDOW_S * landmarks.RATE)
        self._hop = int(landmarks.HOP_S * landmarks.RATE)

    def feed(self, block: Any) -> None:
        self._buf = self._np.concatenate([self._buf, block])
        while len(self._buf) >= self._win:
            self._match(self._buf[: self._win])
            self._buf = self._buf[self._hop :]
            self._pos += landmarks.HOP_S

    def finish(self) -> None:
        if len(self._buf) >= 5 * landmarks.RATE:
            self._match(self._buf)
            self._pos += landmarks.HOP_S
            self._buf = self._buf[:0]

    def _match(self, samples: Any) -> None:
        x = samples.astype(self._np.float32) / 32768.0
        w = landmarks.match_window(
            self._index,
            x,
            self._pos,
            pitch_pct=self._pitch,
            key_lock=self._key_lock,
            exclude=self._exclude,
        )
        self._on(w)


def _windows_of(state: Mapping[str, Any] | None) -> list[landmarks.WindowMatch]:
    try:
        raw = json.loads((state or {}).get("windows") or "[]")
    except ValueError:
        raw = []
    return [landmarks.WindowMatch.from_dict(d) for d in raw if isinstance(d, dict)]


def run_mix(
    db: Database,
    settings: Any,
    video_id: str,
    *,
    restart: bool = False,
    cancel: threading.Event | None = None,
    progress: Callable[[dict[str, Any]], None] | None = None,
    decoder: Callable[..., bool] = stream_pcm,
    index_loader: Callable[[Database], tuple[Any, dict[int, dict[str, Any]], str]] = load_index,
    clock: Callable[[], float] = time.monotonic,
) -> dict[str, Any]:
    """Offline scan of one mix against the track index -> {ok, id, segments, cancelled?,
    resumed?, error?}. Resumes a scan that stopped (same index), otherwise starts over."""
    try:
        row = _mix_row(db, video_id)
    except RecognitionError as exc:
        return {"ok": False, "id": video_id, "error": str(exc)}
    path = Path(row["file_path"])
    if not path.is_file():
        return {"ok": False, "id": video_id, "error": tr("player.file_missing")}
    index, meta, stamp = index_loader(db)
    if not len(index):
        return {"ok": False, "id": video_id, "error": tr("recognition.index_empty")}
    duration = float(row.get("duration") or 0) or None
    state = get_state(db, video_id)
    same = state is not None and state.get("index_stamp") == stamp and not restart
    if same and state.get("state") == "done":
        return {"ok": True, "id": video_id, "skipped": True, **_summary(db, video_id)}
    gen = generation(video_id)
    alive = lambda: generation(video_id) == gen  # noqa: E731  (False after a discard)
    resumed = bool(same and (state.get("scanned") or 0) > 0)
    windows = _windows_of(state) if resumed else []
    start = float(state.get("scanned") or 0) if resumed else 0.0
    _save_state(
        db,
        video_id,
        state="running",
        duration=duration,
        scanned=start,
        windows=json.dumps([w.to_dict() for w in windows]),
        index_stamp=stamp,
        error=None,
        finished=None,
    )
    cfg = settings.recognition
    excluded = {pid for pid, m in meta.items() if m.get("video_id") == video_id}
    own_no = {i for i, k in enumerate(index.keys) if int(k) in excluded}
    t0 = clock()
    pending: list[int] = [0]
    scanned = [start]

    def save() -> None:
        if not alive():
            return
        _save_state(
            db,
            video_id,
            scanned=scanned[0],
            windows=json.dumps([w.to_dict() for w in windows]),
        )

    def on_window(w: landmarks.WindowMatch) -> None:
        if w.track is not None and w.track < len(index.keys):
            pid = int(index.keys[w.track])
            w.track = None if pid in excluded else pid
        else:
            w.track = None
        if w.track is not None:
            windows.append(w)
        scanned[0] = w.start + landmarks.HOP_S
        pending[0] += 1
        if pending[0] >= SAVE_EVERY:
            pending[0] = 0
            save()
        if progress is not None:
            done_s = min(scanned[0], duration or scanned[0])
            el = clock() - t0
            part = (done_s - start) / max(1.0, (duration or done_s) - start)
            eta = int(el / part - el) if part > 0.02 else None
            progress(
                {"step": "scan", "done": int(done_s), "total": int(duration or 0), "eta_s": eta}
            )

    scanner = _Scanner(
        index,
        start,
        pitch=float(cfg.pitch_range),
        key_lock=bool(cfg.key_lock),
        on_window=on_window,
        exclude=own_no,
    )
    try:
        ok = decoder(path, scanner.feed, start=start, cancel=cancel)
    except RecognitionError as exc:
        save()
        if alive():
            _save_state(db, video_id, state="error", error=str(exc)[:300])
        return {"ok": False, "id": video_id, "error": str(exc)}
    if not ok or not alive():
        save()
        return {"ok": True, "id": video_id, "cancelled": True}
    scanner.finish()
    if duration is None:
        duration = scanned[0]
    durations = {pid: m.get("duration") for pid, m in meta.items()}
    segs = segments_from_windows(windows, durations, duration)
    items = [
        {
            "start": s.start,
            "end": s.end,
            "artist": meta.get(s.track, {}).get("artist") or "",
            "title": meta.get(s.track, {}).get("title") or "",
            "confidence": s.confidence,
            "ref": str(s.track),
        }
        for s in segs
    ]
    with db.transaction():
        if not alive():
            return {"ok": True, "id": video_id, "cancelled": True}
        store_proposals(db, video_id, "own", items, _in_tx=True)
        propose_tracklist(db, video_id, duration, _in_tx=True)
    save()
    _save_state(db, video_id, state="done", duration=duration, finished=now_iso())
    _note_speed(db, clock() - t0, duration - start)
    return {"ok": True, "id": video_id, "resumed": resumed, **_summary(db, video_id)}


def segments_from_windows(
    windows: Sequence[landmarks.WindowMatch],
    durations: Mapping[int, float | None],
    mix_duration: float | None,
) -> list[landmarks.Segment]:
    """Segments with track = print id (window.track holds print ids)."""
    ids = sorted({int(w.track) for w in windows if w.track is not None})
    pos = {pid: i for i, pid in enumerate(ids)}
    local = [
        landmarks.WindowMatch(**{**w.to_dict(), "track": pos[int(w.track)]})
        for w in windows
        if w.track is not None
    ]
    segs = landmarks.segments(
        local, durations=[durations.get(pid) for pid in ids], mix_duration=mix_duration
    )
    for s in segs:
        s.track = ids[s.track]
    return segs


def _summary(db: Database, video_id: str) -> dict[str, Any]:
    rows = db.query(
        "SELECT source, state FROM recognition_segments WHERE video_id = ?", (video_id,)
    )
    return {
        "segments": len(rows),
        "own": sum(1 for r in rows if r["source"] == "own"),
        "service": sum(1 for r in rows if r["source"] == "service"),
        "open": sum(1 for r in rows if r["state"] == "open"),
    }


# --------------------------------------------------------------------------- proposals


def _overlap(a0: float, a1: float, b0: float, b1: float) -> float:
    return max(0.0, min(a1, b1) - max(a0, b0))


def store_proposals(
    db: Database,
    video_id: str,
    source: str,
    items: Iterable[Mapping[str, Any]],
    *,
    _in_tx: bool = False,
) -> int:
    """Replace the open proposals of `source` by `items`. User decisions (accepted, rejected,
    edited, manual) stay; a new item that mostly overlaps one of them is dropped, so a rejected
    track does not come back and an edited one is not doubled."""

    def work() -> int:
        # open tracklist proposals only fill what recognition leaves open: they make room
        drop = (source, "tracklist") if source in ("own", "service") else (source, source)
        db.execute(
            "DELETE FROM recognition_segments WHERE video_id = ? AND source IN (?, ?) "
            "AND state = 'open' AND edited = 0",
            (video_id, *drop),
        )
        kept = db.query(
            "SELECT start, end FROM recognition_segments WHERE video_id = ?", (video_id,)
        )
        n = 0
        for it in items:
            a, b = float(it["start"]), float(it["end"])
            if b - a < 1:
                continue
            if any(_overlap(a, b, k["start"], k["end"]) >= 0.5 * (b - a) for k in kept):
                continue
            db.execute(
                "INSERT INTO recognition_segments(video_id, start, end, artist, title, source,"
                " confidence, ref, state, edited, created) VALUES (?,?,?,?,?,?,?,?,'open',0,?)",
                (
                    video_id,
                    round(a, 2),
                    round(b, 2),
                    str(it.get("artist") or "")[:200],
                    str(it.get("title") or "")[:300],
                    source,
                    float(it.get("confidence") or 0),
                    str(it.get("ref") or "")[:500],
                    now_iso(),
                ),
            )
            kept.append({"start": a, "end": b})
            n += 1
        return n

    if _in_tx:
        return work()
    with db.transaction():
        return work()


def _existing_tracks(db: Database, video_id: str) -> tuple[str, list[dict[str, Any]]]:
    meta = db.query_one("SELECT source FROM tracklists WHERE video_id = ?", (video_id,))
    rows = db.query(
        "SELECT position, start, artist, title, version, is_id FROM tracks "
        "WHERE video_id = ? ORDER BY position",
        (video_id,),
    )
    return (meta or {}).get("source") or "none", rows


def propose_tracklist(
    db: Database, video_id: str, duration: float | None, *, _in_tx: bool = False
) -> int:
    """Timed tracks of the existing tracklist (chapters, description, CUE, ID3) that cover
    ranges the recognition left open become proposals of source `tracklist`."""
    source, rows = _existing_tracks(db, video_id)
    if source in ("none", "recognised"):
        return 0
    timed = [r for r in rows if r.get("start") is not None and not r.get("is_id")]
    timed.sort(key=lambda r: float(r["start"]))
    found = db.query(
        "SELECT start, end FROM recognition_segments WHERE video_id = ? AND source <> 'tracklist' "
        "AND state <> 'rejected'",
        (video_id,),
    )
    items = []
    for i, r in enumerate(timed):
        a = float(r["start"])
        b = float(timed[i + 1]["start"]) if i + 1 < len(timed) else float(duration or a + 180)
        if b - a < 5:
            continue
        covered = sum(_overlap(a, b, f["start"], f["end"]) for f in found)
        if covered >= TRACKLIST_COVER * (b - a):
            continue
        title = r["title"] + (f" ({r['version']})" if r.get("version") else "")
        items.append({"start": a, "end": b, "artist": r["artist"], "title": title, "ref": source})
    return store_proposals(db, video_id, "tracklist", items, _in_tx=_in_tx)


# --------------------------------------------------------------------------- service (B)


def _probed(state: Mapping[str, Any] | None) -> list[dict[str, Any]]:
    try:
        raw = json.loads((state or {}).get("service_done") or "[]")
    except ValueError:
        raw = []
    return [d for d in raw if isinstance(d, dict) and "t" in d]


def service_points(
    gaps_: Sequence[tuple[float, float]],
    budget: int,
    probed: Sequence[Mapping[str, Any]],
    snippet_s: float,
) -> list[tuple[float, tuple[float, float]]]:
    """Snippet centres for the gaps: one per SERVICE_STEP_S of a gap (at least one), longest
    gaps first, points already asked skipped; at most `budget`. -> [(centre, gap)]."""
    pts: list[tuple[float, float, tuple[float, float]]] = []
    for a, b in gaps_:
        n = max(1, int((b - a) // SERVICE_STEP_S))
        step = (b - a) / n
        for k in range(n):
            c = a + step * (k + 0.5)
            c = min(max(c, a + snippet_s / 2), b - snippet_s / 2)
            if any(abs(float(p["t"]) - c) < 20 for p in probed):
                continue
            pts.append((b - a, c, (a, b)))
    pts.sort(key=lambda x: (-x[0], x[1]))
    chosen = sorted(pts[: max(0, budget)], key=lambda x: x[1])
    return [(c, g) for _len, c, g in chosen]


def run_service(
    db: Database,
    settings: Any,
    video_id: str,
    client: Any,
    *,
    cancel: threading.Event | None = None,
    progress: Callable[[dict[str, Any]], None] | None = None,
    snippet: Callable[..., bytes | None] = extract_snippet,
) -> dict[str, Any]:
    """Ask the recognition service about the gaps the offline scan left (budget per mix,
    quota per hour). -> {ok, id, sent, found, cancelled?, error?, code?}"""
    from .recogservice import ServiceError

    try:
        row = _mix_row(db, video_id)
    except RecognitionError as exc:
        return {"ok": False, "id": video_id, "error": str(exc)}
    path = Path(row["file_path"])
    gen = generation(video_id)
    alive = lambda: generation(video_id) == gen  # noqa: E731  (False after a discard)
    state = get_state(db, video_id) or {}
    duration = float(state.get("duration") or row.get("duration") or 0)
    cfg = settings.recognition
    used = int(state.get("service_requests") or 0)
    budget = int(cfg.service_max_per_mix) - used
    res: dict[str, Any] = {"ok": True, "id": video_id, "sent": 0, "found": 0}
    if budget <= 0:
        return {**res, "budget_spent": True}
    segs = db.query(
        "SELECT start, end FROM recognition_segments WHERE video_id = ? "
        "AND source IN ('own','service','manual') AND state <> 'rejected'",
        (video_id,),
    )
    segs += db.query(
        "SELECT start, end FROM recognition_segments WHERE video_id = ? AND state = 'accepted' "
        "AND source = 'tracklist'",
        (video_id,),
    )
    open_ranges = landmarks.gaps(
        [(s["start"], s["end"]) for s in segs], duration, min_len=GAP_MIN_S
    )
    snip = float(cfg.snippet_seconds)
    probed = _probed(state)
    points = service_points(open_ranges, budget, probed, snip)
    results: list[tuple[float, tuple[float, float], Any]] = []
    total = len(points)
    for i, (centre, gap) in enumerate(points, 1):
        if cancel is not None and cancel.is_set():
            res["cancelled"] = True
            break
        try:
            data = snippet(path, centre - snip / 2, snip, cancel=cancel)
        except RecognitionError as exc:
            res.update(ok=False, error=str(exc))
            break
        if data is None:
            res["cancelled"] = True
            break
        try:
            hit = client.recognise(data, cancel)
        except ServiceError as exc:
            res.update(ok=False, error=exc.message, code=exc.code)
            if exc.code not in ("backoff", "hour"):
                used += 1  # the request went out
            break
        if hit is None and not getattr(client, "sent", True):  # cancelled before sending
            res["cancelled"] = True
            break
        used += 1
        res["sent"] += 1
        probed.append({"t": round(centre, 1), "hit": bool(hit)})
        if hit is not None:
            res["found"] += 1
            results.append((centre, gap, hit))
        if not alive():
            res["cancelled"] = True
            break
        _save_state(db, video_id, service_requests=used, service_done=json.dumps(probed))
        if cancel is not None and cancel.is_set():
            res["cancelled"] = True
            break
        if progress is not None:
            eta = int((total - i) * SERVICE_REQUEST_S)
            progress({"step": "service", "done": i, "total": total, "eta_s": eta})
    if not alive():
        return {**res, "cancelled": True}
    _save_state(db, video_id, service_requests=used, service_done=json.dumps(probed))
    items = _service_items(results, [p for p, _g in points])
    with db.transaction():
        if not alive():
            return {**res, "cancelled": True}
        old = db.query(
            "SELECT start, end, artist, title, confidence, ref FROM recognition_segments "
            "WHERE video_id = ? AND source = 'service' AND state = 'open' AND edited = 0",
            (video_id,),
        )
        store_proposals(db, video_id, "service", [*old, *items], _in_tx=True)
        propose_tracklist(db, video_id, duration, _in_tx=True)
    return res


def _service_items(
    results: Sequence[tuple[float, tuple[float, float], Any]], centres: Sequence[float]
) -> list[dict[str, Any]]:
    """Each hit covers its gap up to half-way to the neighbouring snippets; neighbours with
    the same track merge."""
    out: list[dict[str, Any]] = []
    allc = sorted(centres)
    for centre, (ga, gb), hit in sorted(results, key=lambda x: x[0]):
        i = allc.index(centre) if centre in allc else -1
        prev_c = allc[i - 1] if i > 0 else None
        next_c = allc[i + 1] if 0 <= i < len(allc) - 1 else None
        a = max(ga, (prev_c + centre) / 2) if prev_c is not None and prev_c > ga else ga
        b = min(gb, (centre + next_c) / 2) if next_c is not None and next_c < gb else gb
        item = {
            "start": a,
            "end": b,
            "artist": hit.artist,
            "title": hit.title,
            "confidence": SERVICE_CONFIDENCE,
            "ref": hit.link or "",
        }
        last = out[-1] if out else None
        if (
            last is not None
            and tracklist.fold(display(last["artist"], last["title"]))
            == tracklist.fold(display(hit.artist, hit.title))
            and a - last["end"] < 1
        ):
            last["end"] = b
        else:
            out.append(item)
    return out


# --------------------------------------------------------------------------- review


def _seg_out(r: Mapping[str, Any], names: set[str]) -> dict[str, Any]:
    folded = tracklist.fold(display(r["artist"], r["title"]))
    return {
        "id": r["id"],
        "start": r["start"],
        "end": r["end"],
        "artist": r["artist"],
        "title": r["title"],
        "source": r["source"],
        "confidence": round(float(r["confidence"] or 0), 2),
        "state": r["state"],
        "edited": bool(r["edited"]),
        "link": r["ref"]
        if r["source"] == "service" and str(r["ref"]).startswith("https://")
        else "",
        "in_tracklist": r["source"] != "tracklist" and bool(folded) and folded in names,
    }


def view(db: Database, settings: Any, video_id: str) -> dict[str, Any]:
    """Everything the review dialog shows for one mix."""
    row = db.get_video(video_id)
    if not row:
        return {"ok": False, "error": tr("tracklist.unknown_item")}
    state = get_state(db, video_id) or {}
    source, tracks = _existing_tracks(db, video_id)
    names = {
        tracklist.fold(
            display(t["artist"], t["title"] + (f" ({t['version']})" if t.get("version") else ""))
        )
        for t in tracks
    } | {tracklist.fold(display(t["artist"], t["title"])) for t in tracks}
    segs = db.query(
        "SELECT * FROM recognition_segments WHERE video_id = ? ORDER BY start, id", (video_id,)
    )
    duration = float(state.get("duration") or row.get("duration") or 0) or None
    scanned = float(state.get("scanned") or 0)
    cfg = settings.recognition
    return {
        "ok": True,
        "video_id": video_id,
        "title": row.get("title") or "",
        "artist": row.get("channel_name") or "",
        "duration": duration,
        "state": state.get("state") or "none",
        "scanned": scanned,
        "progress": round(min(1.0, scanned / duration), 3) if duration and state else 0,
        "error": state.get("error"),
        "finished": state.get("finished"),
        "segments": [_seg_out(r, names) for r in segs],
        "existing": {
            "source": source,
            "count": len(tracks),
            "timed": sum(1 for t in tracks if t.get("start") is not None),
        },
        "accepted": source == "recognised",
        "restore_pending": source != "recognised" and has_backup(db, video_id),
        "estimate": estimate(db, settings, duration),
        "service": {
            "requests": int(state.get("service_requests") or 0),
            "max_per_mix": int(cfg.service_max_per_mix),
        },
    }


def _clean_text(value: Any, n: int) -> str:
    return tracklist.clean_text(str(value or "")).strip()[:n]


def update_segment(
    db: Database, video_id: str, segment_id: int, changes: Mapping[str, Any]
) -> dict[str, Any]:
    """Edit text/times or set the state of one proposal. -> {ok, segment} | {ok:false, error}"""
    r = db.query_one(
        "SELECT * FROM recognition_segments WHERE id = ? AND video_id = ?",
        (int(segment_id), video_id),
    )
    if not r:
        return {"ok": False, "error": tr("recognition.segment_unknown")}
    fields: dict[str, Any] = {}
    edited = False
    for key, n in (("artist", 200), ("title", 300)):
        if key in changes:
            v = _clean_text(changes[key], n)
            if v != r[key]:
                fields[key], edited = v, True
    start, end = float(r["start"]), float(r["end"])
    try:
        if "start" in changes:
            start = max(0.0, float(changes["start"]))
        if "end" in changes:
            end = float(changes["end"])
    except (TypeError, ValueError):
        return {"ok": False, "error": tr("recognition.bad_time")}
    if end - start < 1:
        return {"ok": False, "error": tr("recognition.bad_time")}
    if start != r["start"] or end != r["end"]:
        fields["start"], fields["end"], edited = round(start, 2), round(end, 2), True
    if "state" in changes:
        st = str(changes["state"])
        if st not in STATES:
            return {"ok": False, "error": tr("recognition.bad_state")}
        fields["state"] = st
    if edited:
        fields["edited"] = 1
        if "state" not in fields and r["state"] == "rejected":
            fields["state"] = "open"
    if fields:
        sets = ", ".join(f"{k} = ?" for k in fields)
        db.execute(
            f"UPDATE recognition_segments SET {sets} WHERE id = ?", (*fields.values(), r["id"])
        )
    out = db.query_one("SELECT * FROM recognition_segments WHERE id = ?", (r["id"],))
    return {"ok": True, "segment": _seg_out(out or r, set())}


def add_segment(db: Database, video_id: str, data: Mapping[str, Any]) -> dict[str, Any]:
    """A track the user adds by hand (accepted at once)."""
    if not db.get_video(video_id):
        return {"ok": False, "error": tr("tracklist.unknown_item")}
    try:
        start = max(0.0, float(data.get("start") or 0))
        end = float(data.get("end") or start + 180)
    except (TypeError, ValueError):
        return {"ok": False, "error": tr("recognition.bad_time")}
    if end - start < 1:
        return {"ok": False, "error": tr("recognition.bad_time")}
    artist, title = _clean_text(data.get("artist"), 200), _clean_text(data.get("title"), 300)
    if not artist and not title:
        return {"ok": False, "error": tr("recognition.name_missing")}
    cur = db.execute(
        "INSERT INTO recognition_segments(video_id, start, end, artist, title, source, confidence,"
        " ref, state, edited, created) VALUES (?,?,?,?,?,'manual',1,'','accepted',1,?)",
        (video_id, round(start, 2), round(end, 2), artist, title, now_iso()),
    )
    r = db.query_one("SELECT * FROM recognition_segments WHERE id = ?", (cur.lastrowid,))
    return {"ok": True, "segment": _seg_out(r or {}, set())}


def accepted_chapters(db: Database, video_id: str) -> list[tagging.Chapter]:
    """Chapters of an accepted recognition (empty if the tracklist is not `recognised`)."""
    meta = db.query_one("SELECT source FROM tracklists WHERE video_id = ?", (video_id,))
    if not meta or meta.get("source") != "recognised":
        return []
    rows = db.query(
        "SELECT start, end, artist, title FROM recognition_segments WHERE video_id = ? "
        "AND state = 'accepted' ORDER BY start, id",
        (video_id,),
    )
    return [
        tagging.Chapter(float(r["start"]), display(r["artist"], r["title"]), float(r["end"]))
        for r in rows
    ]


def _backup_key(video_id: str) -> str:
    return f"{K_BACKUP}{video_id}"


def _file_chapters(path: Path) -> list[tagging.Chapter]:
    from . import library  # lazy: library imports a lot

    return library._chapters_from_file(path)


def _sha(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def _cue_digest(path: Path) -> str | None:
    cue = path.with_suffix(".cue")
    try:
        return _sha(cue.read_bytes()) if cue.is_file() else None
    except OSError as exc:
        raise tagging.TaggingError(str(exc)) from exc


def _is_mp3(path: Path) -> bool:
    return path.suffix.lower() == ".mp3"


def _load_backup(db: Database, video_id: str) -> dict[str, Any] | None:
    raw = db.get_state(_backup_key(video_id))
    if raw is None:
        return None
    try:
        data = json.loads(raw)
    except ValueError:
        data = {}
    return data if isinstance(data, dict) else {}


def _save_backup(db: Database, video_id: str, data: dict[str, Any]) -> None:
    db.set_state(_backup_key(video_id), json.dumps(data))


def forget_backup(db: Database, video_id: str) -> None:
    db.delete_state(_backup_key(video_id))


ORIG_CUE_SUFFIX = ".cue.orig"
ORIG_CHAPTERS_SUFFIX = ".chapters.orig.id3"


def release_backup(
    db: Database, video_id: str, path: Path | None, *, file_deleted: bool
) -> dict[str, Any]:
    """A mix leaves the library (caller holds library.FS_LOCK). Deleted with its file: the
    backup goes. The file stays (re-review 2): the original CUE/chapters are put back first
    (verified). If that fails, the originals are written next to the file (`<mix>.cue.orig`,
    `<mix>.chapters.orig.id3`, a small ID3 tag with the raw frames); if even that is not
    possible the backup stays in the store. -> {} | {restored} | {kept_as:[names]} |
    {backup_kept, error}; `note` is a user message when something needs attention."""
    data = _load_backup(db, video_id)
    if data is None:
        return {}
    if file_deleted:
        forget_backup(db, video_id)
        return {}
    restored, error = _restore_backup(db, video_id, path)
    if restored:
        return {"restored": True}
    kept: list[str] = []
    try:
        if path is None or not path.parent.is_dir():
            raise OSError(error or tr("player.file_missing"))
        if data.get("cue") is not None:
            target = path.with_name(path.name.rsplit(".", 1)[0] + ORIG_CUE_SUFFIX)
            tagging.atomic_write_text(target, data["cue"], encoding="utf-8-sig")
            kept.append(target.name)
        blob = base64.b64decode(data["id3"]) if data.get("id3") else b""
        if blob:
            target = path.with_name(path.name.rsplit(".", 1)[0] + ORIG_CHAPTERS_SUFFIX)
            tmp = target.with_name(target.name + ".tmp")
            tmp.write_bytes(blob)
            os.replace(tmp, target)
            kept.append(target.name)
    except (OSError, ValueError) as exc:
        err = str(exc)
        log.warning(tr("recognition.restore_failed", title=video_id, error=err))
        return {"backup_kept": True, "error": err, "note": tr("recognition.orig_in_store")}
    forget_backup(db, video_id)
    if not kept:  # there was no original: nothing to keep
        return {}
    log.warning(tr("recognition.orig_kept", files=", ".join(kept)))
    return {"kept_as": kept, "note": tr("recognition.orig_kept", files=", ".join(kept))}


def has_backup(db: Database, video_id: str) -> bool:
    return db.get_state(_backup_key(video_id)) is not None


def replaced_by_accept(
    db: Database, video_id: str, path: Path, write_chapters: bool
) -> dict[str, Any]:
    """What writing the recognised tracklist would replace that HCLoader did not write itself:
    {cue: bool, chapters: n, tracklist: {source, count} | None}. After an earlier acceptance
    the CUE and chapters count only if they differ from what HCLoader wrote last (edited by
    hand, or chapters never written because the setting was off). Raises TaggingError if the
    chapters cannot be read."""
    out: dict[str, Any] = {"cue": False, "chapters": 0, "tracklist": None}
    wrote = (_load_backup(db, video_id) or {}).get("wrote") or {}
    cue = _cue_digest(path)
    out["cue"] = cue is not None and cue != wrote.get("cue")
    if write_chapters and _is_mp3(path):
        blob = tagging.read_chapter_frames(path)
        if blob and tagging.chapter_frames_key(blob) != wrote.get("chap"):
            out["chapters"] = tagging.chapter_frames_count(blob)
    meta = db.query_one("SELECT source, count FROM tracklists WHERE video_id = ?", (video_id,))
    if meta and meta.get("source") not in (None, "none", "recognised") and meta.get("count"):
        out["tracklist"] = {"source": meta["source"], "count": int(meta["count"])}
    return out


def _take_backup(db: Database, video_id: str, path: Path) -> dict[str, Any]:
    """Keep the CUE text and the raw ID3 chapter frames as they were before the first
    acceptance, so «Discard» can put them back. The chapters are kept for every MP3, whatever
    the «write chapters» setting, because a later acceptance may write them (re-review). An
    existing backup is never replaced; one without chapters gets them before the first
    chapter write. A file that cannot be read aborts (TaggingError)."""
    data = _load_backup(db, video_id)
    if data is None:
        cue = path.with_suffix(".cue")
        try:
            text = cue.read_text(encoding="utf-8-sig") if cue.is_file() else None
        except (OSError, UnicodeDecodeError) as exc:
            raise tagging.TaggingError(str(exc)) from exc
        data = {"v": 2, "cue": text, "wrote": {}}
    if _is_mp3(path) and data.get("id3") is None and data.get("chapters") is None:
        data["id3"] = base64.b64encode(tagging.read_chapter_frames(path)).decode("ascii")
    _save_backup(db, video_id, data)
    return data


def _restore_backup(db: Database, video_id: str, path: Path | None) -> tuple[bool, str | None]:
    """Put back the CUE file and ID3 chapters from before the first acceptance and read them
    back. The backup is only deleted once everything is verifiably back; otherwise it stays
    for the next try -> (restored, error)."""
    data = _load_backup(db, video_id)
    if data is None:
        return False, None
    if path is None or not path.is_file():
        err = tr("player.file_missing")
        log.warning(tr("recognition.restore_failed", title=video_id, error=err))
        return False, err
    errors: list[str] = []
    cue = path.with_suffix(".cue")
    text = data.get("cue")
    try:
        if text is None:
            cue.unlink(missing_ok=True)
            if cue.exists():
                errors.append(cue.name)
        else:
            tagging.atomic_write_text(cue, text, encoding="utf-8-sig")
            if cue.read_text(encoding="utf-8-sig") != text:
                errors.append(cue.name)
    except (OSError, UnicodeDecodeError) as exc:
        errors.append(f"{cue.name}: {exc}")
    if _is_mp3(path):
        try:
            if data.get("id3") is not None:
                blob = base64.b64decode(data["id3"])
                tagging.put_chapter_frames(path, blob)
                back = tagging.read_chapter_frames(path)
                if tagging.chapter_frames_key(back) != tagging.chapter_frames_key(blob):
                    errors.append(path.name)
            elif data.get("chapters") is not None:  # backup from before the raw frames
                old = [tagging.Chapter(float(a), str(t), float(b)) for a, b, t in data["chapters"]]
                if old:
                    tagging.write_id3_chapters(path, old)
                else:
                    tagging.remove_id3_chapters(path)
                if len(_file_chapters(path)) != len(old):
                    errors.append(path.name)
        except Exception as exc:  # mutagen raises many kinds
            errors.append(f"{path.name}: {exc}")
    if errors:
        err = "; ".join(errors)
        log.warning(tr("recognition.restore_failed", title=video_id, error=err))
        return False, err
    db.delete_state(_backup_key(video_id))
    return True, None


def accept(
    db: Database,
    settings: Any,
    video_id: str,
    *,
    accept_open: bool = False,
    confirmed: bool = False,
    in_use: Callable[[str], bool] | None = None,
) -> dict[str, Any]:
    """Write the accepted tracks: CUE next to the mix, ID3 chapters (MP3, if enabled) and
    the tracklist (source `recognised`). Only proposals the user accepted are written;
    `accept_open` (the explicit «Accept all and write») adds the open ones, and they are only
    marked accepted after the files were written. Replacing a CUE, ID3 chapters or a tracklist
    HCLoader did not write needs `confirmed`; the originals are kept for «Discard».
    -> {ok, count, cue, chapters} | {ok:false, confirm:{cue, chapters, tracklist}} |
    {ok:false, error}"""
    from . import analysis, library  # lazy: library imports a lot

    row = db.get_video(video_id)
    if not row or row.get("status") != "done" or not row.get("file_path"):
        return {"ok": False, "error": tr("library.not_in_library")}
    states = ("accepted", "open") if accept_open else ("accepted",)
    rows = db.query(
        "SELECT id, start, end, artist, title, state FROM recognition_segments "
        f"WHERE video_id = ? AND state IN ({','.join('?' * len(states))}) ORDER BY start, id",
        (video_id, *states),
    )
    if not rows:
        return {"ok": False, "error": tr("recognition.nothing_accepted")}
    # overlapping accepted tracks: each one ends where the next begins
    spans = [[float(r["start"]), float(r["end"]), r] for r in rows]
    for a, b in zip(spans, spans[1:], strict=False):
        if b[0] < a[1]:
            a[1] = max(a[0] + 1, b[0])
    chapters = [tagging.Chapter(s[0], display(s[2]["artist"], s[2]["title"]), s[1]) for s in spans]
    tracks = [
        t
        for t in (tracklist.parse_track(display(r["artist"], r["title"]), s) for s, _e, r in spans)
        if t is not None
    ]
    busy = in_use or analysis.in_use
    out: dict[str, Any] = {"ok": True, "count": len(chapters), "cue": False, "chapters": False}
    with library.FS_LOCK:
        cur = db.get_video(video_id) or row
        path = Path(cur.get("file_path") or row["file_path"])
        if not path.is_file():
            return {"ok": False, "error": tr("player.file_missing")}
        write_chapters = _is_mp3(path) and settings.download.write_id3_chapters
        try:
            repl = replaced_by_accept(db, video_id, path, write_chapters)
        except tagging.TaggingError as exc:  # unreadable (locked): never guess «no chapters»
            return {"ok": False, "error": tr("recognition.write_failed", error=exc)}
        if not confirmed and (repl["cue"] or repl["chapters"] or repl["tracklist"]):
            return {"ok": False, "confirm": repl}
        if busy(video_id):
            return {"ok": False, "error": tr("recognition.in_player")}
        artist = cur.get("channel_name") or ""
        fresh = not has_backup(db, video_id)
        try:
            backup = _take_backup(db, video_id, path)
        except tagging.TaggingError as exc:  # no backup, no write
            return {"ok": False, "error": tr("recognition.write_failed", error=exc)}
        wrote = backup.setdefault("wrote", {})
        try:
            tagging.write_cue(path, chapters, performer=artist, title=cur.get("title") or "")
            out["cue"] = True
            wrote["cue"] = _cue_digest(path)
        except (OSError, tagging.TaggingError) as exc:
            log.warning(tr("library.cue_not_updated", path=video_id, error=exc))
            if fresh:  # nothing was written: the files are still the originals
                db.delete_state(_backup_key(video_id))
            return {"ok": False, "error": tr("recognition.write_failed", error=exc)}
        _save_backup(db, video_id, backup)
        if write_chapters:
            try:
                tagging.write_id3_chapters(path, chapters, float(cur.get("duration") or 0) or None)
                out["chapters"] = True
                blob = tagging.read_chapter_frames(path)
                wrote["chap"] = tagging.chapter_frames_key(blob)
                _save_backup(db, video_id, backup)
            except Exception as exc:  # the CUE is written; chapters are a bonus
                log.warning(tr("recognition.chapters_failed", error=exc))
    if accept_open:  # only now: a failed write leaves the proposals open
        db.execute(
            "UPDATE recognition_segments SET state = 'accepted' WHERE state = 'open' AND id IN "
            f"({','.join('?' * len(rows))})",
            tuple(r["id"] for r in rows),
        )
    tracklist.store(db, video_id, "recognised", tracks)
    log.info(tr("recognition.accepted_log", n=len(chapters), title=row.get("title") or video_id))
    return out


def discard(db: Database, video_id: str) -> dict[str, Any]:
    """Forget the recognition of a mix (proposals and scan state). An accepted tracklist goes
    too: the CUE file and ID3 chapters from before the acceptance are put back and the
    tracklist is read again from the other sources. Bumps the generation, so a scan that is
    still finishing never saves into the discarded state."""
    from . import library  # lazy

    bump_generation(video_id)
    row = db.get_video(video_id)
    path = Path(row["file_path"]) if row and row.get("file_path") else None
    with db.transaction():
        db.execute("DELETE FROM recognition_segments WHERE video_id = ?", (video_id,))
        db.execute("DELETE FROM recognitions WHERE video_id = ?", (video_id,))
        meta = db.query_one("SELECT source FROM tracklists WHERE video_id = ?", (video_id,))
        was = bool(meta and meta.get("source") == "recognised")
        if was:
            db.execute("DELETE FROM tracks WHERE video_id = ?", (video_id,))
            db.execute("DELETE FROM tracklists WHERE video_id = ?", (video_id,))
    with library.FS_LOCK:
        restored, error = _restore_backup(db, video_id, path)
    if was or restored:
        tracklist.safe_refresh(db, video_id)
    out: dict[str, Any] = {"ok": True, "restored": restored}
    if error:  # the backup stays: a later «Discard» tries again
        out["restore_error"] = tr("recognition.restore_failed_ui", error=error)
    return out


# A discard while a scan of the same mix is still finishing must stick: the scan takes the
# generation at its start and never saves once it changed.
_GEN: dict[str, int] = {}
_GEN_LOCK = threading.Lock()


def generation(video_id: str) -> int:
    with _GEN_LOCK:
        return _GEN.get(video_id, 0)


def bump_generation(video_id: str) -> None:
    with _GEN_LOCK:
        _GEN[video_id] = _GEN.get(video_id, 0) + 1
