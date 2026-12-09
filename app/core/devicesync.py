"""Sync to a phone or USB drive (v0.14.0). Local file copies only, no network.

Rules (docs/decisions.md «Sync to phone/USB drive»):
- **Copy, never move.** The library stays untouched; files go to `<target>/<relative path>`
  (the path below the music folder, files outside it under `Other/`).
- **Skip what is there.** A file recorded in the manifest with the same size and quick hash
  as the source is skipped without reading it again; an unrecorded file at the planned path
  with the same size and quick hash is skipped too (but not adopted: it stays the user's).
- **Delete only our own files.** `.hcloader-sync.json` on the target lists every file
  HCLoader copied there (relative path, id, size, quick hash). «Remove files that are no
  longer selected» only touches those entries - and only if the file still has the recorded
  size and quick hash (a file the user replaced stays). Only folders HCLoader created are
  removed when they become empty. The UI asks before deleting.
- **Resumable.** The manifest is rewritten every few seconds and at the end; a cancelled run
  continues with the next plan (copied files are skipped, also unrecorded ones by size + quick
  hash). A partly copied file is a `*.hcltmp` that is removed (also at the start of the next
  run), never a truncated MP3 under the real name.
- **Never over a file that is not ours.** A planned path whose file no longer matches the
  manifest (size + quick hash) is the user's: it gets a new name; the same for the M3U.
- **Names.** Every path component follows the FAT32/exFAT/NTFS rules (`paths.sanitize_filename`:
  no `<>:"/\\|?*`, control characters, trailing dots/spaces, reserved names), at most
  `COMPONENT_MAX` characters, the whole path within `storage.max_path_length`. Collisions get
  « (2)». FAT32 cannot hold files of 4 GiB or more: such files are left out.
- **Size limit + fill strategy.** newest | random | played (recently played first); the
  selection is filled greedily in that order until the limit (and the free space) is reached.
- An M3U8 playlist with relative paths (`/`, works on phones and Windows) is written to the
  target root and recorded in the manifest.
"""

from __future__ import annotations

import contextlib
import ctypes
import hashlib
import json
import logging
import os
import random
import shutil
import sys
import threading
import time
from collections.abc import Callable, Iterable, Mapping
from dataclasses import asdict, dataclass, field
from pathlib import Path, PurePosixPath
from typing import Any

from . import paths, playlists
from .config import Settings, expand_path
from .db import Database, now_iso
from .i18n import tr

log = logging.getLogger(__name__)

MANIFEST = ".hcloader-sync.json"
MANIFEST_VERSION = 1
M3U_DEFAULT = "HCLoader"
OTHER_DIR = "Other"
COMPONENT_MAX = 120  # characters per folder/file name (FAT32/exFAT allow 255 UTF-16 units)
FAT32_MAX = 4 * 1024**3 - 1
QUICK_BYTES = 64 * 1024  # quick hash: size + first and last 64 KiB
COPY_CHUNK = 1024 * 1024
TMP_SUFFIX = ".hcltmp"
STRATEGIES = ("newest", "random", "played")
RESERVE_BYTES = 16 * 1024 * 1024  # keep a little free space on the target
K_LAST = "sync.last"
PROGRESS_EVERY_S = 0.25
MANIFEST_EVERY_S = 5.0  # review m2: rewrite the manifest at most this often (and at the end)
MANIFEST_EVERY_N = 25


class SyncError(ValueError):
    """User-facing error (translated)."""


# --------------------------------------------------------------------------- names


def safe_component(name: str, *, limit: int = COMPONENT_MAX) -> str:
    """One path component that FAT32, exFAT and NTFS accept (extension kept on cutting)."""
    clean = paths.sanitize_filename(name or "", fallback="_")
    if len(clean) <= limit:
        return clean
    stem, dot, ext = clean.rpartition(".")
    if dot and 1 <= len(ext) <= 5:
        return paths.sanitize_filename(paths.truncate(stem, limit - len(ext) - 1)) + "." + ext
    return paths.sanitize_filename(paths.truncate(clean, limit))


def target_rel(file_path: str, music_root: Path) -> PurePosixPath:
    """Relative target path of a library file (below the music folder, else Other/<name>)."""
    p = Path(file_path)
    try:
        rel = p.resolve().relative_to(music_root.resolve())
        parts = list(rel.parts)
    except (ValueError, OSError):
        parts = [OTHER_DIR, p.name]
    return PurePosixPath(*[safe_component(x) for x in parts])


