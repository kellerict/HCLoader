"""Backup and restore of the user data as one ZIP file (v0.13.0, docs/decisions.md «Import and
library care»).

Contents: `manifest.json` (format, app version, schema version, date, counts), `hcloader.db`
(consistent copy through the sqlite3 backup API), `config.yaml` without secrets (secret-like
keys dropped, credentials in URLs such as `network.proxy` removed - the Plex/Jellyfin token
lives in the Windows Credential Manager and never leaves it), `archive.txt` and the metadata
sidecars `meta/*.json` (offline re-tagging). Timetables, playlists, series and tracklists live
in the database. Logs, caches, cookies and the music files are not part of a backup.

Restore: `inspect()` shows the manifest (version, date, counts) before anything changes;
`restore()` first writes an automatic backup of the current state, migrates an older database
on a temporary copy, then copies it into the open database (sqlite3 backup API, so every thread
keeps its connection), replaces `config.yaml` (keys that were stripped keep their current
value), merges the archive (lines are only added - «Nie doppelt») and writes the sidecars.
"""

from __future__ import annotations

import io
import json
import logging
import os
import re
import sqlite3
import tempfile
import zipfile
from collections.abc import Callable, Mapping
from datetime import datetime
from pathlib import Path
from typing import Any

from . import config
from .db import (
    MIGRATIONS,
    Database,
    SchemaTooNewError,
    _current_version,
    ensure_tracks_fts,
    migrate,
)
from .i18n import tr
from .redact import strip_secrets

log = logging.getLogger(__name__)

FORMAT = 1
APP = "HCLoader"
MANIFEST = "manifest.json"
DB_NAME = "hcloader.db"
CONFIG_NAME = "config.yaml"
ARCHIVE_NAME = "archive.txt"
META_DIR = "meta"
_META_RE = re.compile(r"^meta/[A-Za-z0-9_.:-]{1,200}\.json$")
_NAMES = {MANIFEST, DB_NAME, CONFIG_NAME, ARCHIVE_NAME}
MAX_DB_BYTES = 4 * 1024**3
MAX_SMALL_BYTES = 200 * 1024**2  # config, archive, one sidecar
MAX_FILES = 200_000
BACKUP_RE = re.compile(r"^HCLoader-(?:backup|before-restore)-\d{8}-\d{6}(-\d+)?\.zip$")
KEEP_AUTO = 5  # automatic «before restore» backups kept


class BackupError(Exception):
    """User-facing (translated) error."""


# --------------------------------------------------------------------------- helpers


def _stamp(now: datetime | None) -> str:
    return (now or datetime.now()).strftime("%Y%m%d-%H%M%S")


def _free_name(folder: Path, stem: str, now: datetime | None) -> Path:
    base = f"{stem}-{_stamp(now)}"
    target = folder / f"{base}.zip"
    n = 1
    while target.exists():
        target = folder / f"{base}-{n}.zip"
        n += 1
    return target


def _counts(conn: sqlite3.Connection) -> dict[str, int]:
    def one(sql: str) -> int:
        try:
            row = conn.execute(sql).fetchone()
        except sqlite3.Error:
            return 0
        return int(row[0] or 0) if row else 0

    return {
        "library": one("SELECT COUNT(*) FROM videos WHERE status='done'"),
        "videos": one("SELECT COUNT(*) FROM videos"),
        "sources": one("SELECT COUNT(*) FROM sources"),
        "playlists": one("SELECT COUNT(*) FROM playlists"),
        "checklists": one("SELECT COUNT(*) FROM checklists"),
        "series": one("SELECT COUNT(*) FROM series WHERE builtin=0"),
    }


