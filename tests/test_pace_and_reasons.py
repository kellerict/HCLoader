"""v0.12.0: filter reasons (codes shared with the UI), unknown duration and the «YouTube pace»
levels. The network is never touched: throttle with a fake clock, fake search clients."""

from __future__ import annotations

import json
import re
from datetime import UTC, datetime, timedelta
from pathlib import Path

import pytest

from app.core import config, discover, filters, watchlist
from app.core.config import FilterSettings, ThrottleSettings, YouTubeThrottleSettings
from app.core.throttle import BackoffActive, LimitReached, MetadataBusy, Throttle, WaitCancelled

ROOT = Path(__file__).resolve().parents[1]


def S(**kw):
    return FilterSettings(**kw)


def V(title="Uptempo Mix 2026", duration=3600, **kw):
    return {"id": "x", "title": title, "duration": duration, "channel_id": "c1", **kw}


# --------------------------------------------------------------------------- filter reasons


@pytest.mark.parametrize(
    ("video", "settings", "status", "expected"),
    [
        (V(is_live=True), {}, None, ("live", {})),
        (V(geo_blocked=True), {}, None, ("geo", {})),
        (V(preview=True), {}, None, ("preview", {})),
        (V(preview=True, platform="mixcloud"), {}, None, ("select_only", {})),
        (V(duration=120), {}, None, ("too_short", {})),
        (V(duration=9000), {"max_duration": 3600}, None, ("too_long", {})),
        (V(upload_date="20120101"), {"upload_period": "7d"}, None, ("outside_period", {})),
        (V(), {"upload_period": "30d"}, None, ("date_unknown", {})),
        (V("Hardcore Remix"), {}, None, ("no_include", {})),
        (V("Hardcore mix reaction"), {}, None, ("exclude_keyword", {"keyword": "reaction"})),
        (V(), {}, "done", ("downloaded", {})),
        (V(), {}, "ignored", ("ignored", {})),
        (V(), {}, None, None),
    ],
)
def test_reason_code_per_rule(video, settings, status, expected):
    assert filters.reason_code(video, S(**settings), status) == expected


def test_reason_code_channel_blacklist():
    assert filters.reason_code(V(), S(), None, {"c1"}) == ("channel_blocked", {})
    assert filters.reason_code(V(), S(apply_channel_blacklist=False), None, {"c1"}) is None


def test_every_reason_code_has_a_message_and_passes_agrees():
    for code in filters.REASON_CODES:
        if code != "duplicate":
            assert filters.REASON_KEYS[code]
    ok, text = filters.passes(V("Hardcore mix reaction"), S())
    assert not ok and "reaction" in text
    assert filters.passes(V(), S()) == (True, "")


def test_reason_codes_match_the_ui():
    """`HC.util.filterReason` (ui/js/util.js) uses the same codes in the same order (+ the
    session-only "genre"), and every code has a text in the UI catalog."""
    src = (ROOT / "ui" / "js" / "util.js").read_text(encoding="utf-8")
    m = re.search(r"REASONS\s*:\s*\[([^\]]*)\]", src)
    assert m, "REASONS list missing in util.js"
    ui_codes = re.findall(r"'([a-z_]+)'", m.group(1))
    assert [c for c in ui_codes if c != "genre"] == list(filters.REASON_CODES)
    en = (ROOT / "ui" / "js" / "locales" / "en.js").read_text(encoding="utf-8")
    cat = json.loads(re.search(r"register\(\{.*?\},\s*(\{.*\})\);\s*$", en, re.S).group(1))
    why = cat["discover"]["why"]
    assert set(ui_codes) | {"duration_unknown"} <= set(why)


# --------------------------------------------------------------------------- unknown duration


@pytest.mark.parametrize("duration", [None, 0])
def test_unknown_duration_passes(duration):
    assert filters.check_duration(duration, 600, 0) is None
    assert filters.passes(V(duration=duration), S()) == (True, "")
    assert not filters.duration_known(duration)


def test_known_duration_rules_unchanged():
    assert filters.duration_code(599, 600, 0) == "too_short"
    assert filters.duration_code(600, 600, 0) is None
    assert filters.duration_code(5000, 600, 4000) == "too_long"


def _entry(vid, duration=3600, **kw):
    base = {"id": vid, "title": "Hardcore Mix", "duration": duration, "channel_id": "UC1"}
    return {**base, "upload_date": "20120101", **kw}


