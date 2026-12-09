"""Import & library care (v0.13.0) in a real browser against the mock backend
(Playwright/Chromium, skipped if unavailable): import preview with categories and include
toggles, commit, the library check report with «fix all safe ones», the maintenance buttons
(backup, restore preview, diagnostics) and the diagnostics button on the error screen.

All waits are on explicit UI state (selectors, texts, bridge idle) - no fixed sleeps."""

import pytest

from tests.test_clean_ui import _open
from tests.test_clean_ui import browser as browser  # noqa: F401  (shared Playwright fixture)
from tests.test_i18n import UI_REF

CARE_METHODS = [
    "get_import_status",
    "start_import",
    "cancel_import",
    "get_import_preview",
    "commit_import",
    "discard_import",
    "start_library_check",
    "get_library_check",
    "cancel_library_check",
    "repair_library",
    "pick_backup_file",
    "create_backup",
    "inspect_backup",
    "restore_backup",
    "create_diagnostics",
]


@pytest.fixture
def page(browser):  # noqa: F811
    context, p = _open(browser)
    yield p
    bad = [m for m in p.messages if m[0] in ("error", "pageerror") or "[i18n] missing" in m[1]]
    context.close()
    assert bad == []


def _idle(page):
    page.wait_for_function("HC.bridge.pending === 0")


def _open_care(page, tab="import"):
    page.click('.nav-item[data-view="library"]')
    page.wait_for_selector("#lib-care-btn")
    page.click("#lib-care-btn")
    page.wait_for_selector("#care-t-import")
    if tab == "check":
        page.click("#care-t-check")
        page.wait_for_selector("#care-tags")
    else:
        page.wait_for_selector("#care-folder")
    _idle(page)


def test_mock_offers_all_care_methods(page):
    missing = page.evaluate(
        "(names) => names.filter((n) => typeof HC.mock.api[n] !== 'function')", CARE_METHODS
    )
    assert missing == []


def test_import_preview_categories_toggles_and_commit(page):
    _open_care(page)
    # scan needs a folder; the button follows the input
    page.fill("#care-folder", "")
    assert page.is_disabled("[data-c=scan]")
    page.fill("#care-folder", r"D:\Musik\Alte Sets")
    assert page.is_enabled("[data-c=scan]")
    page.click("[data-c=scan]")
    page.wait_for_selector(".care-prog")  # progress while reading
    page.wait_for_selector(".care-table tbody tr", timeout=15000)
    _idle(page)

    rows = page.locator(".care-table tbody tr")
    assert rows.count() == 11
    chips = {
        c.get_attribute("data-filter"): c.inner_text() for c in page.locator(".care-chip").all()
    }
    assert list(chips) == ["all", "new", "match", "duplicate", "unknown"]
    assert chips["all"].endswith("11")
    assert chips["new"].endswith("5") and chips["unknown"].endswith("1")
    # pre-selected: the four rows the backend marks include=true
    assert page.locator(".care-table tbody tr.on").count() == 5
    assert "5 files chosen" in page.inner_text(".care-count")

    # duplicates and unknown files are shown but can not be ticked
    page.click(".care-chip[data-filter=duplicate]")
    page.wait_for_selector(".care-chip[data-filter=duplicate][aria-pressed=true]")
    assert page.locator(".care-table tbody tr").count() == 2
    assert page.locator(".care-table tbody input[data-pick]:not([disabled])").count() == 0
    page.click(".care-chip[data-filter=unknown]")
    page.wait_for_selector(".care-chip[data-filter=unknown][aria-pressed=true]")
    assert "Not a readable audio file" in page.inner_text(".care-table")

    # v0.13.0: a file without platform id and without match is added as a local file
    page.click(".care-chip[data-filter=new]")
    page.wait_for_selector(".care-chip[data-filter=new][aria-pressed=true]")
    assert "added as a local file" in page.inner_text(".care-table")
    badge = page.evaluate("HC.ui.pbadge({platform: 'local'})")
    assert 'class="pbadge lc"' in badge and "Local file" in badge

    # per-row toggle on a medium match (title/artist/length) updates count and button
    page.click(".care-chip[data-filter=match]")
    page.wait_for_selector(".care-chip[data-filter=match][aria-pressed=true]")
    medium = page.locator(".care-table tbody tr", has=page.locator(".care-conf.medium"))
    assert medium.count() == 1
    medium.locator("input[data-pick]").check()
    page.wait_for_function("document.querySelector('.care-count').textContent.includes('6')")
    assert page.inner_text("[data-c=commit]").strip() == "Add 6 files"

    # search narrows the list
    page.click(".care-chip[data-filter=all]")
    page.fill("#care-q", "Sefa")
    page.wait_for_function("document.querySelectorAll('.care-table tbody tr').length === 1")

    # «move into music folder» stays off by default
    assert not page.is_checked("#care-move2")
    page.click("[data-c=commit]")
    page.wait_for_selector(".modal [data-act=ok]")
    assert "are not changed" in page.inner_text(".modal")
    page.click(".modal [data-act=ok]")
    page.wait_for_selector(".modal", state="detached")
    page.wait_for_function(
        "document.getElementById('toasts').textContent.includes('now in the library')",
        timeout=15000,
    )
    # back to the start card with the last import line
    page.wait_for_selector(".care-last", timeout=15000)
    assert "4 added, 2 relinked" in page.inner_text(".care-last")


