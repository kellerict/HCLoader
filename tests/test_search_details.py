"""v0.12.0 progressive search details: search → `pending` → `resolve_details` on the search
worker → `details` / `details_done` events → DB. The yt-dlp client is a fake that goes through
the real Throttle like YtClient does (kind "search" for details); no network, no sleeping."""

from __future__ import annotations

import threading
import time
from datetime import UTC, datetime, timedelta

from test_api import env, flush  # noqa: F401  (pytest fixture + helper)

from app.core import config, watchlist
from app.core.throttle import BackoffActive, Throttle

IDS = ["aaaaaaaaaa1", "bbbbbbbbbb2", "cccccccccc3"]


def _hit(vid, duration=None, title="Melbourne Shuffle Hardstyle Mix"):
    return {
        "id": vid,
        "title": title,
        "duration": duration,
        "channel_id": "UC1",
        "channel": "Shuffle Channel",
        "upload_date": "20120101",
    }


class DetailsClient:
    """Fake YtClient: flat search with/without durations, resolve through the throttle."""

    def __init__(self, throttle, entries, details, *, gate=None, errors=None):
        self.throttle = throttle
        self.entries = entries
        self.details = details
        self.gate = gate
        self.errors = errors or {}
        self.calls: list[tuple[str, bool]] = []

    def search(self, query, n=None, **kw):
        self.throttle.before_request("search")
        return [dict(e) for e in self.entries]

    def resolve(self, vid, *, as_detail=False, cancel_event=None):
        self.throttle.before_request(
            "details" if as_detail else "resolve", cancel_event=cancel_event
        )
        self.calls.append((vid, as_detail))
        if self.gate is not None:
            self.gate.wait(5)
        if vid in self.errors:
            raise self.errors[vid]
        return {"id": vid, **self.details.get(vid, {})}

    def close(self):
        pass


def _make(env, entries, details, **kw):  # noqa: F811
    holder: dict = {}

    def factory():
        return holder["client"]

    a = env.make(client_factory=factory)
    a._settings.throttle.sleep_requests = 0
    th = Throttle(a._db, lambda: a._settings.throttle_for("youtube"), sleep=lambda s: None)
    a._throttle = th
    holder["client"] = DetailsClient(th, entries, details, **kw)
    return a, holder["client"]


def _rows(a, ids):
    """Hits of an earlier search (DB rows without a duration)."""
    for vid in ids:
        a._db.upsert_video(_hit(vid) | {"channel_name": "Shuffle Channel"})


def _drain(a):
    """Wait until the search worker has finished every job submitted so far (FIFO)."""
    a._search_worker.submit("test:drain", lambda: None).result(10)
    flush(a)


def test_search_answers_at_once_then_details_arrive_one_by_one(env):  # noqa: F811
    entries = [_hit("kkkkkkkkkk0", 3600)] + [_hit(v) for v in IDS]
    details = {
        IDS[0]: {"duration": 1862, "upload_date": "20120304"},
        IDS[1]: {"duration": 240},  # too short after all -> filtered out with a reason
    }
    a, client = _make(env, entries, details)
    res = a.search("melbourne shuffle")
    assert res["ok"] and res["pending"] == IDS and client.calls == []
    by = {r["id"]: r for r in res["results"]}
    assert by[IDS[0]]["duration"] is None and by[IDS[0]]["filter_code"] == ""

    started = a.resolve_details(res["pending"], {"year": None})
    assert started["ok"] and started["total"] == 3 and isinstance(started["job"], int)
    _drain(a)

    assert client.calls == [(v, True) for v in IDS]  # sequential, each one a detail lookup
    items = env.window.events_of("details")
    assert [(e["video"]["id"], e["done"], e["total"]) for e in items] == [
        (IDS[0], 1, 3),
        (IDS[1], 2, 3),
        (IDS[2], 3, 3),
    ]
    assert all(e["job"] == started["job"] for e in items)
    assert items[0]["video"]["duration"] == 1862 and items[0]["video"]["filter_code"] == ""
    assert items[1]["video"]["filter_code"] == "too_short"
    assert items[2]["video"]["duration"] is None  # nothing new: stays «duration unknown»
    (done,) = env.window.events_of("details_done")
    assert done["job"] == started["job"] and done["stopped"] == ""
    assert done["done"] == 3 and done["resolved"] == 2
    assert a._db.get_video(IDS[0])["duration"] == 1862
    # own hourly quota: 1 search, 3 detail lookups (shown in the status push)
    assert a._throttle.searches_last_hour() == 1 and a._throttle.details_last_hour() == 3
    yt = env.window.events_of("status")[-1]["platforms"]["youtube"]
    assert yt["counters"]["details_hour"] == 3 and yt["limits"]["details_hour"] == 30
    # a second search knows the duration from the DB: nothing pending any more for IDS[0]
    assert IDS[0] not in a.search("melbourne shuffle")["pending"]


def test_gentle_cap_and_input_validation(env):  # noqa: F811
    many = [f"zzzzzzzz{i:03d}" for i in range(15)]
    a, _client = _make(env, [], {})
    a._settings.throttle.resolve_missing_per_search = 4
    _rows(a, many)
    res = a.resolve_details(many + ["sc:123", "not an id", many[0]])
    assert res["ok"] and res["total"] == 4
    _drain(a)
    assert len(env.window.events_of("details")) == 4
    assert a.resolve_details("abc")["ok"] is False
    assert a.resolve_details([]) == {"ok": True, "job": None, "total": 0}
    a._settings.throttle.resolve_missing_per_search = 0  # off
    assert a.resolve_details(many)["total"] == 0
    a._settings.throttle.resolve_missing_per_search = 4
    a._settings.throttle.pace = "more"  # «more» completes all of them
    assert a.resolve_details(many)["total"] == 15
    _drain(a)