def sanitized_config(path: Path) -> tuple[str, list[str]]:
    """(YAML text without secrets, dotted keys removed). Missing file -> ("", [])."""
    try:
        text = path.read_text(encoding="utf-8")
    except OSError:
        return "", []
    y = config._yaml()  # noqa: SLF001 - same YAML style as config.save
    try:
        raw = config._plain(y.load(text))  # noqa: SLF001
    except Exception:
        raise BackupError(tr("backup.config_unreadable")) from None
    if not isinstance(raw, dict):
        return "", []
    clean, removed = strip_secrets(raw)
    buf = io.StringIO()
    y.dump(clean, buf)
    return buf.getvalue(), removed


# --------------------------------------------------------------------------- create


def create(
    dest_dir: Path,
    *,
    db_path: Path,
    config_file: Path,
    archive: Path,
    meta_dir: Path,
    app_version: str,
    stem: str = "HCLoader-backup",
    now: datetime | None = None,
) -> dict[str, Any]:
    """Write the backup ZIP into `dest_dir`. Returns {path, manifest}."""
    dest_dir.mkdir(parents=True, exist_ok=True)
    target = _free_name(dest_dir, stem, now)
    tmp = target.with_suffix(".zip.tmp")
    with tempfile.TemporaryDirectory(prefix="hcl-backup-") as td:
        db_copy = Path(td) / DB_NAME
        src = sqlite3.connect(str(db_path))
        try:
            dst = sqlite3.connect(str(db_copy))
            try:
                src.backup(dst)
                schema = _current_version(dst)
                counts = _counts(dst)
            finally:
                dst.close()
        finally:
            src.close()
        cfg_text, removed = sanitized_config(config_file)
        sidecars = sorted(meta_dir.glob("*.json")) if meta_dir.is_dir() else []
        manifest = {
            "app": APP,
            "format": FORMAT,
            "app_version": app_version,
            "schema_version": schema,
            "created": (now or datetime.now()).astimezone().isoformat(timespec="seconds"),
            "counts": {**counts, "sidecars": len(sidecars)},
            "stripped": removed,
            "has_config": bool(cfg_text),
            "has_archive": archive.is_file(),
        }
        try:
            with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
                zf.writestr(MANIFEST, json.dumps(manifest, ensure_ascii=False, indent=1))
                zf.write(db_copy, DB_NAME)
                if cfg_text:
                    zf.writestr(CONFIG_NAME, cfg_text)
                if archive.is_file():
                    zf.write(archive, ARCHIVE_NAME)
                for p in sidecars:
                    if _META_RE.match(f"{META_DIR}/{p.name}"):
                        zf.write(p, f"{META_DIR}/{p.name}")
            os.replace(tmp, target)
        except BaseException:
            tmp.unlink(missing_ok=True)
            raise
    return {"path": str(target), "manifest": manifest}


def prune(dest_dir: Path, keep: int = KEEP_AUTO, stem: str = "HCLoader-before-restore") -> None:
    """Keep only the newest `keep` automatic backups (manual ones are never deleted)."""
    try:
        files = sorted(
            (p for p in dest_dir.glob(f"{stem}-*.zip") if BACKUP_RE.match(p.name)),
            key=lambda p: (p.stat().st_mtime, p.name),
            reverse=True,
        )
    except OSError:
        return
    for old in files[keep:]:
        try:
            old.unlink()
        except OSError:
            log.debug("Old automatic backup not deletable: %s", old)


# --------------------------------------------------------------------------- inspect


def _check_members(zf: zipfile.ZipFile) -> list[zipfile.ZipInfo]:
    infos = zf.infolist()
    if len(infos) > MAX_FILES:
        raise BackupError(tr("backup.invalid"))
    for info in infos:
        name = info.filename
        if info.is_dir():
            continue
        if name not in _NAMES and not _META_RE.match(name):
            raise BackupError(tr("backup.invalid"))
        limit = MAX_DB_BYTES if name == DB_NAME else MAX_SMALL_BYTES
        if info.file_size > limit:
            raise BackupError(tr("backup.invalid"))
    return infos