def test_import_pause_and_discard(page):
    _open_care(page)
    page.fill("#care-folder", r"D:\Musik\Alte Sets")
    page.click("[data-c=scan]")
    page.wait_for_selector("[data-c=cancel-import]")
    page.click("[data-c=cancel-import]")
    page.wait_for_selector("[data-c=resume]", timeout=15000)
    assert "was paused" in page.inner_text(".care-start")
    page.click("[data-c=discard]")
    page.wait_for_selector("[data-c=resume]", state="detached")
    _idle(page)


def test_library_check_report_and_fix_safe(page):
    _open_care(page, "check")
    page.click("[data-c=check]")
    page.wait_for_selector(".care-sum", timeout=15000)
    _idle(page)
    sections = [s.get_attribute("data-kind") for s in page.locator(".care-sec").all()]
    assert sections == ["missing", "orphans", "tags", "archive_only", "archive_missing"]
    assert page.inner_text(".care-sec[data-kind=missing] .care-n") == "2"
    # destructive-ish actions need confirmation; cancelling changes nothing
    page.click(".care-sec[data-kind=missing] [data-act=forget] >> nth=0")
    page.wait_for_selector(".modal [data-act=cancel]")
    page.click(".modal [data-act=cancel]")
    page.wait_for_selector(".modal", state="detached")
    assert page.inner_text(".care-sec[data-kind=missing] .care-n") == "2"

    safe = page.locator("[data-c=safe]")
    assert "4" in safe.inner_text()
    safe.click()
    page.wait_for_selector(".modal [data-act=ok]")
    assert "Nothing is deleted" in page.inner_text(".modal")
    page.click(".modal [data-act=ok]")
    page.wait_for_selector(".modal", state="detached")
    page.wait_for_function(
        "document.getElementById('toasts').textContent.includes('problems fixed')",
        timeout=15000,
    )
    _idle(page)
    page.wait_for_selector("[data-c=safe][disabled]")
    assert page.inner_text(".care-sec[data-kind=missing] .care-n") == "1"
    # review v0.13.0 M1: the file without our id tag was left alone; re-tag it only after a
    # confirmation that lists what changes
    assert page.inner_text(".care-sec[data-kind=tags] .care-n") == "1"
    assert "not from HCLoader" in page.inner_text(".care-sec[data-kind=tags]")
    page.click(".care-sec[data-kind=tags] [data-act=retag]")
    page.wait_for_selector(".modal .care-changes")
    text = page.inner_text(".modal")
    assert "Warface @ Thunderdome 2019" in text and "renamed and moved" in text
    assert "Nothing is deleted" in text
    page.click(".modal [data-act=cancel]")
    page.wait_for_selector(".modal", state="detached")
    page.evaluate(
        "window.__repairs = []; const r = HC.mock.api.repair_library; "
        "HC.mock.api.repair_library = (o) => { window.__repairs.push(o); return r(o); }"
    )
    page.click(".care-sec[data-kind=tags] [data-act=retag]")
    page.click(".modal [data-act=ok]")
    page.wait_for_selector(".care-sec[data-kind=tags]", state="detached", timeout=15000)
    sent = [o for o in page.evaluate("window.__repairs") if o]  # skip argument-less calls
    assert sent and sent[0]["actions"][0]["confirmed"] is True


