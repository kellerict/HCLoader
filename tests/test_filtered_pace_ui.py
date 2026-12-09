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
    per = '.field[data-k="throttle.resolve_missing_per_search"] [data-c]'
    assert page.input_value(per) == "10" and page.is_enabled(per)

    # «More results & details»: no confirm
    page.click(f'{field} .pace-steps button[data-v="more"]')
    page.wait_for_function(f"{LEVEL} === 'more'")
    assert page.locator(".modal").count() == 0
    assert "100 results" in page.inner_text(f"{field} .pace-desc")
    assert page.is_hidden(f"{field} .pace-warn")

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


BAR = "#details-bar"
PENDING = ["mShuff1e12", "mShuffl3Vo2", "mShuffM1ni5", "mShuffl3Rw1", "mShuffl3Cl5"]
CARD_IDS = "[...document.querySelectorAll('#grid .card[data-id]')].map((c) => c.dataset.id)"


def _shuffle(pg, hold=None):
    _discover(pg)
    pg.wait_for_selector("#quota b")
    before = int(pg.inner_text("#quota b"))
    if hold is not None:
        pg.evaluate(f"HC.mock.demo.holdDetails({hold})")
    pg.fill("#q", "melbourne shuffle")
    pg.click("#btn-search")
    return before


def test_progressive_details_in_gentle(page):  # noqa: F811
    """v0.12.0: hits with a known duration at once, the unknown ones one by one afterwards."""
    before = _shuffle(page, hold=1)
    page.wait_for_selector(f"{BAR}.run:not([hidden])")
    page.wait_for_function(f"document.querySelector('{BAR} .dtxt').textContent.includes('2 of 5')")
    assert page.inner_text(f"{BAR} .dtxt").strip() == "Loading details … 2 of 5"
    assert page.get_attribute(BAR, "aria-live") == "polite"
    assert page.get_attribute(BAR, "role") == "status"
    assert page.locator(f"{BAR} .spinner").count() == 1
    assert page.locator(f"{BAR} .dsweep").count() == 1
    cards = page.evaluate(CARD_IDS)
    # the first one arrived with its length, the other four wait (neither card nor hidden row)
    assert "mShuff1e12" in cards and "kR4wPr3ss01" in cards
    assert page.inner_text('#grid .card[data-id="mShuff1e12"] .dur').strip() == "31:02"
    assert not set(PENDING[1:]) & set(cards)
    assert int(page.inner_text("#count b")) == len(cards)

    page.evaluate("HC.mock.demo.holdDetails(null)")
    page.wait_for_selector(BAR, state="hidden")
    cards = page.evaluate(CARD_IDS)
    assert {"mShuffl3Vo2", "mShuffl3Rw1", "mShuffl3Cl5"} <= set(cards)
    assert "mShuffM1ni5" not in cards
    assert int(page.inner_text("#count b")) == len(cards)
    page.click("#hid-toggle")
    page.wait_for_selector('#hidden-box .hid-row[data-id="mShuffM1ni5"][data-code="too_short"]')
    # detail lookups have their own hourly quota next to the searches (1 search, 5 details)
    page.wait_for_function(
        f"document.querySelector('#quota b').textContent.trim() === '{before + 1}'"
    )
    page.wait_for_function(
        "(document.querySelector('#quota-details') || {}).textContent"
        " === 'Details this hour: 5 / 30'"
    )


def test_new_search_and_leaving_the_view_cancel_details(page):  # noqa: F811
    _shuffle(page, hold=0)
    page.wait_for_selector(f"{BAR}.run:not([hidden])")
    assert "1 of 5" in page.inner_text(f"{BAR} .dtxt")
    # leaving Discover cancels: the waiting hits show up with «duration unknown»
    page.click('.nav-item[data-view="library"]')
    page.click('.nav-item[data-view="discover"]')
    page.wait_for_selector(BAR, state="hidden")
    page.wait_for_selector('#grid .card[data-id="mShuffl3Vo2"] .cnote.nodur')
    cards = page.evaluate(CARD_IDS)
    assert set(PENDING) <= set(cards)  # unknown passes the filter
    page.evaluate("HC.mock.demo.holdDetails(null)")
    # the cancelled job sends nothing more: the card keeps «duration unknown»
    page.fill("#q", "hardcore liveset")
    page.click("#btn-search")
    page.wait_for_function("!document.querySelector('#grid .card[data-id=\"mShuffl3Vo2\"]')")
    assert page.is_hidden(BAR)