def fit_length(target: Path, rel: PurePosixPath, max_len: int) -> PurePosixPath:
    """Shorten the file name (then the folders) until target/rel fits `max_len`."""
    parts = list(rel.parts)

    def length() -> int:
        return paths.windows_length(target.joinpath(*parts)) + len(TMP_SUFFIX)

    i = len(parts) - 1
    while length() > max_len and i >= 0:
        cur = parts[i]
        over = length() - max_len
        new = safe_component(cur, limit=max(8, len(cur) - over))
        if new == cur or len(new) >= len(cur):
            i -= 1
            continue
        parts[i] = new
    if length() > max_len:
        raise SyncError(tr("sync.path_too_long", max=max_len))
    return PurePosixPath(*parts)


def unique(rel: PurePosixPath, taken: set[str]) -> PurePosixPath:
    if rel.as_posix().casefold() not in taken:
        return rel
    stem, suffix = rel.stem, rel.suffix
    n = 2
    while True:
        cand = rel.with_name(f"{stem} ({n}){suffix}")
        if cand.as_posix().casefold() not in taken:
            return cand
        n += 1


def place(target: Path, rel: PurePosixPath, taken: set[str], max_len: int) -> PurePosixPath:
    """`unique` within the path length (review m3: « (n)» must not break the limit)."""
    cand = unique(rel, taken)
    if cand == rel:
        return rel
    extra = len(cand.name) - len(rel.name)
    base = fit_length(target, rel, max_len - extra)
    return fit_length(target, unique(base, taken), max_len)


# --------------------------------------------------------------------------- hashing / fs


def quick_hash(path: Path, size: int | None = None) -> str:
    """sha1 of size + first and last 64 KiB (cheap on slow USB drives)."""
    h = hashlib.sha1(usedforsecurity=False)
    size = path.stat().st_size if size is None else size
    h.update(str(size).encode())
    with path.open("rb") as fh:
        h.update(fh.read(QUICK_BYTES))
        if size > QUICK_BYTES:
            fh.seek(max(QUICK_BYTES, size - QUICK_BYTES))
            h.update(fh.read(QUICK_BYTES))
    return h.hexdigest()


def fs_type(target: Path) -> str | None:
    """File system name of the target volume (Windows: «FAT32», «exFAT», «NTFS»), else None."""
    if sys.platform != "win32":
        return None
    try:
        root = Path(target).anchor or str(target)
        buf = ctypes.create_unicode_buffer(64)
        ok = ctypes.windll.kernel32.GetVolumeInformationW(  # type: ignore[attr-defined]
            ctypes.c_wchar_p(root), None, 0, None, None, None, buf, len(buf)
        )
        return (buf.value or None) if ok else None
    except Exception:
        return None


def free_bytes(target: Path) -> int:
    try:
        return int(shutil.disk_usage(target).free)
    except OSError:
        return 0


# --------------------------------------------------------------------------- manifest


def read_manifest(target: Path) -> dict[str, Any]:
    """{version, files: {rel: {id, size, hash, copied}}, m3u, m3u_meta: {size, hash}, dirs,
    pending: {rel: {id, size, hash}}}; empty when missing/unreadable.

    `pending` is the journal of the copies a run is about to make (re-review r1): a copy that
    finished but was not recorded (app killed) is adopted by the next plan when size and quick
    hash still match."""
    empty = {"version": MANIFEST_VERSION, "files": {}, "m3u": None, "m3u_meta": None}
    try:
        data = json.loads((target / MANIFEST).read_text(encoding="utf-8"))
        if not isinstance(data, dict):
            raise ValueError
    except (OSError, ValueError):
        return empty | {"dirs": [], "pending": {}}

    def entries(key: str) -> dict[str, Any]:
        raw = data.get(key) if isinstance(data.get(key), dict) else {}
        return {r: m for r, m in raw.items() if isinstance(m, dict) and _safe_rel(r)}

    m3u = data.get("m3u") if isinstance(data.get("m3u"), str) and _safe_rel(data["m3u"]) else None
    m3u_meta = data.get("m3u_meta") if m3u and isinstance(data.get("m3u_meta"), dict) else None
    dirs = data.get("dirs") if isinstance(data.get("dirs"), list) else []
    dirs = sorted({d for d in dirs if _safe_rel(d)})
    return {
        "version": MANIFEST_VERSION,
        "files": entries("files"),
        "m3u": m3u,
        "m3u_meta": m3u_meta,
        "dirs": dirs,
        "pending": entries("pending"),
    }