class ListClient:
    def __init__(self, entries):
        self.entries = entries

    def list_source(self, url, max_entries=None, *, newest_last=False, cancel_event=None):
        return list(self.entries)


def test_watchlist_never_auto_queues_unknown_duration(db):
    settings = config.defaults()
    sid = db.add_source("channel", "Q", "https://www.youtube.com/@x", auto_download=True)
    source = db.get_source(sid)
    queued: list[str] = []
    res = watchlist.check_source(
        source,
        client=ListClient([_entry("known1"), _entry("blind1", duration=None)]),
        db=db,
        settings=settings,
        enqueue=lambda ids: queued.extend(ids) or ids,
    )
    assert queued == ["known1"]
    # passes the filter (not «filtered»), waits in the inbox for the user's decision
    assert db.get_video("blind1")["status"] == "inbox"
    assert res.filtered == 0 and res.inbox == 1


def test_watchlist_without_auto_download_puts_unknown_duration_in_inbox(db):
    sid = db.add_source("channel", "Q", "https://www.youtube.com/@y")
    watchlist.check_source(
        db.get_source(sid),
        client=ListClient([_entry("blind2", duration=None)]),
        db=db,
        settings=config.defaults(),
    )
    assert db.get_video("blind2")["status"] == "inbox"


# --------------------------------------------------------------------------- discover


class SearchClient:
    def __init__(self, entries, details=None, errors=None, on_resolve=None):
        self.entries = entries
        self.details = details or {}
        self.errors = errors or {}
        self.on_resolve = on_resolve
        self.resolved: list[str] = []
        self.kwargs: list[dict] = []

    def search(self, query, **kw):
        return [dict(e) for e in self.entries]

    def resolve(self, vid, **kw):
        self.resolved.append(vid)
        self.kwargs.append(kw)
        if self.on_resolve:
            self.on_resolve(vid)
        if vid in self.errors:
            raise self.errors[vid]
        return self.details.get(vid, {"id": vid})


def _search(db, settings, client):
    th = Throttle(db, settings.throttle_for("youtube"))
    return discover.run_search(
        client,
        db,
        th,
        settings,
        "melbourne shuffle",
        genre=None,
        year=None,
        effective_query="melbourne shuffle",
        video_dict=lambda r: dict(r),
    )


def _settings(pace="gentle", **filters_kw):
    s = config.defaults()
    s.throttle.pace = pace
    for k, v in filters_kw.items():
        setattr(s.filters, k, v)
    return s


def test_search_results_carry_reason_codes(db):
    entries = [
        _entry("ok1", title="Melbourne Shuffle Mix 2012"),
        _entry("short1", title="Melbourne Shuffle Mix", duration=200),
        _entry("nodur1", title="Melbourne Shuffle Mix (31 min)", duration=None),
        _entry("exc1", title="Melbourne Shuffle Mix tutorial"),
    ]
    res = _search(db, _settings(), SearchClient(entries))
    by = {r["id"]: r for r in res["results"]}
    assert by["ok1"]["filter_code"] == "" and by["nodur1"]["filter_code"] == ""
    assert by["short1"]["filter_code"] == "too_short"
    assert by["exc1"]["filter_code"] == "exclude_keyword"
    assert by["exc1"]["filter_params"] == {"keyword": "tutorial"}
    assert res["hidden_count"] == 2 and res["pace"] == "gentle" and res["pending"] == ["nodur1"]


@pytest.mark.parametrize("pace", config.YOUTUBE_PACES)
def test_search_itself_never_resolves(db, pace):
    """v0.12.0: the search answers with the flat hits at once; details come later."""
    client = SearchClient([_entry("nodur1", duration=None)])
    res = _search(db, _settings(pace), client)
    assert client.resolved == [] and res["pending"] == ["nodur1"]
    assert "resolved" not in res


def test_pending_in_order_without_live_or_known_rows_and_capped(db):
    db.upsert_video({"id": "known1", "title": "x", "duration": 1860, "upload_date": "20120304"})
    entries = [
        _entry("full1"),
        _entry("nodur1", duration=None),
        _entry("live1", duration=None, live_status="is_live"),
        _entry("known1", duration=None),  # the DB already has its duration
        _entry("nodate1", upload_date=""),  # a missing date alone is no reason
        _entry("nodur2", duration=None),
        _entry("nodur3", duration=None),
    ]
    s = _settings("gentle")
    s.throttle.resolve_missing_per_search = 2
    res = _search(db, s, SearchClient(entries))
    assert res["pending"] == ["nodur1", "nodur2"]
    assert db.get_video("known1")["duration"] == 1860
    s.throttle.pace = "more"
    assert _search(db, s, SearchClient(entries))["pending"] == ["nodur1", "nodur2", "nodur3"]
    s.throttle.resolve_missing_per_search = 0
    assert _search(db, s, SearchClient(entries))["pending"] == []