def test_fix_safe_confirm_mentions_renaming(page):
    _open_care(page, "check")
    page.click("[data-c=check]")
    page.wait_for_selector(".care-sum", timeout=15000)
    _idle(page)
    page.click("[data-c=safe]")
    page.wait_for_selector(".modal [data-act=ok]")
    assert "renamed or moved" in page.inner_text(".modal")
    page.click(".modal [data-act=cancel]")


def _tab_stays_inside(page, presses=12):
    for _ in range(presses):
        page.keyboard.press("Tab")
        assert page.evaluate("!!document.activeElement.closest('.modal')")
    for _ in range(presses):
        page.keyboard.press("Shift+Tab")
        assert page.evaluate("!!document.activeElement.closest('.modal')")


def test_dialogs_trap_the_focus(page):
    """QA v0.13.0: Tab/Shift+Tab never leave the restore dialog (nor the care confirmations)."""
    _open_maintenance(page)
    page.click("[data-bk=restore]")
    page.wait_for_selector(".modal .bk-preview", timeout=10000)
    _tab_stays_inside(page)
    # wraps: from the last button forward to the first, and back
    page.focus(".modal [data-act=ok]")
    page.keyboard.press("Tab")
    assert page.evaluate("document.activeElement.dataset.act") == "cancel"
    page.keyboard.press("Shift+Tab")
    assert page.evaluate("document.activeElement.dataset.act") == "ok"
    page.keyboard.press("Escape")
    page.wait_for_selector(".modal", state="detached")
    _open_care(page, "check")
    page.click("[data-c=check]")
    page.wait_for_selector(".care-sum", timeout=15000)
    _idle(page)
    page.click(".care-sec[data-kind=missing] [data-act=forget] >> nth=0")
    page.wait_for_selector(".modal [data-act=cancel]")
    _tab_stays_inside(page)
    page.keyboard.press("Escape")
    page.wait_for_selector(".modal", state="detached")


def test_care_tabs_keyboard(page):
    _open_care(page)
    page.focus("#care-t-import")
    page.keyboard.press("ArrowRight")
    page.wait_for_selector("#care-tags")
    page.wait_for_function("document.activeElement && document.activeElement.id === 'care-t-check'")
    page.click("[data-c=back]")
    page.wait_for_selector("#lib-care", state="hidden")


def _open_maintenance(page):
    page.click('.nav-item[data-view="settings"]')
    page.click(".stab[data-tab=maintenance]")
    page.wait_for_selector("[data-bk=create]")
    _idle(page)


def test_maintenance_backup_restore_and_diagnostics(page):
    _open_maintenance(page)
    for key in ("set.h.backup", "set.h.care", "set.h.diagnostics"):
        assert UI_REF[key] in page.inner_text("#v-settings")
    for name in ("import_fingerprint", "import_move", "backup_folder"):
        assert page.locator(f'.field[data-k="maintenance.{name}"]').count() == 1

    page.click("[data-bk=create]")
    page.wait_for_function("document.getElementById('toasts').textContent.includes('Backup saved')")

    page.click("[data-bk=restore]")
    page.wait_for_selector(".modal .bk-preview", timeout=10000)
    text = page.inner_text(".modal")
    assert "HCLoader-backup-20261201-210000.zip" in text
    assert "is updated to version" in text  # older schema gets migrated
    assert "saved as a backup first" in text
    page.click(".modal [data-act=ok]")
    page.wait_for_selector(".modal", state="detached")
    page.wait_for_function(
        "document.getElementById('toasts').textContent.includes('Backup restored')",
        timeout=10000,
    )

    page.click("[data-diag]")
    page.wait_for_function(
        "document.getElementById('toasts').textContent.includes('Diagnostics bundle saved')",
        timeout=10000,
    )

    page.click("[data-care=check]")
    page.wait_for_selector("#care-tags")


def test_error_screen_offers_diagnostics(browser):  # noqa: F811
    p = browser.new_page()
    errors = []
    p.on("pageerror", lambda exc: errors.append(str(exc)))
    p.clock.install()
    from tests.test_clean_ui import INDEX

    p.goto(INDEX.as_uri() + "?host=pywebview&lang=en")
    p.wait_for_function("window.HC && HC.bridge && HC.app")
    p.clock.run_for(31000)
    p.wait_for_selector("#fatal-diag", timeout=10000)
    assert p.is_hidden("#fatal-hint")
    p.click("#fatal-diag")
    p.wait_for_selector("#fatal-hint:not([hidden])")
    assert "--diagnostics" in p.inner_text("#fatal-hint")
    assert errors == []
    p.close()
