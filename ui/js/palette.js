/* =====================================================================
   palette.js – Befehlspalette (v0.15.0): Strg+K (Mac: Cmd+K) öffnet sie überall, auch in Eingabefeldern; sonst
   reagiert sie auf keine Taste. Sucht unscharf über Ansichten, Einstellungen (Tabs und Felder), Aktionen
   (Downloads starten, Watchlist prüfen, Analyse-Durchläufe, DJ-Export, Abgleich …), Mixe der Bibliothek, DJs,
   Festivals und Playlists (get_palette_index, lokal). Ohne Eingabe: zuletzt benutzte Einträge, dann Aktionen.
   ARIA: Eingabe = combobox (aria-activedescendant), Liste = listbox mit option-Einträgen; Pfeile/Bild/Enter/Escape.
   Rangfolge = HC.palette.rank (rein, testbar): Präfix > Wortanfang > Teilstring > Wortanfänge > unscharf
   (Buchstabenfolge), dazu ein kleiner Bonus je Gruppe und für zuletzt Benutztes. Sprachneutral: gesucht wird im
   übersetzten Text plus Schlüsselwörtern; Akzente/Gross-Klein zählen nicht.
   ===================================================================== */
(function () {
  'use strict';
  const HC = window.HC;
  const { $, util, ui } = HC;
  const { esc } = util;
  const t = (k, v) => HC.t(k, v);
  const I = HC.icons;
  const RECENT_KEY = 'hc.palette.recent';
  const RECENT_MAX = 8;
  const LIMIT = 60;
  const GROUPS = ['recent', 'action', 'view', 'setting', 'playlist', 'dj', 'festival', 'mix'];
  const WEIGHT = { action: 30, view: 26, setting: 12, playlist: 16, dj: 14, festival: 14, mix: 0 };

  /* ---------- Rangfolge (rein) ---------- */
  const fold = (s) => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const BOUNDARY = /[\s\-_.·|/()[\]:,&+]/;

  /** Trefferwert eines (gefalteten) Suchtexts in einem (gefalteten) Text; -1 = kein Treffer. */
  function score(q, text) {
    if (!q) return 0;
    if (!text) return -1;
    const i = text.indexOf(q);
    if (i === 0) return 1000 - Math.min(text.length, 200) * 0.2;
    if (i > 0) return (BOUNDARY.test(text[i - 1]) ? 820 : 600) - Math.min(i, 100) * 0.5;
    const words = text.split(BOUNDARY).filter(Boolean);
    const toks = q.split(' ').filter(Boolean);
    if (toks.length > 1 && toks.every((tk) => words.some((w) => w.startsWith(tk)))) return 520;
    /* unscharf: alle Zeichen in Reihenfolge; Lücken kosten, Wortanfänge und Folgen helfen */
    let pos = -1, gaps = 0, run = 0, best = 0, starts = 0;
    for (const ch of q.replace(/ /g, '')) {
      const j = text.indexOf(ch, pos + 1);
      if (j < 0) return -1;
      if (j === pos + 1) { run++; best = Math.max(best, run); } else { gaps += j - pos - 1; run = 1; }
      if (j === 0 || BOUNDARY.test(text[j - 1])) starts++;
      pos = j;
    }
    return Math.max(1, 300 - gaps * 4 + best * 6 + starts * 10);
  }

  /** items: [{id, group, label, keywords?}] -> sortierte Treffer [{item, score}] (höchstens limit). */
  function rank(query, items, recent, limit) {
    const q = fold(query);
    const rec = recent || [];
    const out = [];
    items.forEach((it, n) => {
      const lab = it._fl != null ? it._fl : (it._fl = fold(it.label));
      const kw = it._fk != null ? it._fk : (it._fk = fold(it.keywords || ''));
      let s = q ? Math.max(score(q, lab), score(q, kw) * 0.8) : 0;
      if (q && s < 0) return;
      const r = rec.indexOf(it.id);
      if (r >= 0) s += q ? 40 - r : 1000 - r;
      s += WEIGHT[it.group] || 0;
      out.push({ item: it, score: s, n });
    });
    out.sort((a, b) => b.score - a.score || GROUPS.indexOf(a.item.group) - GROUPS.indexOf(b.item.group) || a.item.label.localeCompare(b.item.label) || a.n - b.n);
    return out.slice(0, limit || LIMIT);
  }

  /** Treffer nach Gruppe bündeln (jede Überschrift genau einmal); Gruppen in der Reihenfolge ihres besten Treffers. */
  function grouped(list, groupOf) {
    const order = [], by = {};
    list.forEach((x) => { const g = groupOf(x); if (!by[g]) { by[g] = []; order.push(g); } by[g].push(x); });
    return order.flatMap((g) => by[g]);
  }

  /* ---------- Zuletzt benutzt ---------- */
  function recentIds() {
    try { const v = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); return Array.isArray(v) ? v.filter((x) => typeof x === 'string').slice(0, RECENT_MAX) : []; } catch (e) { return []; }
  }
  function remember(id) {
    const list = [id, ...recentIds().filter((x) => x !== id)].slice(0, RECENT_MAX);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(list)); } catch (e) { /* privat/voll: egal */ }
  }

  /* ---------- Einträge ---------- */
  const started = (label) => (r) => {
    if (!r) return;
    if (r.ok === false) ui.toast(r.error || t('err.generic'), 'err');
    else if (r.started === 0) ui.toast(t('toast.wl_none'), 'info');
    else if (r.running && r.started === false) ui.toast(t('cp.already_running', { what: label }), 'info');
    else ui.toast(t('cp.started', { what: label }), 'ok');
  };
  function actions() {
    const A = (id, icon, key, kw, run) => ({ id: 'a:' + id, group: 'action', icon, label: t(key), keywords: kw ? t(kw) : '', run });
    const call = (name, arg, labelKey) => () => HC.bridge.safe(name, arg).then(started(t(labelKey)));
    return [
      A('queue_start', I.play, 'cp.a.queue_start', 'cp.k.queue', () => HC.bridge.safe('set_queue_paused', false).then((r) => { if (r && r.ok !== false) ui.toast(t('cp.queue_started'), 'ok'); })),
      A('queue_pause', I.pause, 'cp.a.queue_pause', 'cp.k.queue', () => HC.bridge.safe('set_queue_paused', true).then((r) => { if (r && r.ok !== false) ui.toast(t('cp.queue_paused'), 'info'); })),
      A('watchlist', I.eye, 'cp.a.watchlist', 'cp.k.watchlist', () => HC.bridge.safe('check_sources').then(started(t('cp.a.watchlist')))),
      A('loudness', I.wave, 'cp.a.loudness', 'cp.k.analysis', call('analyse_library', { scope: 'new' }, 'cp.a.loudness')),
      A('tempo', I.wave, 'cp.a.tempo', 'cp.k.analysis', call('analyse_tempo_library', { scope: 'new' }, 'cp.a.tempo')),
      A('fingerprint', I.copy, 'cp.a.fingerprint', 'cp.k.analysis', call('fingerprint_library', { scope: 'new' }, 'cp.a.fingerprint')),
      A('tracklists', I.list, 'cp.a.tracklists', 'cp.k.analysis', call('build_tracklists', { scope: 'new' }, 'cp.a.tracklists')),
      A('festivals', I.flag, 'cp.a.festivals', 'cp.k.analysis', call('assign_festivals', { scope: 'library' }, 'cp.a.festivals')),
      A('dj_export', I.vinyl, 'cp.a.dj_export', 'cp.k.dj_export', () => HC.djexport.open()),
      A('sync', I.phone, 'cp.a.sync', 'cp.k.sync', () => HC.sync.open({})),
      A('import', I.layers, 'cp.a.import', 'cp.k.import', () => HC.app.go('library', 'import')),
      A('check', I.layers, 'cp.a.check', 'cp.k.import', () => HC.app.go('library', 'check')),
      A('backup', I.db, 'cp.a.backup', 'cp.k.backup', () => HC.bridge.safe('backup_db').then((r) => { if (r && r.ok) ui.toast(t('cp.backup_done', { path: r.path }), 'ok', 5000); else if (r) ui.toast(r.error || t('err.generic'), 'err'); })),
      A('update', I.refresh, 'cp.a.update', 'cp.k.update', () => { HC.app.go('settings', 'maintenance'); HC.updater.check(); }),
      A('setup', I.compass, 'cp.a.setup', 'cp.k.setup', () => HC.setup.open()),
      A('shortcuts', I.keyboard, 'cp.a.shortcuts', 'cp.k.shortcuts', shortcuts),
    ];
  }
  function views() {
    const V = (id, icon, key, view, arg) => ({ id: 'v:' + id, group: 'view', icon, label: t(key), keywords: view === 'library' && arg ? t('nav.library') : '', run: () => HC.app.go(view, arg) });
    return [
      V('discover', I.search, 'nav.discover', 'discover'), V('inbox', I.inbox, 'nav.inbox', 'inbox'), V('watchlist', I.eye, 'nav.watchlist', 'watchlist'),
      V('downloads', I.download, 'nav.downloads', 'downloads'), V('library', I.library, 'nav.library', 'library'), V('stats', I.chart, 'nav.stats', 'stats'),
      V('log', I.log, 'nav.log', 'log'), V('settings', I.gear, 'nav.settings', 'settings'),
      V('tracks', I.list, 'tracks.nav', 'library', 'tracks'), V('smart', I.playlist, 'smart.nav', 'library', 'playlists'),
      V('djs', I.dj, 'djs.nav', 'library', 'djs'), V('collector', I.flag, 'collector.nav', 'library', 'collector'), V('care', I.layers, 'care.nav', 'library', 'import'),
    ];
  }
  function settingsItems() {
    const idx = HC.views.settings && HC.views.settings.index ? HC.views.settings.index() : [];
    return idx.map((s) => ({
      id: s.key ? 's:' + s.key : 'st:' + s.tab,
      group: 'setting',
      icon: I.gear,
      label: s.label,
      hint: s.key ? t('tabs.' + s.tab) : t('nav.settings'),
      keywords: [t('nav.settings'), s.key ? t('tabs.' + s.tab) : '', s.help || ''].join(' '),
      run: () => { HC.app.go('settings', s.tab); if (s.key) requestAnimationFrame(() => HC.views.settings.focusField(s.key)); },
    }));
  }
  function libSearch(text) {
    HC.app.go('library');
    const q = $('#lib-q');
    if (q) { q.value = text; q.dispatchEvent(new Event('input', { bubbles: true })); }
  }
  function dataItems(d) {
    if (!d || !d.ok) return [];
    const out = [];
    (d.smart || []).forEach((p) => out.push({ id: 'sp:' + p.id, group: 'playlist', icon: I.playlist, label: p.name, hint: t('cp.g.smart'), run: () => HC.app.go('library', 'playlists') }));
    (d.playlists || []).forEach((p) => out.push({ id: 'pl:' + p.id, group: 'playlist', icon: I.playlist, label: p.name, hint: t('cp.dj_export_hint'), run: () => (p.spec ? HC.djexport.open({ sources: [{ spec: p.spec, label: p.name }] }) : HC.app.go('settings', 'storage')) }));
    (d.djs || []).forEach((a) => out.push({ id: 'dj:' + a.key, group: 'dj', icon: I.dj, label: a.name, hint: t('tracks.n_sets', { n: util.fmtNum(a.sets), count: a.sets }), run: () => HC.app.go('library', 'dj-' + encodeURIComponent(a.key)) }));
    (d.festivals || []).forEach((f) => out.push({ id: 'fe:' + f.id, group: 'festival', icon: I.flag, label: f.name, run: () => libSearch(f.name) }));
    (d.mixes || []).forEach((m) => out.push({ id: 'm:' + m.id, group: 'mix', icon: I.play, label: m.title, hint: [m.channel, m.year].filter(Boolean).join(' · '), keywords: `${m.channel} ${m.genre}`, run: () => HC.player.play({ id: m.id, title: m.title, artist: m.channel, genre: m.genre }) }));
    return out;
  }

  /* ---------- Tastenkürzel-Übersicht ---------- */
  function shortcuts() {
    const rows = [['Ctrl+K', 'cp.sc.palette'], ['Ctrl+1 … 8', 'cp.sc.views'], ['Ctrl+S', 'cp.sc.save'], ['/', 'cp.sc.search'], [t('cp.sc.space'), 'cp.sc.play'], ['← →', 'cp.sc.seek'], ['Esc', 'cp.sc.close']];
    ui.modal({
      title: t('cp.a.shortcuts'),
      kind: 'cp-keys',
      okLabel: t('dj.close'),
      body: `<table class="kv cp-keys-t"><tbody>${rows.map((r) => `<tr><th scope="row"><kbd>${esc(r[0])}</kbd></th><td>${esc(t(r[1]))}</td></tr>`).join('')}</tbody></table>`,
    });
  }

  /* ---------- Overlay ---------- */
  let box = null;
  let closeFn = null;
  async function open() {
    if (box) { $('#cp-input', box).focus(); return; }
    if (document.querySelector('.modal-back') || $('#fatal')) return; // über einem Dialog nicht
    HC.ui.closeMenu();
    const prev = document.activeElement;
    const recent = recentIds();
    let items = [...actions(), ...views(), ...settingsItems()];
    let shown = [];
    let active = 0;
    box = document.createElement('div');
    box.className = 'modal-back cp-back';
    box.innerHTML = `<div class="cp" role="dialog" aria-modal="true" aria-label="${esc(t('cp.title'))}">
      <div class="cp-in">${I.search}<input id="cp-input" class="input" type="text" role="combobox" aria-expanded="true" aria-controls="cp-list" aria-autocomplete="list" aria-haspopup="listbox"
        aria-label="${esc(t('cp.title'))}" aria-describedby="cp-help" placeholder="${esc(t('cp.placeholder'))}" spellcheck="false" autocomplete="off"><kbd class="cp-esc">Esc</kbd></div>
      <ul id="cp-list" class="cp-list" role="listbox" aria-label="${esc(t('cp.results'))}"></ul>
      <div class="cp-foot"><span id="cp-help">${esc(t('cp.help'))}</span><span class="cp-count" id="cp-count" role="status" aria-live="polite"></span></div></div>`;
    $('#overlays').appendChild(box);
    const input = $('#cp-input', box), list = $('#cp-list', box);
    const close = (restore) => {
      if (!box) return;
      box.remove();
      box = null;
      closeFn = null;
      document.removeEventListener('keydown', onKey, true);
      if (restore !== false && prev && prev.isConnected && prev.focus) prev.focus();
    };
    const setActive = (i, scroll) => {
      if (!shown.length) { input.removeAttribute('aria-activedescendant'); return; }
      active = (i + shown.length) % shown.length;
      list.querySelectorAll('[role=option]').forEach((o) => { const on = +o.dataset.i === active; o.setAttribute('aria-selected', on); o.classList.toggle('on', on); });
      input.setAttribute('aria-activedescendant', `cp-o-${active}`);
      const cur = $(`#cp-o-${active}`, list);
      if (cur && scroll !== false) cur.scrollIntoView({ block: 'nearest' });
    };
    const paint = () => {
      const q = input.value;
      const res = rank(q, items, recent);
      const gOf = (it) => (!q.trim() && recent.includes(it.id) ? 'recent' : it.group);
      shown = grouped(res.map((r) => r.item), gOf);
      let lastGroup = null;
      const html = [];
      shown.forEach((it, i) => {
        const g = gOf(it);
        if (g !== lastGroup) { html.push(`<li class="cp-group" role="presentation" aria-hidden="true">${esc(t('cp.g.' + g))}</li>`); lastGroup = g; }
        html.push(`<li class="cp-opt" role="option" id="cp-o-${i}" data-i="${i}" aria-selected="false">${it.icon || ''}<span class="cp-l">${esc(it.label)}</span>${it.hint ? `<small class="cp-h">${esc(it.hint)}</small>` : ''}<span class="cp-g sr-only">${esc(t('cp.g.' + it.group))}</span></li>`);
      });
      list.innerHTML = html.join('') || `<li class="cp-empty" role="presentation">${esc(t('cp.none'))}</li>`;
      $('#cp-count', box).textContent = q.trim() ? t('cp.count', { n: util.fmtNum(shown.length), count: shown.length }) : '';
      setActive(0);
    };
    const run = (i) => {
      const it = shown[i];
      if (!it) return;
      remember(it.id);
      close(false);
      try { it.run(); } catch (err) { console.error('[palette]', err); }
    };
    const onKey = (e) => {
      if (!box) return;
      const k = e.key;
      if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
      if (k === 'Tab') { e.preventDefault(); input.focus(); return; } // Fokus bleibt im Eingabefeld
      if (document.activeElement !== input) return;
      const step = { ArrowDown: 1, ArrowUp: -1, PageDown: 8, PageUp: -8 }[k];
      if (step) {
        e.preventDefault();
        if (Math.abs(step) > 1) setActive(Math.max(0, Math.min(shown.length - 1, active + step)));
        else setActive(active + step);
      } else if (k === 'Enter') { e.preventDefault(); e.stopPropagation(); run(active); }
    };
    document.addEventListener('keydown', onKey, true);
    closeFn = close;
    box.addEventListener('mousedown', (e) => { if (e.target === box) close(); });
    list.addEventListener('mousemove', (e) => { const o = e.target.closest('[role=option]'); if (o && +o.dataset.i !== active) setActive(+o.dataset.i, false); });
    list.addEventListener('mousedown', (e) => e.preventDefault()); // Fokus bleibt im Eingabefeld
    list.addEventListener('click', (e) => { const o = e.target.closest('[role=option]'); if (o) run(+o.dataset.i); });
    input.addEventListener('input', paint);
    paint();
    input.focus();
    /* Bibliothek nachladen (lokal); die Rangfolge läuft danach mit allem */
    const mine = box;
    const d = await HC.bridge.safe('get_palette_index');
    if (box !== mine) return; // inzwischen geschlossen oder neu geöffnet
    items = items.concat(dataItems(d));
    box.dataset.loaded = '1';
    paint();
  }

  /* Strg+K / Cmd+K: überall, auch in Eingabefeldern (einziges Kürzel der Palette); nochmals = schliessen. */
  document.addEventListener('keydown', (e) => {
    /* e.code: physische K-Taste, auch bei kyrillischer/indischer Tastaturbelegung (e.key = «л» usw.) */
    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || (e.code !== 'KeyK' && (e.key || '').toLowerCase() !== 'k')) return;
    e.preventDefault();
    if (closeFn) { closeFn(); return; }
    open();
  }, true);

  HC.palette = { open, close: () => closeFn && closeFn(), rank, grouped, fold, score, isOpen: () => !!box, shortcuts };
})();
