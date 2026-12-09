"""v0.12.0 in a real browser against the mock backend (Playwright/Chromium, skipped if
unavailable): the «N filtered out» list in Discover (every hidden hit with its reason, the
client reason function), the «duration unknown» hint, and the «YouTube pace» slider in
Settings › Throttling (red warning, confirm before «No consideration», badge in Discover).
Every wait is on explicit state, never on timing."""

from __future__ import annotations

from test_festivals_ui import (
    browser,  # noqa: F401  (fixture)
    page,  # noqa: F401  (fixture)
)

ROWS = "[...document.querySelectorAll('#hidden-box .hid-row')]"


def _discover(pg):
    pg.evaluate("HC.mock.speed.factor = 0.3; true")
    pg.click('.nav-item[data-view="discover"]')
    pg.wait_for_selector("#grid .card[data-id]")
    pg.wait_for_selector("#hid-toggle")


def _rows(pg):
    return pg.evaluate(
        f"Object.fromEntries({ROWS}.map((r) => [r.dataset.id, "
        "[r.dataset.code, r.querySelector('.why-tag').textContent]]))"
    )


def _hidden_number(pg):
    return pg.evaluate(
        "(() => { const all = HC.views && document.querySelectorAll('#grid .card[data-id]').length;"
        " const txt = document.getElementById('hid-toggle').textContent;"
        " return [all, parseInt(txt, 10)]; })()"
    )


def test_filtered_out_list_shows_every_hidden_hit_with_its_reason(page):  # noqa: F811
    _discover(page)
    assert page.is_hidden("#hidden-box")
    assert page.get_attribute("#hid-toggle", "aria-expanded") == "false"
    cards, hidden = _hidden_number(page)
    assert hidden > 0
    page.click("#hid-toggle")
    page.wait_for_selector("#hidden-box:not([hidden]) .hid-row")
    assert page.get_attribute("#hid-toggle", "aria-expanded") == "true"
    rows = _rows(page)
    assert len(rows) == hidden
    # visible + hidden = every search hit, and nothing shows up twice
    visible = page.evaluate(
        "[...document.querySelectorAll('#grid .card[data-id]')].map((c) => c.dataset.id)"
    )
    assert not set(visible) & set(rows) and len(visible) == cards
    # «Hardcore Tutorial …» has no include keyword (checked before the exclude list, as in
    # core/filters.reason_code)
    assert rows["pTut0rial10"] == ["no_include", "No include keyword"]
    assert rows["bAfterm0vie"] == ["too_short", "Too short (under 10 min)"]
    assert rows["eEuph0ric26"] == ["downloaded", "Already downloaded"]
    assert rows["tSp33dc0re9"] == ["ignored", "Ignored"]
    # summary per reason, in the shared order
    codes = page.evaluate(
        "[...document.querySelectorAll('#hidden-box .why-sum')].map((s) => s.dataset.code)"
    )
    order = page.evaluate("HC.util.REASONS")
    assert codes == [c for c in order if c in codes] and set(codes) == {c for c, _ in rows.values()}

    # loosening a filter moves the hit back into the grid and out of the list
    page.click("#f-hide")
    page.wait_for_function(f"!{ROWS}.some((r) => r.dataset.id === 'eEuph0ric26')")
    page.wait_for_selector('#grid .card[data-id="eEuph0ric26"]')
    assert "tSp33dc0re9" not in _rows(page)
    page.click("#f-hide")
    page.wait_for_function(f"{ROWS}.some((r) => r.dataset.id === 'eEuph0ric26')")

    # session genre chips are a reason of their own (client only)
    page.click('#genre-chips .chip[data-genre="Uptempo"]')
    page.wait_for_function(f"{ROWS}.some((r) => r.dataset.code === 'genre')")
    assert _rows(page)["dUpt3mp0T26"] == ["genre", "Genre not selected (Uptempo)"]
    page.click('#genre-chips .chip[data-genre="Uptempo"]')
    page.wait_for_function(f"!{ROWS}.some((r) => r.dataset.code === 'genre')")

    # close again
    page.click("#hidden-box [data-hid-close]")
    page.wait_for_selector("#hidden-box", state="hidden")
    assert page.get_attribute("#hid-toggle", "aria-expanded") == "false"


def test_unknown_duration_is_visible_with_a_hint(page):  # noqa: F811
    _discover(page)
    card = '#grid .card[data-id="mShuff1e12"]'
    page.wait_for_selector(card)
    assert page.inner_text(f"{card} .dur").strip() == "–"
    assert page.inner_text(f"{card} .cnote.nodur").strip() == "Duration unknown"
    # a raised minimum never hides it (unknown is not «too short»)
    page.fill("#f-min", "45")
    page.wait_for_function(
        "!document.querySelector('#grid .card[data-id=\"bAfterm0vie\"]')"
        " && !!document.querySelector('#grid .card[data-id=\"mShuff1e12\"]')"
    )