def _safe_rel(rel: Any) -> bool:
    """A manifest path may never leave the target (no absolute paths, no «..»)."""
    if not isinstance(rel, str) or not rel or rel.startswith(("/", "\\")) or ":" in rel:
        return False
    return ".." not in PurePosixPath(rel.replace("\\", "/")).parts


def matches(dest: Path, meta: Mapping[str, Any], hasher: Callable[[Path, int], str]) -> bool:
    """The file at `dest` is still the copy the manifest recorded (size and quick hash)."""
    try:
        size = int(meta.get("size") or -1)
        if not dest.is_file() or dest.stat().st_size != size:
            return False
        return not meta.get("hash") or hasher(dest, size) == meta.get("hash")
    except (OSError, TypeError, ValueError):
        return False


def m3u_is_ours(target: Path, manifest: Mapping[str, Any], hasher=None) -> bool:
    """The manifest's M3U may be overwritten/deleted: missing, or still our file (r2).

    Manifests from before the size/hash entry (no `m3u_meta`) are trusted as before."""
    rel = manifest.get("m3u")
    if not rel:
        return False
    dest = target / rel
    if not dest.exists():
        return True
    meta = manifest.get("m3u_meta")
    return not meta or matches(dest, meta, hasher or quick_hash)


def write_manifest(target: Path, manifest: Mapping[str, Any]) -> None:
    data = {
        "app": "HCLoader",
        "version": MANIFEST_VERSION,
        "updated": now_iso(),
        "files": manifest.get("files") or {},
        "m3u": manifest.get("m3u"),
        "m3u_meta": manifest.get("m3u_meta") if manifest.get("m3u") else None,
        "dirs": sorted(manifest.get("dirs") or []),  # folders HCLoader created (review m6)
        "pending": manifest.get("pending") or {},  # copies in flight (re-review r1)
    }
    tmp = target / (MANIFEST + TMP_SUFFIX)
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    os.replace(tmp, target / MANIFEST)


# --------------------------------------------------------------------------- plan


@dataclass
class PlanItem:
    id: str
    title: str
    src: str
    rel: str
    size: int
    action: str  # copy | skip | replace
    duration: int | None = None


@dataclass
class Plan:
    target: str
    copy: list[PlanItem] = field(default_factory=list)
    skip: list[PlanItem] = field(default_factory=list)
    left_out: list[dict[str, Any]] = field(default_factory=list)  # {id, title, size, reason}
    delete: list[dict[str, Any]] = field(default_factory=list)  # {rel, size}
    kept: list[str] = field(default_factory=list)  # ours, no longer selected, not removed
    changed: list[str] = field(default_factory=list)  # ours, but changed on the target: stay
    forget: list[str] = field(default_factory=list)  # manifest entries that are no longer ours
    adopt: dict[str, Any] = field(default_factory=dict)  # unrecorded copies of ours (r1)
    fs: str | None = None
    free: int = 0
    limit: int | None = None
    m3u: str | None = None

    def selected(self) -> list[PlanItem]:
        return self.copy + self.skip

    def summary(self) -> dict[str, Any]:
        return {
            "target": self.target,
            "fs": self.fs,
            "free": self.free,
            "limit": self.limit,
            "copy": len(self.copy),
            "copy_bytes": sum(i.size for i in self.copy),
            "skip": len(self.skip),
            "skip_bytes": sum(i.size for i in self.skip),
            "left_out": len(self.left_out),
            "left_out_bytes": sum(int(x.get("size") or 0) for x in self.left_out),
            "too_large": sum(1 for x in self.left_out if x.get("reason") == "fat32"),
            "delete": len(self.delete),
            "delete_bytes": sum(int(x.get("size") or 0) for x in self.delete),
            "kept": len(self.kept) + len(self.changed),
            "m3u": self.m3u,
            # review m7: space freed by deletions is not counted for the copies
            "space_conservative": bool(self.delete)
            and any(x.get("reason") == "space" for x in self.left_out),
            "delete_key": delete_key(self.delete),
        }


