"""Import an existing collection (v0.13.0, docs/decisions.md «Import and library care»).

Flow: `scan()` walks a folder (or a list of files) in the import worker, reads every audio file
once (tags, ids, duration; an audio fingerprint for files without an id) and stores the result
in `import_files` - so a cancelled scan continues where it stopped. `preview()` classifies the
scanned files against the library; `commit()` adds the chosen ones as `done`, writes their
download-archive lines (principle «Nie doppelt») and runs genre and festival detection.

**No network at all.** Files are never modified; they are moved only when the user explicitly
asks for «move into the music folder» (`commit(move=True)`), and only those outside it.

Matching (strongest first):
- *strong*: a platform id from our TXXX tags (`YOUTUBE_ID`, `SOUNDCLOUD_ID`, `MIXCLOUD_ID`,
  `HEARTHIS_ID`; MP4 freeform / Vorbis comments of the same name), the file name (`[<id>]`,
  `[yt-<id>]`, `[sc-<id>]`, `[mc-…]`, `[ht-…]`) or a URL in the comment (YouTube, Mixcloud);
  or the audio fingerprint (core/fingerprint.py) matching a library item.
- *medium*: similar title (token Jaccard), same artist if both are known and the same length
  (+- tolerance) as a library item.

Categories of the preview: `new` (has an id, not in the library: add), `match` (belongs to a
library item: relink a missing file, or nothing to do when it is the same file), `duplicate`
(the same set twice in the folder, or already in the library with an existing file) and
`unknown` (no id and no match: cannot be added, a library row needs the platform id).
"""

from __future__ import annotations

import hashlib
import json
import logging
import os
import re
import threading
from bisect import bisect_left, bisect_right
from collections import Counter, defaultdict
from collections.abc import Callable, Iterable, Iterator, Mapping, Sequence
from pathlib import Path
from typing import Any

from . import duplicates, fingerprint, paths, platforms
from .config import UNSORTED, Settings
from .db import Database, file_size_of, now_iso
from .genre import detect_genre
from .i18n import tr

log = logging.getLogger(__name__)

AUDIO_EXTS = (".mp3", ".m4a", ".opus", ".ogg", ".oga", ".flac", ".aac", ".wav", ".webm")
SKIP_DIRS = {".tmp", "$recycle.bin", "system volume information", ".git", "@eadir"}
K_JOB = "import.job"  # JSON {root, files, fingerprint, started, finished, cancelled, total}
K_LAST = "import.last"  # JSON summary of the last commit
CATEGORIES = ("new", "match", "duplicate", "unknown")
DURATION_TOLERANCE_S = 10  # medium match: same length +- max(10 s, 1 %)
MIN_TITLE_JACCARD = 0.6
MAX_FILES = 100_000  # safety cap for one scan
PREVIEW_LIMIT = 20_000

# file name ids: `[dQw4w9WgXcQ]`, `[yt-dQw4w9WgXcQ]`, `[youtube-…]`, `[sc-123]`, `[mc-user_slug]`,
# `[ht-123]` (our own file ids, yt-dlp's default `[%(id)s]`)
_NAME_ID_RE = re.compile(r"\[(?:(yt|youtube|sc|mc|ht|lc)[-_ ])?([0-9A-Za-z_.-]{1,200})\]", re.I)
_YT_URL_RE = re.compile(
    r"(?:youtube\.com/(?:watch\?(?:[^\s#]*&)?v=|shorts/|live/|embed/)|youtu\.be/)"
    r"([0-9A-Za-z_-]{11})(?![0-9A-Za-z_-])"
)
_URL_RE = re.compile(r"https?://[^\s\"'<>]+", re.I)
_TAG_TO_PLATFORM = {platforms.tag_name(p): p for p in platforms.KINDS}
_PREFIX_TO_PLATFORM = {
    "yt": platforms.YOUTUBE,
    "youtube": platforms.YOUTUBE,
    "sc": platforms.SOUNDCLOUD,
    "mc": platforms.MIXCLOUD,
    "ht": platforms.HEARTHIS,
    "lc": platforms.LOCAL,
}
# `2026-10-03 - Title [id]` (our template) / `Title [id]` (yt-dlp default)
_DATE_PREFIX_RE = re.compile(r"^\d{4}-\d{2}-\d{2}\s*-\s*")


class ImportFailed(Exception):
    """User-facing (translated) error."""


# --------------------------------------------------------------------------- reading files


def _text(value: Any) -> str:
    if value is None:
        return ""
    if isinstance(value, bytes):
        return value.decode("utf-8", "replace").strip()
    if isinstance(value, (list, tuple)):
        return "; ".join(t for t in (_text(v) for v in value) if t)
    text = getattr(value, "text", None)
    if text is not None:
        return _text(list(text))
    return str(value).strip()


def read_file(path: Path | str) -> dict[str, Any]:
    """What the file itself says, never raising: {readable, has_tags, duration, title, artist,
    album, date, genre, comment, urls, tag_ids {platform: native id}}."""
    out: dict[str, Any] = {
        "readable": False,
        "has_tags": False,
        "duration": None,
        "title": "",
        "artist": "",
        "album": "",
        "date": "",
        "genre": "",
        "comment": "",
        "urls": [],
        "tag_ids": {},
    }
    try:
        from mutagen import File as MutagenFile

        f = MutagenFile(paths.long_path(path))
    except Exception:  # broken or unsupported audio: shown as unreadable
        log.debug("Not readable: %s", path, exc_info=True)
        return out
    if f is None:
        return out
    out["readable"] = True
    length = getattr(getattr(f, "info", None), "length", None)
    if length:
        out["duration"] = round(float(length), 1)
    tags = getattr(f, "tags", None)
    if not tags:
        return out
    out["has_tags"] = True
    try:
        _read_tags(tags, out)
    except Exception:  # odd frames: keep what was read
        log.debug("Tags partly unreadable: %s", path, exc_info=True)
    return out


