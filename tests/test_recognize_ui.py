# ruff: noqa: E501
"""Track recognition UI (v0.16.0) in a real browser against the mock backend
(Playwright/Chromium, skipped if unavailable): review dialog from the library menu (proposals
with source/confidence, keyboard accept/reject/edit, add a track in a gap, write the
tracklist), a scan with progress/pause/resume, the settings tab (index status, service,
consent, API key never echoed) and XSS safety. Waits on explicit states (`data-ready`,
`HC.bridge.pending`), never on fixed timings."""

from __future__ import annotations

from test_festivals_ui import (
    browser,  # noqa: F401  (fixture)
    page,  # noqa: F401  (fixture)
)

MIX = "eEuph0ric26"  # pre-scanned in the mock
SPY = """
window.__rc = [];
for (const name of ['recognise_mix', 'cancel_recognition', 'update_recognition_segment', 'add_recognition_segment',
                    'accept_recognition', 'discard_recognition', 'build_recognition_index', 'set_recognition_key', 'forget_recognition_key']) {
  const orig = HC.mock.api[name];
  HC.mock.api[name] = (...args) => { window.__rc.push([name, ...args]); return orig(...args); };
}
true;
"""
IDLE = "HC.bridge.pending === 0"


def _calls(pg, name):
    return [c[1:] for c in pg.evaluate("window.__rc") if c[0] == name]


def _open(pg, vid=MIX):
    pg.click('.nav-item[data-view="library"]')
    pg.wait_for_selector(f'#lib-body tr[data-id="{vid}"]')
    pg.evaluate(SPY)
    pg.click(f'#lib-body tr[data-id="{vid}"] [data-act=more]')
    pg.click(".menu [data-k=recognise]")
    pg.wait_for_selector(".rc-back[data-ready='1']")
    pg.wait_for_function(IDLE)


def _settled(pg):
    pg.wait_for_function(IDLE)
    pg.wait_for_selector(".rc-back[data-ready='1']")


def test_review_dialog_keyboard_accept_reject_edit_write(page):  # noqa: F811
    _open(page)
    rows = page.locator(".rc-row")
    assert rows.count() == 6
    # sources and confidence are shown; the tracklist proposal has no meter
    assert page.locator(".rc-row .rc-src.src-own").count() == 4
    assert page.locator(".rc-row .rc-src.src-service").count() == 1
    assert page.locator(".rc-row .rc-src.src-tracklist").count() == 1
    assert page.locator(".rc-row .rc-conf.none").count() == 1
    assert "94%" in rows.first.inner_text()
    assert page.locator(".rc-row .rc-tl").count() == 1  # also in the existing tracklist
    # one gap without a hit between tracks (>= 40 s) offers «Add track»
    assert page.locator(".rc-gap [data-rc=add]").count() >= 1
    assert "1 open" not in page.inner_text("#rc-status")
    assert "6 proposals" in page.inner_text("#rc-status")

    # keyboard: focus «accept» of row 2 and press Enter / Space
    second = rows.nth(1)
    sid = second.get_attribute("data-id")
    second.locator("[data-rc=accept]").focus()
    page.keyboard.press("Enter")
    page.wait_for_function(
        f"document.querySelector('.rc-row[data-id=\"{sid}\"] [data-rc=accept]').getAttribute('aria-pressed') === 'true'"
    )
    # focus stays on the button after the repaint
    assert page.evaluate("document.activeElement.dataset.rc") == "accept"
    third = rows.nth(2)
    tid = third.get_attribute("data-id")
    third.locator("[data-rc=reject]").focus()
    page.keyboard.press("Space")
    page.wait_for_selector(f'.rc-row[data-id="{tid}"].st-rejected')
    assert _calls(page, "update_recognition_segment")[-1] == [MIX, int(tid), {"state": "rejected"}]

    # edit a title: Enter leaves the field and saves
    inp = page.locator(f'.rc-row[data-id="{tid}"] [data-f=title]')
    inp.fill("Imaginary (Edit)")
    inp.press("Enter")
    page.wait_for_function(IDLE)
    assert [MIX, int(tid), {"title": "Imaginary (Edit)"}] in _calls(
        page, "update_recognition_segment"
    )
    page.wait_for_selector(f'.rc-row[data-id="{tid}"] .rc-ed')

    # add a track by hand in the first gap; bad time first
    page.locator(".rc-gap [data-rc=add]").first.click()
    page.wait_for_selector(".rc-add [data-f=artist]:focus")
    page.fill(".rc-add [data-f=end]", "nonsense")
    page.fill(".rc-add [data-f=artist]", "Ran-D")
    page.fill(".rc-add [data-f=title]", "Zombie")
    page.click(".rc-add [data-rc=add-save]")
    page.wait_for_selector(".toast")
    assert _calls(page, "add_recognition_segment") == []
    page.fill(
        ".rc-add [data-f=end]", page.input_value(".rc-add [data-f=start]").replace(":", ":", 1)
    )
    start = page.input_value(".rc-add [data-f=start]")
    m, s = start.split(":")[-2:]
    page.fill(".rc-add [data-f=end]", f"{int(m) + 2}:{s}")
    page.press(".rc-add [data-f=title]", "Enter")
    page.wait_for_selector(".rc-row .rc-src.src-manual")
    assert page.locator(".rc-row").count() == 7
    assert page.evaluate("document.activeElement.dataset.f") == "artist"

    # «Write tracklist» writes only the accepted ones; the mix already has chapters, so the
    # dialog names what gets replaced and asks first (review v0.16.0 B1)
    btn = page.locator("[data-rc=write]")
    assert "Write tracklist (3)" in btn.inner_text()
    assert "Accept all and write (6)" in page.inner_text("[data-rc=write-all]")
    btn.click()
    page.wait_for_selector(".modal-back:last-child .rc-replace li")
    replaced = page.inner_text(".modal-back:last-child .modal")
    assert "CUE file" in replaced and "13 tracks (chapters)" in replaced
    page.click(".modal-back:last-child [data-act=ok]")
    page.wait_for_selector("#rc-status .ok-tag")
    _settled(page)
    assert _calls(page, "accept_recognition") == [
        [MIX, {"accept_open": False}],
        [MIX, {"confirmed": True, "accept_open": False}],
    ]
    assert page.locator(".rc-row.st-accepted").count() == 3
    assert page.locator(".rc-row.st-open").count() == 3  # open ones stay open
    # «Accept all and write» is its own explicit action; HCLoader's own files: no question
    page.click("[data-rc=write-all]")
    page.wait_for_function("document.querySelectorAll('.rc-row.st-accepted').length === 6")
    _settled(page)
    assert _calls(page, "accept_recognition")[-1] == [MIX, {"accept_open": True}]
    assert page.locator("[data-rc=write-all]").count() == 0
    assert "Write tracklist (6)" in page.inner_text("[data-rc=write]")
    # discard puts the previous tracklist back
    page.click("[data-rc=discard]")
    page.click(".modal-back:last-child .btn.danger")
    page.wait_for_selector("#rc-status [data-rc=run]")
    page.wait_for_function(
        "[...document.querySelectorAll('.toast')].some((t) => /are back/.test(t.textContent))"
    )
    assert "13 tracks (chapters)" in page.inner_text("#rc-existing")
    # Esc closes and focus returns
    page.keyboard.press("Escape")
    assert page.locator(".rc-panel").count() == 0


