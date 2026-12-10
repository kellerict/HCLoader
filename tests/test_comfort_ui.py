# ruff: noqa: E501
"""v0.15.0 comfort features in a real browser against the mock backend (Playwright/Chromium,
skipped if unavailable): command palette (Ctrl+K also inside inputs, ARIA combobox/listbox,
ranking, keyboard-only use, recent items, other locales, reduced motion), the DJ export dialog
(formats, sources, preview, overwrite only after a second click, how-to after export) and the
setup assistant (first start, skip, finish with presets, the one-time hint for existing users).
Every wait is on explicit state (DOM, `HC.bridge.pending`), never on timing."""

from __future__ import annotations

import pytest

from tests.test_festivals_ui import (
    INDEX,
    browser,  # noqa: F401  (fixture)
    page,  # noqa: F401  (fixture)
)

SPY = """
window.__cx = [];
for (const name of ['preview_dj_export', 'export_dj', 'finish_setup', 'setup_hint_seen', 'set_queue_paused', 'get_palette_index']) {
  const orig = HC.mock.api[name];
  HC.mock.api[name] = (...args) => { window.__cx.push([name, ...JSON.parse(JSON.stringify(args))]); return orig(...args); };
}
true;
"""


def _calls(pg, name):
    return [c[1:] for c in pg.evaluate("window.__cx") if c[0] == name]


def _idle(pg):
    pg.wait_for_function("HC.bridge.pending === 0")


def _open_palette(pg):
    pg.keyboard.press("Control+k")
    pg.wait_for_selector(".cp-back[data-loaded='1'] #cp-input:focus")


def _active(pg):
    return pg.evaluate(
        "(() => { const id = document.querySelector('#cp-input').getAttribute('aria-activedescendant'); const o = id && document.getElementById(id); return o ? o.querySelector('.cp-l').textContent : null; })()"
    )


def _fresh(browser, query, viewport=(1440, 900)):  # noqa: F811
    ctx = browser.new_context(
        viewport={"width": viewport[0], "height": viewport[1]}, locale="en-US"
    )
    p = ctx.new_page()
    p.messages = []
    p.on("console", lambda m: p.messages.append((m.type, m.text)))
    p.on("pageerror", lambda exc: p.messages.append(("pageerror", str(exc))))
    p.goto(INDEX.as_uri() + "?mock=1&nosim=1" + query)
    p.wait_for_function("document.body.classList.contains('ready')")
    p.evaluate(SPY)
    return ctx, p


def _no_errors(p):
    bad = [m for m in p.messages if m[0] in ("error", "pageerror") or "[i18n] missing" in m[1]]
    assert bad == []


# =========================================================================== palette


def test_palette_ranking_is_pure_and_stable(page):  # noqa: F811
    page.evaluate(SPY)
    r = page.evaluate(
        """(() => {
      const items = [
        {id: 'a', group: 'mix', label: 'Defqon.1 2024 Closing'},
        {id: 'b', group: 'view', label: 'Downloads'},
        {id: 'c', group: 'action', label: 'Start download queue'},
        {id: 'd', group: 'setting', label: 'Max. downloads per day'},
        {id: 'e', group: 'mix', label: 'Dominator 2024 – Angerfist'},
        {id: 'f', group: 'dj', label: 'Angerfist'},
        {id: 'g', group: 'mix', label: 'Résumé Mix'},
      ];
      const ids = (q, rec) => HC.palette.rank(q, items, rec || []).map((x) => x.item.id);
      return {
        down: ids('down'), dq: ids('dq1'), anger: ids('anger'), accent: ids('resume'),
        none: ids('zzzz'), empty: ids('', ['g']), recentBoost: ids('mix', ['g']),
        twice: JSON.stringify(ids('d')) === JSON.stringify(ids('d')),
        scores: [HC.palette.score('dl', 'downloads'), HC.palette.score('down', 'downloads'), HC.palette.score('load', 'downloads')],
      };
    })()"""
    )
    assert r["down"][:3] == ["b", "c", "d"]  # prefix beats word start beats later words
    assert r["dq"] == ["a"]  # fuzzy: d…q…1
    assert r["anger"][:2] == ["f", "e"]  # prefix (DJ) before a later word (mix)
    assert r["accent"] == ["g"]  # accents and case do not matter
    assert r["none"] == []
    assert r["empty"][0] == "g"  # empty query: recent first
    assert r["recentBoost"][0] == "g"
    assert r["twice"] is True
    dl, down, load = r["scores"]
    assert down > load > dl > 0