def _read_tags(tags: Any, out: dict[str, Any]) -> None:
    from mutagen.id3 import ID3
    from mutagen.mp4 import MP4Tags

    urls: list[str] = []
    comments: list[str] = []
    ids: dict[str, str] = {}
    if isinstance(tags, ID3):
        out["title"] = _text(tags.get("TIT2"))
        out["artist"] = _text(tags.get("TPE1")) or _text(tags.get("TPE2"))
        out["album"] = _text(tags.get("TALB"))
        out["date"] = _text(tags.get("TDRC")) or _text(tags.get("TYER"))
        out["genre"] = _text(tags.get("TCON"))
        for frame in tags.getall("COMM"):
            comments.append(_text(frame))
        for frame in tags.getall("WXXX") + tags.getall("WOAS"):
            if getattr(frame, "url", None):
                urls.append(str(frame.url))
        for frame in tags.getall("TXXX"):
            platform = _TAG_TO_PLATFORM.get(str(frame.desc or "").upper())
            if platform and _text(frame):
                ids[platform] = _text(frame)
    elif isinstance(tags, MP4Tags):
        out["title"] = _text(tags.get("\xa9nam"))
        out["artist"] = _text(tags.get("\xa9ART")) or _text(tags.get("aART"))
        out["album"] = _text(tags.get("\xa9alb"))
        out["date"] = _text(tags.get("\xa9day"))
        out["genre"] = _text(tags.get("\xa9gen"))
        comments.append(_text(tags.get("\xa9cmt")))
        for key, value in tags.items():
            if key.startswith("----:com.apple.iTunes:"):
                platform = _TAG_TO_PLATFORM.get(key.rsplit(":", 1)[-1].upper())
                if platform and _text(value):
                    ids[platform] = _text(value)
    else:  # Vorbis comments (Opus, Ogg, FLAC) and other dict-like tags
        lower: dict[str, str] = {}
        for key in list(tags.keys()):
            try:
                lower[str(key).lower()] = _text(tags[key])
            except (KeyError, ValueError, TypeError):
                continue
        out["title"] = lower.get("title", "")
        out["artist"] = lower.get("artist", "") or lower.get("albumartist", "")
        out["album"] = lower.get("album", "")
        out["date"] = lower.get("date", "") or lower.get("year", "")
        out["genre"] = lower.get("genre", "")
        comments += [lower.get("comment", ""), lower.get("description", "")]
        for key, value in lower.items():
            platform = _TAG_TO_PLATFORM.get(key.upper())
            if platform and value:
                ids[platform] = value
    out["comment"] = " ".join(c for c in comments if c)[:2000]
    for text in comments:
        urls += _URL_RE.findall(text or "")
    out["urls"] = list(dict.fromkeys(urls))[:10]
    out["tag_ids"] = ids


def name_ids(name: str) -> list[tuple[str, bool]]:
    """[(DB id, strong)] found in `[…]` groups of a file name, last group first (our names and
    yt-dlp's put the id at the end). `[yt-…]`, `[sc-…]` … are strong; a bare 11-character
    `[xxxxxxxxxxx]` is only a weak hint (review v0.13.0 M2: `[Hardstyle12]` looks the same) -
    the import neither preselects it nor writes an archive line unless a tag or the audio
    fingerprint confirms it."""
    found: list[tuple[str, bool]] = []
    seen: set[str] = set()
    for m in reversed(list(_NAME_ID_RE.finditer(Path(name).stem))):
        prefix, native = (m.group(1) or "").lower(), m.group(2)
        platform = _PREFIX_TO_PLATFORM.get(prefix, platforms.YOUTUBE) if prefix else None
        strong = platform is not None
        if platform is None:  # bare `[xxxxxxxxxxx]`: only an 11-character YouTube id counts
            if len(native) != 11:
                continue
            platform = platforms.YOUTUBE
        vid = platforms.db_id(platform, native)
        if platforms.is_valid_db_id(vid) and vid not in seen:
            seen.add(vid)
            found.append((vid, strong))
    return found


def ids_from_name(name: str) -> list[str]:
    """Valid DB ids found in `[…]` groups of a file name (strong and weak, see `name_ids`)."""
    return [vid for vid, _strong in name_ids(name)]


def id_from_urls(urls: Iterable[str]) -> str | None:
    for url in urls:
        m = _YT_URL_RE.search(url or "")
        if m:
            return m.group(1)
        mc = platforms.mixcloud_id_from_url(url)
        if mc:
            return mc
    return None


WEAK_VIA = "filename_weak"
# sources that confirm an id (a title match does not)
_CONFIRMING = ("tag", "filename", "url", "fingerprint")


def identify(path: Path | str, info: Mapping[str, Any]) -> tuple[str | None, str | None]:
    """(DB id, where it came from: "tag" | "filename" | "url" | "filename_weak") of a scanned
    file. A bare `[xxxxxxxxxxx]` (`filename_weak`) only counts when nothing stronger exists;
    the link in the comment tag confirms it ("url")."""
    for platform, native in (info.get("tag_ids") or {}).items():
        vid = platforms.db_id(platform, str(native).strip())
        if platforms.is_valid_db_id(vid):
            return vid, "tag"
    names = name_ids(Path(path).name)
    for vid, strong in names:
        if strong:
            return vid, "filename"
    vid = id_from_urls(info.get("urls") or [])
    if vid:
        return vid, "url"
    if names:
        return names[0][0], WEAK_VIA
    return None, None


def display_title(path: Path | str, info: Mapping[str, Any]) -> str:
    """Tag title, else the file name without date prefix and `[id]`."""
    if info.get("title"):
        return str(info["title"])
    stem = _NAME_ID_RE.sub("", Path(path).stem)
    return _DATE_PREFIX_RE.sub("", stem).strip(" -_") or Path(path).stem


def upload_date(text: str | None) -> tuple[str, bool]:
    """Tag date -> (`YYYYMMDD` as yt-dlp stores it, approximate). A year only -> 1 January,
    approximate; nothing usable -> ("", False)."""
    norm = paths.normalize_date(text)
    if norm:
        return norm.replace("-", ""), False
    m = re.match(r"^\s*((?:19|20)\d{2})\b", str(text or ""))
    if m:
        return f"{m.group(1)}0101", True
    return "", False


