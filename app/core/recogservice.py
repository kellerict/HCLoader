"""Recognition service for the gaps of a mix (v0.16.0, optional, off by default).

The **only** module of the track recognition that talks to the network
(docs/decisions.md «Recognise tracks in a mix», part B):

- **Service: AudD** (`https://api.audd.io/`, standard recognition endpoint): one HTTPS POST
  per audio snippet (multipart form: `api_token`, `file`), JSON answer with `artist`,
  `title`, `album`, `label`, `release_date`, `song_link`, or `result: null`. The user brings
  their own API token; it lives in the Windows Credential Manager (core/credentials.py,
  target `HCLoader/recognition/audd`), never in config.yaml, the DB, the log or a
  diagnostics bundle. The token is only ever put into the request *body*, never into a URL
  (proxies and error messages log URLs).
- **Only what is needed.** core/recognize.py sends short snippets (`snippet_seconds`) from
  ranges the offline recognition left open, at most `service_max_per_mix` per mix.
- **Quota like the throttle.** `Quota` keeps the request times of the last hour, a minimum
  spacing between two requests and an exponential backoff (15 min, 1 h, 6 h, 24 h) in the DB
  `state` table. HTTP 429 and the service's «limit reached» codes start the backoff at once;
  there is never a retry loop, and requests are strictly sequential (the recognition job is
  one thread).
- **Offline tests.** Every request goes through a `transport` callable; tests pass a fake
  one (the network guard in conftest.py blocks real connections anyway).
"""

from __future__ import annotations

import hashlib
import json
import logging
import secrets
import threading
import time
import urllib.error
import urllib.request
from collections.abc import Callable
from dataclasses import dataclass, field
from datetime import UTC, datetime
from typing import Any

from .i18n import tr
from .redact import redact_secrets

log = logging.getLogger(__name__)

SERVICES = ("off", "audd")
ENDPOINT = "https://api.audd.io/"
SECRET_NAME = "recognition/audd"  # credentials.target() -> HCLoader/recognition/audd
TIMEOUT_S = 40.0
MAX_RESPONSE = 256 * 1024
MIN_SPACING_S = 3.0  # between two requests, also across mixes
BACKOFF_STEPS_S = (15 * 60, 60 * 60, 6 * 60 * 60, 24 * 60 * 60)
K_TIMES = "recog_service.request_times"
K_BACKOFF_UNTIL = "recog_service.backoff_until"
K_BACKOFF_LEVEL = "recog_service.backoff_level"
K_BACKOFF_REASON = "recog_service.backoff_reason"
K_BAD_KEY = "recog_service.bad_key"  # short hash of a key the service rejected (not the key)
OUTAGE_PAUSE_S = 15 * 60  # 5xx / unreachable: one short pause, no escalation
K_MONTH = "recog_service.month"  # "YYYY-MM:count" - requests sent this month (cost display)
# AudD error codes (documented on docs.audd.io «Errors»): token problems and limits
AUTH_CODES = {900}
LIMIT_CODES = {901, 902}
CODES = ("auth", "limit", "rate_limited", "http", "bad_response", "unreachable", "service")


@dataclass
class Request:
    method: str
    url: str
    headers: dict[str, str] = field(default_factory=dict)
    body: bytes | None = None


Transport = Callable[[Request, float], tuple[int, bytes]]


class ServiceError(Exception):
    """`code`: auth | limit | rate_limited | backoff | hour | http | bad_response | unreachable
    | service. `message` is translated and never contains the token."""

    def __init__(self, code: str, detail: str = "", *, until: float | None = None) -> None:
        self.code = code
        self.detail = redact_secrets(detail)[:200]
        self.until = until
        super().__init__(self.message)

    @property
    def message(self) -> str:
        if self.code in ("backoff", "hour") and self.until:
            when = datetime.fromtimestamp(self.until).strftime("%H:%M")
            return tr(f"recognition.service_{self.code}", time=when)
        if self.code in CODES:
            return tr(f"recognition.service_{self.code}", detail=self.detail or "–")
        return tr("recognition.service_service", detail=self.code)


@dataclass
class ServiceResult:
    artist: str
    title: str
    album: str = ""
    label: str = ""
    release_date: str = ""
    link: str = ""


# --------------------------------------------------------------------------- quota


