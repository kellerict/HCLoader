"""Diagnostics bundle for bug reports (v0.13.0, docs/decisions.md «Import and library care»).

One ZIP with: `README.txt` (what is inside), `versions.json` (app, yt-dlp, plugin, Deno, ffmpeg,
Python, Windows, portable/installed), `settings.json` (secrets removed, user names in paths
replaced), `summary.json` (schema version, counts per status, recent runs, backoff state),
`errors.txt` (recent warnings and errors grouped by message) and `logs/` (the log files, every
line through `redact()`, `redact_secrets()` and the path redaction). Never included: the
database itself, cookies, tokens, the download archive, sidecars, music files.
"""

from __future__ import annotations

import json
import logging
import os
import platform
import re
import sys
import zipfile
from collections import Counter
from collections.abc import Iterable, Mapping
from datetime import datetime
from pathlib import Path
from typing import Any

from .db import Database
from .redact import redact, redact_paths, redact_secrets, strip_secrets

log = logging.getLogger(__name__)

LOG_TAIL_BYTES = 2 * 1024 * 1024  # per log file: the newest part
MAX_LOG_FILES = 6
ERROR_LINES = 40
_LINE_RE = re.compile(
    r"^(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}),?\d*\s+(WARNING|ERROR|CRITICAL)\s+([\w.]+):\s?(.*)$"
)
_NUM_RE = re.compile(r"\b\d+\b")
README = """HCLoader diagnostics bundle

Attach this file to a bug report. It contains:
- versions.json  app, yt-dlp, plugin, Deno, ffmpeg, Python and Windows versions
- settings.json  your settings without secrets (proxy credentials, tokens); user names in paths
                 are replaced by ~ or <user>
- summary.json   database schema version, number of entries per status, recent runs
- errors.txt     recent warnings and errors, grouped
- logs/          the newest part of the log files (same redaction)

Not included: the database, cookies, tokens, the download archive and any music file.
"""


def clean(text: object, home: str | None) -> str:
    """URL credentials, free-text secrets (`token=`, `Cookie:`, `X-Plex-Token` … - QA v0.13.0)
    and user names in paths removed."""
    return redact_paths(redact_secrets(redact(text)), home)


def _home() -> str:
    try:
        return str(Path.home())
    except (OSError, RuntimeError):
        return ""


def _tail(path: Path, limit: int = LOG_TAIL_BYTES) -> str:
    try:
        size = path.stat().st_size
        with path.open("rb") as fh:
            if size > limit:
                fh.seek(size - limit)
                fh.readline()  # drop the partial first line
            data = fh.read()
    except OSError:
        return ""
    return data.decode("utf-8", "replace")


def log_files(logs_dir: Path) -> list[Path]:
    try:
        files = [p for p in logs_dir.iterdir() if p.is_file() and ".log" in p.name.lower()]
    except OSError:
        return []
    files.sort(key=lambda p: p.stat().st_mtime, reverse=True)
    return files[:MAX_LOG_FILES]


def error_summary(lines: Iterable[str], limit: int = ERROR_LINES) -> list[dict[str, Any]]:
    """Recent WARNING/ERROR lines grouped by message (numbers folded): newest group first,
    [{level, logger, message, count, last}]."""
    groups: dict[tuple[str, str, str], dict[str, Any]] = {}
    order: Counter[tuple[str, str, str]] = Counter()
    for i, line in enumerate(lines):
        m = _LINE_RE.match(line.rstrip())
        if not m:
            continue
        when, level, logger, msg = m.groups()
        key = (level, logger, _NUM_RE.sub("#", msg)[:200])
        g = groups.setdefault(
            key, {"level": level, "logger": logger, "message": msg[:500], "count": 0}
        )
        g["count"] += 1
        g["last"] = when
        g["message"] = msg[:500]
        order[key] = i
    newest = sorted(groups, key=lambda k: order[k], reverse=True)[:limit]
    return [groups[k] for k in newest]