def test_cancel_and_new_search_stop_the_running_job(env):  # noqa: F811
    gate = threading.Event()
    a, client = _make(env, [_hit(v) for v in IDS], {}, gate=gate)
    _rows(a, IDS)
    job = a.resolve_details(IDS)["job"]
    _wait(lambda: len(client.calls) == 1)  # first request is in flight
    old = a._details_cancel
    a.cancel_details()
    assert old.is_set()
    gate.set()
    _drain(a)
    (done,) = [e for e in env.window.events_of("details_done") if e["job"] == job]
    assert done["stopped"] == "cancelled" and done["done"] == 1
    assert len(client.calls) == 1  # nothing after the cancel

    # a new search ends the job before it, too
    gate.clear()
    job2 = a.resolve_details(IDS)["job"]
    flag = a._details_cancel
    assert job2 == job + 1 and not flag.is_set()
    _wait(lambda: len(client.calls) == 2)
    t = threading.Thread(target=a.search, args=("melbourne shuffle",))
    t.start()
    _wait(flag.is_set)
    gate.set()
    t.join(10)
    _drain(a)
    (done2,) = [e for e in env.window.events_of("details_done") if e["job"] == job2]
    assert done2["stopped"] == "cancelled" and done2["done"] == 1


def _wait(cond, timeout=10.0):
    end = time.monotonic() + timeout
    while not cond():
        assert time.monotonic() < end, "state not reached"
        time.sleep(0.01)


def test_backoff_stops_and_reports_the_reason(env):  # noqa: F811
    until = datetime.now(UTC) + timedelta(hours=6)
    a, client = _make(env, [], {}, errors={IDS[1]: BackoffActive(until)})
    _rows(a, IDS)
    a.resolve_details(IDS)
    _drain(a)
    assert [c[0] for c in client.calls] == IDS[:2]  # stops immediately, no retry
    (done,) = env.window.events_of("details_done")
    assert done["stopped"] == "backoff" and done["done"] == 1 and done["total"] == 3
    assert len(env.window.events_of("details")) == 1


def test_detail_quota_stops_details_but_not_searches(env):  # noqa: F811
    a, client = _make(env, [_hit(v) for v in IDS], {})
    a._settings.throttle.max_details_per_hour = 2
    _rows(a, IDS)
    a.resolve_details(IDS)
    _drain(a)
    (done,) = env.window.events_of("details_done")
    assert done["stopped"] == "detail_limit" and done["done"] == 2
    assert "detail lookups per hour" in done["message"]
    assert a._throttle.searches_last_hour() == 0
    # searches keep their own limit and still work; nothing new pending is started
    res = a.search("melbourne shuffle")
    assert res["ok"] and a._throttle.searches_last_hour() == 1


def test_zero_detail_quota_means_no_lookups(env):  # noqa: F811
    a, client = _make(env, [_hit(v) for v in IDS], {})
    a._settings.throttle.max_details_per_hour = 0
    res = a.search("melbourne shuffle")
    assert res["pending"] == []
    assert a.resolve_details(IDS) == {"ok": True, "job": None, "total": 0}
    _drain(a)
    assert client.calls == []


# --------------------------------------------------------------------------- watchlist (m3)


class _List:
    def __init__(self, entries):
        self.entries = entries

    def list_source(self, url, max_entries=None, *, newest_last=False, cancel_event=None):
        return list(self.entries)


def test_watchlist_uses_a_duration_already_in_the_db(db):
    """Review v0.12.0 m3: the flat listing lacks the duration, the DB has it (search details) ->
    filtered and queued normally instead of «unknown» -> inbox."""
    settings = config.defaults()
    db.upsert_video({"id": "known1", "title": "Hardcore Mix", "duration": 3600, "status": "new"})
    db.upsert_video({"id": "short1", "title": "Hardcore Mix", "duration": 120, "status": "new"})
    sid = db.add_source("channel", "Q", "https://www.youtube.com/@m3", auto_download=True)
    queued: list[str] = []
    res = watchlist.check_source(
        db.get_source(sid),
        client=_List([_hit("known1", title="Hardcore Mix"), _hit("short1", title="Hardcore Mix")]),
        db=db,
        settings=settings,
        enqueue=lambda ids: queued.extend(ids) or ids,
    )
    assert queued == ["known1"]
    assert res.inbox == 0 and db.get_video("short1")["status"] == "new"  # too short, not inbox
    assert db.get_video("known1")["duration"] == 3600


# --------------------------------------------------------------------------- installer (m2)


def test_installer_defaults_cannot_raise_pace_or_details(tmp_path):
    f = tmp_path / "installer-defaults.json"
    f.write_text(
        '{"throttle": {"pace": "unlimited", "resolve_missing_per_search": 30,'
        ' "max_details_per_hour": 200, "max_downloads_per_day": 5}}',
        encoding="utf-8",
    )
    assert config.installer_defaults(f) == {"throttle": {"max_downloads_per_day": 5}}
