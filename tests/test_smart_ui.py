# ruff: noqa: E501
"""Smart playlists, BPM/key in the library and the device sync dialog (v0.14.0) in a real
browser against the mock backend (Playwright/Chromium, skipped if unavailable): smart list and
route, editor with live preview count, rules (add, change field, chips, remove), save and
delete, the BPM column and BPM/key filters, the sync dialog (plan, size limit, strategy,
deletion only after a second click, progress and result). Every wait is on explicit state,
never on timing."""

from __future__ import annotations

from test_festivals_ui import (
    browser,  # noqa: F401  (fixture)
    page,  # noqa: F401  (fixture)
)

SPY = """
window.__sm = [];
for (const name of ['preview_smart_playlist', 'save_smart_playlist', 'delete_smart_playlist', 'plan_sync', 'start_sync', 'cancel_sync', 'get_library']) {
  const orig = HC.mock.api[name];
  HC.mock.api[name] = (...args) => { window.__sm.push([name, ...JSON.parse(JSON.stringify(args))]); return orig(...args); };
}
true;
"""


def _calls(pg, name):
    return [c[1:] for c in pg.evaluate("window.__sm") if c[0] == name]


def _library(pg):
    pg.click('.nav-item[data-view="library"]')
    pg.wait_for_selector("#lib-body tr[data-id]")
    pg.evaluate(SPY)


def _smart(pg):
    _library(pg)
    pg.click("#lib-smart-btn")
    pg.wait_for_function(
        "location.hash === '#library/playlists' && document.querySelectorAll('.sm-card').length > 0"
    )


def _toast(pg, text):
    pg.wait_for_function(
        "t => [...document.querySelectorAll('.toast')].some((x) => x.textContent.includes(t))",
        arg=text,
    )


def _preview_settled(pg):
    """The preview box shows a count (b) or an error (.bad) for the latest request."""
    pg.wait_for_function(
        "HC.bridge.pending === 0 && document.querySelector('#sm-prev') && (document.querySelector('#sm-prev b') || document.querySelector('#sm-prev.bad'))"
    )


def test_library_bpm_column_and_filters(page):  # noqa: F811
    _library(page)
    heads = page.locator(".lib-table thead th").all_inner_texts()
    assert "BPM" in heads
    cells = page.locator("#lib-body td.c-bpm b").all_inner_texts()
    assert cells and all(140 <= int(c) <= 230 for c in cells)
    total = page.locator("#lib-body tr[data-id]").count()
    page.fill("#lib-bpm-min", "190")
    page.wait_for_function(
        "n => document.querySelectorAll('#lib-body tr[data-id]').length < n", arg=total
    )
    bpms = page.locator("#lib-body td.c-bpm b").all_inner_texts()
    assert bpms and all(int(b) >= 190 for b in bpms)
    # key filter lists keys with their Camelot code
    options = page.locator("#lib-key option").all_inner_texts()
    assert options[0] == "All keys" and any(" · " in o for o in options[1:])
    page.select_option("#lib-sort", "bpm_desc")
    page.wait_for_function(
        "() => { const v = [...document.querySelectorAll('#lib-body td.c-bpm b')].map((b) => +b.textContent);"
        " return v.length > 1 && v.every((x, i) => !i || v[i - 1] >= x); }"
    )