def _pending_db(db, ids):
    for vid in ids:
        db.upsert_video({"id": vid, "title": "Hardcore Mix", "channel_id": "UC1", "duration": None})


def _resolve(db, settings, client, ids, **kw):
    items: list[tuple[dict, int, int]] = []
    res = discover.resolve_pending(
        client,
        db,
        settings,
        ids,
        video_dict=lambda r: dict(r),
        on_item=lambda v, done, total: items.append((v, done, total)),
        **kw,
    )
    return res, items


def test_resolve_pending_completes_hits_one_by_one_with_reason(db):
    ids = ["nodur1", "short1", "fail1"]
    _pending_db(db, ids)
    client = SearchClient(
        [],
        details={
            "nodur1": {"id": "nodur1", "duration": 1860, "upload_date": "20120304"},
            "short1": {"id": "short1", "duration": 200},
        },
        errors={"fail1": RuntimeError("Video unavailable")},
    )
    res, items = _resolve(db, _settings(), client, ids)
    assert client.resolved == ids
    assert all(k == {"as_detail": True, "cancel_event": None} for k in client.kwargs)
    assert [(v["id"], done, total) for v, done, total in items] == [
        ("nodur1", 1, 3),
        ("short1", 2, 3),
        ("fail1", 3, 3),  # a failing video is skipped, still reported (stays unknown)
    ]
    assert items[0][0]["duration"] == 1860 and items[0][0]["filter_code"] == ""
    assert items[1][0]["filter_code"] == "too_short"
    assert items[2][0]["duration"] is None and items[2][0]["filter_code"] == ""
    row = db.get_video("nodur1")
    assert row["duration"] == 1860 and row["upload_date"] == "20120304" and not row["date_approx"]
    assert res == {"done": 3, "total": 3, "resolved": 2, "stopped": "", "message": ""}


def test_resolve_pending_skips_rows_that_got_a_duration_meanwhile(db):
    _pending_db(db, ["a"])
    db.upsert_video({"id": "a", "duration": 900})
    client = SearchClient([])
    res, items = _resolve(db, _settings(), client, ["a"])
    assert client.resolved == [] and items[0][0]["duration"] == 900 and res["done"] == 1


class _Limited(Exception):
    rate_limited = True


@pytest.mark.parametrize(
    ("err", "code"),
    [
        (BackoffActive(datetime.now(UTC) + timedelta(hours=6)), "backoff"),
        (LimitReached("details_per_hour", 30), "detail_limit"),
        (LimitReached("searches_per_hour", 1), "limit"),
        (MetadataBusy(), "busy"),
        (_Limited("HTTP Error 429"), "rate_limited"),
        (WaitCancelled(), "cancelled"),
    ],
)
def test_resolve_pending_stops_immediately(db, err, code):
    _pending_db(db, ["a", "b"])
    client = SearchClient([], errors={"a": err})
    res, items = _resolve(db, _settings(), client, ["a", "b"])
    assert client.resolved == ["a"] and items == []
    assert res["stopped"] == code and res["done"] == 0 and res["total"] == 2


def test_resolve_pending_honours_cancel_between_hits(db):
    import threading

    _pending_db(db, ["a", "b", "c"])
    cancel = threading.Event()
    client = SearchClient([], details={"a": {"duration": 1000}}, on_resolve=lambda v: cancel.set())
    res, items = _resolve(db, _settings(), client, ["a", "b", "c"], cancel=cancel)
    assert client.resolved == ["a"] and len(items) == 1
    assert client.kwargs[0]["cancel_event"] is cancel
    assert res["stopped"] == "cancelled" and res["done"] == 1


