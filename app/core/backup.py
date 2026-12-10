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
on a temporary copy, prepares the new `config.yaml` beside the old one (keys that were stripped
keep their current value), then copies the database into the open one (sqlite3 backup API, so
every thread keeps its connection) and swaps the config file in atomically, merges the archive
(lines are only added - «Nie doppelt») and writes the sidecars.

Review v0.13.0: the live throttle state (backoff, hourly/daily counters, request stamps) is
kept - per key the stricter of live and backup, `throttle.merge_restored_state` - so a restore
never lifts a backoff or resets a quota (B1). ZIP members are capped in number, size, total
size and compression ratio and streamed to disk (zip bombs, M4); sidecar names follow a strict
allow-list and must resolve inside the meta folder (no drive letters, separators or NTFS
streams, M3).
"""

from __future__ import annotations

import io
import json
import logging
import os
import re
import shutil
import sqlite3
import tempfile
import zipfile
from collections.abc import Callable, Mapping
from datetime import datetime
from pathlib import Path
from typing import Any

from . import config, throttle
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
# sidecar names: our ids only (letters, digits, `_`, `-`, inner dots), never a drive letter,
# path separator, `..`, NTFS stream (`:`) or a reserved Windows device name
_SIDECAR_STEM_RE = re.compile(r"^[A-Za-z0-9_-](?:[A-Za-z0-9_.-]{0,198}[A-Za-z0-9_-])?$")
_META_RE = re.compile(r"^meta/([^/\\:]{1,200})\.json$")
_RESERVED = re.compile(r"^(con|prn|aux|nul|com[0-9]|lpt[0-9])$", re.I)
_NAMES = {MANIFEST, DB_NAME, CONFIG_NAME, ARCHIVE_NAME}
MAX_DB_BYTES = 4 * 1024**3
MAX_CONFIG_BYTES = 5 * 1024**2
MAX_MANIFEST_BYTES = 1024**2
MAX_ARCHIVE_BYTES = 64 * 1024**2
MAX_SIDECAR_BYTES = 20 * 1024**2
MAX_TOTAL_BYTES = 1024**3  # everything except the database, uncompressed
MAX_RATIO = 200  # uncompressed / compressed of one member (checked above 1 MB)
RATIO_FLOOR = 1024**2
MAX_FILES = 200_000
BACKUP_RE = re.compile(r"^HCLoader-(?:backup|before-restore)-\d{8}-\d{6}(-\d+)?\.zip$")
KEEP_AUTO = 5  # automatic «before restore» backups kept


class BackupError(Exception):
    """User-facing (translated) error."""


def sidecar_name(member: str) -> str | None:
    """File name of a `meta/<id>.json` member, or None if the name is not allowed."""
    m = _META_RE.match(member)
    if not m:
        return None
    stem = m.group(1)
    if ".." in stem or not _SIDECAR_STEM_RE.match(stem):
        return None
    if _RESERVED.match(stem.split(".", 1)[0]):
        return None
    return f"{stem}.json"


def sidecar_target(meta_dir: Path, name: str) -> Path | None:
    """Where a sidecar is written: directly inside `meta_dir`, else None."""
    if sidecar_name(f"{META_DIR}/{name}") != name:
        return None
    target = meta_dir / name
    try:
        if target.resolve().parent != meta_dir.resolve():
            return None
    except (OSError, ValueError):
        return None
    return target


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


def _drop_rebuildable(conn: sqlite3.Connection) -> None:
    """v0.16.0 review m8: the track-recognition prints (~8 KB per minute of audio) are
    rebuilt from the files at any time; they stay out of the backup ZIP."""
    has = conn.execute(
        "SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'track_prints'"
    ).fetchone()
    if not has:
        return
    conn.execute("DELETE FROM track_prints")
    conn.execute(
        "DELETE FROM state WHERE key IN ('recognition.index_stamp', 'recognition.index_last')"
    )
    conn.commit()
    conn.execute("VACUUM")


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
                _drop_rebuildable(dst)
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
                    if sidecar_name(f"{META_DIR}/{p.name}"):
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


def _limit(name: str) -> int:
    if name == DB_NAME:
        return MAX_DB_BYTES
    if name == CONFIG_NAME:
        return MAX_CONFIG_BYTES
    if name == MANIFEST:
        return MAX_MANIFEST_BYTES
    if name == ARCHIVE_NAME:
        return MAX_ARCHIVE_BYTES
    return MAX_SIDECAR_BYTES


def _check_members(zf: zipfile.ZipFile) -> list[zipfile.ZipInfo]:
    """Only known names, each within its size cap; the sum without the database within
    MAX_TOTAL_BYTES; no member above the compression ratio MAX_RATIO; no name twice."""
    infos = zf.infolist()
    if len(infos) > MAX_FILES:
        raise BackupError(tr("backup.invalid"))
    total = 0
    seen: set[str] = set()
    for info in infos:
        name = info.filename
        if info.is_dir():
            continue
        if name not in _NAMES and sidecar_name(name) is None:
            raise BackupError(tr("backup.invalid"))
        if name.casefold() in seen:
            raise BackupError(tr("backup.invalid"))
        seen.add(name.casefold())
        if info.file_size > _limit(name):
            raise BackupError(tr("backup.too_big"))
        if info.file_size > RATIO_FLOOR and info.file_size > MAX_RATIO * max(info.compress_size, 1):
            raise BackupError(tr("backup.too_big"))
        if name != DB_NAME:
            total += info.file_size
            if total > MAX_TOTAL_BYTES:
                raise BackupError(tr("backup.too_big"))
    return infos


def _copy_member(zf: zipfile.ZipFile, name: str, target: Path, limit: int) -> None:
    """Stream one member to `target`; stops at `limit` bytes even if the header lies."""
    written = 0
    with zf.open(name) as src, open(target, "wb") as dst:
        while True:
            chunk = src.read(1024 * 1024)
            if not chunk:
                break
            written += len(chunk)
            if written > limit:
                raise BackupError(tr("backup.too_big"))
            dst.write(chunk)


def inspect(path: Path) -> dict[str, Any]:
    """Manifest of a backup file plus what a restore would do: {ok, path, manifest,
    supported_schema, migrate (older schema), too_new} | {ok: False, error}."""
    try:
        with zipfile.ZipFile(path) as zf:
            _check_members(zf)
            try:
                with zf.open(MANIFEST) as fh:
                    manifest = json.loads(fh.read(MAX_MANIFEST_BYTES + 1).decode("utf-8"))
            except (KeyError, ValueError):
                raise BackupError(tr("backup.invalid")) from None
            if not isinstance(manifest, dict) or manifest.get("app") != APP:
                raise BackupError(tr("backup.invalid"))
            if DB_NAME not in zf.namelist():
                raise BackupError(tr("backup.invalid"))
    except (OSError, zipfile.BadZipFile, EOFError):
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
        side_dir = work / META_DIR
        side_dir.mkdir()
        sidecars: list[str] = []
        try:
            with zipfile.ZipFile(path) as zf:
                _check_members(zf)
                names = set(zf.namelist())
                _copy_member(zf, DB_NAME, work / DB_NAME, MAX_DB_BYTES)
                cfg_text = arc_text = ""
                if CONFIG_NAME in names:
                    _copy_member(zf, CONFIG_NAME, work / CONFIG_NAME, MAX_CONFIG_BYTES)
                    cfg_text = (work / CONFIG_NAME).read_text(encoding="utf-8")
                if ARCHIVE_NAME in names:
                    _copy_member(zf, ARCHIVE_NAME, work / ARCHIVE_NAME, MAX_ARCHIVE_BYTES)
                    arc_text = (work / ARCHIVE_NAME).read_text(encoding="utf-8", errors="replace")
                for member in sorted(names):
                    name = sidecar_name(member)
                    if name is None:
                        continue
                    _copy_member(zf, member, side_dir / name, MAX_SIDECAR_BYTES)
                    sidecars.append(name)
        except BackupError as exc:
            return {"ok": False, "error": str(exc)}
        except (OSError, zipfile.BadZipFile, EOFError, UnicodeDecodeError) as exc:
            return {"ok": False, "error": tr("backup.restore_failed", error=exc)}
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
        # 2) the new config.yaml is prepared beside the old one (m6: the old file stays until
        # the swap; a config that cannot be written stops the restore before any change)
        new_cfg: Path | None = None
        if cfg_text:
            try:
                new_cfg = _prepare_config(cfg_text, config_file, info["manifest"])
            except Exception as exc:
                log.error(tr("backup.config_failed", error=exc))
                return {"ok": False, "error": tr("backup.config_failed", error=exc)}
        try:
            # 3) automatic backup of the current state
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
            # 4) database: copied into the open connection; the live throttle state stays (B1)
            step("database")
            src = sqlite3.connect(str(tmp_db))
            try:
                with db._lock:  # noqa: SLF001 - the shared connection; no request slips in
                    live = _throttle_state(db._conn)  # noqa: SLF001
                    restored = _throttle_state(src)
                    # v0.16.0: the mixes on disk keep our CUE/chapters, so the live
                    # recognition backups of their originals must survive the restore
                    live_recog = _recognition_backups(db._conn)  # noqa: SLF001
                    src.backup(db._conn)  # noqa: SLF001
                    _write_throttle_state(
                        db._conn,  # noqa: SLF001
                        {**throttle.merge_restored_state(live, restored), **live_recog},
                    )
                    db.fts = ensure_tracks_fts(db._conn)  # noqa: SLF001
            finally:
                src.close()
            # 5) config: atomic swap
            step("config")
            config_restored = False
            if new_cfg is not None:
                os.replace(new_cfg, config_file)
                new_cfg = None
                config_restored = True
        finally:
            if new_cfg is not None:
                new_cfg.unlink(missing_ok=True)
        # 6) archive: union («Nie doppelt»), 7) sidecars
        step("files")
        added = _merge_archive(arc_text, archive)
        meta_dir.mkdir(parents=True, exist_ok=True)
        written = 0
        for name in sidecars:
            target = sidecar_target(meta_dir, name)
            if target is None:
                log.warning(tr("backup.sidecar_failed", path=name, error="name"))
                continue
            try:
                tmp = target.with_name(target.name + ".tmp")
                shutil.move(side_dir / name, tmp)  # streamed, also across volumes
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


def _throttle_state(conn: sqlite3.Connection) -> dict[str, str]:
    try:
        rows = conn.execute("SELECT key, value FROM state").fetchall()
    except sqlite3.Error:
        return {}
    return {
        str(k): str(v)
        for k, v in rows
        if v is not None and throttle.throttle_key_parts(str(k)) is not None
    }


RECOGNITION_BACKUP_PREFIX = "recognition.backup."  # = recognize.K_BACKUP


def _recognition_backups(conn: sqlite3.Connection) -> dict[str, str]:
    """The live originals kept for «Discard» (recognize.K_BACKUP). The audio files are not part
    of a backup, so the live entry describes them and wins over the snapshot; a key only in
    the snapshot stays."""
    try:
        rows = conn.execute(
            "SELECT key, value FROM state WHERE substr(key, 1, ?) = ?",
            (len(RECOGNITION_BACKUP_PREFIX), RECOGNITION_BACKUP_PREFIX),
        ).fetchall()
    except sqlite3.Error:
        return {}
    return {str(k): str(v) for k, v in rows if v is not None}


def _write_throttle_state(conn: sqlite3.Connection, values: Mapping[str, str | None]) -> None:
    for key, value in values.items():
        if value is None:
            conn.execute("DELETE FROM state WHERE key=?", (key,))
        else:
            conn.execute(
                "INSERT INTO state(key,value) VALUES (?,?) "
                "ON CONFLICT(key) DO UPDATE SET value=excluded.value",
                (key, value),
            )
    if conn.in_transaction:
        conn.commit()


def _prepare_config(text: str, config_file: Path, manifest: Mapping[str, Any]) -> Path:
    """Write the restored settings to `config.yaml.restore` (validated through the settings
    models, keys stripped from the backup keep their current value) and return that path;
    the caller swaps it in with os.replace. The current file is never touched here."""
    y = config._yaml()  # noqa: SLF001
    try:
        raw = config._plain(y.load(text))  # noqa: SLF001
    except Exception:
        raise BackupError(tr("backup.config_unreadable")) from None
    if not isinstance(raw, dict):
        raise BackupError(tr("backup.config_unreadable"))
    current: dict[str, Any] = {}
    try:
        current = config._plain(y.load(config_file.read_text(encoding="utf-8"))) or {}  # noqa: SLF001
    except Exception:
        current = {}
    for key in manifest.get("stripped") or []:
        parts = str(key).split(".")
        if len(parts) != 2:
            continue
        sec, name = parts
        value = (current.get(sec) or {}).get(name) if isinstance(current, dict) else None
        if value not in (None, "") and isinstance(raw.get(sec), dict):
            raw[sec][name] = value
    config_file.parent.mkdir(parents=True, exist_ok=True)
    src = config_file.with_name(config_file.name + ".restore-in")
    out = config_file.with_name(config_file.name + ".restore")
    out.unlink(missing_ok=True)  # fresh file: no stale keys survive the merge in save()
    buf = io.StringIO()
    y.dump(dict(raw), buf)
    try:
        src.write_text(buf.getvalue(), encoding="utf-8")
        settings, _warnings = config.load_with_warnings(src)
        config.save(settings, out)
    except BaseException:
        out.unlink(missing_ok=True)
        raise
    finally:
        src.unlink(missing_ok=True)
    return out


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