def test_palette_opens_with_ctrl_k_even_in_inputs_only(page):  # noqa: F811
    page.evaluate(SPY)
    page.click("#q")  # Discover search field
    page.keyboard.type("k")  # a plain key never opens it
    assert page.locator(".cp-back").count() == 0
    _open_palette(page)
    inp = page.locator("#cp-input")
    assert inp.get_attribute("role") == "combobox" and inp.get_attribute("aria-expanded") == "true"
    assert inp.get_attribute("aria-controls") == "cp-list"
    assert page.get_attribute("#cp-list", "role") == "listbox"
    opts = page.locator("#cp-list [role=option]")
    assert opts.count() > 10
    act = inp.get_attribute("aria-activedescendant")
    assert page.get_attribute(f"#{act}", "aria-selected") == "true"
    # keyboard: down moves the active option, Escape closes and gives focus back
    first = _active(page)
    page.keyboard.press("ArrowDown")
    assert _active(page) != first
    page.keyboard.press("Tab")  # focus stays in the combobox
    assert page.evaluate("document.activeElement.id") == "cp-input"
    page.keyboard.press("Escape")
    page.wait_for_selector(".cp-back", state="detached")
    assert page.evaluate("document.activeElement.id") == "q"
    # Ctrl+K toggles
    _open_palette(page)
    page.keyboard.press("Control+k")
    page.wait_for_selector(".cp-back", state="detached")


def test_palette_runs_view_setting_and_action(page):  # noqa: F811
    page.evaluate(SPY)
    _open_palette(page)
    page.keyboard.type("statist")
    page.wait_for_function("document.querySelector('#cp-count').textContent !== ''")
    assert _active(page) == "Statistics"
    page.keyboard.press("Enter")
    page.wait_for_function("location.hash.startsWith('#stats')")
    # a single settings field: opens its tab, focuses and highlights the field
    _open_palette(page)
    page.keyboard.type("csv separator")
    assert _active(page) == "CSV separator"
    page.keyboard.press("Enter")
    page.wait_for_selector('.field.hl[data-k="dj_export.csv_delimiter"]')
    assert page.evaluate("location.hash") == "#settings/storage"
    # an action
    _open_palette(page)
    page.keyboard.type("start download")
    assert _active(page) == "Start download queue"
    page.keyboard.press("Enter")
    page.wait_for_function("window.__cx.some((c) => c[0] === 'set_queue_paused')")
    assert _calls(page, "set_queue_paused") == [[False]]
    # recent items come first next time (empty query)
    _open_palette(page)
    assert page.locator("#cp-list .cp-group").first.inner_text().lower() == "recent"
    assert _active(page) == "Start download queue"
    page.keyboard.press("Escape")


def test_palette_finds_library_data(page):  # noqa: F811
    page.evaluate(SPY)
    _open_palette(page)
    page.keyboard.type("raw nation")
    assert _active(page).startswith("Raw Nation Podcast")
    groups = page.locator("#cp-list .cp-group").all_inner_texts()
    assert any(g.lower() == "mixes" for g in groups)
    page.keyboard.press("Enter")
    page.wait_for_selector("#player:not([hidden])")
    _open_palette(page)
    page.keyboard.type("Dominator")
    page.wait_for_function(
        "[...document.querySelectorAll('#cp-list .cp-group')].some((g) => /festivals/i.test(g.textContent))"
    )
    page.keyboard.press("Escape")