class Quota:
    """Requests per hour, minimum spacing and backoff of the recognition service, persisted in
    the DB `state` table (survives restarts, travels with a DB backup). Thread-safe."""

    def __init__(
        self,
        db: Any,
        per_hour: Callable[[], int],
        *,
        clock: Callable[[], float] = time.time,
        sleeper: Callable[[float, threading.Event | None], None] | None = None,
    ) -> None:
        self._db = db
        self._per_hour = per_hour
        self._clock = clock
        self._sleep = sleeper or _wait
        self._lock = threading.Lock()

    def _times(self) -> list[float]:
        try:
            raw = json.loads(self._db.get_state(K_TIMES) or "[]")
        except ValueError:
            raw = []
        now = self._clock()
        return sorted(float(t) for t in raw if isinstance(t, (int, float)) and now - t < 3600)

    def requests_last_hour(self) -> int:
        return len(self._times())

    def backoff_until(self) -> float | None:
        try:
            until = float(self._db.get_state(K_BACKOFF_UNTIL) or 0)
        except ValueError:
            until = 0.0
        return until if until > self._clock() else None

    def month_count(self) -> int:
        raw = self._db.get_state(K_MONTH) or ""
        month, _, count = raw.partition(":")
        if month != self._month():
            return 0
        try:
            return int(count)
        except ValueError:
            return 0

    def _month(self) -> str:
        return datetime.fromtimestamp(self._clock(), UTC).strftime("%Y-%m")

    def check(self) -> None:
        """Raise ServiceError(backoff|hour) if no request may go out now."""
        until = self.backoff_until()
        if until:
            raise ServiceError("backoff", until=until)
        times = self._times()
        limit = max(1, int(self._per_hour()))
        if len(times) >= limit:
            raise ServiceError("hour", until=times[len(times) - limit] + 3600)

    def wait_spacing(self, cancel: threading.Event | None = None) -> None:
        times = self._times()
        if times:
            rest = MIN_SPACING_S - (self._clock() - times[-1])
            if rest > 0:
                self._sleep(rest, cancel)

    def mark(self) -> None:
        with self._lock:
            now = self._clock()
            times = [*self._times(), now]
            self._db.set_state(K_TIMES, json.dumps(times[-500:]))
            self._db.set_state(K_MONTH, f"{self._month()}:{self.month_count() + 1}")

    def trigger_backoff(self, reason: str) -> float:
        with self._lock:
            try:
                level = int(self._db.get_state(K_BACKOFF_LEVEL) or 0)
            except ValueError:
                level = 0
            step = BACKOFF_STEPS_S[min(level, len(BACKOFF_STEPS_S) - 1)]
            until = self._clock() + step
            self._db.set_state(K_BACKOFF_UNTIL, str(until))
            self._db.set_state(K_BACKOFF_LEVEL, str(level + 1))
            self._db.set_state(K_BACKOFF_REASON, redact_secrets(reason)[:120])
        log.warning(tr("recognition.service_backoff_log", minutes=round(step / 60)))
        return until

    def pause(self, reason: str, seconds: float = OUTAGE_PAUSE_S) -> float:
        """Short pause after a server error or an unreachable service (review m3): the next
        mix job does not ask again at once. Does not raise the backoff level."""
        with self._lock:
            until = self._clock() + seconds
            cur = self.backoff_until() or 0.0
            if until > cur:
                self._db.set_state(K_BACKOFF_UNTIL, str(until))
                self._db.set_state(K_BACKOFF_REASON, redact_secrets(reason)[:120])
        log.warning(tr("recognition.service_backoff_log", minutes=round(seconds / 60)))
        return max(until, cur)

    def mark_bad_key(self, key: str) -> None:
        self._db.set_state(K_BAD_KEY, key_tag(key))

    def is_bad_key(self, key: str) -> bool:
        return self._db.get_state(K_BAD_KEY) == key_tag(key)

    def clear_bad_key(self) -> None:
        self._db.delete_state(K_BAD_KEY)

    def success(self) -> None:
        if self._db.get_state(K_BACKOFF_LEVEL):
            self._db.delete_state(K_BACKOFF_LEVEL)
            self._db.delete_state(K_BACKOFF_REASON)

    def clear(self) -> None:
        for k in (K_BACKOFF_UNTIL, K_BACKOFF_LEVEL, K_BACKOFF_REASON):
            self._db.delete_state(k)

    def status(self) -> dict[str, Any]:
        until = self.backoff_until()
        return {
            "requests_hour": self.requests_last_hour(),
            "max_per_hour": int(self._per_hour()),
            "month": self.month_count(),
            "backoff_until": (
                datetime.fromtimestamp(until, UTC).isoformat(timespec="seconds") if until else None
            ),
        }


def _wait(seconds: float, cancel: threading.Event | None) -> None:
    if cancel is not None:
        cancel.wait(seconds)
    else:
        time.sleep(seconds)


# --------------------------------------------------------------------------- AudD


def _multipart(fields: dict[str, str], file_name: str, data: bytes, mime: str) -> tuple[bytes, str]:
    boundary = "----hcloader" + secrets.token_hex(12)
    parts: list[bytes] = []
    for name, value in fields.items():
        parts.append(
            f'--{boundary}\r\nContent-Disposition: form-data; name="{name}"\r\n\r\n'.encode()
            + value.encode("utf-8")
            + b"\r\n"
        )
    parts.append(
        f'--{boundary}\r\nContent-Disposition: form-data; name="file"; '
        f'filename="{file_name}"\r\nContent-Type: {mime}\r\n\r\n'.encode()
        + data
        + b"\r\n"
    )
    parts.append(f"--{boundary}--\r\n".encode())
    return b"".join(parts), f"multipart/form-data; boundary={boundary}"