def test_client_reason_function_matches_backend_rules(page):  # noqa: F811
    r = page.evaluate(
        """(() => {
      const f = { min: 10, max: 60, period: 'all', year: 0, from: '', to: '',
                  inc: ['mix'], exc: ['tutorial'], hide: true, blacklist: true,
                  genres: new Set(['Hardcore']) };
      const ctx = { blocked: new Set(['UCbad']), hideDup: true };
      const base = { title: 'Hardcore Mix', duration: 3600, channel_id: 'UC1', status: 'new',
                     genre: 'Hardcore', upload_date: '2012-03-04' };
      const v = (o) => Object.assign({}, base, o);
      const c = (o) => { const x = HC.util.filterReason(v(o), f, ctx); return x ? x.code : null; };
      const p30 = Object.assign({}, f, { period: '30d' });
      return {
        ok: c({}), unknown: c({ duration: null }), live: c({ is_live: true }),
        short: c({ duration: 300 }), long: c({ duration: 9000 }),
        inc: c({ title: 'Hardcore Remix' }), exc: c({ title: 'Mix tutorial' }),
        chan: c({ channel_id: 'UCbad' }), done: c({ status: 'done' }),
        ign: c({ status: 'ignored' }), dup: c({ duplicate_of: { id: 'x' } }),
        genre: c({ genre: 'Uptempo' }), prev: c({ preview: true, duration: 30 }),
        sel: c({ preview: true, platform: 'mixcloud' }), geo: c({ geo_blocked: true }),
        period: HC.util.filterReason(v({}), p30, ctx).code,
        nodate: HC.util.filterReason(v({ upload_date: '' }), p30, ctx).code,
      };
    })()"""
    )
    assert r == {
        "ok": None,
        "unknown": None,
        "live": "live",
        "short": "too_short",
        "long": "too_long",
        "inc": "no_include",
        "exc": "exclude_keyword",
        "chan": "channel_blocked",
        "done": "downloaded",
        "ign": "ignored",
        "dup": "duplicate",
        "genre": "genre",
        "prev": "preview",
        "sel": "select_only",
        "geo": "geo",
        "period": "outside_period",
        "nodate": "date_unknown",
    }


def _throttle_tab(pg):
    pg.click('.nav-item[data-view="settings"]')
    pg.click('.stab[data-tab="throttle"]')
    pg.wait_for_selector('.field[data-k="throttle.pace"] .pace')


LEVEL = "document.querySelector('.field[data-k=\"throttle.pace\"] .pace').dataset.level"


def test_pace_slider_warning_confirm_and_badge(page):  # noqa: F811
    _throttle_tab(page)
    field = '.field[data-k="throttle.pace"]'
    assert page.evaluate(LEVEL) == "gentle"
    assert page.is_hidden(f"{field} .pace-warn")
    assert page.get_attribute(f"{field} .pace-steps button.on", "data-v") == "gentle"
    assert page.is_disabled('.field[data-k="throttle.resolve_missing_details"] [data-c]')

    # «More results & details»: no confirm
    page.click(f'{field} .pace-steps button[data-v="more"]')
    page.wait_for_function(f"{LEVEL} === 'more'")
    assert page.locator(".modal").count() == 0
    assert "100 results" in page.inner_text(f"{field} .pace-desc")
    assert page.is_hidden(f"{field} .pace-warn")
    assert page.is_enabled('.field[data-k="throttle.resolve_missing_details"] [data-c]')

    # «No consideration» via keyboard on the slider: confirm first, cancel keeps «more»
    page.focus(f"{field} .pace-range")
    page.keyboard.press("ArrowRight")
    page.wait_for_selector(".modal [data-act=ok]")
    assert "own risk" in page.inner_text(".modal").lower()
    page.click(".modal [data-act=cancel]")
    page.wait_for_selector(".modal", state="detached")
    assert page.evaluate(LEVEL) == "more"
    assert page.evaluate(f"document.querySelector('{field} .pace-range').value") == "1"
    assert page.is_hidden(f"{field} .pace-warn")

    # confirm: red warning visible, mentions that the 429 backoff stays
    page.click(f'{field} .pace-steps button[data-v="unlimited"]')
    page.wait_for_selector(".modal [data-act=ok]")
    page.click(".modal [data-act=ok]")
    page.wait_for_function(f"{LEVEL} === 'unlimited'")
    page.wait_for_selector(f"{field} .pace-warn .notice.error")
    warn = page.inner_text(f"{field} .pace-warn")
    assert "block your IP address" in warn and "429" in warn

    page.click("#btn-save")
    page.wait_for_function("HC.settings.values.throttle.pace === 'unlimited'")

    # Discover shows the badge and an unlimited hourly quota; the badge leads back here
    page.click('.nav-item[data-view="discover"]')
    page.wait_for_selector("#pace-badge.unlimited")
    assert "no consideration" in page.inner_text("#pace-badge").lower()
    assert "∞" in page.inner_text("#quota")
    page.click("#pace-badge")
    page.wait_for_selector('.stab.active[data-tab="throttle"]')

    # back to gentle: no confirm, badge gone
    page.click(f'{field} .pace-steps button[data-v="gentle"]')
    page.wait_for_function(f"{LEVEL} === 'gentle'")
    assert page.locator(".modal").count() == 0
    page.click("#btn-save")
    page.wait_for_function("HC.settings.values.throttle.pace === 'gentle'")
    page.click('.nav-item[data-view="discover"]')
    page.wait_for_selector("#quota b")
    assert page.locator("#pace-badge").count() == 0


def test_pace_more_resolves_the_unknown_duration_in_the_mock(page):  # noqa: F811
    _throttle_tab(page)
    page.click('.field[data-k="throttle.pace"] .pace-steps button[data-v="more"]')
    page.click("#btn-save")
    page.wait_for_function("HC.settings.values.throttle.pace === 'more'")
    _discover(page)
    page.wait_for_selector("#pace-badge.more")
    page.fill("#q", "melbourne shuffle")
    page.click("#btn-search")
    page.wait_for_function(
        "(() => { const c = document.querySelector('#grid .card[data-id=\"mShuff1e12\"] .dur');"
        " return c && c.textContent.trim() === '31:02'; })()"
    )
    assert page.locator('#grid .card[data-id="mShuff1e12"] .cnote.nodur').count() == 0