def test_smart_list_and_editor_preview(page):  # noqa: F811
    _smart(page)
    assert page.is_hidden("#lib-body")
    names = page.locator(".sm-card h3").all_inner_texts()
    assert "Uptempo 200+" in names
    # one-sided range reads naturally: «BPM ≥ 200», not «BPM between ≥ 200»
    chip = page.locator(".sm-card", has_text="Uptempo 200+").locator(".sm-chip").first.inner_text()
    assert chip.startswith("BPM") and "200" in chip and "between" not in chip.lower(), chip
    page.locator(".sm-card", has_text="Uptempo 200+").locator("[data-sm=edit]").click()
    page.wait_for_selector(".sm-modal #sm-rules .sm-rule")
    _preview_settled(page)
    first = page.inner_text("#sm-prev b")
    # widen the BPM range -> the live count follows (debounced preview, wait on state)
    n_before = len(_calls(page, "preview_smart_playlist"))
    page.fill('.sm-rule[data-i="0"] [data-v="0"]', "150")
    page.wait_for_function(
        "n => window.__sm.filter((c) => c[0] === 'preview_smart_playlist').length > n && HC.bridge.pending === 0",
        arg=n_before,
    )
    _preview_settled(page)
    assert page.inner_text("#sm-prev b") != first
    last = _calls(page, "preview_smart_playlist")[-1][0]
    assert last["rules"][0] == {"field": "bpm", "op": "between", "value": [150, None]}
    page.keyboard.press("Escape")
    page.wait_for_selector(".modal", state="detached")


def test_smart_create_rules_save_and_delete(page):  # noqa: F811
    _smart(page)
    before = page.locator(".sm-card").count()
    page.click(".sm-head [data-sm=new]")
    page.wait_for_selector(".sm-modal .sm-rule")
    page.fill("#sm-name", "Raw at night")
    # second rule: first unused field is «genre» -> chips
    page.click("#sm-add")
    page.wait_for_selector('.sm-rule[data-i="1"] [data-chip]')
    assert page.evaluate("document.activeElement.closest('.sm-rule').dataset.i") == "1"
    page.click('.sm-rule[data-i="1"] [data-chip="Hardcore"]')
    assert (
        page.get_attribute('.sm-rule[data-i="1"] [data-chip="Hardcore"]', "aria-pressed") == "true"
    )
    # change the field of the third rule to «Played» -> no value editor for is/is_not
    page.click("#sm-add")
    page.wait_for_selector('.sm-rule[data-i="2"]')
    page.select_option('.sm-rule[data-i="2"] [data-r="field"]', "played")
    page.wait_for_function(
        "document.querySelector('.sm-rule[data-i=\"2\"] [data-r=op]').value === 'is'"
    )
    assert page.inner_text('.sm-rule[data-i="2"] .sm-val') == ""
    page.click('.sm-rule[data-i="2"] [data-r="del"]')
    page.wait_for_function("document.querySelectorAll('.sm-rule').length === 2")
    page.click('#sm-match [data-m="any"]')
    assert page.get_attribute('#sm-match [data-m="any"]', "aria-checked") == "true"
    _preview_settled(page)
    page.click(".modal [data-act=ok]")
    page.wait_for_selector(".modal", state="detached")
    _toast(page, "«Raw at night» saved")
    page.wait_for_function(
        "n => document.querySelectorAll('.sm-card').length === n + 1", arg=before
    )
    saved = _calls(page, "save_smart_playlist")[-1][0]
    assert saved["name"] == "Raw at night" and saved["match"] == "any"
    assert saved["rules"][1] == {"field": "genre", "op": "in", "value": ["Hardcore"]}
    # duplicate names are refused inside the dialog
    page.click(".sm-head [data-sm=new]")
    page.wait_for_selector(".sm-modal .sm-rule")
    page.fill("#sm-name", "raw at night")
    page.click(".modal [data-act=ok]")
    page.wait_for_selector("#sm-msg .notice")
    page.keyboard.press("Escape")
    page.wait_for_selector(".modal", state="detached")
    # delete with confirmation
    card = page.locator(".sm-card", has_text="Raw at night")
    card.locator("[data-sm=delete]").click()
    page.wait_for_selector(".modal [data-act=ok]")
    page.click(".modal [data-act=ok]")
    _toast(page, "«Raw at night» deleted")
    page.wait_for_function("n => document.querySelectorAll('.sm-card').length === n", arg=before)


def test_smart_editor_invalid_rule_shows_error(page):  # noqa: F811
    _smart(page)
    page.click(".sm-head [data-sm=new]")
    page.wait_for_selector(".sm-modal .sm-rule")
    page.fill('.sm-rule[data-i="0"] [data-v="0"]', "")
    page.fill('.sm-rule[data-i="0"] [data-v="1"]', "")
    page.wait_for_selector("#sm-prev.bad")
    assert "incomplete" in page.inner_text("#sm-prev")
    page.keyboard.press("Escape")