def delete_key(items: Iterable[Mapping[str, Any]]) -> str:
    """Fingerprint of a delete list: `start_sync` only deletes what the user confirmed."""
    rels = sorted(str(x.get("rel")) for x in items)
    return hashlib.sha1("\n".join(rels).encode(), usedforsecurity=False).hexdigest()[:16]


def clean_opts(opts: Any) -> dict[str, Any]:
    o = opts if isinstance(opts, Mapping) else {}
    target = str(o.get("target") or "").strip()
    if not target:
        raise SyncError(tr("sync.no_target"))
    sources = o.get("sources") if isinstance(o.get("sources"), list) else []
    specs = []
    for s in sources[:50]:
        try:
            specs.append(playlists.clean_spec(s))
        except playlists.PlaylistError as exc:
            raise SyncError(str(exc)) from exc
    if not specs:
        raise SyncError(tr("sync.no_sources"))
    try:
        limit_mb = max(0.0, float(o.get("limit_mb") or 0))
    except (TypeError, ValueError):
        limit_mb = 0.0
    strategy = o.get("strategy") if o.get("strategy") in STRATEGIES else "newest"
    m3u_name = str(o.get("m3u_name") or "").strip() or M3U_DEFAULT
    return {
        "target": target,
        "sources": specs,
        "limit_mb": limit_mb,
        "strategy": strategy,
        "remove": bool(o.get("remove", False)),
        "m3u": bool(o.get("m3u", True)),
        "m3u_name": safe_component(m3u_name, limit=60),
        "seed": int(o.get("seed") or 0) or None,
    }


def target_path(opts: Mapping[str, Any], settings: Settings) -> Path:
    target = expand_path(opts["target"])
    if not target.is_absolute():
        raise SyncError(tr("sync.target_relative"))
    music = settings.target_dir_path()
    try:
        t, m = target.resolve(), music.resolve()
    except (OSError, ValueError):
        t, m = target, music
    if t == m or m in t.parents or t in m.parents:
        raise SyncError(tr("sync.target_is_library"))
    if not target.is_dir():
        raise SyncError(tr("sync.target_missing", path=target))
    return target


def selection(
    db: Database, settings: Settings, specs: Iterable[Mapping[str, Any]]
) -> list[dict[str, Any]]:
    """Library rows of all sources (union, first occurrence wins), only present files."""
    seen: set[str] = set()
    out: list[dict[str, Any]] = []
    for spec in specs:
        for row in playlists.resolve(db, settings, spec):
            if row["id"] in seen or not row.get("file_path"):
                continue
            seen.add(row["id"])
            out.append(row)
    return out


def order(
    rows: list[dict[str, Any]],
    strategy: str,
    *,
    plays: Mapping[str, Mapping[str, Any]] | None = None,
    seed: int | None = None,
) -> list[dict[str, Any]]:
    rows = list(rows)
    if strategy == "random":
        random.Random(seed).shuffle(rows)
        return rows
    rows.sort(key=lambda r: r.get("downloaded_at") or "", reverse=True)
    if strategy == "played":
        p = plays or {}
        rows.sort(key=lambda r: (p.get(r["id"]) or {}).get("last_played") or "", reverse=True)
    return rows


