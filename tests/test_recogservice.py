"""v0.16.0 recognition service for the gaps (core/recogservice.py): request building, answer
parsing, quota with spacing and backoff, strictly sequential requests, key never in URLs or
logs, and the gap filling in core/recognize.run_service. Fully mocked - no network."""

from __future__ import annotations

import json
import logging
import threading
import time
from pathlib import Path

import pytest

from app.core import config, recognize, recogservice
from app.core.db import Database
from app.core.redact import redact_secrets
from tests.audio_fixtures import make_mp3

KEY = "s3cr3t-audd-token-0123456789"


class Clock:
    def __init__(self, t: float = 1_800_000_000.0) -> None:
        self.t = t
        self.slept: list[float] = []

    def __call__(self) -> float:
        return self.t

    def sleep(self, s: float, cancel=None) -> None:
        self.slept.append(round(s, 2))
        self.t += s


@pytest.fixture
def db(tmp_path):
    d = Database(tmp_path / "hc.db")
    yield d
    d.close()


def answer(result=None, status="success"):
    return json.dumps({"status": status, "result": result}).encode()


HIT = {
    "artist": "Headhunterz",
    "title": "Dragonborn",
    "album": "X",
    "label": "Y",
    "release_date": "2014-01-01",
    "song_link": "https://lis.tn/abc",
}


# --------------------------------------------------------------------------- request/answer


def test_request_carries_the_key_only_in_the_body():
    req = recogservice.build_request(b"ID3audio", KEY)
    assert req.method == "POST" and req.url == recogservice.ENDPOINT
    assert KEY not in req.url and all(KEY not in v for v in req.headers.values())
    assert KEY.encode() in req.body and b"ID3audio" in req.body
    assert req.headers["Content-Type"].startswith("multipart/form-data; boundary=")
    assert b'name="api_token"' in req.body and b'filename="snippet.mp3"' in req.body


def test_parse_answers():
    res = recogservice.parse_response(200, answer(HIT))
    assert (res.artist, res.title, res.link) == ("Headhunterz", "Dragonborn", "https://lis.tn/abc")
    assert recogservice.parse_response(200, answer(None)) is None
    codes = {
        (429, b""): "rate_limited",
        (403, b""): "auth",
        (500, b""): "http",
        (200, b"<html>"): "bad_response",
        (200, answer(None, "odd")): "bad_response",
    }
    for (status, body), code in codes.items():
        with pytest.raises(recogservice.ServiceError) as ei:
            recogservice.parse_response(status, body)
        assert ei.value.code == code
    for err, code in ((900, "auth"), (901, "limit"), (902, "limit"), (300, "service")):
        body = json.dumps(
            {"status": "error", "error": {"error_code": err, "error_message": "m"}}
        ).encode()
        with pytest.raises(recogservice.ServiceError) as ei:
            recogservice.parse_response(200, body)
        assert ei.value.code == code
        assert ei.value.message  # translated, never empty


# --------------------------------------------------------------------------- quota


def test_quota_hour_limit_spacing_and_month(db):
    clock = Clock()
    q = recogservice.Quota(db, lambda: 3, clock=clock, sleeper=clock.sleep)
    for _ in range(3):
        q.check()
        q.wait_spacing()
        q.mark()
    assert clock.slept == [recogservice.MIN_SPACING_S] * 2
    with pytest.raises(recogservice.ServiceError) as ei:
        q.check()
    assert ei.value.code == "hour" and ei.value.until
    assert q.status()["requests_hour"] == 3 and q.status()["month"] == 3
    clock.t += 3601
    q.check()  # an hour later the window is free again
    assert q.status()["month"] == 3


def test_backoff_escalates_and_resets(db):
    clock = Clock()
    q = recogservice.Quota(db, lambda: 50, clock=clock, sleeper=clock.sleep)
    first = q.trigger_backoff("429")
    assert first - clock.t == recogservice.BACKOFF_STEPS_S[0]
    with pytest.raises(recogservice.ServiceError) as ei:
        q.check()
    assert ei.value.code == "backoff"
    clock.t = first + 1
    q.check()
    second = q.trigger_backoff("429")
    assert second - clock.t == recogservice.BACKOFF_STEPS_S[1]
    clock.t = second + 1
    q.success()
    assert q.trigger_backoff("x") - clock.t == recogservice.BACKOFF_STEPS_S[0]
    q.clear()
    assert q.backoff_until() is None