def test_stopped_details_show_the_reason(page):  # noqa: F811
    _shuffle(page, hold=2)
    page.wait_for_function(
        f"document.querySelector('{BAR} .dtxt') && "
        f"document.querySelector('{BAR} .dtxt').textContent.includes('3 of 5')"
    )
    page.evaluate("HC.mock.demo.backoff(6); HC.mock.demo.holdDetails(null)")
    page.wait_for_selector(f"{BAR}.stopped")
    txt = page.inner_text(f"{BAR} .dtxt")
    assert "backoff active" in txt and "Not loaded: 3" in txt
    # the three that were not loaded show «duration unknown»
    for vid in PENDING[2:]:
        page.wait_for_selector(f'#grid .card[data-id="{vid}"] .cnote.nodur')
    page.click(f"{BAR} [data-details-close]")
    page.wait_for_selector(BAR, state="hidden")


def test_reduced_effects_show_a_static_marker(page):  # noqa: F811
    page.evaluate("document.body.classList.add('reduced')")
    _shuffle(page, hold=0)
    page.wait_for_selector(f"{BAR}.run:not([hidden])")
    anim = page.evaluate(
        f"""(() => {{ const b = document.querySelector('{BAR}');
        const sp = getComputedStyle(b.querySelector('.spinner'));
        const sw = getComputedStyle(b.querySelector('.dsweep'), '::after');
        return [sp.animationName, sw.animationName, b.textContent.trim()]; }})()"""
    )
    assert anim[0] == "none" and anim[1] == "none" and anim[2] == "Loading details … 1 of 5"
    page.evaluate("HC.mock.demo.holdDetails(null)")


def test_geo_hit_runs_the_duration_check_when_shown(page):  # noqa: F811
    """Review v0.12.0 m1: «hide» off shows geo-blocked hits, but too short is still too short."""
    r = page.evaluate(
        """(() => {
      const f = { min: 10, max: 60, period: 'all', year: 0, from: '', to: '', inc: [], exc: [],
                  hide: false, blacklist: false, genres: null };
      const c = (o) => { const x = HC.util.filterReason(Object.assign({ title: 'Mix',
        duration: 3600, status: 'new', upload_date: '2012-03-04' }, o), f, {});
        return x && x.code; };
      return [c({ geo_blocked: true, duration: 120 }), c({ geo_blocked: true }),
              c({ preview: true, duration: 30 })];
    })()"""
    )
    assert r == ["too_short", None, None]


def test_status_bar_tooltip_shows_infinity_for_unlimited(page):  # noqa: F811
    """Review v0.12.0 m4."""
    page.wait_for_function("HC.platform.anyOther()")
    assert "∞" not in page.get_attribute("#sb-backoff-it", "title")
    _throttle_tab(page)
    page.click('.field[data-k="throttle.pace"] .pace-steps button[data-v="unlimited"]')
    page.click(".modal [data-act=ok]")
    page.click("#btn-save")
    page.wait_for_function("HC.settings.values.throttle.pace === 'unlimited'")
    page.wait_for_function("(document.getElementById('sb-backoff-it').title || '').includes('∞')")
    page.wait_for_function(
        "(document.getElementById('sb-day-it').title || '').includes('/∞ detail lookups')"
    )


def test_detail_quota_setting_and_stop_reason(page):  # noqa: F811
    """Own hourly quota of detail lookups: Settings › Throttling, stop with a clear reason."""
    _throttle_tab(page)
    field = '.field[data-k="throttle.max_details_per_hour"] [data-c]'
    assert page.input_value(field) == "30"
    page.fill(field, "201")
    page.click("#btn-save")
    page.wait_for_selector('.field.has-error[data-k="throttle.max_details_per_hour"]')
    page.fill(field, "2")
    page.click("#btn-save")
    page.wait_for_function("HC.settings.values.throttle.max_details_per_hour === 2")
    _shuffle(page)
    page.wait_for_selector(f"{BAR}.stopped")
    txt = page.inner_text(f"{BAR} .dtxt")
    assert "hourly limit of detail lookups reached" in txt and "Not loaded: 3" in txt
    for vid in PENDING[2:]:
        page.wait_for_selector(f'#grid .card[data-id="{vid}"] .cnote.nodur')
    assert page.inner_text("#quota-details").strip() == "Details this hour: 2 / 2"
    # the status bar tooltip shows the detail quota too
    page.wait_for_function(
        "(document.getElementById('sb-day-it').title || '').includes('2/2 detail lookups')"
    )