def test_sync_dialog_plan_delete_confirmation_and_progress(page):  # noqa: F811
    page.clock.install()
    _smart(page)
    page.locator(".sm-card", has_text="Uptempo 200+").locator("[data-sm=sync-one]").click()
    page.wait_for_selector(".sy-modal #sy-sources")
    # preselected source = the smart playlist; no target yet -> hint, no plan call
    assert page.locator("#sy-sources input:checked").count() == 1
    page.wait_for_selector("#sy-plan .sy-hint")
    page.fill("#sy-target", "E:\\Music")
    page.clock.run_for(400)
    page.wait_for_selector("#sy-plan .sy-sum")
    plan = _calls(page, "plan_sync")[-1][0]
    assert plan["target"] == "E:\\Music" and plan["sources"] == [{"kind": "smart", "id": 1}]
    # the music folder itself is refused
    page.fill("#sy-target", "D:\\Musik\\HCLoader\\Phone")
    page.clock.run_for(400)
    page.wait_for_selector("#sy-plan .notice")
    page.fill("#sy-target", "E:\\Music")
    page.clock.run_for(400)
    page.wait_for_selector("#sy-plan .sy-sum")
    # strategy is a keyboard-reachable radio group
    page.click('#sy-strat [data-s="played"]')
    assert page.get_attribute('#sy-strat [data-s="played"]', "aria-checked") == "true"
    page.wait_for_function(
        "window.__sm.filter((c) => c[0] === 'plan_sync').pop()[1].strategy === 'played' && HC.bridge.pending === 0"
    )
    # first sync copies everything
    page.click(".modal [data-act=ok]")
    page.wait_for_selector("#sy-run:not([hidden]) .sy-prog")
    assert _calls(page, "start_sync")[-1][0]["target"] == "E:\\Music"
    page.clock.run_for(60000)
    page.wait_for_function(
        "(document.querySelector('#sy-run .notice') || {}).textContent?.includes('Sync done')"
    )
    assert page.inner_text(".modal [data-act=ok]") == "Close"
    page.click(".modal [data-act=cancel]")
    page.wait_for_selector(".modal", state="detached")
    # second run: another source + «remove deselected» -> deletion needs a second click
    page.click(".sm-head [data-sm=sync]")
    page.wait_for_selector(".sy-modal #sy-sources")
    page.wait_for_function("document.querySelector('#sy-target').value === 'E:\\\\Music'")
    page.uncheck('#sy-sources input[data-src=\'{"id":1,"kind":"smart"}\']')
    page.check('#sy-sources input[data-src=\'{"genre":"Hardcore","kind":"genre"}\']')
    page.click("#sy-remove")
    page.clock.run_for(400)
    page.wait_for_selector("#sy-plan .sy-line.del")
    page.click(".modal [data-act=ok]")
    page.wait_for_selector(".modal [data-act=ok].danger")
    assert "removed from the target" in page.inner_text("#sy-msg")
    n = len(_calls(page, "start_sync"))
    assert n == 1  # nothing started yet
    page.click(".modal [data-act=ok]")
    page.wait_for_function("window.__sm.filter((c) => c[0] === 'start_sync').length === 2")
    last = _calls(page, "start_sync")[-1][0]
    assert last["remove"] is True and last["delete_key"]  # the confirmed deletions travel along
    page.wait_for_selector("#sy-cancel")
    page.click("#sy-cancel")
    page.wait_for_function(
        "window.__sm.some((c) => c[0] === 'cancel_sync') && HC.bridge.pending === 0"
    )
    page.clock.run_for(2000)
    page.wait_for_function(
        "(document.querySelector('#sy-run .notice') || {}).textContent?.includes('Sync cancelled')"
    )
    _toast(page, "Sync cancelled")