def test_detail_lookups_have_their_own_hourly_quota(db, tmp_path):
    """Each details request takes a throttle slot of kind "details": own hourly quota
    (max_details_per_hour), persisted like the search counter, never counted as a search."""
    from app.core.ytclient import YtClient

    s = _settings("gentle")
    s.throttle.max_searches_per_hour = 1
    s.throttle.max_details_per_hour = 2
    s.throttle.sleep_requests = 0
    s.network.po_token_mode = "off"
    kinds: list[str] = []
    th = Throttle(db, lambda: s.throttle_for("youtube"), sleep=lambda x: None)
    orig = th.before_request

    def spy(kind, **kw):
        kinds.append(kind)
        return orig(kind, **kw)

    th.before_request = spy
    client = YtClient(lambda: s, db, th)
    th.before_request("search")  # the search itself used the only search slot
    for _ in range(2):  # detail slots are free although the searches are used up
        th.before_request("details")
    assert th.searches_last_hour() == 1 and th.details_last_hour() == 2
    # persisted in the DB state: a second Throttle (e.g. the headless run) sees the count
    th2 = Throttle(db, lambda: s.throttle_for("youtube"), sleep=lambda x: None)
    assert th2.details_last_hour() == 2 and th2.status()["max_details_per_hour"] == 2
    with pytest.raises(LimitReached) as err:
        client.resolve("dQw4w9WgXcQ", as_detail=True)
    assert err.value.kind == "details_per_hour"
    assert kinds == ["search", "details", "details", "details"]
    assert th.searches_last_hour() == 1


def test_detail_quota_per_pace_and_off():
    s = _settings("gentle")
    assert s.throttle.max_details_per_hour == 30
    assert s.throttle_for("youtube").max_details_per_hour == 30
    s.throttle.pace = "more"
    assert s.throttle_for("youtube").max_details_per_hour == 120
    s.throttle.max_details_per_hour = 150  # a looser user value stays
    assert s.throttle_for("youtube").max_details_per_hour == 150
    s.throttle.pace = "unlimited"
    assert s.throttle_for("youtube").max_details_per_hour >= 1_000_000
    s.throttle.max_details_per_hour = 0  # 0 = no automatic lookups, on every level
    for pace in config.YOUTUBE_PACES:
        s.throttle.pace = pace
        assert s.throttle_for("youtube").max_details_per_hour == 0
        assert s.resolve_budget("youtube") == 0
    _parsed, errors = config.parse_settings(
        {**s.to_dict(), "throttle": {**s.to_dict()["throttle"], "max_details_per_hour": 201}}
    )
    assert "throttle.max_details_per_hour" in errors


# --------------------------------------------------------------------------- pace levels


def test_pace_default_is_gentle_and_values_unchanged():
    s = config.defaults()
    assert s.throttle.pace == "gentle" and s.youtube_pace == "gentle"
    eff = s.throttle_for("youtube")
    base = ThrottleSettings().model_dump()
    assert {k: getattr(eff, k) for k in base} == base
    assert s.search_results_for("youtube") == 30 and s.resolve_budget("youtube") == 10
    s.throttle.resolve_missing_per_search = 0
    assert s.resolve_budget("youtube") == 0


def test_pace_more_values():
    s = _settings("more")
    eff = s.throttle_for("youtube")
    assert eff.sleep_requests == 1.0 and eff.sleep_interval == 10
    assert eff.max_sleep_interval == 30 and eff.max_searches_per_hour == 60
    assert eff.limit_rate_mb == 3.0 and eff.max_downloads_per_day == 25
    assert s.search_results_for("youtube") == 100
    assert s.resolve_budget("youtube") == config.RESOLVE_ALL  # «more» completes every hit
    # the stored values stay untouched (Settings shows/saves the user's numbers)
    assert s.throttle.sleep_requests == 3.0 and s.throttle.max_searches_per_hour == 20
    # a user value already above/below the pace value wins where it is looser
    s.throttle.max_searches_per_hour = 150
    s.throttle.sleep_requests = 0.5
    eff = s.throttle_for("youtube")
    assert eff.max_searches_per_hour == 150 and eff.sleep_requests == 0.5


def test_pace_unlimited_values():
    s = _settings("unlimited")
    eff = s.throttle_for("youtube")
    assert eff.sleep_requests == 0 and eff.sleep_interval == 0 and eff.max_sleep_interval == 0
    assert eff.limit_rate_mb == 0 and eff.max_searches_per_hour >= 1_000_000
    # daily/run download limits and the backoff stay the user's values
    assert eff.max_downloads_per_run == 10 and eff.max_downloads_per_day == 25
    assert eff.backoff_initial_hours == 6.0
    assert s.search_results_for("youtube") == 200
    assert s.resolve_budget("youtube") == config.RESOLVE_ALL
    s.throttle.resolve_missing_per_search = 0  # 0 = off on every level
    assert s.resolve_budget("youtube") == 0