# --------------------------------------------------------------------------- client


class Transport:
    def __init__(self, *answers):
        self.answers = list(answers)
        self.calls = 0
        self.active = 0
        self.max_active = 0
        self.lock = threading.Lock()

    def __call__(self, req, timeout):
        with self.lock:
            self.calls += 1
            self.active += 1
            self.max_active = max(self.max_active, self.active)
        time.sleep(0.01)
        with self.lock:
            self.active -= 1
        a = self.answers.pop(0) if self.answers else (200, answer(None))
        if isinstance(a, Exception):
            raise a
        return a


def test_429_starts_backoff_and_no_retry(db, caplog):
    clock = Clock()
    q = recogservice.Quota(db, lambda: 50, clock=clock, sleeper=clock.sleep)
    tr = Transport((429, b""))
    c = recogservice.Client(KEY, q, transport=tr)
    caplog.set_level(logging.DEBUG)
    with pytest.raises(recogservice.ServiceError) as ei:
        c.recognise(b"x")
    assert ei.value.code == "rate_limited" and ei.value.until
    with pytest.raises(recogservice.ServiceError) as ei:
        c.recognise(b"x")
    assert ei.value.code == "backoff"
    assert tr.calls == 1  # the second call never went out
    assert KEY not in caplog.text and KEY not in repr(c) and KEY not in str(ei.value)


def test_requests_are_sequential(db):
    q = recogservice.Quota(db, lambda: 100, sleeper=lambda s, c=None: None)
    tr = Transport(*[(200, answer(HIT))] * 6)
    c = recogservice.Client(KEY, q, transport=tr)
    threads = [threading.Thread(target=c.recognise, args=(b"x",)) for _ in range(6)]
    for t in threads:
        t.start()
    for t in threads:
        t.join(10)
    assert tr.calls == 6 and tr.max_active == 1


def test_unreachable_error_hides_details_of_the_request(db):
    q = recogservice.Quota(db, lambda: 100, sleeper=lambda s, c=None: None)
    boom = recogservice.ServiceError("unreachable", f"api_token={KEY}")
    c = recogservice.Client(KEY, q, transport=Transport(boom))
    with pytest.raises(recogservice.ServiceError) as ei:
        c.recognise(b"x")
    assert KEY not in ei.value.message and KEY not in ei.value.detail


def test_key_redaction_in_free_text():
    for text in (f"api_token={KEY}", f'{{"api_token": "{KEY}"}}', f"api-token: {KEY}"):
        assert KEY not in redact_secrets(text)


def test_missing_key_is_an_auth_error(db):
    with pytest.raises(recogservice.ServiceError) as ei:
        recogservice.Client("", recogservice.Quota(db, lambda: 1))
    assert ei.value.code == "auth"


# --------------------------------------------------------------------------- gap filling


class FakeClient:
    def __init__(self, answers):
        self.answers = list(answers)
        self.snippets = 0

    def recognise(self, data, cancel=None):
        self.snippets += 1
        a = self.answers.pop(0) if self.answers else None
        if isinstance(a, Exception):
            raise a
        return a


def _mix(db, tmp_path, duration=1800):
    p = make_mp3(tmp_path / "mix.mp3")
    db.upsert_video(
        {"id": "m", "title": "Set", "duration": duration, "status": "done", "file_path": str(p)}
    )
    db.execute("UPDATE videos SET status='done', file_path=? WHERE id='m'", (str(p),))
    recognize._save_state(db, "m", state="done", duration=duration, scanned=duration)
    recognize.store_proposals(
        db,
        "m",
        "own",
        [
            {"start": 0, "end": 300, "artist": "A", "title": "One", "confidence": 0.9},
            {"start": 900, "end": 1200, "artist": "B", "title": "Two", "confidence": 0.9},
        ],
    )
    return Path(p)


