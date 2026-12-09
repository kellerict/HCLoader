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
  size (a file the user replaced stays). The UI asks before deleting.
- **Resumable.** The manifest is rewritten after every copied file; a cancelled run continues
  with the next plan (copied files are skipped). A partly copied file is a `*.hcltmp` that is
  removed, never a truncated MP3 under the real name.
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
    """{version, files: {rel: {id, size, hash, copied}}, m3u}; empty when missing/unreadable."""
    try:
        data = json.loads((target / MANIFEST).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {"version": MANIFEST_VERSION, "files": {}, "m3u": None}
    files = data.get("files") if isinstance(data.get("files"), dict) else {}
    clean: dict[str, Any] = {}
    for rel, meta in files.items():
        if not isinstance(meta, dict) or not _safe_rel(rel):
            continue
        clean[rel] = meta
    m3u = data.get("m3u") if isinstance(data.get("m3u"), str) and _safe_rel(data["m3u"]) else None
    return {"version": MANIFEST_VERSION, "files": clean, "m3u": m3u}


def _safe_rel(rel: Any) -> bool:
    """A manifest path may never leave the target (no absolute paths, no «..»)."""
    if not isinstance(rel, str) or not rel or rel.startswith(("/", "\\")) or ":" in rel:
        return False
    return ".." not in PurePosixPath(rel.replace("\\", "/")).parts


def write_manifest(target: Path, manifest: Mapping[str, Any]) -> None:
    data = {
        "app": "HCLoader",
        "version": MANIFEST_VERSION,
        "updated": now_iso(),
        "files": manifest.get("files") or {},
        "m3u": manifest.get("m3u"),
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
            "kept": len(self.kept),
            "m3u": self.m3u,
        }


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
        if rel is None or rel.casefold() in taken:
            rel = fit_length(target, target_rel(str(src), music_root), max_path).as_posix()
            rel = unique(PurePosixPath(rel), taken).as_posix()
        meta = files.get(rel)
        dest = target / rel
        action = "copy"
        if meta is not None and meta.get("id") == row["id"] and int(meta.get("size") or -1) == size:
            try:
                if (
                    dest.is_file()
                    and dest.stat().st_size == size
                    and meta.get("hash") == hasher(src, size)
                ):
                    action = "skip"
                else:
                    action = "replace" if dest.exists() else "copy"
            except OSError:
                action = "copy"
        elif dest.exists():
            try:
                same = dest.is_file() and dest.stat().st_size == size
                if same and hasher(dest, size) == hasher(src, size):
                    action = "skip"  # already there (not ours: stays unrecorded)
                elif meta is not None:
                    action = "replace"  # our older copy of something else
                else:  # a foreign file of the same name: pick another name
                    taken.add(rel.casefold())
                    rel = unique(PurePosixPath(rel), taken | _existing(target, rel)).as_posix()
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
        if rel in selected_rels:
            continue
        if remove:
            plan.delete.append({"rel": rel, "size": int(meta.get("size") or 0)})
        else:
            plan.kept.append(rel)
    # the deletions happen first: their space is available to the copies (already counted
    # conservatively above, so nothing is planned that would not fit without them)
    return plan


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
    }
    last = {"t": 0.0}

    def tick(force: bool = False, current: str | None = None) -> None:
        import time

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

    # 1. deletions: only manifest entries, only if unchanged (same size)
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
            if dest.is_file() and dest.stat().st_size == int(meta.get("size") or -1):
                dest.unlink()
                res["deleted"] += 1
                _prune_dirs(dest.parent, target)
            elif dest.exists():
                log.info(tr("sync.changed_kept", path=rel))
            files.pop(rel, None)
        except OSError as exc:
            res["failed"] += 1
            res["errors"].append({"path": rel, "error": str(exc)})
    if not res["cancelled"]:
        write_manifest(target, {"files": files, "m3u": manifest.get("m3u")})
    # 2. copies
    for it in p.copy if not res["cancelled"] else []:
        if cancel is not None and cancel.is_set():
            res["cancelled"] = True
            break
        tick(True, it.title)
        src, dest = Path(it.src), target / it.rel
        try:

            def on_bytes(n: int, _t: str = it.title) -> None:
                res["bytes"] += n
                tick(False, _t)

            if not _copy(src, dest, cancel, on_bytes):
                res["cancelled"] = True
                break
            files[it.rel] = {
                "id": it.id,
                "size": it.size,
                "hash": hasher(src, it.size),
                "copied": now_iso(),
            }
            write_manifest(target, {"files": files, "m3u": manifest.get("m3u")})
            res["copied"] += 1
        except OSError as exc:
            res["failed"] += 1
            res["errors"].append({"path": it.rel, "error": str(exc)})
            log.warning(tr("sync.copy_failed", path=it.rel, error=exc))
            if _disk_full(exc):
                res["errors"][-1]["full"] = True
                break
    # 3. playlist on the target (also after a cancel: lists what is there)
    m3u_rel = manifest.get("m3u")
    if p.m3u:
        present = [i for i in p.selected() if (target / i.rel).is_file()]
        try:
            (target / p.m3u).write_text(render_m3u(present, labels), encoding="utf-8")
            if m3u_rel and m3u_rel != p.m3u and _safe_rel(m3u_rel):
                with contextlib.suppress(OSError):
                    (target / m3u_rel).unlink()
            m3u_rel = p.m3u
        except OSError as exc:
            res["errors"].append({"path": p.m3u, "error": str(exc)})
    write_manifest(target, {"files": files, "m3u": m3u_rel})
    tick(True)
    res["ok"] = not res["failed"]
    return res


def _disk_full(exc: OSError) -> bool:
    return getattr(exc, "errno", None) == 28 or getattr(exc, "winerror", None) in (39, 112)


def _prune_dirs(folder: Path, root: Path) -> None:
    """Remove folders our deletions emptied (up to, not including, the target root)."""
    try:
        root = root.resolve()
        cur = folder.resolve()
    except OSError:
        return
    while cur != root and root in cur.parents:
        try:
            cur.rmdir()  # only if empty
        except OSError:
            return
        cur = cur.parent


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