# --------------------------------------------------------------------------- scanning


def iter_audio_files(root: Path, cancel: threading.Event | None = None) -> Iterator[Path]:
    """Audio files below `root`, sorted per folder; hidden and system folders are skipped."""
    for dirpath, dirnames, filenames in os.walk(paths.long_path(root)):
        if cancel is not None and cancel.is_set():
            return
        dirnames[:] = sorted(
            d for d in dirnames if not d.startswith(".") and d.lower() not in SKIP_DIRS
        )
        for name in sorted(filenames):
            if name.lower().endswith(AUDIO_EXTS) and not name.startswith("."):
                yield Path(_plain(os.path.join(dirpath, name)))


def _plain(text: str) -> str:
    """Drop the `\\\\?\\` prefix again (stored paths stay normal Windows paths)."""
    if text.startswith("\\\\?\\UNC\\"):
        return "\\\\" + text[8:]
    if text.startswith("\\\\?\\"):
        return text[4:]
    return text


def job(db: Database) -> dict[str, Any]:
    try:
        data = json.loads(db.get_state(K_JOB) or "{}")
    except ValueError:
        data = {}
    return data if isinstance(data, dict) else {}


def _set_job(db: Database, data: Mapping[str, Any]) -> None:
    db.set_state(K_JOB, json.dumps(dict(data), ensure_ascii=False))


def discard(db: Database) -> None:
    """Forget the scan (nothing on disk is touched)."""
    with db.transaction():
        db.execute("DELETE FROM import_files")
        db.delete_state(K_JOB)


def _files_key(files: Sequence[str] | None) -> str | None:
    if files is None:
        return None
    text = "\n".join(sorted(os.path.normcase(str(f)) for f in files))
    return hashlib.sha1(text.encode("utf-8")).hexdigest()


def _same_scope(old: Mapping[str, Any], root: str, files: Sequence[str] | None) -> bool:
    """Resume only the same folder, or exactly the same file list (review v0.13.0 m4: rows of an
    earlier orphan import must not stay in the preview of the next one)."""
    if not old or old.get("root") != root or bool(old.get("files")) != bool(files):
        return False
    return files is None or old.get("files_key") == _files_key(files)


def scan(
    db: Database,
    settings: Settings,
    root: Path | str,
    *,
    files: Sequence[str] | None = None,
    use_fingerprint: bool = True,
    cancel: threading.Event | None = None,
    progress: Callable[[dict[str, Any]], None] | None = None,
    decoder: Callable[..., Any] | None = None,
    reader: Callable[[Path], dict[str, Any]] = read_file,
    pause: Callable[[], None] | None = None,
) -> dict[str, Any]:
    """Read every audio file below `root` (or only `files`) into `import_files`.

    Resumable: a file already stored with the same size and modification time is not read
    again; a scan of another folder starts afresh. `decoder` = fingerprint.decode (tests pass a
    fake); fingerprints need ffmpeg and are skipped without it (`fingerprint: false` in the
    result). Returns {ok, root, total, scanned, skipped, cancelled, fingerprint, errors}."""
    base = Path(root)
    root_text = str(base)
    if files is None and not base.is_dir():
        return {"ok": False, "error": tr("import.folder_missing", path=root_text)}
    old = job(db)
    if not _same_scope(old, root_text, files):
        discard(db)
    use_fp = bool(use_fingerprint)
    if use_fp and decoder is None:
        from .binaries import ffmpeg_path

        if ffmpeg_path().exists():
            decoder = fingerprint.decode
        else:
            use_fp = False
    elif decoder is None:
        use_fp = False
    # v0.13.0: with local rows that have a print, files WITH a platform id are fingerprinted
    # too (only those not in the library yet), so a platform copy of a local set is linked
    local_prints = use_fp and bool(
        db.query_one(
            "SELECT 1 AS x FROM fingerprints f JOIN videos v ON v.id = f.video_id "
            "WHERE v.platform = 'local' AND v.status = 'done' AND f.hashes IS NOT NULL LIMIT 1"
        )
    )
    _set_job(
        db,
        {
            **(old if _same_scope(old, root_text, files) else {}),
            "root": root_text,
            "files": bool(files),
            "files_key": _files_key(files),
            "fingerprint": use_fp,
            "started": now_iso(),
            "finished": None,
            "cancelled": False,
        },
    )

    def emit(data: dict[str, Any]) -> None:
        if progress is not None:
            progress(data)

    emit({"phase": "listing", "scanned": 0, "total": 0})
    if files is not None:
        todo = [Path(f) for f in files if str(f).lower().endswith(AUDIO_EXTS)]
    else:
        todo = []
        for p in iter_audio_files(base, cancel):
            todo.append(p)
            if len(todo) >= MAX_FILES:
                log.warning(tr("import.too_many", n=MAX_FILES))
                break
    known = {
        r["path"]: (r["size"], r["mtime"])
        for r in db.query("SELECT path, size, mtime FROM import_files")
    }
    total = len(todo)
    res = {
        "ok": True,
        "root": root_text,
        "total": total,
        "scanned": 0,
        "skipped": 0,
        "cancelled": False,
        "fingerprint": use_fp,
        "errors": 0,
    }
    cfg = settings.reupload
    for i, path in enumerate(todo, 1):
        if cancel is not None and cancel.is_set():
            res["cancelled"] = True
            break
        if pause is not None:
            pause()
        try:
            st = os.stat(paths.long_path(path))
            size, mtime = int(st.st_size), round(float(st.st_mtime), 3)
        except OSError:
            res["errors"] += 1
            continue
        if known.get(str(path)) == (size, mtime):
            res["skipped"] += 1
            emit({"phase": "scanning", "scanned": i, "total": total, "skipped": res["skipped"]})
            continue
        info = reader(path)
        vid, via = identify(path, info)
        info["id"], info["via"] = vid, via
        fp_blob = fp_segs = fp_err = None
        fp_dur = None
        # weak name ids are fingerprinted too: only the print can confirm them (M2)
        want_fp = (
            vid is None
            or via == WEAK_VIA
            or (local_prints and (db.get_video(vid) or {}).get("status") != "done")
        )
        if use_fp and want_fp and info.get("readable") and decoder is not None:
            fp_blob, fp_segs, fp_dur, fp_err = _fingerprint(path, info, cfg, decoder, cancel)
            if cancel is not None and cancel.is_set():
                res["cancelled"] = True
                break
        db.execute(
            "INSERT OR REPLACE INTO import_files(path, size, mtime, info, fp, fp_segments, "
            "fp_duration, fp_error, scanned) VALUES (?,?,?,?,?,?,?,?,?)",
            (
                str(path),
                size,
                mtime,
                json.dumps(info, ensure_ascii=False),
                fp_blob,
                fp_segs,
                fp_dur,
                fp_err,
                now_iso(),
            ),
        )
        res["scanned"] += 1
        emit(
            {
                "phase": "scanning",
                "scanned": i,
                "total": total,
                "skipped": res["skipped"],
                "current": path.name,
            }
        )
    # files of an earlier run of the same folder that are gone now
    if not res["cancelled"] and files is None:
        present = {str(p) for p in todo}
        gone = [p for p in known if p not in present]
        for k in range(0, len(gone), 500):
            part = gone[k : k + 500]
            db.execute(
                f"DELETE FROM import_files WHERE path IN ({','.join('?' for _ in part)})", part
            )
    data = job(db)
    data.update(
        {
            "finished": None if res["cancelled"] else now_iso(),
            "cancelled": res["cancelled"],
            "total": total,
        }
    )
    _set_job(db, data)
    return res


