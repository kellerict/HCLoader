"""Mask secrets in texts that reach the log or the UI (Review Phase 3 n4).

`network.proxy` may contain credentials (`http://user:pass@host:port`). yt-dlp and urllib
repeat the proxy URL in error messages, so every error text shown to the user or written to
the log goes through `redact()`. Logging handlers use `RedactingFormatter`.
"""

from __future__ import annotations

import logging
import re

# scheme://userinfo@  (userinfo without '/', whitespace or '@'), e.g. socks5://u:p@host
# R2-n3: greedy up to the LAST '@' before the host, so an unencoded '@' in the password is masked
_USERINFO_RE = re.compile(r"(\b[a-z][a-z0-9+.\-]*://)[^/\s'\"<>]+@", re.I)
# proxy without scheme: user:pass@host:port / user:pass@host.tld (needs a ':' in the userinfo, so
# plain e-mail addresses stay untouched)
_BARE_RE = re.compile(
    r"(?<![\w/.@:+-])[^\s/@:'\"<>]+:[^\s/'\"<>]+@(?=[\w-]+(?::\d+|\.[\w-]+))", re.I
)
MASK = "***"


def redact(text: object) -> str:
    """`text` with credentials in URLs replaced by `***` (`http://***@proxy:8080`)."""
    out = _USERINFO_RE.sub(rf"\1{MASK}@", str(text if text is not None else ""))
    return _BARE_RE.sub(f"{MASK}@", out)


class RedactingFormatter(logging.Formatter):
    """Formatter that masks URL credentials in the whole formatted record (incl. tracebacks)."""

    def format(self, record: logging.LogRecord) -> str:
        return redact(super().format(record))


# --------------------------------------------------------------------------- v0.13.0 bundles

# keys whose values are secrets wherever they appear (backup config, diagnostics settings)
SECRET_KEY_RE = re.compile(
    r"(token|password|passwd|secret|api[_-]?key|apikey|cookie(?!s_from_browser)|credential|"
    r"auth(?!or)|session|private)",
    re.I,
)
# settings that only *mention* a secret (mode, port, browser name) are kept
NOT_SECRET_KEYS = {"po_token_mode", "po_token_port", "po_token_ttl_hours", "cookies_from_browser"}
_URL_USERINFO_RE = re.compile(r"^([a-z][a-z0-9+.\-]*://)[^/\s@]+@", re.I)
_BARE_USERINFO_RE = re.compile(r"^[^\s/@:]+:[^\s/@]+@")


def strip_userinfo(value: str) -> str:
    """`http://user:pass@host:8080` -> `http://host:8080` (also `user:pass@host:port`)."""
    out = _URL_USERINFO_RE.sub(r"\1", value)
    if out == value:
        out = _BARE_USERINFO_RE.sub("", value)
    return out


def strip_secrets(obj: object, prefix: str = "") -> tuple[object, list[str]]:
    """Copy of a settings tree (dicts/lists/scalars) without secret-like keys and without
    credentials in URLs. Returns (clean copy, dotted keys that were removed or changed)."""
    removed: list[str] = []

    def walk(node: object, path: str) -> object:
        if isinstance(node, dict):
            out: dict = {}
            for k, v in node.items():
                key = f"{path}.{k}" if path else str(k)
                secret = SECRET_KEY_RE.search(str(k)) and str(k) not in NOT_SECRET_KEYS
                if secret and isinstance(v, (str, bytes)):
                    if v not in ("", None):
                        removed.append(key)
                    continue
                out[k] = walk(v, key)
            return out
        if isinstance(node, list):
            return [walk(v, f"{path}[{i}]") for i, v in enumerate(node)]
        if isinstance(node, str):
            clean = strip_userinfo(node)
            if clean != node:
                removed.append(path)
            return clean
        return node

    return walk(obj, prefix), removed


_USERS_RE = re.compile(
    r"([A-Za-z]:[\\/]+(?:Users|Documents and Settings)[\\/]+)[^\\/\s\"'<>:]+",
    re.I,
)
_HOME_RE = re.compile(r"(/(?:home|Users)/)[^/\s\"'<>]+")


def redact_paths(text: object, home: str | None = None) -> str:
    """User names in paths replaced: the home folder -> `~`, other `C:\\Users\\<name>` /
    `/home/<name>` -> `<user>`. Used for diagnostics bundles."""
    out = str(text if text is not None else "")
    if home:
        variants = {home, home.replace("\\", "/"), home.replace("/", "\\")}
        for v in sorted(variants, key=len, reverse=True):
            if len(v) > 3:
                out = re.sub(re.escape(v), "~", out, flags=re.I)
    out = _USERS_RE.sub(r"\1<user>", out)
    return _HOME_RE.sub(r"\1<user>", out)