def test_palette_in_german_and_reduced_motion(browser):  # noqa: F811
    ctx, p = _fresh(browser, "&lang=de")
    try:
        p.emulate_media(reduced_motion="reduce")
        _open_palette(p)
        assert p.get_attribute("#cp-input", "placeholder").startswith("Ansichten")
        p.keyboard.type("einstell")
        assert _active(p) == "Einstellungen"
        anim = p.evaluate("getComputedStyle(document.querySelector('.cp')).animationName")
        assert anim == "none"
        p.keyboard.type("xqzj")
        p.wait_for_selector(".cp-empty")
        assert p.inner_text("#cp-count") == "0 Treffer"
        p.keyboard.press("Escape")
        _no_errors(p)
    finally:
        ctx.close()


def test_shortcut_overview(page):  # noqa: F811
    page.evaluate(SPY)
    _open_palette(page)
    page.keyboard.type("keyboard shortcuts")
    page.keyboard.press("Enter")
    page.wait_for_selector(".modal.cp-keys")
    assert "Ctrl+K" in page.inner_text(".cp-keys-t")
    page.keyboard.press("Escape")
    page.wait_for_selector(".modal.cp-keys", state="detached")


# =========================================================================== DJ export


def _dj(pg):
    pg.click('.nav-item[data-view="library"]')
    pg.wait_for_selector("#lib-body tr[data-id]")
    pg.evaluate(SPY)
    pg.click("#lib-dj")
    pg.wait_for_selector(".dx-modal #dx-plan .sy-sum")
    _idle(pg)


def test_dj_export_dialog_formats_preview_and_overwrite(page):  # noqa: F811
    _dj(page)
    # opened from the library: the current view is preselected, rekordbox is the default
    assert page.get_attribute('#dx-fmt [data-f="rekordbox"]', "aria-checked") == "true"
    assert page.evaluate("document.activeElement.dataset.f") == "rekordbox"
    assert page.is_visible("#dx-name-f") and page.is_visible("#dx-mem")
    plan = page.inner_text("#dx-plan")
    assert "tracks" in plan and "with cue points" in plan
    # keyboard: arrow keys switch the format (radiogroup)
    page.keyboard.press("ArrowRight")
    page.wait_for_function(
        "document.querySelector('#dx-fmt [data-f=serato]').getAttribute('aria-checked') === 'true'"
    )
    assert page.evaluate("document.activeElement.dataset.f") == "serato"
    assert page.is_hidden("#dx-name-f") and page.input_value("#dx-folder").endswith("Subcrates")
    _idle(page)
    page.wait_for_function("document.querySelector('#dx-plan').textContent.includes('.crate')")
    # sources: add a genre -> preview follows
    n = len(_calls(page, "preview_dj_export"))
    page.locator(
        '.dx-modal .sy-group[aria-label="Genres"] .sy-src', has_text="Hardcore"
    ).first.locator("input").check()
    page.wait_for_function(
        "n => window.__cx.filter((c) => c[0] === 'preview_dj_export').length > n && HC.bridge.pending === 0",
        arg=n,
    )
    last = _calls(page, "preview_dj_export")[-1][0]
    assert last["format"] == "serato" and {"kind": "genre", "genre": "Hardcore"} in [
        s["spec"] for s in last["sources"]
    ]
    # export -> how-to; a second export asks before replacing
    page.click(".dx-modal [data-act=ok]")
    page.wait_for_selector(".dx-modal #dx-msg .notice.ok")
    assert "Serato" in page.inner_text("#dx-msg")
    assert page.inner_text(".dx-modal [data-act=ok]") == "Close"
    page.locator(
        '.dx-modal .sy-group[aria-label="Genres"] .sy-src', has_text="Hardcore"
    ).first.locator("input").uncheck()
    _idle(page)
    page.locator(
        '.dx-modal .sy-group[aria-label="Genres"] .sy-src', has_text="Hardcore"
    ).first.locator("input").check()
    page.wait_for_function(
        "document.querySelector('.dx-modal [data-act=ok]').textContent === 'Export'"
    )
    _idle(page)
    page.click(".dx-modal [data-act=ok]")
    page.wait_for_selector(".dx-modal [data-act=ok].danger")
    assert page.inner_text(".dx-modal [data-act=ok]") == "Replace"
    assert "already exist" in page.inner_text("#dx-msg")
    page.click(".dx-modal [data-act=ok]")
    page.wait_for_selector(".dx-modal #dx-msg .notice.ok")
    exports = _calls(page, "export_dj")
    assert [e[0].get("overwrite") for e in exports] == [False, False, True]
    page.keyboard.press("Escape")
    page.wait_for_selector(".dx-modal", state="detached")


