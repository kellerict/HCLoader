/* =====================================================================
   recognize.js – «Tracks im Mix erkennen» (v0.16.0, HC.recognize)
   Prüfdialog pro Mix: Vorschläge als Zeitbereiche «00:00–02:39 Artist – Titel» mit Quelle (eigene Tracks
   offline, Erkennungsdienst, vorhandene Trackliste, von Hand), Sicherheit, bearbeitbar, übernehmen/verwerfen.
   «Trackliste schreiben» schreibt CUE, ID3-Kapitel und die Trackliste (accept_recognition).
   Der Lauf ist ein Hintergrund-Job (recognise_mix / cancel_recognition, Event «recognition»); der Dialog zeigt
   Fortschritt und geschätzte Restzeit, darf geschlossen werden und holt beim Öffnen den Stand neu.
   Ruhiger v0.11-Look: keine Glitch-Effekte, Fortschritt ohne Animation bei reduzierten Effekten (CSS).
   Tastatur: alles sind Knöpfe/Felder; Esc schliesst, Tab bleibt im Dialog, Änderungen speichern beim Verlassen
   des Feldes (Enter = Feld verlassen). Titel/Artists sind fremde Daten: alles läuft durch esc().
   Vertrag: docs/bridge-api.md «Recognise tracks in a mix».
   ===================================================================== */