def build_plan(
    rows: list[dict[str, Any]],
    target: Path,
    *,
    music_root: Path,
    manifest: Mapping[str, Any],
    limit_bytes: int | None,
    free: int,
    max_path: int,
    remove: bool,
    fs: str | None = None,
    m3u: str | None = None,
    hasher: Callable[[Path, int], str] = quick_hash,
) -> Plan:
    """Pure planning (rows already in strategy order; sizes read from the files)."""
    plan = Plan(target=str(target), fs=fs, free=free, limit=limit_bytes, m3u=m3u)
    files = dict(manifest.get("files") or {})
    # re-review r1: copies that finished but were never recorded (hard stop) become ours again
    for rel, meta in (manifest.get("pending") or {}).items():
        stale = rel not in files or not matches(target / rel, files[rel], hasher)
        if stale and meta.get("hash") and matches(target / rel, meta, hasher):
            plan.adopt[rel] = {k: meta.get(k) for k in ("id", "size", "hash")} | {
                "copied": now_iso()
            }
    files.update(plan.adopt)
    by_id = {meta.get("id"): rel for rel, meta in files.items() if meta.get("id")}
    taken: set[str] = set()
    # manifest files that will be deleted free their space first
    budget_free = free - RESERVE_BYTES
    used = 0  # bytes of the selection (limit)
    candidates: list[tuple[dict[str, Any], int]] = []
    for row in rows:
        src = Path(row["file_path"])
        try:
            size = src.stat().st_size
        except OSError:
            continue
        candidates.append((row, size))
    selected_rels: set[str] = set()
    forget: set[str] = set()
    chosen: list[PlanItem] = []
    for row, size in candidates:
        title = str(row.get("title") or row["id"])
        if fs and fs.upper() == "FAT32" and size > FAT32_MAX:
            plan.left_out.append({"id": row["id"], "title": title, "size": size, "reason": "fat32"})
            continue
        if limit_bytes is not None and used + size > limit_bytes:
            plan.left_out.append({"id": row["id"], "title": title, "size": size, "reason": "limit"})
            continue
        src = Path(row["file_path"])
        rel = by_id.get(row["id"])
        if rel is None or rel.casefold() in taken or rel in forget:
            rel = fit_length(target, target_rel(str(src), music_root), max_path).as_posix()
            rel = place(target, PurePosixPath(rel), taken, max_path).as_posix()
        meta = files.get(rel) if rel not in forget else None
        dest = target / rel
        action = "copy"
        try:
            if dest.exists():
                ours = meta is not None and matches(dest, meta, hasher)
                if ours and meta.get("id") == row["id"] and int(meta.get("size") or -1) == size:
                    action = "skip" if meta.get("hash") == hasher(src, size) else "replace"
                elif ours:
                    action = "replace"  # our older copy of something else
                else:
                    if meta is not None:  # review M1: replaced by the user - not ours anymore
                        forget.add(rel)
                        meta = None
                    same = dest.is_file() and dest.stat().st_size == size
                    if same and hasher(dest, size) == hasher(src, size):
                        action = "skip"  # already there (not ours: stays unrecorded)
                    else:  # a foreign file of the same name: pick another name
                        taken.add(rel.casefold())
                        rel = place(
                            target, PurePosixPath(rel), taken | _existing(target, rel), max_path
                        ).as_posix()
                        meta = files.get(rel) if rel not in forget else None
                        action = "copy"
        except OSError:
            action = "copy"
        need = 0 if action == "skip" else size
        if action == "replace" and meta is not None:
            need = max(0, size - int(meta.get("size") or 0))
        if need > budget_free:
            plan.left_out.append({"id": row["id"], "title": title, "size": size, "reason": "space"})
            continue
        budget_free -= need
        used += size
        taken.add(rel.casefold())
        selected_rels.add(rel)
        item = PlanItem(
            id=row["id"],
            title=title,
            src=str(src),
            rel=rel,
            size=size,
            action=action,
            duration=int(row["duration"]) if row.get("duration") else None,
        )
        chosen.append(item)
    for item in chosen:
        (plan.skip if item.action == "skip" else plan.copy).append(item)
    for rel, meta in files.items():
        if rel in selected_rels or rel in forget:
            continue
        if not remove:
            plan.kept.append(rel)
            continue
        dest = target / rel
        if matches(dest, meta, hasher):
            plan.delete.append({"rel": rel, "size": int(meta.get("size") or 0)})
        elif dest.exists():  # QA: changed on the target - stays, and the plan says so
            plan.changed.append(rel)
            forget.add(rel)
        else:
            forget.add(rel)  # already gone
    plan.forget = sorted(forget)
    # review M2: never write the playlist over a file that is not ours
    if m3u:
        own_m3u = manifest.get("m3u")
        ours = m3u_is_ours(target, manifest, hasher)  # re-review r2: size + quick hash
        if (m3u != own_m3u or not ours) and (target / m3u).exists():
            base = PurePosixPath(m3u)
            if own_m3u and ours and _numbered(PurePosixPath(own_m3u), base):
                plan.m3u = own_m3u  # our «HCLoader (2).m3u8» from an earlier run
            else:
                plan.m3u = place(target, base, taken | _existing(target, m3u), max_path).as_posix()
    # the deletions happen first, but their space is not counted for the copies
    # (conservative; the plan reports it as `space_conservative`)
    return plan