def build_request(snippet: bytes, api_key: str) -> Request:
    """POST with the snippet as `file` and the token as form field (never in the URL)."""
    body, ctype = _multipart({"api_token": api_key}, "snippet.mp3", snippet, "audio/mpeg")
    return Request(
        "POST",
        ENDPOINT,
        {"Content-Type": ctype, "User-Agent": "HCLoader", "Accept": "application/json"},
        body,
    )


def parse_response(status: int, body: bytes) -> ServiceResult | None:
    """AudD answer -> result, None (nothing recognised) or ServiceError."""
    if status == 429:
        raise ServiceError("rate_limited")
    if status in (401, 403):
        raise ServiceError("auth")
    if status < 200 or status >= 300:
        raise ServiceError("http", str(status))
    try:
        data = json.loads(body.decode("utf-8") or "null")
    except (UnicodeDecodeError, ValueError):
        raise ServiceError("bad_response") from None
    if not isinstance(data, dict):
        raise ServiceError("bad_response")
    if data.get("status") == "error":
        err = data.get("error") if isinstance(data.get("error"), dict) else {}
        try:
            code = int(err.get("error_code") or 0)
        except (TypeError, ValueError):
            code = 0
        if code in AUTH_CODES:
            raise ServiceError("auth")
        if code in LIMIT_CODES:
            raise ServiceError("limit", str(code))
        raise ServiceError("service", f"{code}: {str(err.get('error_message') or '')[:120]}")
    if data.get("status") != "success":
        raise ServiceError("bad_response")
    res = data.get("result")
    if not res:
        return None
    if not isinstance(res, dict):
        raise ServiceError("bad_response")

    def text(key: str, n: int = 300) -> str:
        v = res.get(key)
        return str(v).strip()[:n] if v is not None else ""

    artist, title = text("artist"), text("title")
    if not artist and not title:
        return None
    return ServiceResult(
        artist=artist,
        title=title,
        album=text("album"),
        label=text("label", 100),
        release_date=text("release_date", 20),
        link=text("song_link", 500),
    )


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    """The token is in the body; a redirect must not carry it anywhere else."""

    def redirect_request(self, *args: Any, **kwargs: Any) -> None:
        return None


def urllib_transport(req: Request, timeout: float) -> tuple[int, bytes]:
    """HTTPS with certificate checks (system proxy settings apply), no redirects."""
    opener = urllib.request.build_opener(_NoRedirect())
    r = urllib.request.Request(req.url, data=req.body, headers=req.headers, method=req.method)
    try:
        with opener.open(r, timeout=timeout) as resp:
            return int(resp.status), resp.read(MAX_RESPONSE + 1)[:MAX_RESPONSE]
    except urllib.error.HTTPError as exc:
        return int(exc.code), b""
    except urllib.error.URLError as exc:
        raise ServiceError("unreachable", type(exc.reason).__name__) from None
    except (TimeoutError, OSError) as exc:
        raise ServiceError("unreachable", type(exc).__name__) from None


def key_tag(key: str) -> str:
    """Short one-way tag of a key (to remember a rejected one without storing it)."""
    return hashlib.sha256(("hcloader:" + key).encode("utf-8")).hexdigest()[:16]


class Client:
    """One recognition request at a time, always through the quota."""

    def __init__(
        self,
        api_key: str,
        quota: Quota,
        *,
        transport: Transport | None = None,
        timeout: float = TIMEOUT_S,
    ) -> None:
        if not api_key or quota.is_bad_key(api_key):
            raise ServiceError("auth")  # a rejected key is not tried again until saved anew
        self._key = api_key
        self._quota = quota
        self._transport = transport or urllib_transport
        self._timeout = timeout
        self._lock = threading.Lock()
        self.sent = False  # did the last recognise() call send a request?

    def __repr__(self) -> str:  # never show the token (debug logs, tracebacks)
        return "Client(audd)"

    def recognise(
        self, snippet: bytes, cancel: threading.Event | None = None
    ) -> ServiceResult | None:
        with self._lock:
            self.sent = False
            self._quota.check()
            self._quota.wait_spacing(cancel)
            if cancel is not None and cancel.is_set():
                return None
            self._quota.check()
            req = build_request(snippet, self._key)
            self._quota.mark()  # counted before sending: a timeout still costs a request
            self.sent = True
            try:
                status, body = self._transport(req, self._timeout)
                res = parse_response(status, body)
            except ServiceError as exc:
                if exc.code in ("rate_limited", "limit"):
                    exc.until = self._quota.trigger_backoff(exc.code)
                elif exc.code == "unreachable" or (exc.code == "http" and exc.detail[:1] == "5"):
                    exc.until = self._quota.pause(exc.code)
                elif exc.code == "auth":
                    self._quota.mark_bad_key(self._key)
                raise
            self._quota.success()
            return res