def test_dj_export_csv_options_and_need_source(page):  # noqa: F811
    _dj(page)
    page.click('#dx-fmt [data-f="csv"]')
    page.wait_for_selector("#dx-delim")
    page.click('#dx-delim [data-v="semicolon"]')
    _idle(page)
    assert _calls(page, "preview_dj_export")[-1][0]["csv_delimiter"] == "semicolon"
    for box in page.locator(".dx-modal .sy-src input:checked").all():
        box.uncheck()
    page.wait_for_function(
        "document.querySelector('#dx-plan').textContent.includes('at least one')"
    )
    page.keyboard.press("Escape")


def test_dj_export_from_smart_playlist_card(page):  # noqa: F811
    page.click('.nav-item[data-view="library"]')
    page.wait_for_selector("#lib-body tr[data-id]")
    page.evaluate(SPY)
    page.click("#lib-smart-btn")
    page.wait_for_selector(".sm-card [data-sm=dj-one]:not([disabled])")
    page.locator(".sm-card [data-sm=dj-one]:not([disabled])").first.click()
    page.wait_for_selector(".dx-modal #dx-plan .sy-sum")
    _idle(page)
    src = _calls(page, "preview_dj_export")[-1][0]["sources"]
    assert len(src) == 1 and src[0]["spec"]["kind"] == "smart"
    page.keyboard.press("Escape")


# =========================================================================== setup assistant


def test_setup_first_start_full_flow(browser):  # noqa: F811
    ctx, p = _fresh(browser, "&lang=en&setup=first&tools=missing")
    try:
        p.wait_for_selector(".su #su-lang")
        assert p.get_attribute(".su", "aria-modal") == "true"
        assert p.inner_text("#su-count") == "Step 1 of 7"
        p.click("#su-next")
        # tools: missing deno with the fix, «check again» finds it
        p.wait_for_selector(".su-tool.bad")
        assert "portable ZIP" in p.inner_text("#su-body")
        p.click("#su-recheck")
        _idle(p)
        p.click("#su-recheck")
        p.wait_for_function(
            "!document.querySelector('.su-tool.bad') && document.querySelector('#su-body .notice.ok')"
        )
        p.click("#su-next")
        p.wait_for_selector("#su-folder")
        p.fill("#su-folder", "relative")
        p.click("#su-import")
        p.click("#su-next")
        # pace: keyboard radio group
        p.wait_for_selector("#su-pace [aria-checked=true]")
        p.focus('#su-pace [data-v="gentle"]')
        p.keyboard.press("ArrowRight")
        assert p.get_attribute('#su-pace [data-v="more"]', "aria-checked") == "true"
        p.click("#su-next")
        p.wait_for_selector(".su-chip")
        p.click('.su-chip[data-g="Hardcore"]')
        p.click('.su-chip[data-f="qlimax"]')
        assert p.get_attribute('.su-chip[data-g="Hardcore"]', "aria-pressed") == "true"
        # the choice is visible at a glance: filled chip with a check mark, count per group
        assert (
            p.inner_text('[data-count="g"]') == "✓ 1" and p.inner_text('[data-count="f"]') == "✓ 1"
        )
        p.wait_for_function(  # filled chip with a check mark (after the short transition)
            "(() => { const on = document.querySelector('.su-chip[data-g=\"Hardcore\"]');"
            " const off = document.querySelector('.su-chip[aria-pressed=\"false\"]');"
            " return getComputedStyle(on, '::before').width === '12px'"
            " && getComputedStyle(on).backgroundColor !== getComputedStyle(off).backgroundColor; })()"
        )
        p.click('.su-chip[data-g="Hardcore"]')
        assert p.inner_text('[data-count="g"]') == ""
        p.click('.su-chip[data-g="Hardcore"]')
        p.click("#su-next")
        p.wait_for_selector("#su-sugg input")
        picked = p.locator("#su-sugg input:checked").count()
        assert picked == 3  # hardcore mix, frenchcore mix, Qlimax liveset
        p.locator("#su-sugg input").first.uncheck()
        p.click("#su-next")
        p.wait_for_selector("#su-an-tempo")
        p.click("#su-an-tempo")
        assert "Finish" in p.inner_text("#su-next")
        p.click("#su-next")
        # relative folder -> back to the folder step with the error
        p.wait_for_selector("#su-folder")
        p.wait_for_selector("#su-body .notice.warn")
        p.fill("#su-folder", "E:\\\\Mixes")
        for _ in range(4):
            p.click("#su-next")
        p.wait_for_selector("#su-an-tempo")
        p.click("#su-next")
        p.wait_for_selector(".su-back", state="detached")
        call = _calls(p, "finish_setup")[-1][0]
        assert call["choices"]["pace"] == "more" and call["choices"]["analysis"]["tempo"] is False
        assert len(call["presets"]) == 2
        p.wait_for_function("location.hash === '#library/import'")  # «I already have mixes»
        assert p.evaluate("HC.settings.values.throttle.pace") == "more"
        _no_errors(p)
    finally:
        ctx.close()