def _numbered(cand: PurePosixPath, base: PurePosixPath) -> bool:
    """`cand` is `base` with a « (n)» counter (what `unique` makes of it)."""
    if cand.parent != base.parent or cand.suffix != base.suffix:
        return False
    stem = cand.stem
    head = f"{base.stem} ("
    return stem.startswith(head) and stem.endswith(")") and stem[len(head) : -1].isdigit()


def _existing(target: Path, rel: str) -> set[str]:
    """Names that exist next to `rel` on the target (casefolded rel paths)."""
    folder = (target / rel).parent
    try:
        return {
            (PurePosixPath(rel).parent / p.name).as_posix().casefold() for p in folder.iterdir()
        }
    except OSError:
        return set()


def plan(
    db: Database,
    settings: Settings,
    opts: Any,
    *,
    hasher: Callable[[Path, int], str] = quick_hash,
) -> tuple[Plan, dict[str, Any]]:
    """Plan a sync from UI options; raises SyncError."""
    o = clean_opts(opts)
    target = target_path(o, settings)
    from . import playback  # lazy

    rows = order(
        selection(db, settings, o["sources"]),
        o["strategy"],
        plays=playback.plays_map(db),
        seed=o["seed"],
    )
    fs = fs_type(target)
    limit = int(o["limit_mb"] * 1024 * 1024) if o["limit_mb"] else None
    p = build_plan(
        rows,
        target,
        music_root=settings.target_dir_path(),
        manifest=read_manifest(target),
        limit_bytes=limit,
        free=free_bytes(target),
        max_path=settings.storage.max_path_length,
        remove=o["remove"],
        fs=fs,
        m3u=f"{o['m3u_name']}{playlists.EXT}" if o["m3u"] else None,
        hasher=hasher,
    )
    return p, o


# --------------------------------------------------------------------------- run


def _copy(src: Path, dest: Path, cancel: threading.Event | None, on_bytes: Callable[[int], None]):
    """Chunked copy to `<dest>.hcltmp`, then rename. False = cancelled (temp removed)."""
    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp = dest.with_name(dest.name + TMP_SUFFIX)
    try:
        with src.open("rb") as fi, tmp.open("wb") as fo:
            while True:
                if cancel is not None and cancel.is_set():
                    return False
                chunk = fi.read(COPY_CHUNK)
                if not chunk:
                    break
                fo.write(chunk)
                on_bytes(len(chunk))
        with contextlib.suppress(OSError):
            shutil.copystat(src, tmp)
        os.replace(tmp, dest)
        return True
    finally:
        with contextlib.suppress(OSError):
            tmp.unlink(missing_ok=True)


def render_m3u(items: Iterable[PlanItem], labels: Mapping[str, str] | None = None) -> str:
    lines = ["#EXTM3U"]
    for it in items:
        dur = it.duration if it.duration else -1
        text = (labels or {}).get(it.id) or it.title
        text = " ".join(str(text).split())
        lines.append(f"#EXTINF:{dur},{text}")
        rel = it.rel
        if rel.startswith("#"):
            rel = "./" + rel
        lines.append(rel)
    return "\n".join(lines) + "\n"