@pytest.mark.parametrize("pace", config.YOUTUBE_PACES)
def test_pace_only_touches_youtube(pace):
    s = _settings(pace)
    for p in ("soundcloud", "mixcloud", "hearthis"):
        assert s.throttle_for(p) is getattr(s, p)
        assert s.search_results_for(p) == 30 and s.resolve_budget(p) == 0


def test_pace_roundtrip_and_validation(tmp_path):
    s = _settings("unlimited")
    path = tmp_path / "config.yaml"
    config.save(s, path)
    assert config.load(path).throttle.pace == "unlimited"
    parsed, errors = config.parse_settings({**s.to_dict(), "throttle": {"pace": "turbo"}})
    assert "throttle.pace" in errors
    assert isinstance(config.defaults().throttle, YouTubeThrottleSettings)


class FakeTime:
    def __init__(self):
        self.now = datetime(2026, 12, 9, 12, 0, tzinfo=UTC)
        self.slept: list[float] = []

    def clock(self):
        return self.now

    def sleep(self, s):
        self.slept.append(s)
        self.now += timedelta(seconds=s)


def _throttle(db, settings, ft):
    return Throttle(
        db,
        lambda: settings.throttle_for("youtube"),
        platform_settings=config.platform_throttle_settings(lambda: settings),
        clock=ft.clock,
        sleep=ft.sleep,
        uniform=lambda a, b: b,
    )


def test_throttle_gentle_spacing_and_hourly_cap(db):
    s, ft = _settings("gentle"), FakeTime()
    th = _throttle(db, s, ft)
    for _ in range(20):
        th.before_request("search")
    assert ft.slept and all(x == pytest.approx(3.0) for x in ft.slept)
    with pytest.raises(LimitReached):
        th.before_request("search")


def test_throttle_more_spacing(db):
    s, ft = _settings("more"), FakeTime()
    th = _throttle(db, s, ft)
    for _ in range(60):
        th.before_request("search")
    assert all(x == pytest.approx(1.0) for x in ft.slept)
    with pytest.raises(LimitReached):
        th.before_request("search")
    th.mark_download_end()
    assert th.download_wait() == pytest.approx(30.0)  # max_sleep_interval of "more"


def test_throttle_unlimited_no_sleep_no_cap_but_backoff(db):
    s, ft = _settings("unlimited"), FakeTime()
    th = _throttle(db, s, ft)
    for _ in range(300):
        th.before_request("search")
        th.before_request("resolve")
    assert ft.slept == []
    th.mark_download_end()
    assert th.download_wait() == 0
    # 429 / bot check: immediate backoff even here
    assert th.handle_error("HTTP Error 429: Too Many Requests")
    with pytest.raises(BackoffActive):
        th.before_request("search")


def test_throttle_follows_a_pace_change_live_and_other_platforms_stay(db):
    s, ft = _settings("unlimited"), FakeTime()
    th = _throttle(db, s, ft)
    th.before_request("search")
    th.before_request("search")
    assert ft.slept == []
    sc = th.platform("soundcloud")
    sc.before_request("search")
    sc.before_request("search")
    assert ft.slept == [pytest.approx(3.0)]  # SoundCloud keeps its own spacing
    s.throttle.pace = "gentle"
    th.before_request("search")
    assert ft.slept[-1] == pytest.approx(3.0)


def test_pace_notice():
    assert config.pace_notice("gentle") is None
    assert config.pace_notice("more") and config.pace_notice("unlimited")


def test_detail_quota_frees_up_after_an_hour(db):
    """Review v0.12.0 detail quota m1: lookups older than one hour no longer count."""
    from datetime import UTC, datetime, timedelta

    s = _settings("gentle")
    s.throttle.max_details_per_hour = 2
    s.throttle.sleep_requests = 0
    now = [datetime(2026, 12, 9, 12, 0, tzinfo=UTC)]
    th = Throttle(db, lambda: s.throttle_for("youtube"), clock=lambda: now[0], sleep=lambda x: None)
    th.before_request("details")
    th.before_request("details")
    with pytest.raises(LimitReached):
        th.before_request("details")
    now[0] += timedelta(minutes=61)
    th.before_request("details")  # the hour has passed: free again
    assert th.max_details_per_hour == 2