def test_service_only_asks_about_gaps_within_the_budget(db, tmp_path):
    _mix(db, tmp_path)
    settings = config.defaults()
    settings.recognition.service_max_per_mix = 4
    cuts = []

    def snippet(path, start, length, cancel=None):
        cuts.append((round(start), length))
        return b"mp3"

    hit = recogservice.ServiceResult("C", "Three", link="https://lis.tn/c")
    client = FakeClient([hit, hit, None, hit])
    res = recognize.run_service(db, settings, "m", client, snippet=snippet)
    assert res == {"ok": True, "id": "m", "sent": 4, "found": 3}
    # snippets only inside the open ranges 300-900 and 1200-1800
    for start, length in cuts:
        centre = start + length / 2
        assert 300 < centre < 900 or 1200 < centre < 1800
    v = recognize.view(db, settings, "m")
    svc = [s for s in v["segments"] if s["source"] == "service"]
    assert svc and all(s["confidence"] == recognize.SERVICE_CONFIDENCE for s in svc)
    assert svc[0]["link"] == "https://lis.tn/c"
    assert v["service"] == {"requests": 4, "max_per_mix": 4}
    # budget spent: no further request for this mix
    again = recognize.run_service(db, settings, "m", FakeClient([hit]), snippet=snippet)
    assert again.get("budget_spent") and again["sent"] == 0


def test_service_error_stops_and_keeps_the_offline_result(db, tmp_path):
    _mix(db, tmp_path)
    settings = config.defaults()
    client = FakeClient([recogservice.ServiceError("rate_limited")])
    res = recognize.run_service(db, settings, "m", client, snippet=lambda *a, **k: b"x")
    assert not res["ok"] and res["code"] == "rate_limited" and client.snippets == 1
    v = recognize.view(db, settings, "m")
    assert [s["title"] for s in v["segments"]] == ["One", "Two"]
    assert v["service"]["requests"] == 1  # the request went out and counts


def test_service_points_skip_what_was_asked():
    pts = recognize.service_points([(300, 900)], 10, [{"t": 375.0}], 12)
    assert [c for c, _g in pts] == [525.0, 675.0, 825.0]  # one per 150 s, 375 was asked
    assert len(recognize.service_points([(0, 1000), (1200, 1260)], 2, [], 12)) == 2


# --------------------------------------------------------------------------- review v0.16.0


@pytest.mark.parametrize(
    "answer_",
    [(500, b"oops"), (503, b""), recogservice.ServiceError("unreachable", "TimeoutError")],
)
def test_server_errors_pause_without_escalating(db, answer_):
    clock = Clock()
    q = recogservice.Quota(db, lambda: 50, clock=clock, sleeper=clock.sleep)
    c = recogservice.Client(KEY, q, transport=Transport(answer_))
    with pytest.raises(recogservice.ServiceError) as ei:
        c.recognise(b"x")
    assert ei.value.until == pytest.approx(clock.t + recogservice.OUTAGE_PAUSE_S)
    assert db.get_state(recogservice.K_BACKOFF_LEVEL) is None  # no escalation
    with pytest.raises(recogservice.ServiceError) as ei:
        c.recognise(b"x")
    assert ei.value.code == "backoff"
    clock.t += recogservice.OUTAGE_PAUSE_S + 1
    c._transport = Transport((200, answer(None)))
    assert c.recognise(b"x") is None


def test_rejected_key_is_not_tried_again_until_saved_anew(db):
    q = recogservice.Quota(db, lambda: 50, sleeper=lambda s, c=None: None)
    tr = Transport((200, json.dumps({"status": "error", "error": {"error_code": 900}}).encode()))
    c = recogservice.Client(KEY, q, transport=tr)
    with pytest.raises(recogservice.ServiceError):
        c.recognise(b"x")
    assert KEY not in json.dumps(dict(db.query("SELECT key, value FROM state")))
    with pytest.raises(recogservice.ServiceError) as ei:
        recogservice.Client(KEY, q, transport=tr)
    assert ei.value.code == "auth" and tr.calls == 1
    recogservice.Client("another-key", q, transport=tr)  # a different key may try
    q.clear_bad_key()
    recogservice.Client(KEY, q, transport=tr)


def test_a_request_sent_before_cancel_still_counts(db, tmp_path):
    _mix(db, tmp_path)
    settings = config.defaults()
    settings.recognition.service_max_per_mix = 3
    cancel = threading.Event()

    class SentThenCancelled:
        sent = False

        def recognise(self, data, c=None):
            self.sent = True  # the request went out ...
            cancel.set()  # ... and the user pressed «Pause» meanwhile
            return None

    res = recognize.run_service(
        db, settings, "m", SentThenCancelled(), cancel=cancel, snippet=lambda *a, **k: b"x"
    )
    assert res["cancelled"] and res["sent"] == 1
    assert recognize.view(db, settings, "m")["service"]["requests"] == 1