def test_scan_progress_pause_resume_and_discard(page):  # noqa: F811
    vid = "gGabbClassM"
    _open(page, vid)
    assert "Not scanned yet" in page.inner_text("#rc-status")
    assert page.locator(".rc-empty").count() == 1
    assert page.locator("[data-rc=run-service]").count() == 0  # service off by default
    page.evaluate("HC.mock.speed.factor = 1")  # slow enough to see the progress
    page.click("[data-rc=run]")
    page.wait_for_selector("#rc-status [data-rc=cancel]")
    page.wait_for_function(
        "/Scanning the mix|Updating the index/.test(document.querySelector('#rc-status').textContent)"
    )
    page.wait_for_function("/left/.test(document.querySelector('#rc-status').textContent)")
    assert page.locator("[data-rc=write]").is_disabled()
    # while running the list says so (not «Start the scan»)
    assert "Scanning" in page.inner_text(".rc-empty h4")
    # the bar follows the numbers without a transition lag
    assert page.evaluate(
        "getComputedStyle(document.querySelector('#rc-status .progress .bar')).transitionDuration"
    ) in ("0s", "0s, 0s")
    # ... and its visible length is the percentage (no inline width on top of the transform)
    page.wait_for_function(
        "+document.querySelector('#rc-status [role=progressbar]').getAttribute('aria-valuenow') > 20"
    )
    shown, want = page.evaluate(
        """() => {
          const p = document.querySelector('#rc-status [role=progressbar]');
          const b = p.querySelector('.bar'), pr = p.getBoundingClientRect();
          const br = b.getBoundingClientRect();
          return [(Math.min(br.right, pr.right) - pr.left) / pr.width * 100,
                  +p.getAttribute('aria-valuenow')];
        }"""
    )
    assert abs(shown - want) <= 2, (shown, want)
    # pause during the scan -> resumes later
    page.wait_for_function(
        "/Scanning the mix/.test(document.querySelector('#rc-status').textContent)"
    )
    page.evaluate("document.querySelector('.rc-back').dataset.ready = ''")
    page.click("#rc-status [data-rc=cancel]")
    _settled(page)
    page.wait_for_selector("#rc-status [data-rc=run]")
    assert "Paused at" in page.inner_text("#rc-status")
    assert _calls(page, "cancel_recognition") == [[vid]]
    # resume to the end
    page.evaluate(
        "HC.mock.speed.factor = 0.05; document.querySelector('.rc-back').dataset.ready = ''"
    )
    page.click("#rc-status [data-rc=run]")
    page.wait_for_selector("#rc-status [data-rc=rerun]")
    _settled(page)
    assert page.locator(".rc-row").count() >= 5
    assert "open" in page.inner_text("#rc-status")
    # discard asks first
    page.click("[data-rc=discard]")
    page.wait_for_selector(".modal-back:last-child .btn.danger")
    page.click(".modal-back:last-child .btn.danger")
    page.wait_for_selector("#rc-status [data-rc=run]")
    assert _calls(page, "discard_recognition") == [[vid]]
    assert page.locator(".rc-row").count() == 0