def run(
    p: Plan,
    *,
    cancel: threading.Event | None = None,
    progress: Callable[[dict[str, Any]], None] | None = None,
    labels: Mapping[str, str] | None = None,
    hasher: Callable[[Path, int], str] = quick_hash,
) -> dict[str, Any]:
    """Execute a plan: deletions (manifest files only), copies, manifest, M3U."""
    target = Path(p.target)
    manifest = read_manifest(target)
    files: dict[str, Any] = manifest["files"]
    res: dict[str, Any] = {
        "ok": True,
        "copied": 0,
        "skipped": len(p.skip),
        "deleted": 0,
        "failed": 0,
        "errors": [],
        "cancelled": False,
        "bytes": 0,
        "total_bytes": sum(i.size for i in p.copy),
        "total": len(p.copy),
        "kept": 0,
    }
    last = {"t": 0.0}

    def tick(force: bool = False, current: str | None = None) -> None:
        now = time.monotonic()
        if progress is None or (not force and now - last["t"] < PROGRESS_EVERY_S):
            return
        last["t"] = now
        progress(
            {
                k: res[k]
                for k in ("copied", "skipped", "deleted", "failed", "bytes", "total_bytes", "total")
            }
            | {"current": current}
        )

    dirs: set[str] = set(manifest.get("dirs") or [])
    for rel, meta in p.adopt.items():  # re-review r1: unrecorded copies from a hard stop
        files[rel] = meta
    for rel in p.forget:  # entries that are no longer ours (replaced or gone)
        files.pop(rel, None)
    _clean_tmp(target, list(files) + [i.rel for i in p.copy])  # review m5
    # 1. deletions: only manifest entries, only if still our copy (size and quick hash)
    for d in p.delete:
        if cancel is not None and cancel.is_set():
            res["cancelled"] = True
            break
        rel = d["rel"]
        meta = files.get(rel)
        if meta is None or not _safe_rel(rel):
            continue
        dest = target / rel
        try:
            if matches(dest, meta, hasher):
                dest.unlink()
                res["deleted"] += 1
                _prune_dirs(dest.parent, target, dirs)
            elif dest.exists():
                log.info(tr("sync.changed_kept", path=rel))
                res["kept"] += 1
            files.pop(rel, None)
        except OSError as exc:
            res["failed"] += 1
            res["errors"].append({"path": rel, "error": str(exc)})

    m3u_state: dict[str, Any] = {"rel": manifest.get("m3u"), "meta": manifest.get("m3u_meta")}
    pending: dict[str, Any] = {}

    def save() -> None:
        write_manifest(
            target,
            {
                "files": files,
                "m3u": m3u_state["rel"],
                "m3u_meta": m3u_state["meta"],
                "dirs": dirs,
                "pending": pending,
            },
        )

    # re-review r1: journal the planned copies first, so a hard stop cannot leave orphans
    if not res["cancelled"]:
        for it in p.copy:
            with contextlib.suppress(OSError):
                pending[it.rel] = {
                    "id": it.id,
                    "size": it.size,
                    "hash": hasher(Path(it.src), it.size),
                }
        save()
    try:
        _run_copies(p, target, files, dirs, res, cancel, tick, save, pending, hasher)
        _write_m3u(p, target, manifest, m3u_state, res, labels, hasher)
        pending.clear()
    finally:
        save()  # also after an unexpected error (re-review r1)
    tick(True)
    res["ok"] = not res["failed"]
    return res


def _run_copies(p, target, files, dirs, res, cancel, tick, save, pending, hasher) -> None:
    """Step 2 of `run`: the copies (manifest every few seconds / files - review m2)."""
    # 2. copies (manifest every few seconds / files - review m2; a re-run finds unrecorded
    # copies by size + quick hash, so nothing is copied twice)
    last_save, unsaved = time.monotonic(), 0
    for it in p.copy if not res["cancelled"] else []:
        if cancel is not None and cancel.is_set():
            res["cancelled"] = True
            break
        tick(True, it.title)
        src, dest = Path(it.src), target / it.rel
        # re-review r4: the target may have changed since the plan - check again right before
        if it.action == "replace":
            meta = files.get(it.rel)
            still_ours = meta is not None and matches(dest, meta, hasher)
            if not still_ours and dest.exists():
                files.pop(it.rel, None)
                pending.pop(it.rel, None)
                log.info(tr("sync.changed_kept", path=it.rel))
                res["kept"] += 1
                continue
        elif dest.exists():  # appeared since the plan: never overwrite a foreign file
            pending.pop(it.rel, None)
            log.info(tr("sync.changed_kept", path=it.rel))
            res["kept"] += 1
            continue
        try:

            def on_bytes(n: int, _t: str = it.title) -> None:
                res["bytes"] += n
                tick(False, _t)

            created = _missing_dirs(dest.parent, target)
            if not _copy(src, dest, cancel, on_bytes):
                res["cancelled"] = True
                break
            dirs.update(created)
            known = pending.pop(it.rel, None)
            files[it.rel] = {
                "id": it.id,
                "size": it.size,
                "hash": known["hash"] if known else hasher(src, it.size),
                "copied": now_iso(),
            }
            res["copied"] += 1
            unsaved += 1
            if unsaved >= MANIFEST_EVERY_N or time.monotonic() - last_save >= MANIFEST_EVERY_S:
                save()
                last_save, unsaved = time.monotonic(), 0
        except OSError as exc:
            res["failed"] += 1
            res["errors"].append({"path": it.rel, "error": str(exc)})
            log.warning(tr("sync.copy_failed", path=it.rel, error=exc))
            if _disk_full(exc):
                res["errors"][-1]["full"] = True
                break