def test_setup_skip_with_escape_and_reopen_from_settings(browser):  # noqa: F811
    ctx, p = _fresh(browser, "&lang=en&setup=first")
    try:
        p.wait_for_selector(".su #su-lang")
        p.keyboard.press("Escape")
        p.wait_for_selector(".su-back", state="detached")
        p.wait_for_function("window.__cx.some((c) => c[0] === 'finish_setup')")
        assert _calls(p, "finish_setup") == [[{"skipped": True}]]
        p.click('.nav-item[data-view="settings"]')
        p.wait_for_selector("[data-custom=setupAssistant] [data-setup]")
        p.click("[data-custom=setupAssistant] [data-setup]")
        p.wait_for_selector(".su #su-lang")
        # language: the assistant switches at once, nothing else
        p.select_option("#su-lang", "de")
        p.wait_for_function("document.querySelector('#su-next').textContent.includes('Weiter')")
        assert p.inner_text('.nav-item[data-view="settings"]') == "Settings"
        p.click("#su-skip")
        p.wait_for_selector(".su-back", state="detached")
        assert p.evaluate("HC.i18n.lang") == "en"
        _no_errors(p)
    finally:
        ctx.close()


def test_setup_hint_for_existing_users_once(browser):  # noqa: F811
    ctx, p = _fresh(browser, "&lang=en&setup=hint")
    try:
        p.wait_for_selector("#su-hint")
        assert p.locator(".su-back").count() == 0  # never the assistant itself
        p.wait_for_function("window.__cx.some((c) => c[0] === 'setup_hint_seen')")
        p.click("#su-hint-x")
        p.wait_for_selector("#su-hint", state="detached")
        _no_errors(p)
    finally:
        ctx.close()


@pytest.mark.parametrize("query", ["&lang=en", "&lang=fi", "&lang=zh-CN"])
def test_no_assistant_by_default_and_palette_in_locales(browser, query):  # noqa: F811
    ctx, p = _fresh(browser, query)
    try:
        assert p.locator(".su-back, #su-hint").count() == 0
        _open_palette(p)
        assert p.locator("#cp-list [role=option]").count() > 10
        p.keyboard.press("Escape")
        _no_errors(p)
    finally:
        ctx.close()