(function () {
  'use strict';
  const HC = window.HC;
  const { util, ui } = HC;
  const { esc } = util;
  const t = (k, v) => HC.t(k, v);
  const I = HC.icons;
  const SOURCES = ['own', 'service', 'tracklist', 'manual'];

  let cur = null; // {item, back, data, run, status, prev, onKey}

  const fail = (r) => { if (r && !r.ok) ui.toast(r.error || t('err.generic'), 'err'); };
  const range = (a, b) => `${util.fmtDur(a)}–${util.fmtDur(b)}`;
  const mins = (s) => (s < 90 ? t('rc.eta_s', { n: Math.max(5, Math.round(s / 5) * 5) }) : t('rc.eta_min', { n: Math.round(s / 60) }));
  /** «0:00», «12:30», «1:02:03» -> Sekunden; null = ungültig */
  function parseTime(text) {
    const m = /^\s*(?:(\d{1,2}):)?(\d{1,3}):(\d{2})\s*$/.exec(String(text || ''));
    if (!m) return null;
    const h = +(m[1] || 0), mm = +m[2], ss = +m[3];
    if (ss > 59 || (m[1] && mm > 59)) return null;
    return h * 3600 + mm * 60 + ss;
  }

  /* ---------- Status-Zeile (Lauf, Schätzung, Knöpfe) ---------- */
  function serviceReady() {
    const s = cur && cur.status && cur.status.service;
    return !!(s && s.name !== 'off' && s.consent && s.has_key);
  }
  function statusHtml() {
    const d = cur.data, run = cur.run;
    if (run) {
      const pct = run.total ? Math.min(100, Math.round(((run.done || 0) / run.total) * 100)) : 0;
      const what = run.step === 'index' ? t('rc.step_index', { done: util.fmtNum(run.done || 0), total: run.total ? util.fmtNum(run.total) : '…' })
        : run.step === 'service' ? t('rc.step_service', { done: util.fmtNum(run.done || 0), total: util.fmtNum(run.total || 0) })
          : run.step === 'scan' ? t('rc.step_scan', { done: util.fmtDur(run.done || 0), total: util.fmtDur(run.total || d.duration || 0) })
            : t(run.queued ? 'rc.queued' : 'rc.starting');
      const eta = run.eta_s != null ? ` · ${esc(t('rc.left', { time: mins(run.eta_s) }))}` : '';
      return `<div class="rc-prog" data-step="${esc(run.step || '')}"><div class="progress${run.total ? '' : ' indet'}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${esc(t('rc.title'))}"><div class="bar" style="width:${pct}%;--p:${pct}"></div></div>
        <span class="unit">${esc(what)}${eta}</span>
        <button type="button" class="btn sm ghost" data-rc="cancel">${I.pause}${esc(t('rc.pause'))}</button></div>`;
    }
    const est = d.estimate || {};
    const idx = (cur.status && cur.status.index) || {};
    const svc = serviceReady();
    const left = Math.max(0, (d.service.max_per_mix || 0) - (d.service.requests || 0));
    const svcBtn = svc && d.state === 'done'
      ? `<button type="button" class="btn sm ghost" data-rc="service" ${left ? '' : 'disabled'} title="${esc(t('rc.service_title', { n: left }))}">${I.radio}${esc(t('rc.service_btn', { n: left }))}</button>` : '';
    if (d.state === 'none') {
      const line = (idx.tracks ? t('rc.none', { n: util.fmtNum(idx.tracks), time: mins((est.offline_s || 45) + (est.index_s || 0)) }) : t('rc.none_empty'))
        + (est.index_pending ? ` ${t('rc.index_first', { n: util.fmtNum(est.index_pending), time: mins(est.index_s || 0) })}` : '');
      return `<span class="rc-line">${esc(line)}</span><span class="rc-acts">
        <button type="button" class="btn sm primary" data-rc="run">${I.wave}${esc(t('rc.run'))}</button>
        ${svc ? `<button type="button" class="btn sm ghost" data-rc="run-service" title="${esc(t('rc.with_service_title', { time: mins((est.offline_s || 45) + (est.service_s || 90)) }))}">${I.radio}${esc(t('rc.with_service'))}</button>` : ''}</span>`;
    }
    if (d.state === 'running') {
      return `<span class="rc-line">${esc(t('rc.paused', { done: util.fmtDur(d.scanned || 0), total: util.fmtDur(d.duration || 0) }))}</span>
        <span class="rc-acts"><button type="button" class="btn sm primary" data-rc="run">${I.resume}${esc(t('rc.resume'))}</button></span>`;
    }
    const open = d.segments.filter((s) => s.state === 'open').length;
    const err = d.state === 'error' && d.error ? ui.notice('warn', esc(d.error)) : '';
    const line = d.segments.length ? t('rc.done', { n: util.fmtNum(d.segments.length), open: util.fmtNum(open) }) : t('rc.done_none');
    return `${err}<span class="rc-line">${esc(line)}${d.accepted ? ` <span class="tag ok-tag mono">${I.check}${esc(t('rc.written'))}</span>` : ''}</span>
      <span class="rc-acts">${svcBtn}<button type="button" class="btn sm ghost" data-rc="rerun" title="${esc(t('rc.rerun_title'))}">${I.retry}${esc(t('rc.rerun'))}</button></span>`;
  }

  /* ---------- Liste ---------- */
  function rowHtml(s) {
    const src = SOURCES.includes(s.source) ? s.source : 'own';
    const pct = Math.round((s.confidence || 0) * 100);
    const conf = src === 'manual' ? '' : src === 'tracklist'
      ? `<span class="rc-conf none" title="${esc(t('rc.conf_tracklist'))}">–</span>`
      : `<span class="rc-conf" title="${esc(t('rc.conf_title', { n: pct }))}"><i style="--w:${pct}%"></i><b>${pct}%</b></span>`;
    const lbl = (k) => esc(t(k, { time: range(s.start, s.end) }));
    return `<li class="rc-row st-${esc(s.state)}" data-id="${s.id}">
      <button type="button" class="tk-time rc-time" data-rc="jump" data-at="${+s.start}" title="${esc(t('tracks.jump', { time: util.fmtDur(s.start) }))}">${I.play}<span>${esc(range(s.start, s.end))}</span></button>
      <span class="rc-names">
        <input class="input rc-in" data-f="artist" value="${esc(s.artist)}" placeholder="${esc(t('rc.artist'))}" aria-label="${lbl('rc.artist_at')}" maxlength="200" spellcheck="false" autocomplete="off">
        <input class="input rc-in" data-f="title" value="${esc(s.title)}" placeholder="${esc(t('rc.title_ph'))}" aria-label="${lbl('rc.title_at')}" maxlength="300" spellcheck="false" autocomplete="off">
      </span>
      <span class="rc-meta"><span class="rc-src src-${src}">${esc(t('rc.src_' + src))}</span>${conf}
        ${s.in_tracklist ? `<span class="rc-tl" title="${esc(t('rc.in_tracklist'))}">${I.list}</span>` : ''}
        ${s.edited && src !== 'manual' ? `<span class="rc-ed" title="${esc(t('rc.edited'))}">${I.edit}</span>` : ''}
      </span>
      <span class="rc-acts-row">
        <button type="button" class="iconbtn rc-ok" data-rc="accept" aria-pressed="${s.state === 'accepted'}" title="${lbl('rc.accept_at')}" aria-label="${lbl('rc.accept_at')}">${I.check}</button>
        <button type="button" class="iconbtn rc-no" data-rc="reject" aria-pressed="${s.state === 'rejected'}" title="${lbl('rc.reject_at')}" aria-label="${lbl('rc.reject_at')}">${I.x}</button>
      </span></li>`;
  }
  function gapHtml(a, b) {
    return `<li class="rc-gap" data-a="${a}" data-b="${b}"><span class="rc-gap-t">${esc(t('rc.gap', { time: range(a, b) }))}</span>
      <button type="button" class="linkbtn" data-rc="add" aria-label="${esc(t('rc.add_at', { time: range(a, b) }))}">${esc(t('rc.add'))}</button></li>`;
  }
  function listHtml() {
    const d = cur.data;
    if (!d.segments.length) {
      if (cur.run) return `<div class="empty rc-empty">${I.wave}<h4>${esc(t('rc.running_title'))}</h4><p>${esc(t('rc.running_text'))}</p></div>`;
      if (d.state === 'none') return `<div class="empty rc-empty">${I.wave}<h4>${esc(t('rc.empty_title'))}</h4><p>${esc(t('rc.empty_text'))}</p></div>`;
      return `<div class="empty rc-empty">${I.wave}<h4>${esc(t('rc.nothing_title'))}</h4><p>${esc(t('rc.nothing_text'))}</p></div>`;
    }
    const out = [];
    let pos = 0;
    d.segments.forEach((s) => {
      if (s.start - pos >= 40) out.push(gapHtml(pos, s.start));
      out.push(rowHtml(s));
      pos = Math.max(pos, s.end);
    });
    if (d.duration && d.duration - pos >= 40) out.push(gapHtml(pos, d.duration));
    return `<ol class="rc-list">${out.join('')}</ol>`;
  }
  function existingHtml() {
    const ex = cur.data.existing || {};
    if (!ex.count || ex.source === 'recognised') return '';
    return `<span>${esc(t('rc.existing', { n: util.fmtNum(ex.count), source: t(`tracks.source_${ex.source}`) }))}</span>`;
  }
  function footHtml() {
    const d = cur.data;
    const acc = d.segments.filter((s) => s.state === 'accepted').length, open = d.segments.filter((s) => s.state === 'open').length;
    /* Review v0.16.0 B1: «Trackliste schreiben» schreibt nur Übernommenes; «Alle übernehmen und schreiben»
       ist eine eigene, ausdrückliche Aktion. */
    return `${d.state !== 'none' || d.restore_pending ? `<button type="button" class="btn ghost danger rc-discard" data-rc="discard">${I.trash}${esc(t('rc.discard'))}</button>` : ''}
      <span class="grow"></span>
      <button type="button" class="btn ghost" data-rc="close">${esc(t('tracks.close'))}</button>
      ${open ? `<button type="button" class="btn ghost" data-rc="write-all"${cur.run ? ' disabled' : ''} title="${esc(t('rc.write_all_title'))}">${esc(t('rc.write_all', { n: util.fmtNum(acc + open) }))}</button>` : ''}
      <button type="button" class="btn primary" data-rc="write"${!cur.run && acc ? '' : ' disabled'} title="${esc(t('rc.write_title'))}">${I.check}${esc(t('rc.write', { n: util.fmtNum(acc) }))}</button>`;
  }

  function paint(keepFocus) {
    if (!cur || !cur.back.isConnected) return;
    const b = cur.back;
    const focus = keepFocus && document.activeElement && b.contains(document.activeElement) ? focusKey(document.activeElement) : null;
    b.querySelector('#rc-status').innerHTML = statusHtml();
    b.querySelector('#rc-existing').innerHTML = existingHtml();
    b.querySelector('#rc-body').innerHTML = listHtml();
    b.querySelector('#rc-foot').innerHTML = footHtml();
    if (focus) restoreFocus(focus);
  }
  function paintStatus() {
    if (!cur || !cur.back.isConnected) return;
    const box = cur.back.querySelector('#rc-status');
    const had = document.activeElement && box.contains(document.activeElement) ? document.activeElement.dataset.rc : null;
    box.innerHTML = statusHtml();
    if (had) { const n = box.querySelector(`[data-rc="${had}"]`) || box.querySelector('button'); if (n) n.focus(); }
  }
  /* Fokus über ein Neuzeichnen retten (Zeile + Feld/Knopf) */
  function focusKey(n) {
    const row = n.closest('[data-id]');
    return { id: row ? row.dataset.id : null, rc: n.dataset.rc || null, f: n.dataset.f || null };
  }
  function restoreFocus(k) {
    const b = cur.back;
    const row = k.id ? b.querySelector(`[data-id="${k.id}"]`) : b;
    const n = row && (k.f ? row.querySelector(`[data-f="${k.f}"]`) : k.rc ? row.querySelector(`[data-rc="${k.rc}"]`) : null);
    if (n) n.focus();
  }

  async function load() {
    const [d, s] = await Promise.all([HC.bridge.safe('get_recognition', cur.item.id), HC.bridge.safe('get_recognition_status')]);
    if (!cur || !d) return false;
    if (!d.ok) { fail(d); return false; }
    cur.data = d;
    if (s) cur.status = s;
    if (d.running) cur.run = Object.assign({}, cur.run || {}, d.running);
    else if (d.queued) cur.run = Object.assign({ queued: true }, cur.run || {});
    else cur.run = null;
    return true;
  }

  async function start(opts) {
    const r = await HC.bridge.safe('recognise_mix', cur.item.id, opts || {});
    if (!r || !r.ok) { fail(r); return; }
    cur.run = { step: null, queued: !r.started ? false : true };
    paint(true);
  }
  async function setState(row, state) {
    const id = +row.dataset.id;
    const s = cur.data.segments.find((x) => x.id === id);
    if (!s) return;
    const next = s.state === state ? 'open' : state;
    const r = await HC.bridge.safe('update_recognition_segment', cur.item.id, id, { state: next });
    if (!r || !r.ok) { fail(r); return; }
    Object.assign(s, r.segment);
    paint(true);
  }
  async function saveField(inp) {
    const row = inp.closest('[data-id]');
    if (!row) return;
    const id = +row.dataset.id, f = inp.dataset.f;
    const s = cur.data.segments.find((x) => x.id === id);
    if (!s || s[f] === inp.value.trim()) return;
    const r = await HC.bridge.safe('update_recognition_segment', cur.item.id, id, { [f]: inp.value });
    if (!r || !r.ok) { fail(r); inp.value = s[f]; return; }
    Object.assign(s, r.segment);
    paint(true);
  }
  function addForm(li) {
    const a = +li.dataset.a, b = +li.dataset.b;
    li.className = 'rc-gap rc-add';
    li.innerHTML = `<span class="rc-add-f">
      <input class="input mono rc-t" data-f="start" value="${esc(util.fmtDur(a))}" aria-label="${esc(t('rc.start'))}" spellcheck="false">
      <input class="input mono rc-t" data-f="end" value="${esc(util.fmtDur(b))}" aria-label="${esc(t('rc.end'))}" spellcheck="false">
      <input class="input" data-f="artist" placeholder="${esc(t('rc.artist'))}" aria-label="${esc(t('rc.artist'))}" maxlength="200" spellcheck="false">
      <input class="input" data-f="title" placeholder="${esc(t('rc.title_ph'))}" aria-label="${esc(t('rc.title_ph'))}" maxlength="300" spellcheck="false"></span>
      <button type="button" class="btn sm primary" data-rc="add-save">${esc(t('common.save'))}</button>
      <button type="button" class="btn sm ghost" data-rc="add-cancel">${esc(t('common.cancel'))}</button>`;
    li.querySelector('[data-f=artist]').focus();
  }
  async function addSave(li) {
    const v = (f) => li.querySelector(`[data-f=${f}]`).value;
    const a = parseTime(v('start')), b = parseTime(v('end'));
    if (a == null || b == null || b <= a) { ui.toast(t('rc.bad_time'), 'warn'); li.querySelector('[data-f=start]').focus(); return; }
    const r = await HC.bridge.safe('add_recognition_segment', cur.item.id, { start: a, end: b, artist: v('artist'), title: v('title') });
    if (!r || !r.ok) { fail(r); return; }
    cur.data.segments.push(r.segment);
    cur.data.segments.sort((x, y) => x.start - y.start || x.id - y.id);
    paint();
    const n = cur.back.querySelector(`[data-id="${r.segment.id}"] [data-f=artist]`);
    if (n) n.focus();
  }
  /* Was überschrieben würde (CUE, ID3-Kapitel, Trackliste aus anderer Quelle), ausdrücklich bestätigen */
  function replaceHtml(c) {
    const li = [];
    if (c.cue) li.push(t('rc.replace_cue'));
    if (c.chapters) li.push(t('rc.replace_chapters', { n: util.fmtNum(c.chapters) }));
    if (c.tracklist) li.push(t('rc.replace_tracklist', { n: util.fmtNum(c.tracklist.count), source: t(`tracks.source_${c.tracklist.source}`) }));
    return `<p>${esc(t('rc.replace_text'))}</p><ul class="rc-replace">${li.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p class="muted">${esc(t('rc.replace_undo'))}</p>`;
  }
  async function write(all) {
    const btn = cur.back.querySelector(all ? '[data-rc=write-all]' : '[data-rc=write]');
    const opts = { accept_open: !!all };
    ui.busy(btn, true);
    let r = await HC.bridge.safe('accept_recognition', cur.item.id, opts);
    if (cur && r && !r.ok && r.confirm) {
      const ok = await ui.modal({ title: t('rc.replace_q'), body: replaceHtml(r.confirm), okLabel: t('rc.replace_ok'), danger: true });
      if (!cur) return;
      r = ok ? await HC.bridge.safe('accept_recognition', cur.item.id, Object.assign({ confirmed: true }, opts)) : null;
    }
    if (!cur) return;
    if (btn.isConnected) ui.busy(btn, false);
    if (!r) return;
    if (!r.ok) { fail(r); return; }
    ui.toast(t('rc.written_toast', { n: util.fmtNum(r.count) }), 'ok');
    await load();
    paint();
    const w = cur.back.querySelector('[data-rc=close]');
    if (w) w.focus();
  }
  async function discard() {
    const ok = await ui.confirm(t('rc.discard_q'), t('rc.discard_text'), { okLabel: t('rc.discard'), danger: true });
    if (!ok || !cur) return;
    const r = await HC.bridge.safe('discard_recognition', cur.item.id);
    if (!r || !r.ok) { fail(r); return; }
    cur.run = null;
    if (r.restored) ui.toast(t('rc.restored_toast'), 'info');
    /* Re-review: misslingt das Zurückholen, bleibt die Sicherung – deutlich melden. */
    if (r.restore_error) ui.toast(r.restore_error, 'err', 9000);
    await load();
    paint();
  }

  function onClick(e) {
    const b = e.target.closest('[data-rc]');
    if (!b || b.disabled) return;
    const act = b.dataset.rc;
    const row = b.closest('[data-id]');
    if (act === 'close') close();
    else if (act === 'run') start({});
    else if (act === 'run-service') start({ service: true });
    else if (act === 'service') start({ service: true });
    else if (act === 'rerun') start({ restart: true });
    else if (act === 'cancel') HC.bridge.safe('cancel_recognition', cur.item.id);
    else if (act === 'accept') setState(row, 'accepted');
    else if (act === 'reject') setState(row, 'rejected');
    else if (act === 'jump') HC.tracks.jump(cur.item, +b.dataset.at);
    else if (act === 'add') addForm(b.closest('li'));
    else if (act === 'add-save') addSave(b.closest('li'));
    else if (act === 'add-cancel') { paint(); }
    else if (act === 'write') write(false);
    else if (act === 'write-all') write(true);
    else if (act === 'discard') discard();
  }

  function close() {
    if (!cur) return;
    const c = cur;
    cur = null;
    document.removeEventListener('keydown', c.onKey, true);
    c.back.remove();
    if (c.prev && c.prev.focus && c.prev.isConnected) c.prev.focus();
  }

  async function open(item) {
    if (!item || item.id == null) return;
    ui.closeMenu();
    if (cur) close();
    const back = document.createElement('div');
    back.className = 'modal-back rc-back';
    back.innerHTML = `<div class="modal rc-panel" role="dialog" aria-modal="true" aria-labelledby="rc-h">
      <div class="tl-head"><div class="tl-head-t"><span class="tl-kicker">${I.wave}${esc(t('rc.title'))}</span>
        <h3 id="rc-h" title="${esc(item.title || '')}">${esc(item.title || '')}</h3>
        <div class="tl-meta"><span>${esc(item.artist || '')}</span><span id="rc-existing"></span></div></div>
        <button type="button" class="iconbtn" data-rc="close" title="${esc(t('tracks.close'))}" aria-label="${esc(t('tracks.close'))}">${I.x}</button></div>
      <div class="rc-status" id="rc-status" aria-live="polite"><span class="unit">${esc(t('common.loading'))}</span></div>
      <div class="tl-body rc-body" id="rc-body"></div>
      <div class="modal-foot rc-foot" id="rc-foot"></div></div>`;
    const prev = document.activeElement;
    const onKey = (e) => {
      if (!back.nextElementSibling && ui.trapFocus(back.querySelector('.modal'), e)) return;
      if (e.key === 'Escape' && !back.nextElementSibling) {
        e.stopPropagation();
        const add = e.target.closest && e.target.closest('.rc-add');
        if (add) { paint(); return; }
        close();
      } else if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('rc-in')) {
        e.preventDefault();
        e.target.blur();
      } else if (e.key === 'Enter' && e.target.closest && e.target.closest('.rc-add') && e.target.tagName === 'INPUT') {
        e.preventDefault();
        addSave(e.target.closest('li'));
      }
    };
    cur = { item, back, data: null, run: null, status: null, prev, onKey };
    back.addEventListener('mousedown', (e) => { if (e.target === back) close(); });
    back.addEventListener('click', onClick);
    back.addEventListener('focusout', (e) => { if (e.target.classList && e.target.classList.contains('rc-in')) saveField(e.target); });
    document.addEventListener('keydown', onKey, true);
    HC.$('#overlays').appendChild(back);
    back.querySelector('[data-rc=close]').focus();
    if (!(await load())) { if (cur && cur.back === back) close(); return; }
    paint();
    back.dataset.ready = '1';
    const first = back.querySelector('#rc-status button:not([disabled])') || back.querySelector('[data-rc=close]');
    if (first) first.focus();
  }

  /* ---------- Events ---------- */
  function init() {
    HC.bridge.on('recognition', async (d) => {
      if (!cur || !d || d.kind !== 'mix' || d.id !== cur.item.id) {
        /* Index-Läufe ändern die Zahl der eigenen Tracks in der Statuszeile */
        if (cur && d && d.kind === 'index' && d.phase === 'done' && cur.status) { cur.status.index = Object.assign({}, cur.status.index, { tracks: d.tracks }); paintStatus(); }
        return;
      }
      if (d.phase === 'queued') { cur.run = Object.assign({ queued: true }, cur.run || {}); paintStatus(); return; }
      if (d.phase === 'start' || d.phase === 'progress') {
        const fresh = !cur.run;
        cur.run = Object.assign({}, cur.run || {}, { queued: false, step: d.step || (cur.run && cur.run.step), done: d.done, total: d.total, eta_s: d.eta_s });
        if (fresh) paint(true); else paintStatus();
        return;
      }
      cur.run = null;
      if (d.phase === 'error') ui.toast(d.error || t('err.generic'), 'err', 6000);
      else if (d.service && d.service.ok === false && d.service.error) ui.toast(d.service.error, 'warn', 6000);
      else if (d.cancelled) ui.toast(t('rc.paused_toast'), 'info');
      if (await load()) paint(true);
      if (cur && cur.back.isConnected) cur.back.dataset.ready = '1';
    });
  }

  HC.recognize = { open, close, active: () => !!cur, parseTime };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