def summary(db: Database | None) -> dict[str, Any]:
    if db is None:
        return {}
    out: dict[str, Any] = {"schema_version": db.schema_version()}
    try:
        out["status_counts"] = {
            r["status"]: r["n"]
            for r in db.query("SELECT status, COUNT(*) AS n FROM videos GROUP BY status")
        }
        out["platform_counts"] = {
            str(r["platform"]): r["n"]
            for r in db.query("SELECT platform, COUNT(*) AS n FROM videos GROUP BY platform")
        }
        out["sources"] = (db.query_one("SELECT COUNT(*) AS n FROM sources") or {}).get("n")
        out["recent_runs"] = [
            {k: r.get(k) for k in ("kind", "started", "finished", "found", "downloaded", "errors")}
            for r in db.list_runs(15)
        ]
        out["state"] = {
            r["key"]: r["value"]
            for r in db.query("SELECT key, value FROM state")
            if re.search(r"backoff|last_|fingerprint|since", r["key"])
            and not re.search(r"token|secret|cookie", r["key"], re.I)
        }
    except Exception as exc:  # a damaged DB must not prevent the bundle
        out["error"] = str(exc)
    return out


def system_info() -> dict[str, Any]:
    return {
        "os": platform.platform(),
        "python": sys.version.split()[0],
        "machine": platform.machine(),
        "frozen": bool(getattr(sys, "frozen", False)),
        "created": datetime.now().astimezone().isoformat(timespec="seconds"),
    }


def build(
    dest_dir: Path,
    *,
    settings: Mapping[str, Any],
    logs_dir: Path,
    versions: Mapping[str, Any],
    db: Database | None = None,
    home: str | None = None,
    now: datetime | None = None,
) -> Path:
    """Write `HCLoader-diagnostics-<ts>.zip` into `dest_dir` and return its path."""
    home = _home() if home is None else home
    dest_dir.mkdir(parents=True, exist_ok=True)
    stamp = (now or datetime.now()).strftime("%Y%m%d-%H%M%S")
    target = dest_dir / f"HCLoader-diagnostics-{stamp}.zip"
    n = 1
    while target.exists():
        target = dest_dir / f"HCLoader-diagnostics-{stamp}-{n}.zip"
        n += 1
    safe_settings, removed = strip_secrets(dict(settings))
    files = log_files(logs_dir)
    texts = {p.name: clean(_tail(p), home) for p in files}
    lines: list[str] = []
    for p in reversed(files):  # oldest first, so the newest lines count as newest
        lines += texts[p.name].splitlines()
    tmp = target.with_suffix(".zip.tmp")

    def scrub(obj: Any) -> Any:
        # clean every string *before* JSON escaping: `json.dumps` doubles the backslashes of
        # Windows paths, so `C:\\Users\\<name>` would no longer match the home folder
        if isinstance(obj, Mapping):
            return {clean(k, home): scrub(v) for k, v in obj.items()}
        if isinstance(obj, list | tuple | set):
            return [scrub(v) for v in obj]
        if obj is None or isinstance(obj, bool | int | float):
            return obj
        return clean(obj, home)  # str, and Path & co. that json would turn into str

    def js(obj: Any) -> str:
        text = json.dumps(scrub(obj), ensure_ascii=False, indent=1, default=str)
        return clean(text, home)

    try:
        with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zf:
            zf.writestr("README.txt", README)
            zf.writestr("versions.json", js({**dict(versions), "system": system_info()}))
            zf.writestr("settings.json", js({"settings": safe_settings, "removed": removed}))
            zf.writestr("summary.json", js(summary(db)))
            errs = error_summary(lines)
            zf.writestr(
                "errors.txt",
                "\n".join(
                    f"{e['last']}  {e['level']:<8} x{e['count']:<4} {e['logger']}: {e['message']}"
                    for e in errs
                )
                or "(no warnings or errors in the recent log)\n",
            )
            for name, text in texts.items():
                zf.writestr(f"logs/{name}", text)
        os.replace(tmp, target)
    except BaseException:
        tmp.unlink(missing_ok=True)
        raise
    return target