# =========================================================================== review/QA v0.15.0


def test_palette_ctrl_k_on_non_latin_layout(page):  # noqa: F811
    """M1: on a Russian layout e.key is «л» - the physical K key (e.code) still opens it."""
    page.evaluate(SPY)
    page.click("#q")
    page.evaluate(
        "document.activeElement.dispatchEvent(new KeyboardEvent('keydown', {key: 'л', code: 'KeyL', ctrlKey: true, bubbles: true}))"
    )
    assert page.locator(".cp-back").count() == 0  # another key with Ctrl: nothing
    page.evaluate(
        "document.activeElement.dispatchEvent(new KeyboardEvent('keydown', {key: 'л', code: 'KeyK', ctrlKey: true, bubbles: true}))"
    )
    page.wait_for_selector(".cp-back #cp-input:focus")
    page.keyboard.press("Escape")
    page.wait_for_selector(".cp-back", state="detached")


def test_palette_groups_once_and_distinct_setting_labels(page):  # noqa: F811
    """Each group heading appears once (results bundled per group) and same-named settings
    fields (analyse after each download) carry their section."""
    page.evaluate(SPY)
    _open_palette(page)
    page.keyboard.type("an")
    page.wait_for_function("document.querySelector('#cp-count').textContent !== ''")
    groups = page.locator("#cp-list .cp-group").all_inner_texts()
    assert len(groups) == len(set(groups)) and len(groups) >= 3
    # the option order follows the headings: no group continues after another started
    seq = page.evaluate(
        "[...document.querySelectorAll('#cp-list li')].map((li) => li.classList.contains('cp-group') ? 'H' : 'o').join('')"
    )
    assert seq.startswith("H") and "HH" not in seq
    page.keyboard.press("Escape")
    rows = page.evaluate(
        "HC.views.settings.index().filter((s) => s.key).map((s) => [s.tab, s.label])"
    )
    assert len({tuple(r) for r in rows}) == len(rows)  # unique per tab (the tab is the hint)
    labels = [r[1] for r in rows]
    an = [x for x in labels if "Analyse after each download" in x]
    assert len(an) == 2 and an[0] != an[1]
    pure = page.evaluate(
        "HC.palette.grouped([{g:'a',i:1},{g:'b',i:2},{g:'a',i:3},{g:'c',i:4},{g:'b',i:5}], (x) => x.g).map((x) => x.i)"
    )
    assert pure == [1, 3, 2, 5, 4]


def test_dj_export_overwrite_confirm_resets_at_once_on_edit(page):  # noqa: F811
    """m2 + QA: «Replace» is clicked for real; an edit takes the confirmation back at once
    (not only after the 300 ms debounce), so a fast click cannot replace unseen files."""
    _dj(page)
    ok = ".dx-modal [data-act=ok]"

    def name(v):
        page.fill("#dx-name", v)
        page.wait_for_function(f"document.querySelector('{ok}').textContent === 'Export'")
        _idle(page)

    name("one")
    page.click(ok)
    page.wait_for_selector(".dx-modal #dx-msg .notice.ok")
    name("on")
    name("one")
    page.click(ok)  # same file again -> asks first
    page.wait_for_selector(".dx-modal [data-act=ok].danger")
    # edit + click in the same task: no debounce can have run in between
    page.evaluate(
        f"(() => {{ const i = document.querySelector('#dx-name'); i.value = 'two'; i.dispatchEvent(new Event('input', {{bubbles: true}})); document.querySelector('{ok}').click(); }})()"
    )
    page.wait_for_function("window.__cx.filter((c) => c[0] === 'export_dj').length === 3")
    _idle(page)  # export and the flushed preview both answered
    # new name: written without asking; the edit's preview must not clear the result afterwards
    page.wait_for_selector(".dx-modal #dx-msg .notice.ok")
    page.wait_for_function(
        "(() => { window.__t0 = window.__t0 || performance.now(); return performance.now() - window.__t0 > 400; })()"
    )
    _idle(page)
    assert page.locator(".dx-modal #dx-msg .notice.ok").count() == 1
    assert page.inner_text(ok) == "Close"
    calls = _calls(page, "export_dj")
    assert [c[0].get("overwrite") for c in calls] == [False, False, False]
    assert calls[-1][0]["name"] == "two"
    # the confirm click itself replaces
    name("one")
    page.click(ok)
    page.wait_for_selector(".dx-modal [data-act=ok].danger")
    page.click(ok)
    page.wait_for_selector(".dx-modal #dx-msg .notice.ok")
    last = _calls(page, "export_dj")[-1][0]
    assert last["overwrite"] is True and last["name"] == "one"
    page.keyboard.press("Escape")
    page.wait_for_selector(".dx-modal", state="detached")