def test_settings_tab_index_service_consent_and_key(page):  # noqa: F811
    page.click('.nav-item[data-view="settings"]')
    page.evaluate(SPY)
    page.click('.stab[data-tab="recognition"]')
    page.wait_for_selector('[data-custom=recogStatus] [data-rcx="new"]')
    assert "184 own tracks in the index" in page.inner_text("[data-custom=recogStatus]")
    for k in (
        "include_library",
        "tracks_folder",
        "max_track_minutes",
        "pitch_range",
        "key_lock",
        "service",
        "service_consent",
        "service_max_per_mix",
        "service_max_per_hour",
        "snippet_seconds",
    ):
        assert page.locator(f'.field[data-k="recognition.{k}"]').count() == 1, k
    # service off: no key field, the limits are disabled
    assert page.locator("[data-custom=recogKey]").is_hidden()
    # index pass with progress
    page.click('[data-custom=recogStatus] [data-rcx="new"]')
    page.wait_for_selector('[data-custom=recogStatus] [data-rcx="new"]')
    page.wait_for_selector("[data-custom=recogStatus] .notice")
    page.wait_for_function(
        "/190 own tracks/.test(document.querySelector('[data-custom=recogStatus]').textContent)"
    )
    assert _calls(page, "build_recognition_index") == [[{"scope": "new"}]]

    # turn the service on: key field and consent hint appear
    page.click('.field[data-k="recognition.service"] [data-v="audd"]')
    page.wait_for_selector("[data-custom=recogKey] #rc-key")
    assert "Nothing is sent until you allow" in page.inner_text("[data-custom=recogKey]")
    assert "third-party" in page.inner_text('.field[data-k="recognition.service_consent"] .help')
    page.fill("#rc-key", "secret-key-123")
    page.press("#rc-key", "Enter")
    page.wait_for_selector("[data-custom=recogKey] [data-rckey=forget]")
    assert _calls(page, "set_recognition_key") == [["secret-key-123"]]
    # the stored key is never echoed back into the field
    assert page.input_value("#rc-key") == ""
    assert "secret-key-123" not in page.content()
    page.click("[data-custom=recogKey] [data-rckey=forget]")
    page.wait_for_function("!document.querySelector('[data-custom=recogKey] [data-rckey=forget]')")
    assert _calls(page, "forget_recognition_key") == [[]]


def test_service_button_needs_consent_and_key_and_xss_safe(page):  # noqa: F811
    page.evaluate(
        """HC.settings.values.recognition = Object.assign({}, HC.settings.values.recognition, {service: 'audd', service_consent: true});
        HC.mock.api.save_settings(HC.settings.values); HC.mock.api.set_recognition_key('k-1'); true;"""
    )
    page.wait_for_function(IDLE)
    _open(page)
    page.wait_for_selector("[data-rc=service]")
    assert "8 left" in page.inner_text("[data-rc=service]") or "7 left" in page.inner_text(
        "[data-rc=service]"
    )
    # foreign data is escaped
    page.evaluate("document.querySelector('.rc-back').dataset.ready = ''")
    page.evaluate(
        """(() => { const o = HC.mock.api.get_recognition; HC.mock.api.get_recognition = async (id) => {
          const r = await o(id); r.segments[0].artist = '<img src=x onerror="window.__xss=1">'; r.segments[0].title = '<script>window.__xss=2</script>'; return r; }; })()"""
    )
    page.keyboard.press("Escape")
    page.click(f'#lib-body tr[data-id="{MIX}"] [data-act=more]')
    page.click(".menu [data-k=recognise]")
    page.wait_for_selector(".rc-back[data-ready='1']")
    assert page.evaluate("window.__xss") is None
    assert page.locator(".rc-panel img").count() == 0
    assert page.input_value(".rc-row [data-f=artist] >> nth=0").startswith("<img")