def _write_m3u(p, target, manifest, m3u_state, res, labels, hasher) -> None:
    """Step 3 of `run`: playlist on the target (also after a cancel: lists what is there);
    never over or deleting a file that is not ours (review M2, re-review r2: size + hash)."""
    if not p.m3u:
        return
    m3u_rel = manifest.get("m3u")
    ours = m3u_is_ours(target, manifest, hasher)
    if m3u_rel and not ours:  # changed by the user: not ours anymore, never touched
        m3u_state.update(rel=None, meta=None)
    present = [i for i in p.selected() if (target / i.rel).is_file()]
    dest_m3u = target / p.m3u
    try:
        if (p.m3u != m3u_rel or not ours) and dest_m3u.exists():
            raise FileExistsError(tr("sync.m3u_exists", path=p.m3u))
        data = render_m3u(present, labels).encode("utf-8")
        tmp = dest_m3u.with_name(dest_m3u.name + TMP_SUFFIX)
        tmp.write_bytes(data)
        os.replace(tmp, dest_m3u)
        if ours and m3u_rel != p.m3u and _safe_rel(m3u_rel):
            with contextlib.suppress(OSError):
                (target / m3u_rel).unlink()
        m3u_state.update(rel=p.m3u, meta={"size": len(data), "hash": hasher(dest_m3u, len(data))})
    except OSError as exc:
        res["errors"].append({"path": p.m3u, "error": str(exc)})


def _disk_full(exc: OSError) -> bool:
    return getattr(exc, "errno", None) == 28 or getattr(exc, "winerror", None) in (39, 112)


def _rel_dir(folder: Path, root: Path) -> str | None:
    try:
        rel = folder.resolve().relative_to(root.resolve())
    except (OSError, ValueError):
        return None
    return rel.as_posix() if rel.parts else None


def _missing_dirs(folder: Path, root: Path) -> set[str]:
    """Folders below the target that do not exist yet (the copy creates them)."""
    out: set[str] = set()
    cur = folder
    while not cur.exists():
        rel = _rel_dir(cur, root)
        if rel is None:
            break
        out.add(rel)
        cur = cur.parent
    return out


def _prune_dirs(folder: Path, root: Path, ours: set[str]) -> None:
    """Remove folders our deletions emptied - only those HCLoader created (review m6)."""
    try:
        root = root.resolve()
        cur = folder.resolve()
    except OSError:
        return
    while cur != root and root in cur.parents:
        rel = _rel_dir(cur, root)
        if rel is None or rel not in ours:
            return
        try:
            cur.rmdir()  # only if empty
        except OSError:
            return
        ours.discard(rel)
        cur = cur.parent


def _clean_tmp(target: Path, rels: Iterable[str]) -> None:
    """Leftover `*.hcltmp` of an interrupted run (app quit mid-file) in our folders."""
    folders = {(target / r).parent for r in rels if _safe_rel(r)} | {target}
    for folder in folders:
        try:
            for f in folder.glob("*" + TMP_SUFFIX):
                if f.is_file():
                    with contextlib.suppress(OSError):
                        f.unlink()
        except OSError:
            continue


def plan_view(p: Plan, opts: Mapping[str, Any]) -> dict[str, Any]:
    """What the dialog shows: summary + the first items of each list."""
    return {
        **p.summary(),
        "strategy": opts.get("strategy"),
        "remove": bool(opts.get("remove")),
        "copy_items": [asdict(i) | {"src": None} for i in p.copy[:50]],
        "delete_items": p.delete[:50],
        "left_items": p.left_out[:50],
    }


def remember(db: Database, opts: Mapping[str, Any]) -> None:
    db.set_state(K_LAST, json.dumps(dict(opts), ensure_ascii=False))


def last(db: Database) -> dict[str, Any] | None:
    try:
        v = json.loads(db.get_state(K_LAST) or "null")
    except ValueError:
        return None
    return v if isinstance(v, dict) else None


def labels_for(db: Database, settings: Settings, items: Iterable[PlanItem]) -> dict[str, str]:
    """«Artist - Title» like the M3U export."""
    from . import artists

    idx = artists.index(db, settings)
    out = {}
    for it in items:
        row = db.get_video(it.id)
        if row:
            out[it.id] = playlists.label(row, idx.names_of(it.id), settings)
    return out