def test_dj_export_serato_outside_subcrates_is_explained(page):  # noqa: F811
    """QA minor 2: crates go anywhere, but the dialog says Serato will not see them there."""
    _dj(page)
    page.click('#dx-fmt [data-f="serato"]')
    _idle(page)
    page.wait_for_function("document.querySelector('#dx-plan').textContent.includes('.crate')")
    assert "Subcrates folder" not in page.inner_text("#dx-plan")
    page.fill("#dx-folder", "D:\\\\Crates")
    page.wait_for_function("document.querySelector('#dx-plan').textContent.includes('not Serato')")
    page.keyboard.press("Escape")


def _through_setup(p):
    p.wait_for_selector(".su #su-lang")
    for _ in range(6):
        p.click("#su-next")
    p.wait_for_selector("#su-an-tempo")
    p.click("#su-next")
    p.wait_for_selector(".su-back", state="detached")


def test_setup_reopen_keeps_existing_settings(browser):  # noqa: F811
    """m1/m3: reopening and finishing without touching anything changes no setting (pace
    «unlimited» stays); Escape on a finished assistant only closes."""
    ctx, p = _fresh(browser, "&lang=en")
    try:
        p.evaluate(
            """(async () => {
          const v = JSON.parse(JSON.stringify(HC.settings.values));
          v.throttle.pace = 'unlimited'; v.tempo.analyse_after_download = false;
          const r = await HC.bridge.call('save_settings', v);
          HC.settings.values = r.values;
        })()"""
        )
        p.evaluate("HC.setup.open()")
        p.wait_for_selector(".su #su-lang")
        p.click("#su-next")
        p.click("#su-next")
        p.click("#su-next")
        p.wait_for_selector("#su-pace")
        assert p.locator("#su-pace [aria-checked=true]").count() == 0
        assert p.inner_text("#su-pace-desc").startswith("No consideration – ")
        for _ in range(3):
            p.click("#su-next")
        p.wait_for_selector("#su-an-tempo")
        p.click("#su-next")
        p.wait_for_selector(".su-back", state="detached")
        assert _calls(p, "finish_setup")[-1][0]["choices"] == {}
        vals = p.evaluate("HC.bridge.call('get_settings')")
        vals = vals.get("values", vals)
        assert (
            vals["throttle"]["pace"] == "unlimited"
            and vals["tempo"]["analyse_after_download"] is False
        )
        # done: reopening and Escape only closes, the status stays «done»
        n = len(_calls(p, "finish_setup"))
        p.evaluate("HC.setup.open()")
        p.wait_for_selector(".su #su-lang")
        p.keyboard.press("Escape")
        p.wait_for_selector(".su-back", state="detached")
        _idle(p)
        assert len(_calls(p, "finish_setup")) == n
        assert (
            p.evaluate(
                "HC.setup.changes({language: 'auto', target_dir: ' x ', pace: 'unlimited', analysis: {a: true}}, {language: 'auto', target_dir: 'x', pace: 'unlimited', analysis: {a: true}})"
            )
            == {}
        )
        _no_errors(p)
    finally:
        ctx.close()
