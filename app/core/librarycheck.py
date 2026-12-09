"""Library check and repair (v0.13.0, docs/decisions.md «Import and library care»).

Offline: compares the DB, the music folder and the download archive and reports
- `missing`: library items whose file is gone (with a `candidate` when exactly one unlinked file
  in the music folder carries the item's id - relinking it is a safe fix),
- `orphans`: audio files in the music folder that no library item points to (offered to the
  import, core/importer.py),
- `tags`: library files whose tags are unreadable or lack the title or our id tag (re-tag with
  the existing code, core/library.retag; `ours` = the file carries our matching id tag),
- `archive_only`: archive lines whose id has no library row (or one that is not done/ignored -
  such a video would be skipped as «already downloaded»),
- `archive_missing`: library items without an archive line (could be downloaded again).

Repairs (`repair`) never delete a user file. «Fix all safe ones» = relink to a found file, add
missing archive lines, re-tag files that carry our own matching id tag. A re-tag rewrites tags
and may rename/move the file to the path template, so a file without our id tag (an imported
foreign file) is only re-tagged as an explicit per-item action with `confirmed: true` after a
confirmation that lists what changes (review v0.13.0 M1). Removing an entry or an archive line
needs the user's explicit choice per item.
"""

from __future__ import annotations

import logging
import os
import threading
from collections.abc import Callable, Iterable, Mapping
from pathlib import Path
from typing import Any

from . import importer, platforms
from .config import Settings
from .db import Database, now_iso
from .i18n import tr

log = logging.getLogger(__name__)

KINDS = ("missing", "orphans", "tags", "archive_only", "archive_missing")
SAFE_ACTIONS = {"relink", "archive_add", "retag"}
ACTIONS = {
    "missing": ("relink", "forget"),
    "orphans": ("import",),
    "tags": ("retag",),
    "archive_only": ("archive_remove",),
    "archive_missing": ("archive_add",),
}
MAX_ITEMS = 2000  # per kind in the report (counts are always complete)
_SKIP_TOP = {"playlists"}  # the playlist export folder holds no audio of its own


def _norm(p: str | Path) -> str:
    return os.path.normcase(os.path.abspath(str(p)))


def _archive_ids(archive: Path) -> dict[str, str]:
    """{db id: line} of the archive (unknown extractors are skipped)."""
    by_extractor = {platforms.info(p).archive: p for p in platforms.PLATFORMS}
    out: dict[str, str] = {}
    try:
        lines = archive.read_text(encoding="utf-8").splitlines()
    except OSError:
        return out
    for line in lines:
        parts = line.strip().split(None, 1)
        if len(parts) != 2 or parts[0] not in by_extractor:
            continue
        vid = platforms.db_id(by_extractor[parts[0]], parts[1].strip())
        if platforms.is_valid_db_id(vid):
            out[vid] = line.strip()
    return out


def tag_state(path: Path, video_id: str, reader=importer.read_file) -> tuple[str | None, bool]:
    """(problem, ours): problem None if the tags look like ours, else "unreadable" | "no_tags"
    | "no_title" | "no_id" | "wrong_id"; ours = the file carries our id tag of `video_id`."""
    info = reader(path)
    if not info.get("readable"):
        return "unreadable", False
    platform = platforms.platform_of(video_id)
    tag_id = (info.get("tag_ids") or {}).get(platform)
    ours = bool(tag_id) and platforms.db_id(platform, str(tag_id).strip()) == video_id
    if not info.get("has_tags"):
        return "no_tags", ours
    if not str(info.get("title") or "").strip():
        return "no_title", ours
    if not tag_id:
        return "no_id", False
    if not ours:
        return "wrong_id", False
    return None, True


def tag_problem(path: Path, video_id: str, reader=importer.read_file) -> str | None:
    """See `tag_state` (problem only)."""
    return tag_state(path, video_id, reader)[0]


def has_our_id(path: Path, video_id: str, reader=importer.read_file) -> bool:
    """True if the file carries our id tag of `video_id` (a re-tag is then a safe fix)."""
    return tag_state(path, video_id, reader)[1]