def _fingerprint(
    path: Path,
    info: Mapping[str, Any],
    cfg: Any,
    decoder: Callable[..., Any],
    cancel: threading.Event | None,
) -> tuple[bytes | None, str | None, float | None, str | None]:
    duration = info.get("duration")
    wins = fingerprint.windows_for(duration, cfg.head_minutes, cfg.windows)
    try:
        segs = decoder(path, wins, cancel=cancel)
    except fingerprint.FingerprintError as exc:
        return None, None, None, str(exc)[:300]
    except Exception as exc:  # never break the scan for one file
        log.debug("Fingerprint failed: %s", path, exc_info=True)
        return None, None, None, str(exc)[:300]
    if segs is None:
        return None, None, None, None
    fp = fingerprint.compute(segs, duration=duration)
    if not fp.hashes:
        return None, None, None, tr("reupload.no_audio")
    return fp.pack(), json.dumps(fp.segments), duration, None


def status(db: Database) -> dict[str, Any]:
    j = job(db)
    row = db.query_one("SELECT COUNT(*) AS n FROM import_files") or {}
    n = int(row.get("n") or 0)
    return {
        "root": j.get("root"),
        "files": bool(j.get("files")),
        "fingerprint": bool(j.get("fingerprint")),
        "scanned": n,
        "total": j.get("total"),
        "finished": j.get("finished"),
        "cancelled": bool(j.get("cancelled")),
        "resumable": bool(j and not j.get("finished") and j.get("root")),
        "has_result": bool(n and j.get("finished")),
        "last": _last(db),
    }


def _last(db: Database) -> dict[str, Any] | None:
    try:
        data = json.loads(db.get_state(K_LAST) or "null")
    except ValueError:
        return None
    return data if isinstance(data, dict) else None


# --------------------------------------------------------------------------- matching


def _norm_path(p: str | Path) -> str:
    return os.path.normcase(os.path.abspath(str(p)))


def _exists(p: str | None) -> bool:
    if not p:
        return False
    try:
        return os.path.isfile(paths.long_path(p))
    except (OSError, ValueError):
        return False


class _Library:
    """The DB rows the preview compares with (read once)."""

    def __init__(self, db: Database) -> None:
        rows = db.query(
            "SELECT id, title, channel_name, duration, status, file_path, platform FROM videos"
        )
        self.by_id = {r["id"]: r for r in rows}
        self.done = [r for r in rows if r["status"] == "done"]
        self.by_path = {_norm_path(r["file_path"]): r for r in self.done if r.get("file_path")}
        timed = sorted((int(r["duration"]), r["id"]) for r in self.done if r.get("duration"))
        self._durs = [d for d, _ in timed]
        self._ids = [v for _, v in timed]
        self._tokens: dict[str, set[str]] = {}
        self._exists: dict[str, bool] = {}

    def tokens(self, row: Mapping[str, Any]) -> set[str]:
        vid = row["id"]
        if vid not in self._tokens:
            self._tokens[vid] = duplicates.title_tokens(row.get("title"))
        return self._tokens[vid]

    def present(self, row: Mapping[str, Any]) -> bool:
        vid = row["id"]
        if vid not in self._exists:
            self._exists[vid] = _exists(row.get("file_path"))
        return self._exists[vid]

    def near(self, duration: float | None) -> list[dict[str, Any]]:
        if not duration:
            return []
        tol = max(DURATION_TOLERANCE_S, duration * 0.01)
        lo = bisect_left(self._durs, duration - tol)
        hi = bisect_right(self._durs, duration + tol)
        return [self.by_id[v] for v in self._ids[lo:hi]]


def _medium(lib: _Library, title: str, artist: str, duration: float | None) -> dict | None:
    """Library row with a similar title (and the same artist if both known) and length."""
    toks = duplicates.title_tokens(title)
    if not toks:
        return None
    art = duplicates.title_tokens(artist)
    best, best_score = None, 0.0
    for row in lib.near(duration):
        score = duplicates.jaccard(toks, lib.tokens(row))
        if score < MIN_TITLE_JACCARD:
            continue
        other = duplicates.title_tokens(row.get("channel_name"))
        if art and other and not (art & other):
            continue
        if score > best_score:
            best, best_score = row, score
    return best