def inspect(path: Path) -> dict[str, Any]:
    """Manifest of a backup file plus what a restore would do: {ok, path, manifest,
    supported_schema, migrate (older schema), too_new} | {ok: False, error}."""
    try:
        with zipfile.ZipFile(path) as zf:
            _check_members(zf)
            try:
                manifest = json.loads(zf.read(MANIFEST).decode("utf-8"))
            except (KeyError, ValueError):
                raise BackupError(tr("backup.invalid")) from None
            if not isinstance(manifest, dict) or manifest.get("app") != APP:
                raise BackupError(tr("backup.invalid"))
            if DB_NAME not in zf.namelist():
                raise BackupError(tr("backup.invalid"))
    except (OSError, zipfile.BadZipFile):
        return {"ok": False, "error": tr("backup.unreadable", path=path)}
    except BackupError as exc:
        return {"ok": False, "error": str(exc)}
    if int(manifest.get("format") or 0) > FORMAT:
        return {"ok": False, "error": tr("backup.format_too_new")}
    schema = int(manifest.get("schema_version") or 0)
    supported = len(MIGRATIONS)
    return {
        "ok": True,
        "path": str(path),
        "name": Path(path).name,
        "manifest": manifest,
        "supported_schema": supported,
        "migrate": 0 < schema < supported,
        "too_new": schema > supported,
    }


# --------------------------------------------------------------------------- restore


def restore(
    path: Path,
    *,
    db: Database,
    config_file: Path,
    archive: Path,
    meta_dir: Path,
    safety_dir: Path,
    app_version: str,
    progress: Callable[[str], None] | None = None,
) -> dict[str, Any]:
    """Restore `path` into the running app (see module doc). Returns {ok, safety_backup,
    migrated_from, schema_version, counts, archive_added, sidecars, config} or
    {ok: False, error}. Nothing is changed when the file is invalid or too new; the safety
    backup is written before the first change."""
    info = inspect(path)
    if not info.get("ok"):
        return info
    if info["too_new"]:
        return {
            "ok": False,
            "error": tr(
                "db.schema_too_new",
                found=info["manifest"].get("schema_version"),
                known=info["supported_schema"],
            ),
        }

    def step(name: str) -> None:
        if progress is not None:
            progress(name)

    with tempfile.TemporaryDirectory(prefix="hcl-restore-") as td:
        work = Path(td)
        with zipfile.ZipFile(path) as zf:
            _check_members(zf)
            zf.extract(DB_NAME, work)
            cfg_text = zf.read(CONFIG_NAME).decode("utf-8") if CONFIG_NAME in zf.namelist() else ""
            arc_text = (
                zf.read(ARCHIVE_NAME).decode("utf-8", "replace")
                if ARCHIVE_NAME in zf.namelist()
                else ""
            )
            sidecars = {
                n: zf.read(n) for n in zf.namelist() if _META_RE.match(n) and not n.endswith("/")
            }
        # 1) the extracted database must be sound and migratable before anything changes
        step("check")
        tmp_db = work / DB_NAME
        conn = sqlite3.connect(str(tmp_db), isolation_level=None)
        try:
            try:
                ok = conn.execute("PRAGMA integrity_check").fetchone()
            except sqlite3.DatabaseError:
                ok = None
            if not ok or ok[0] != "ok":
                return {"ok": False, "error": tr("backup.db_damaged")}
            old = _current_version(conn)
            try:
                migrate(conn)
            except SchemaTooNewError as exc:
                return {"ok": False, "error": str(exc)}
            except sqlite3.Error as exc:
                return {"ok": False, "error": tr("backup.migrate_failed", error=exc)}
            counts = _counts(conn)
        finally:
            conn.close()
        # 2) automatic backup of the current state
        step("safety")
        try:
            safety = create(
                safety_dir,
                db_path=Path(db.path),
                config_file=config_file,
                archive=archive,
                meta_dir=meta_dir,
                app_version=app_version,
                stem="HCLoader-before-restore",
            )
        except Exception as exc:
            log.error(tr("backup.safety_failed", error=exc))
            return {"ok": False, "error": tr("backup.safety_failed", error=exc)}
        prune(safety_dir)
        # 3) database: copied into the open connection
        step("database")
        src = sqlite3.connect(str(tmp_db))
        try:
            with db._lock:  # noqa: SLF001 - the shared connection
                src.backup(db._conn)  # noqa: SLF001
                db.fts = ensure_tracks_fts(db._conn)  # noqa: SLF001
        finally:
            src.close()
    # 4) config: keys stripped from the backup keep their current value
    step("config")
    config_restored = False
    if cfg_text:
        config_restored = _restore_config(cfg_text, config_file, info["manifest"])
    # 5) archive: union («Nie doppelt»), 6) sidecars
    step("files")
    added = _merge_archive(arc_text, archive)
    meta_dir.mkdir(parents=True, exist_ok=True)
    written = 0
    for name, data in sidecars.items():
        try:
            target = meta_dir / Path(name).name
            tmp = target.with_suffix(".json.tmp")
            tmp.write_bytes(data)
            os.replace(tmp, target)
            written += 1
        except OSError as exc:
            log.warning(tr("backup.sidecar_failed", path=name, error=exc))
    return {
        "ok": True,
        "safety_backup": safety["path"],
        "migrated_from": old if 0 < old < len(MIGRATIONS) else None,
        "schema_version": len(MIGRATIONS),
        "counts": counts,
        "archive_added": added,
        "sidecars": written,
        "config": config_restored,
    }