def check(
    db: Database,
    settings: Settings,
    *,
    archive: Path,
    root_ok: bool = True,
    check_tags: bool = True,
    cancel: threading.Event | None = None,
    progress: Callable[[dict[str, Any]], None] | None = None,
    reader: Callable[[Path], dict[str, Any]] = importer.read_file,
) -> dict[str, Any]:
    """The report (see module doc): {ok, checked_at, root, root_ok, counts, items, safe,
    cancelled}. `root_ok=False` (music folder not reachable): nothing below it counts as
    missing and no orphan scan runs."""
    root = settings.target_dir_path()
    items: dict[str, list[dict[str, Any]]] = {k: [] for k in KINDS}
    counts = dict.fromkeys(KINDS, 0)

    def add(kind: str, entry: dict[str, Any]) -> None:
        counts[kind] += 1
        if len(items[kind]) < MAX_ITEMS:
            items[kind].append(entry)

    def emit(phase: str, done: int, total: int) -> None:
        if progress is not None:
            progress({"phase": phase, "done": done, "total": total})

    rows = db.query(
        "SELECT id, title, channel_name, status, file_path, id_weak FROM videos "
        "WHERE status='done' "
        "ORDER BY downloaded_at, id"
    )
    linked = {_norm(r["file_path"]) for r in rows if r.get("file_path")}
    cancelled = False

    # 1) orphan files in the music folder (also the source of relink candidates)
    orphans: list[Path] = []
    if root_ok and root.is_dir():
        emit("files", 0, 0)
        for path in importer.iter_audio_files(root, cancel):
            rel = path.relative_to(root).parts if path.is_relative_to(root) else ()
            if rel and rel[0].lower() in _SKIP_TOP:
                continue
            if _norm(path) not in linked:
                orphans.append(path)
        if cancel is not None and cancel.is_set():
            cancelled = True
    by_name_id: dict[str, list[Path]] = {}
    for path in orphans:
        for vid in importer.ids_from_name(path.name):
            by_name_id.setdefault(vid, []).append(path)

    # 2) missing files and tags of the present ones
    missing_ids: set[str] = set()
    safe_tags = 0  # re-tags of files with our own id tag (the only safe ones, M1)
    total = len(rows)
    for i, r in enumerate(rows, 1):
        if cancelled or (cancel is not None and cancel.is_set()):
            cancelled = True
            break
        fp = r.get("file_path") or ""
        path = Path(fp) if fp else None
        if path is not None and not root_ok and importer._under(path, root):  # noqa: SLF001
            continue  # unreachable music folder: unknown, not missing
        present = bool(path) and importer._exists(fp)  # noqa: SLF001
        if not present:
            cands = by_name_id.get(r["id"]) or []
            missing_ids.add(r["id"])
            add(
                "missing",
                {
                    "id": r["id"],
                    "title": r.get("title") or "",
                    "artist": r.get("channel_name") or "",
                    "file_path": fp,
                    "candidate": str(cands[0]) if len(cands) == 1 else None,
                    "actions": list(ACTIONS["missing"] if len(cands) == 1 else ("forget",)),
                },
            )
        elif check_tags and path is not None and not platforms.is_local(r["id"]):
            # v0.13.0: local files carry the user's own tags - never «fixed» in bulk
            problem, ours = tag_state(path, r["id"], reader)
            if problem == "no_id" and r.get("id_weak"):
                problem = None  # r2: a guessed id is never written as a tag - nothing to fix
            if problem:
                if ours:
                    safe_tags += 1
                add(
                    "tags",
                    {
                        "id": r["id"],
                        "title": r.get("title") or "",
                        "file_path": fp,
                        "problem": problem,
                        "ours": ours,
                        "moves": root_ok and importer._under(path, root),  # noqa: SLF001
                        "actions": ["retag"],
                    },
                )
        if i % 25 == 0 or i == total:
            emit("library", i, total)

    claimed = {e["candidate"] for e in items["missing"] if e.get("candidate")}
    for path in orphans:
        if str(path) in claimed:
            continue
        try:
            size = round(path.stat().st_size / 1_048_576, 1)
        except OSError:
            size = None
        ids = importer.ids_from_name(path.name)
        add(
            "orphans",
            {
                "path": str(path),
                "name": path.name,
                "size_mb": size,
                "id": ids[0] if ids else None,
                "actions": ["import"],
            },
        )

    # 3) archive <-> DB
    in_archive = _archive_ids(archive)
    status_of = {r["id"]: r["status"] for r in db.query("SELECT id, status FROM videos")}
    for vid, line in in_archive.items():
        st = status_of.get(vid)
        if st in ("done", "ignored", "queued", "downloading"):
            continue  # done/ignored: wanted; queued: the queue skips it with a log line
        add("archive_only", {"id": vid, "line": line, "status": st, "actions": ["archive_remove"]})
    for r in rows:
        # r1: an unconfirmed file name id never gets an archive line (importer M2)
        if r["id"] not in in_archive and not platforms.is_local(r["id"]) and not r.get("id_weak"):
            add(
                "archive_missing",
                {"id": r["id"], "title": r.get("title") or "", "actions": ["archive_add"]},
            )

    safe = (
        sum(1 for e in items["missing"] if e.get("candidate"))
        + safe_tags
        + counts["archive_missing"]
    )
    return {
        "ok": True,
        "checked_at": now_iso(),
        "root": str(root),
        "root_ok": bool(root_ok),
        "counts": counts,
        "items": items,
        "safe": safe,
        "cancelled": cancelled,
    }