def _fp_of(r: Mapping[str, Any]) -> fingerprint.Fingerprint | None:
    if not r.get("fp"):
        return None
    try:
        segs = json.loads(r.get("fp_segments") or "[]")
    except ValueError:
        segs = []
    # computed by this version during the scan (a stale version would make `fingerprint.get`
    # ignore the stored print and the pass compute it again)
    return fingerprint.Fingerprint.unpack(r["fp"], segs, r.get("fp_duration"), fingerprint.VERSION)


def _fp_library(
    db: Database, fp: fingerprint.Fingerprint, min_score: float
) -> tuple[str, float] | None:
    found = fingerprint.find_match(db, "", fp, min_score)
    if not found:
        return None
    return found[0], found[1].score


def _fp_groups(
    files: list[tuple[str, fingerprint.Fingerprint]], min_score: float
) -> dict[str, str]:
    """{path: path of the earlier copy} for files whose prints match each other (in-memory
    inverted index like `fingerprint_index`, then the full comparison)."""
    index: dict[int, list[int]] = defaultdict(list)
    for i, (_p, fp) in enumerate(files):
        for h in {h for h, _t in fp.hashes if h % fingerprint.INDEX_MOD == 0}:
            index[h].append(i)
    out: dict[str, str] = {}
    floor = max(3, fingerprint.MIN_HITS // fingerprint.INDEX_MOD // 2)
    for i, (path, fp) in enumerate(files):
        if path in out:
            continue
        counts: Counter[int] = Counter()
        for h in {h for h, _t in fp.hashes if h % fingerprint.INDEX_MOD == 0}:
            vids = index[h]
            if len(vids) > fingerprint.MAX_HASH_FANIN:
                continue
            for j in vids:
                if j > i:
                    counts[j] += 1
        for j, n in counts.most_common(fingerprint.MAX_CANDIDATES):
            if n < floor or files[j][0] in out:
                continue
            if fingerprint.is_match(fingerprint.compare(files[j][1], fp), min_score):
                out[files[j][0]] = path
    return out


def _row(r: Mapping[str, Any], info: Mapping[str, Any]) -> dict[str, Any]:
    path = str(r["path"])
    return {
        "path": path,
        "name": Path(path).name,
        "folder": str(Path(path).parent),
        "size_mb": round(int(r.get("size") or 0) / 1_048_576, 1),
        "duration": int(info["duration"]) if info.get("duration") else None,
        "title": display_title(path, info),
        "artist": str(info.get("artist") or ""),
        "id": None,
        "platform": None,
        "via": None,
        "category": "unknown",
        "action": "none",
        "confidence": None,
        "reason": "no_id",
        "match": None,
        "include": False,
        "can_include": False,
        "readable": bool(info.get("readable")),
        "weak_id": False,
    }


def _match_dict(row: Mapping[str, Any], present: bool) -> dict[str, Any]:
    return {
        "id": row["id"],
        "title": row.get("title") or "",
        "artist": row.get("channel_name") or "",
        "file_path": row.get("file_path") or "",
        "present": present,
        "status": row.get("status"),
    }


def _prefer(paths_: Sequence[Mapping[str, Any]], root: Path | None) -> Mapping[str, Any]:
    """Which of several copies of one set to keep: inside the music folder, else the largest."""

    def key(r: Mapping[str, Any]) -> tuple[int, int, str]:
        inside = 1 if root is not None and _under(r["path"], root) else 0
        return (inside, int(r.get("size") or 0), str(r["path"]))

    return max(paths_, key=key)


def _under(path: str | Path, root: Path) -> bool:
    try:
        return Path(_norm_path(path)).is_relative_to(Path(_norm_path(root)))
    except (OSError, ValueError):
        return False


def _norm_text(value: object) -> str:
    return " ".join(str(value or "").casefold().split())


def local_id(r: Mapping[str, Any], info: Mapping[str, Any]) -> str:
    """v0.13.0: stable id of a file that comes from no platform, `lc:<20 hex>` (SHA-1).

    With an audio fingerprint: of the print (survives renames and re-tagging). Without: of size,
    length (whole seconds) and the normalised title/artist **tags** - never the file name, so a
    renamed file keeps its id. The same file always gets the same id, so a second import finds
    it in the library instead of adding it twice."""
    blob = r.get("fp")
    if blob:
        key = b"fp:" + bytes(blob)
    else:
        dur = int(round(float(info.get("duration") or 0)))
        text = f"meta:{int(r.get('size') or 0)}|{dur}|{_norm_text(info.get('title'))}|"
        key = (text + _norm_text(info.get("artist"))).encode("utf-8")
    return f"{platforms.info(platforms.LOCAL).prefix}:{hashlib.sha1(key).hexdigest()[:20]}"


def preview(db: Database, settings: Settings, *, limit: int = PREVIEW_LIMIT) -> dict[str, Any]:
    """Classify the scanned files: {ok, root, rows, counts {new, match, duplicate, unknown},
    included, total, truncated}. Pure reading; nothing is changed."""
    lib = _Library(db)
    scanned = db.query("SELECT * FROM import_files ORDER BY path")
    root = settings.target_dir_path()
    min_score = float(settings.reupload.min_score) / 100.0
    infos: dict[str, dict[str, Any]] = {}
    for r in scanned:
        try:
            infos[r["path"]] = json.loads(r["info"] or "{}")
        except ValueError:
            infos[r["path"]] = {}

    # v0.13.0: readable files without a platform id get a local id (used if nothing matches)
    local: dict[str, str] = {
        r["path"]: local_id(r, infos[r["path"]])
        for r in scanned
        if not infos[r["path"]].get("id") and infos[r["path"]].get("readable")
    }
    # 1) the same id twice in the folder: one copy goes on, the others are duplicates
    by_id: dict[str, list[Mapping[str, Any]]] = defaultdict(list)
    for r in scanned:
        vid = infos[r["path"]].get("id") or local.get(r["path"])
        if vid:
            by_id[vid].append(r)
    keep_of: dict[str, str] = {}  # duplicate path -> kept path
    for group in by_id.values():
        if len(group) > 1:
            kept = _prefer(group, root)
            for r in group:
                if r is not kept:
                    keep_of[r["path"]] = kept["path"]
    # 2) prints that match each other (files without an id)
    prints = [(r["path"], fp) for r in scanned if (fp := _fp_of(r)) is not None]
    fp_dupes = _fp_groups(prints, min_score) if len(prints) > 1 else {}
    claimed: dict[str, str] = {}  # library id -> path that relinks it

    out: list[dict[str, Any]] = []
    for r in scanned:
        path, info = r["path"], infos[r["path"]]
        row = _row(r, info)
        vid = info.get("id")
        if vid:
            row.update({"id": vid, "platform": platforms.platform_of(vid), "via": info.get("via")})
        if path in keep_of:
            row.update(
                category="duplicate",
                reason="same_id_in_folder",
                confidence="strong",
                match={"path": keep_of[path]},
            )
        elif vid and info.get("via") == WEAK_VIA and not _weak_confirmed(r, vid, db, min_score):
            _classify_weak(row, r, info, lib, db, min_score, fp_dupes, claimed, vid)
        elif vid:
            _classify_id(row, lib, vid, path, claimed)
            if info.get("via") == WEAK_VIA:
                row["via"] = "fingerprint"  # the print of the library row confirmed the name
            if row["reason"] == "new" and platforms.is_local(vid):
                row["reason"] = "local"  # our own local id tag/name, not in the library
            elif row["reason"] == "new":
                _local_twin(row, r, lib, db, min_score)
        else:
            _classify_unknown(row, r, info, lib, db, min_score, fp_dupes, claimed, local.get(path))
        out.append(row)
    counts = Counter(row["category"] for row in out)
    return {
        "ok": True,
        "root": job(db).get("root"),
        "rows": out[:limit],
        "truncated": len(out) > limit,
        "total": len(out),
        "counts": {c: counts.get(c, 0) for c in CATEGORIES},
        "included": sum(1 for row in out if row["include"]),
    }


def _classify_id(
    row: dict[str, Any], lib: _Library, vid: str, path: str, claimed: dict[str, str]
) -> None:
    db_row = lib.by_id.get(vid)
    if db_row is None or db_row["status"] != "done":
        reason = "new"
        if db_row is not None and db_row["status"] in ("queued", "downloading"):
            reason = "in_queue"
        elif db_row is not None and db_row["status"] == "ignored":
            reason = "was_removed"
        busy = db_row is not None and db_row["status"] == "downloading"
        row.update(
            category="new",
            action="none" if busy else "add",
            confidence="strong",
            reason="downloading" if busy else reason,
            include=not busy and reason != "was_removed",
            can_include=not busy,
        )
        return
    present = lib.present(db_row)
    match = _match_dict(db_row, present)
    if db_row.get("file_path") and _norm_path(db_row["file_path"]) == _norm_path(path):
        row.update(category="match", confidence="strong", reason="same_file", match=match)
        return
    if present:
        row.update(category="duplicate", confidence="strong", reason="in_library", match=match)
        return
    if vid in claimed:
        row.update(
            category="duplicate",
            confidence="strong",
            reason="same_id_in_folder",
            match={"path": claimed[vid]},
        )
        return
    claimed[vid] = path
    row.update(
        category="match",
        action="relink",
        confidence="strong",
        reason="file_missing",
        match=match,
        include=True,
        can_include=True,
    )


def _weak_confirmed(r: Mapping[str, Any], vid: str, db: Database, min_score: float) -> bool:
    """A bare `[xxxxxxxxxxx]` is confirmed when the file sounds like the library row of that id
    (its stored fingerprint)."""
    fp = _fp_of(r)
    if fp is None:
        return False
    found = _fp_library(db, fp, min_score)
    return bool(found) and found[0] == vid


def _classify_weak(
    row: dict[str, Any],
    r: Mapping[str, Any],
    info: Mapping[str, Any],
    lib: _Library,
    db: Database,
    min_score: float,
    fp_dupes: Mapping[str, str],
    claimed: dict[str, str],
    vid: str,
) -> None:
    """Review v0.13.0 M2: a bare 11-character `[…]` without confirmation is a hint only.

    A fingerprint/title match with another library row wins (as for files without an id);
    otherwise the id is used with `medium` confidence, never preselected, and the commit writes
    no archive line and no watch link for it (`weak_id`)."""
    probe = dict(row)
    _classify_unknown(probe, r, info, lib, db, min_score, fp_dupes, claimed, None)
    if probe.get("via") in ("fingerprint", "title") and probe["category"] != "unknown":
        row.update(probe)
        return
    _classify_id(row, lib, vid, row["path"], claimed)
    row.update(via=WEAK_VIA, confidence="medium", include=False, weak_id=True)
    if row["reason"] == "new":
        row["reason"] = "weak_id"


def _local_twin(
    row: dict[str, Any], r: Mapping[str, Any], lib: _Library, db: Database, min_score: float
) -> None:
    """v0.13.0: a new platform file with the same audio as a local library row -> «link»:
    added and marked as the same mix as the local row instead of a silent duplicate."""
    fp = _fp_of(r)
    if fp is None:
        return
    found = _fp_library(db, fp, min_score)
    if not found or not platforms.is_local(found[0]):
        return
    twin = lib.by_id.get(found[0])
    if twin is None or twin["status"] != "done":
        return
    row.update(
        category="match",
        reason="local_match",
        match={**_match_dict(twin, lib.present(twin)), "score": found[1]},
    )


def _classify_local(
    row: dict[str, Any], lib: _Library, lid: str, path: str, claimed: dict[str, str]
) -> None:
    """v0.13.0: no platform id and no match - a local-only library row."""
    row.update(id=lid, platform=platforms.LOCAL, via="local")
    _classify_id(row, lib, lid, path, claimed)
    if row["reason"] == "new":
        row.update(reason="local", confidence=None)


def _classify_unknown(
    row: dict[str, Any],
    r: Mapping[str, Any],
    info: Mapping[str, Any],
    lib: _Library,
    db: Database,
    min_score: float,
    fp_dupes: Mapping[str, str],
    claimed: dict[str, str],
    lid: str | None = None,
) -> None:
    path = r["path"]
    hit: Mapping[str, Any] | None = None
    confidence, via = None, None
    fp = _fp_of(r)
    if fp is not None:
        found = _fp_library(db, fp, min_score)
        if found and found[0] in lib.by_id and lib.by_id[found[0]]["status"] == "done":
            hit, confidence, via = lib.by_id[found[0]], "strong", "fingerprint"
    if hit is None:
        title = str(info.get("title") or display_title(path, info))
        med = _medium(lib, title, str(info.get("artist") or ""), info.get("duration"))
        if med is not None:
            hit, confidence, via = med, "medium", "title"
    if hit is None:
        if path in fp_dupes:
            row.update(
                category="duplicate",
                confidence="strong",
                via="fingerprint",
                reason="same_audio_in_folder",
                match={"path": fp_dupes[path]},
            )
        elif not info.get("readable"):
            row["reason"] = "unreadable"
        elif lid:
            _classify_local(row, lib, lid, path, claimed)
        return
    row["via"] = via
    if hit.get("file_path") and _norm_path(hit["file_path"]) == _norm_path(path):
        row.update(
            category="match",
            confidence=confidence,
            reason="same_file",
            match=_match_dict(hit, True),
            id=hit["id"],
            platform=platforms.platform_of(hit["id"]),
        )
        return
    present = lib.present(hit)
    match = _match_dict(hit, present)
    if present or hit["id"] in claimed:
        row.update(
            category="duplicate",
            confidence=confidence,
            reason="in_library" if present else "same_id_in_folder",
            match=match if present else {"path": claimed[hit["id"]]},
        )
        return
    claimed[hit["id"]] = path
    row.update(
        category="match",
        action="relink",
        confidence=confidence,
        reason="file_missing",
        match=match,
        id=hit["id"],
        platform=platforms.platform_of(hit["id"]),
        include=confidence == "strong",  # a title match is only a suggestion
        can_include=True,
    )


# --------------------------------------------------------------------------- commit


def archive_add(ids: Iterable[str], archive: Path) -> int:
    """Append the archive lines of `ids` that are not there yet (yt-dlp format). Returns the
    number written."""
    try:
        have = {ln.strip() for ln in archive.read_text(encoding="utf-8").splitlines()}
    except OSError:
        have = set()
    new = []
    for vid in ids:
        line = platforms.archive_line(vid)
        if line and line not in have:
            have.add(line)
            new.append(line)
    if not new:
        return 0
    archive.parent.mkdir(parents=True, exist_ok=True)
    with archive.open("a", encoding="utf-8", newline="\n") as fh:
        fh.write("".join(ln + "\n" for ln in new))
    return len(new)


def _genre(settings: Settings, title: str, tag_genre: str) -> str:
    names = {g.name.lower(): g.name for g in settings.genres.items}
    if tag_genre and tag_genre.strip().lower() in names:
        return names[tag_genre.strip().lower()]
    return detect_genre(title, settings.genres.items) or UNSORTED


def _url(vid: str, info: Mapping[str, Any]) -> str:
    platform = platforms.platform_of(vid)
    if platform == platforms.YOUTUBE:
        return f"https://www.youtube.com/watch?v={vid}"
    for url in info.get("urls") or []:
        if platforms.url_platform(url) == platform:
            return str(url)
    return ""


def _move_target(settings: Settings, vid: str, path: Path, meta: Mapping[str, Any]) -> Path:
    st = settings.storage
    return paths.build_target_path(
        settings.target_dir_path(),
        st.path_template,
        {
            "id": platforms.file_id(vid),
            "platform": platforms.platform_of(vid),
            "title": meta.get("title") or path.stem,
            "artist": meta.get("artist") or "",
            "channel": meta.get("artist") or "",
            "genre": meta.get("genre") or UNSORTED,
            "upload_date": meta.get("upload_date") or "",
        },
        ext=path.suffix.lower(),
        max_title_length=st.max_title_length,
        max_path_length=st.max_path_length,
    )


def commit(
    db: Database,
    settings: Settings,
    include: Iterable[str],
    *,
    archive: Path,
    move: bool = False,
    mover: Callable[[Path, Path], None] | None = None,
    progress: Callable[[dict[str, Any]], None] | None = None,
    cancel: threading.Event | None = None,
) -> dict[str, Any]:
    """Add the chosen files (paths of `include` whose preview row can be included).

    `add`: new row / existing row -> `done` with the file path; `relink`: the library item's
    file path is set to this file. Every id gets its archive line. `move=True`: files outside
    the music folder are moved into it (path template, `.cue` beside them follows); files are
    never changed otherwise. Returns {ok, added, relinked, moved, archived, failed, errors,
    ids, cancelled}."""
    from . import library, series  # library imports fingerprint/series; keep startup light

    wanted = {str(p) for p in include}
    pv = preview(db, settings, limit=MAX_FILES)
    rows = [r for r in pv["rows"] if r["path"] in wanted and r["can_include"]]
    raw = {r["path"]: r for r in db.query("SELECT * FROM import_files")}
    res: dict[str, Any] = {
        "ok": True,
        "added": 0,
        "relinked": 0,
        "moved": 0,
        "archived": 0,
        "failed": 0,
        "errors": [],
        "ids": [],
        "weak": [],
        "cancelled": False,
    }
    root = settings.target_dir_path()
    move_fn = mover or library._move  # noqa: SLF001 - same helper as re-tag (cross-volume safe)
    total = len(rows)
    for i, row in enumerate(rows, 1):
        if cancel is not None and cancel.is_set():
            res["cancelled"] = True
            break
        vid = row["id"]
        r = raw.get(row["path"]) or {}
        try:
            info = json.loads(r.get("info") or "{}")
        except ValueError:
            info = {}
        path = Path(row["path"])
        if not _exists(str(path)):
            res["failed"] += 1
            res["errors"].append({"path": str(path), "error": tr("import.file_gone")})
            continue
        title = display_title(path, info)
        date, approx = upload_date(info.get("date"))
        meta = {
            "title": title,
            "artist": info.get("artist") or "",
            "genre": _genre(settings, title, str(info.get("genre") or "")),
            "upload_date": date,
        }
        weak = bool(row.get("weak_id"))
        try:
            with library.FS_LOCK:
                final = _commit_one(
                    db, settings, row, info, meta, path, approx, weak, root, move, move_fn
                )
        except (OSError, ImportFailed, paths.PathTooLongError, ValueError) as exc:
            res["failed"] += 1
            res["errors"].append({"path": str(path), "error": str(exc)})
            log.warning(tr("import.file_failed", path=path, error=exc))
            continue
        if final != path:
            res["moved"] += 1
        res["added" if row["action"] == "add" else "relinked"] += 1
        if weak:
            res["weak"].append(vid)
        fp = _fp_of(r)
        if fp is not None and row["action"] == "add":
            fingerprint.store(db, vid, fp)
        if row.get("reason") == "local_match" and row.get("match"):
            twin = row["match"]
            m = fingerprint.Match(score=float(twin.get("score") or 0.0))
            fingerprint.mark(db, vid, twin["id"], m)
            fingerprint.resolve(db, vid, "link")
        db.execute("DELETE FROM import_files WHERE path=?", (str(path),))
        res["ids"].append(vid)
        if progress is not None:
            progress({"phase": "committing", "done": i, "total": total})
    # unconfirmed bare file name ids get no archive line (M2)
    res["archived"] = archive_add([v for v in res["ids"] if v not in set(res["weak"])], archive)
    added = [r["id"] for r in rows if r["action"] == "add" and r["id"] in res["ids"]]
    if added:
        series.detect_and_store(db, settings, added)
    summary = {k: res[k] for k in ("added", "relinked", "moved", "archived", "failed")}
    db.set_state(K_LAST, json.dumps({**summary, "at": now_iso()}))
    if not res["cancelled"]:
        discard(db)
    return res


def _commit_one(
    db: Database,
    settings: Settings,
    row: Mapping[str, Any],
    info: Mapping[str, Any],
    meta: Mapping[str, Any],
    path: Path,
    approx: bool,
    weak: bool,
    root: Path,
    move: bool,
    move_fn: Callable[[Path, Path], None],
) -> Path:
    """One file (caller holds FS_LOCK). Review v0.13.0 m3: the database is written first
    (with the final path) and the file moved afterwards; a failed move restores the row as it
    was, so there is never a moved file without a row or a row pointing nowhere."""
    vid = row["id"]
    before = db.get_video(vid)
    if row["action"] == "add" and before is not None and before.get("status") == "downloading":
        raise ImportFailed(tr("import.downloading"))
    target: Path | None = None
    if move and not _under(path, root):
        target = _move_target(settings, vid, path, meta)
        if target.exists():
            raise ImportFailed(tr("library.target_exists", path=target))
    final = target or path
    size = file_size_of(path)
    if row["action"] == "add":
        _add(db, vid, info, meta, final, approx, size=size, weak=weak)
    elif (before or {}).get("status") == "done":
        db.set_file_path(vid, str(final))
    else:
        db.set_status(vid, "done", file_path=str(final))
    if row["action"] != "add" and not weak and row.get("via") in _CONFIRMING:
        db.execute("UPDATE videos SET id_weak=0 WHERE id=?", (vid,))  # the id is confirmed now
    if target is None:
        return path
    try:
        target.parent.mkdir(parents=True, exist_ok=True)
        move_fn(path, target)
    except BaseException:
        _restore_row(db, vid, before)
        raise
    cue = path.with_suffix(".cue")
    if cue.is_file() and not target.with_suffix(".cue").exists():
        try:
            move_fn(cue, target.with_suffix(".cue"))
        except OSError:
            log.warning(tr("import.cue_not_moved", path=cue))
    return target


def _restore_row(db: Database, vid: str, before: Mapping[str, Any] | None) -> None:
    """Undo `_commit_one`'s DB write after a failed move."""
    try:
        if before is None:
            db.execute("DELETE FROM videos WHERE id=?", (vid,))
            return
        cols = [c for c in before if c != "id"]
        db.execute(
            f"UPDATE videos SET {', '.join(f'{c}=?' for c in cols)} WHERE id=?",
            [before[c] for c in cols] + [vid],
        )
    except Exception:
        log.exception("Import: could not roll back %s", vid)


def _add(
    db: Database,
    vid: str,
    info: Mapping[str, Any],
    meta: Mapping[str, Any],
    path: Path,
    approx: bool,
    *,
    size: int | None = None,
    weak: bool = False,
) -> None:
    existing = db.get_video(vid)
    if existing is not None and existing.get("status") == "downloading":
        raise ImportFailed(tr("import.downloading"))
    fresh = {
        "id": vid,
        "title": meta["title"],
        "channel_name": meta.get("artist") or "",
        "duration": int(info["duration"]) if info.get("duration") else None,
        "upload_date": meta.get("upload_date") or None,
        "date_approx": approx,
        "genre": meta["genre"],
        "platform": platforms.platform_of(vid),
        "url": (None if weak else _url(vid, info)) or None,  # no watch link for a mere hint
    }
    if existing is not None:
        # a row from a search or the inbox knows the platform's metadata better than the tags:
        # only empty fields are filled
        fresh = {k: v for k, v in fresh.items() if k == "id" or not existing.get(k)}
        if "upload_date" not in fresh:
            fresh.pop("date_approx", None)
    db.upsert_video(fresh)
    with db.transaction():
        db.execute(
            "UPDATE videos SET status='done', error=NULL, queue_pos=NULL, file_path=?, "
            "file_size=?, downloaded_at=?, id_weak=? WHERE id=?",
            (
                str(path),
                size if size is not None else file_size_of(path),
                now_iso(),
                1 if weak else 0,  # r1/r2: remembered, a confirmed import clears it
                vid,
            ),
        )