def _restore_config(text: str, config_file: Path, manifest: Mapping[str, Any]) -> bool:
    y = config._yaml()  # noqa: SLF001
    try:
        raw = config._plain(y.load(text))  # noqa: SLF001
    except Exception:
        log.warning(tr("backup.config_unreadable"))
        return False
    if not isinstance(raw, dict):
        return False
    current: dict[str, Any] = {}
    try:
        current = config._plain(y.load(config_file.read_text(encoding="utf-8"))) or {}  # noqa: SLF001
    except (OSError, Exception):
        current = {}
    for key in manifest.get("stripped") or []:
        parts = str(key).split(".")
        if len(parts) != 2:
            continue
        sec, name = parts
        value = (current.get(sec) or {}).get(name) if isinstance(current, dict) else None
        if value not in (None, "") and isinstance(raw.get(sec), dict):
            raw[sec][name] = value
    tmp = _write_tmp(raw, config_file)
    try:
        settings, _warnings = config.load_with_warnings(tmp)
        config.save(settings, config_file)
    finally:
        tmp.unlink(missing_ok=True)
    return True


def _write_tmp(raw: Mapping[str, Any], config_file: Path) -> Path:
    tmp = config_file.with_name(config_file.name + ".restore")
    config_file.parent.mkdir(parents=True, exist_ok=True)
    buf = io.StringIO()
    config._yaml().dump(dict(raw), buf)  # noqa: SLF001
    tmp.write_text(buf.getvalue(), encoding="utf-8")
    try:
        if config_file.exists():
            config_file.unlink()  # fresh file: no stale keys survive the merge in save()
    except OSError:
        pass
    return tmp


def _merge_archive(text: str, archive: Path) -> int:
    lines = [ln.strip() for ln in (text or "").splitlines() if ln.strip()]
    if not lines:
        return 0
    try:
        have = {ln.strip() for ln in archive.read_text(encoding="utf-8").splitlines()}
    except OSError:
        have = set()
    new = [ln for ln in dict.fromkeys(lines) if ln not in have and len(ln.split()) == 2]
    if new:
        archive.parent.mkdir(parents=True, exist_ok=True)
        with archive.open("a", encoding="utf-8", newline="\n") as fh:
            fh.write("".join(ln + "\n" for ln in new))
    return len(new)