def safe_actions(report: Mapping[str, Any]) -> list[dict[str, Any]]:
    """The «fix all safe ones» list of a report."""
    out: list[dict[str, Any]] = []
    items = report.get("items") or {}
    for e in items.get("missing") or []:
        if e.get("candidate"):
            out.append(
                {"kind": "missing", "action": "relink", "id": e["id"], "path": e["candidate"]}
            )
    for e in items.get("tags") or []:
        if e.get("ours"):  # files without our id tag are re-tagged only one by one (M1)
            out.append({"kind": "tags", "action": "retag", "id": e["id"]})
    for e in items.get("archive_missing") or []:
        out.append({"kind": "archive_missing", "action": "archive_add", "id": e["id"]})
    return out


def repair(
    db: Database,
    settings: Settings,
    actions: Iterable[Mapping[str, Any]],
    *,
    archive: Path,
    retag: Callable[[str], Mapping[str, Any]] | None = None,
    forget: Callable[[str], None] | None = None,
    archive_forget: Callable[[str], bool] | None = None,
    cancel: threading.Event | None = None,
    progress: Callable[[dict[str, Any]], None] | None = None,
) -> dict[str, Any]:
    """Apply chosen actions: relink {id, path} | forget {id} (entry leaves the library as
    `ignored`, no file is touched, the archive line stays) | retag {id, confirmed?} (without
    `confirmed` only for files with our id tag) | archive_add {id} |
    archive_remove {id}. `import` is not handled here (the UI starts the import). Returns
    {ok, done, failed, errors, fixed: [{kind, action, id|path}]}."""
    from . import library

    todo = [dict(a) for a in actions if isinstance(a, Mapping)]
    res: dict[str, Any] = {"ok": True, "done": 0, "failed": 0, "errors": [], "fixed": []}
    archive_ids: list[str] = []
    total = len(todo)
    for i, a in enumerate(todo, 1):
        if cancel is not None and cancel.is_set():
            break
        action, vid = str(a.get("action") or ""), str(a.get("id") or "")
        try:
            err = _apply(
                db,
                settings,
                action,
                vid,
                a,
                retag,
                forget,
                archive_forget or (lambda v: library.archive_forget(v, archive)),
                library,
            )
        except Exception as exc:  # one broken item must not stop the others
            log.warning(tr("check.repair_failed_log", id=vid, error=exc))
            err = str(exc)
        if action == "archive_add" and err is None:
            archive_ids.append(vid)
        if err is None:
            res["done"] += 1
            res["fixed"].append({"kind": a.get("kind"), "action": action, "id": vid})
        else:
            res["failed"] += 1
            res["errors"].append({"id": vid, "action": action, "error": err})
        if progress is not None:
            progress({"phase": "repair", "done": i, "total": total})
    if archive_ids:
        importer.archive_add(archive_ids, archive)
    return res


def _apply(
    db: Database,
    settings: Settings,
    action: str,
    vid: str,
    a: Mapping[str, Any],
    retag: Callable[[str], Mapping[str, Any]] | None,
    forget: Callable[[str], None] | None,
    archive_forget: Callable[[str], bool] | None,
    library: Any,
) -> str | None:
    row = db.get_video(vid) if vid else None
    if action == "relink":
        path = str(a.get("path") or "")
        if not row or row.get("status") != "done":
            return tr("library.not_in_library")
        if not path or not importer._exists(path):  # noqa: SLF001
            return tr("import.file_gone")
        if vid not in importer.ids_from_name(Path(path).name):
            return tr("check.not_same_id")
        db.set_file_path(vid, path)
        return None
    if action == "forget":
        if not row or row.get("status") != "done":
            return tr("library.not_in_library")
        if row.get("file_path") and importer._exists(row["file_path"]):  # noqa: SLF001
            return tr("check.file_present")
        db.mark_removed(vid)
        if forget is not None:
            forget(vid)
        return None
    if action == "retag":
        if not row or row.get("status") != "done" or not row.get("file_path"):
            return tr("library.not_in_library")
        if not a.get("confirmed") and not has_our_id(Path(row["file_path"]), vid):
            return tr("check.retag_needs_confirm")
        res = retag(vid) if retag is not None else library.retag(db, settings, vid)
        return None if res.get("ok") else str(res.get("error") or tr("check.retag_failed"))
    if action == "archive_add":
        if not row or row.get("status") != "done":
            return tr("library.not_in_library")
        if row.get("id_weak"):
            return tr("check.weak_id")
        return None
    if action == "archive_remove":
        if row and row.get("status") in ("done", "ignored"):
            return tr("check.archive_needed")
        ok = (archive_forget or library.archive_forget)(vid)
        return None if ok else tr("check.archive_not_changed")
    return tr("check.unknown_action", action=action)
