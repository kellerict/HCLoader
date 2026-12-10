/* =====================================================================
   views/smart.js – Intelligente Playlists (v0.14.0): Unteransicht der Bibliothek (HC.smart, #library/playlists)
   Liste der gespeicherten intelligenten Playlists (Name, Regeln in Kurzform, Anzahl + Dauer, aktuell bei jedem Öffnen),
   Aktionen: Bearbeiten, als M3U exportieren (HC.playlist.export({kind:"smart", id})), auf Handy/USB abgleichen
   (HC.sync.open), Löschen. Editor im Dialog: Name, «alle»/«eine» Regel muss passen, Regeln (Feld · Operator · Wert),
   Sortierung, Höchstzahl; die Vorschau zählt live (preview_smart_playlist, entprellt). Regeln sind sprachneutral
   ({field, op, value}); was sie bedeuten, steht in docs/bridge-api.md «BPM and key, smart playlists, device sync».
   ===================================================================== */
(function () {
  'use strict';
  const HC = window.HC;
  const { $, $$, util, fx, ui } = HC;
  const { esc } = util;
  const t = (k, v) => HC.t(k, v);
  const I = HC.icons;

  const FIELDS = {
    genre: ['in', 'not_in'], bpm: ['between'], key: ['in', 'not_in', 'compatible'], dj: ['in', 'not_in'],
    series: ['in', 'not_in', 'is', 'is_not'], year: ['between'], duration: ['between'], uploaded: ['within', 'not_within'],
    added: ['within', 'not_within'], played: ['is', 'is_not', 'within', 'not_within'], platform: ['in', 'not_in'], title: ['contains', 'not_contains'],
  };
  const SORTS = ['newest', 'oldest', 'title', 'bpm', 'bpm_desc', 'duration', 'played', 'upload'];
  const PLATFORMS = ['youtube', 'soundcloud', 'mixcloud', 'hearthis', 'local'];
  const KEYS = ['Ab', 'G#m', 'Eb', 'Ebm', 'Bb', 'Bbm', 'F', 'Fm', 'C', 'Cm', 'G', 'Gm', 'D', 'Dm', 'A', 'Am', 'E', 'Em', 'B', 'Bm', 'F#', 'F#m', 'C#', 'C#m'];

  let el = null;
  let hooks = {};
  let open = false;
  let list = null;
  let series = null; // get_series() für die Regel «Festival/Serie»
  let djNames = null;
  let seq = 0;

  const fail = (r) => { if (r && !r.ok) ui.toast(r.error || t('err.generic'), 'err'); };
  const hoursOf = (sec) => (sec >= 3600 ? `${util.fmtDec(sec / 3600, 1, true)} ${t('library.unit_h')}` : `${util.fmtNum(Math.round((sec || 0) / 60))} ${t('library.unit_min')}`);
  const nSets = (n) => t('tracks.n_sets', { n: util.fmtNum(n), count: n });

  /* ---------- Kurzform einer Regel («BPM 200–∞», «Genre: Hardcore, Uptempo») ---------- */
  function valueText(r) {
    const v = r.value;
    if (r.op === 'is' || r.op === 'is_not') return '';
    if (r.op === 'between') {
      const has = (x) => x != null && x !== '';
      const a = v && has(v[0]) ? v[0] : null, b = v && has(v[1]) ? v[1] : null;
      const unit = r.field === 'duration' ? ` ${t('library.unit_min')}` : '';
      return `${a != null && b != null ? `${a}–${b}` : a != null ? `≥ ${a}` : `≤ ${b}`}${unit}`;
    }
    if (r.op === 'within' || r.op === 'not_within') return t('smart.days', { n: util.fmtNum(+v || 0), count: +v || 0 });
    if (r.field === 'platform') return (v || []).map((p) => HC.platform.label(p)).join(', ');
    if (r.field === 'series') return (v || []).map((id) => { const s = (series || []).find((x) => x.id === +id); return s ? s.name : `#${id}`; }).join(', ');
    return Array.isArray(v) ? v.join(', ') : String(v == null ? '' : v);
  }
  /* einseitiger Bereich liest sich als «BPM ≥ 200» (ohne «zwischen») */
  const oneSided = (r) => r.op === 'between' && Array.isArray(r.value) && [0, 1].some((i) => r.value[i] == null || r.value[i] === '');
  const ruleText = (r) => (oneSided(r) ? `${t('smart.field.' + r.field)} ${valueText(r)}` : `${t('smart.field.' + r.field)} ${t('smart.op.' + r.op)} ${valueText(r)}`).trim();

  /* ---------- Gerüst + Liste ---------- */
  function shell() {
    el.innerHTML = `
      <div class="view-head co-head sm-head">
        <button type="button" class="iconbtn co-back" data-sm="back" title="${esc(t('djs.back_library'))}" aria-label="${esc(t('djs.back_library'))}">${I.left}</button>
        <h2 class="glitch" data-text="${esc(t('smart.title'))}">${esc(t('smart.title'))}</h2><span class="sub" id="sm-sub">${esc(t('smart.sub'))}</span>
        <div class="actions">
          <button type="button" class="btn ghost" data-sm="dj">${I.vinyl}${esc(t('dj.button'))}</button>
          <button type="button" class="btn ghost" data-sm="sync">${I.phone}${esc(t('sync.button_long'))}</button>
          <button type="button" class="btn primary" data-sm="new">${I.plus}${esc(t('smart.new'))}</button>
        </div></div>
      <div class="scroll" id="sm-scroll"><div id="sm-body"></div></div>`;
  }
  function card(p) {
    const rules = p.rules.length ? p.rules.map((r) => `<span class="sm-chip" title="${esc(ruleText(r))}">${esc(ruleText(r))}</span>`).join(p.match === 'any' ? `<span class="sm-or">${esc(t('smart.or'))}</span>` : '') : `<span class="sm-chip all">${esc(t('smart.no_rules'))}</span>`;
    return `<article class="sm-card" data-id="${p.id}">
      <div class="sm-c-head"><span class="sm-ic" aria-hidden="true">${I.playlist}</span><div class="sm-c-t"><h3 title="${esc(p.name)}">${esc(p.name)}</h3>
        <small class="mono">${esc(nSets(p.count || 0))} · ${esc(hoursOf(p.seconds || 0))}${p.max_items ? ` · ${esc(t('smart.max_n', { n: util.fmtNum(p.max_items) }))}` : ''} · ${esc(t('smart.sort.' + p.sort))}</small></div></div>
      <div class="sm-rules-sum">${rules}</div>
      <div class="sm-c-foot">
        <button type="button" class="btn sm ghost" data-sm="edit">${I.edit}${esc(t('common.edit'))}</button>
        <button type="button" class="btn sm ghost" data-sm="export"${p.count ? '' : ' disabled'}>${I.playlist}${esc(t('library.export'))}</button>
        <button type="button" class="btn sm ghost" data-sm="sync-one"${p.count ? '' : ' disabled'}>${I.phone}${esc(t('sync.button'))}</button>
        <button type="button" class="btn sm ghost" data-sm="dj-one"${p.count ? '' : ' disabled'}>${I.vinyl}${esc(t('dj.button'))}</button>
        <span class="spacer"></span>
        <button type="button" class="iconbtn" data-sm="delete" title="${esc(t('smart.delete'))}" aria-label="${esc(t('smart.delete'))}">${I.trash}</button>
      </div></article>`;
  }
  function paint(animate) {
    const body = $('#sm-body', el);
    if (!list) { body.innerHTML = ''; return; }
    $('#sm-sub', el).textContent = list.length ? t('smart.sub_n', { n: util.fmtNum(list.length), count: list.length }) : t('smart.sub');
    if (!list.length) {
      body.innerHTML = `<div class="empty sm-empty">${I.playlist}<h4>${esc(t('smart.empty_title'))}</h4><p>${esc(t('smart.empty_text'))}</p>
        <button type="button" class="btn primary" data-sm="new">${I.plus}${esc(t('smart.new'))}</button></div>`;
      return;
    }
    body.innerHTML = `<div class="sm-grid">${list.map(card).join('')}</div>`;
    if (animate) fx.stagger($('.sm-grid', body));
  }
  async function load(animate) {
    const my = ++seq;
    const r = await HC.bridge.safe('get_smart_playlists');
    if (my !== seq || !open || !r) return;
    if (!r.ok) { fail(r); return; }
    list = r.playlists || [];
    paint(animate);
  }
  async function lookups() {
    if (!series) { const s = await HC.bridge.safe('get_series'); series = Array.isArray(s) ? s.filter((x) => !x.hidden) : []; }
    if (!djNames) { const a = await HC.bridge.safe('get_artists', { sort: 'sets' }); djNames = a && a.ok ? a.artists.map((x) => x.name) : []; }
  }

  /* ---------- Editor ---------- */
  function defaultValue(field, op) {
    if (op === 'is' || op === 'is_not') return null;
    if (op === 'between') return field === 'bpm' ? [170, 190] : field === 'duration' ? [45, null] : [new Date().getFullYear() - 1, null];
    if (op === 'within' || op === 'not_within') return 30;
    if (op === 'compatible') return 'Am';
    if (field === 'title') return '';
    return [];
  }
  function valueEditor(r, i) {
    const id = (x) => `sm-v-${i}-${x}`;
    const lbl = (k) => esc(t(k));
    if (r.op === 'is' || r.op === 'is_not') return '';
    if (r.op === 'between') {
      const v = r.value || [null, null];
      const unit = r.field === 'bpm' ? t('unit.bpm') : r.field === 'duration' ? t('library.unit_min') : '';
      return `<input class="input mono sm-num" type="number" id="${id('a')}" data-v="0" value="${esc(v[0] == null ? '' : v[0])}" placeholder="${lbl('smart.from')}" aria-label="${lbl('smart.from')}">
        <span aria-hidden="true">–</span><input class="input mono sm-num" type="number" id="${id('b')}" data-v="1" value="${esc(v[1] == null ? '' : v[1])}" placeholder="${lbl('smart.to')}" aria-label="${lbl('smart.to')}">${unit ? `<span class="unit">${esc(unit)}</span>` : ''}`;
    }
    if (r.op === 'within' || r.op === 'not_within') return `<input class="input mono sm-num" type="number" min="1" max="36500" data-v="days" value="${esc(r.value || '')}" aria-label="${lbl('smart.days_label')}"><span class="unit">${esc(t('smart.days_unit'))}</span>`;
    if (r.field === 'title') return `<input class="input sm-text" data-v="text" value="${esc(r.value || '')}" maxlength="200" spellcheck="false" aria-label="${lbl('smart.field.title')}">`;
    if (r.op === 'compatible') return `<select class="select" data-v="key" aria-label="${lbl('smart.field.key')}">${KEYS.map((k) => `<option${k === r.value ? ' selected' : ''}>${esc(k)}</option>`).join('')}</select>`;
    if (r.field === 'dj') return `<input class="input sm-text" data-v="list" list="sm-djs" value="${esc((r.value || []).join(', '))}" spellcheck="false" placeholder="${lbl('smart.dj_hint')}" aria-label="${lbl('smart.dj_hint')}">`;
    const opts = r.field === 'genre' ? HC.genres.names().map((g) => [g, g])
      : r.field === 'platform' ? PLATFORMS.map((p) => [p, HC.platform.label(p)])
        : r.field === 'key' ? KEYS.map((k) => [k, k])
          : (series || []).map((s) => [String(s.id), s.name]);
    const on = new Set((r.value || []).map(String));
    return `<span class="sm-chips" role="group" aria-label="${lbl('smart.field.' + r.field)}">${opts.map(([v, label]) => `<button type="button" class="chip sm${on.has(v) ? ' on' : ''}" data-chip="${esc(v)}" aria-pressed="${on.has(v)}">${esc(label)}</button>`).join('')}</span>`;
  }
  function ruleRow(r, i) {
    return `<div class="sm-rule" data-i="${i}">
      <select class="select" data-r="field" aria-label="${esc(t('smart.field_label'))}">${Object.keys(FIELDS).map((f) => `<option value="${f}"${f === r.field ? ' selected' : ''}>${esc(t('smart.field.' + f))}</option>`).join('')}</select>
      <select class="select" data-r="op" aria-label="${esc(t('smart.op_label'))}">${FIELDS[r.field].map((o) => `<option value="${o}"${o === r.op ? ' selected' : ''}>${esc(t('smart.op.' + o))}</option>`).join('')}</select>
      <span class="sm-val">${valueEditor(r, i)}</span>
      <button type="button" class="iconbtn" data-r="del" title="${esc(t('smart.remove_rule'))}" aria-label="${esc(t('smart.remove_rule'))}">${I.x}</button></div>`;
  }
  function editorBody(st) {
    return `<div class="sm-dlg">
      <label class="pl-f"><span>${esc(t('smart.name'))}</span><input class="input" id="sm-name" value="${esc(st.name)}" maxlength="120" spellcheck="false" autocomplete="off"></label>
      <div class="pl-f"><span id="sm-match-l">${esc(t('smart.match'))}</span><div class="seg" id="sm-match" role="radiogroup" aria-labelledby="sm-match-l">
        ${['all', 'any'].map((m) => `<button type="button" role="radio" data-m="${m}" aria-checked="${st.match === m}" class="${st.match === m ? 'on' : ''}">${esc(t('smart.match_' + m))}</button>`).join('')}</div></div>
      <div class="sm-rules" id="sm-rules" data-own-enter></div>
      <button type="button" class="btn sm ghost sm-add" id="sm-add">${I.plus}${esc(t('smart.add_rule'))}</button>
      <div class="sm-opts">
        <label class="pl-f"><span>${esc(t('smart.sort_label'))}</span><select class="select" id="sm-sort">${SORTS.map((x) => `<option value="${x}"${x === st.sort ? ' selected' : ''}>${esc(t('smart.sort.' + x))}</option>`).join('')}</select></label>
        <label class="pl-f"><span>${esc(t('smart.max'))}</span><input class="input mono sm-num" id="sm-max" type="number" min="0" max="100000" value="${esc(st.max_items || '')}" placeholder="${esc(t('smart.max_none'))}"></label>
      </div>
      <div class="sm-preview" id="sm-prev" role="status" aria-live="polite"></div>
      <datalist id="sm-djs">${(djNames || []).slice(0, 400).map((n) => `<option value="${esc(n)}">`).join('')}</datalist>
      <div id="sm-msg" aria-live="polite"></div></div>`;
  }
  /** Regeln aus dem Formular lesen (Werte bleiben, wie der User sie eingegeben hat; das Backend prüft). */
  function readRule(row, r) {
    if (r.op === 'between') {
      const n = (x) => { const v = $(`[data-v="${x}"]`, row).value.trim(); return v === '' ? null : +v; };
      r.value = [n(0), n(1)];
    } else if (r.op === 'within' || r.op === 'not_within') r.value = +$('[data-v=days]', row).value || null;
    else if (r.field === 'title') r.value = $('[data-v=text]', row).value;
    else if (r.op === 'compatible') r.value = $('[data-v=key]', row).value;
    else if (r.field === 'dj') r.value = $('[data-v=list]', row).value.split(',').map((x) => x.trim()).filter(Boolean);
  }
  async function edit(p) {
    await lookups();
    const st = p ? JSON.parse(JSON.stringify(p)) : { name: '', match: 'all', rules: [{ field: 'bpm', op: 'between', value: [170, 190] }], sort: 'bpm', max_items: null };
    let timer = null, pseq = 0;
    const payload = (back) => ({ id: p ? p.id : undefined, name: $('#sm-name', back).value.trim(), match: st.match, rules: st.rules, sort: $('#sm-sort', back).value, max_items: +$('#sm-max', back).value || null });
    const preview = (back) => {
      clearTimeout(timer);
      timer = setTimeout(async () => {
        const my = ++pseq;
        const r = await HC.bridge.safe('preview_smart_playlist', payload(back));
        if (my !== pseq || !back.isConnected || !r) return;
        const box = $('#sm-prev', back);
        box.classList.toggle('bad', !r.ok);
        box.innerHTML = r.ok
          ? `<b>${esc(nSets(r.count))}</b><span class="mono">${esc(hoursOf(r.seconds))} · ${esc(util.fmtSize(r.size_mb || 0))}</span>${r.sample && r.sample.length ? `<small>${r.sample.slice(0, 4).map((x) => esc(x.title)).join(' · ')}${r.count > 4 ? ' …' : ''}</small>` : ''}`
          : `${I.warn}<span>${esc(r.error || t('err.generic'))}</span>`;
      }, 220);
    };
    const paintRules = (back, focusIdx) => {
      const box = $('#sm-rules', back);
      box.innerHTML = st.rules.length ? st.rules.map(ruleRow).join('') : `<p class="sm-none">${esc(t('smart.no_rules_help'))}</p>`;
      if (focusIdx != null) { const row = $(`.sm-rule[data-i="${focusIdx}"]`, box); if (row) $('select', row).focus(); }
    };
    let saved = null;
    await ui.modal({
      title: p ? t('smart.edit_title', { name: p.name }) : t('smart.new_title'),
      kind: 'sm-modal',
      okLabel: t('common.save'),
      body: editorBody(st),
      onOpen(back) {
        paintRules(back);
        preview(back);
        $('#sm-match', back).addEventListener('click', (e) => {
          const b = e.target.closest('[data-m]');
          if (!b) return;
          st.match = b.dataset.m;
          $$('#sm-match [data-m]', back).forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
          preview(back);
        });
        $('#sm-add', back).addEventListener('click', () => {
          const used = new Set(st.rules.map((r) => r.field));
          const field = Object.keys(FIELDS).find((f) => !used.has(f)) || 'genre';
          st.rules.push({ field, op: FIELDS[field][0], value: defaultValue(field, FIELDS[field][0]) });
          paintRules(back, st.rules.length - 1);
          preview(back);
        });
        const rules = $('#sm-rules', back);
        rules.addEventListener('change', (e) => {
          const row = e.target.closest('.sm-rule');
          if (!row) return;
          const i = +row.dataset.i, r = st.rules[i];
          if (e.target.dataset.r === 'field') { r.field = e.target.value; r.op = FIELDS[r.field][0]; r.value = defaultValue(r.field, r.op); paintRules(back, i); }
          else if (e.target.dataset.r === 'op') { const old = r.op; r.op = e.target.value; if ((old === 'between') !== (r.op === 'between') || ['is', 'is_not', 'within', 'not_within', 'compatible'].some((x) => x === old || x === r.op)) r.value = defaultValue(r.field, r.op); paintRules(back, i); }
          else readRule(row, r);
          preview(back);
        });
        rules.addEventListener('input', (e) => { const row = e.target.closest('.sm-rule'); if (row && e.target.dataset.v) { readRule(row, st.rules[+row.dataset.i]); preview(back); } });
        rules.addEventListener('click', (e) => {
          const row = e.target.closest('.sm-rule');
          if (!row) return;
          const i = +row.dataset.i, r = st.rules[i];
          if (e.target.closest('[data-r=del]')) { st.rules.splice(i, 1); paintRules(back); $('#sm-add', back).focus(); preview(back); return; }
          const chip = e.target.closest('[data-chip]');
          if (!chip) return;
          const v = r.field === 'series' ? +chip.dataset.chip : chip.dataset.chip;
          const cur = new Set(r.value || []);
          if (cur.has(v)) cur.delete(v); else cur.add(v);
          r.value = [...cur];
          const on = cur.has(v);
          chip.classList.toggle('on', on);
          chip.setAttribute('aria-pressed', on);
          preview(back);
        });
        ['#sm-sort', '#sm-max'].forEach((s) => $(s, back).addEventListener('input', () => preview(back)));
      },
      async onOk(back) {
        const data = payload(back);
        const okBtn = back.querySelector('[data-act=ok]');
        ui.busy(okBtn, true);
        const r = await HC.bridge.safe('save_smart_playlist', data);
        ui.busy(okBtn, false);
        if (!r || !r.ok) { $('#sm-msg', back).innerHTML = ui.notice('warn', esc((r && r.error) || t('err.generic'))); return false; }
        saved = r.playlist;
        return true;
      },
    });
    clearTimeout(timer);
    if (saved) { ui.toast(t('smart.saved', { name: saved.name }), 'ok'); load(); }
  }
  async function remove(p) {
    const yes = await ui.confirm(t('smart.delete_title'), t('smart.delete_text', { name: p.name }), { okLabel: t('common.delete'), danger: true });
    if (!yes) return;
    const r = await HC.bridge.safe('delete_smart_playlist', p.id);
    if (!r || !r.ok) return fail(r);
    ui.toast(t('smart.deleted', { name: p.name }), 'warn');
    load();
  }

  function onClick(e) {
    const b = e.target.closest('[data-sm]');
    if (!b || b.disabled) return;
    const act = b.dataset.sm, cardEl = b.closest('.sm-card');
    const p = cardEl && list ? list.find((x) => x.id === +cardEl.dataset.id) : null;
    if (act === 'back') HC.app.go('library');
    else if (act === 'new') edit(null);
    else if (act === 'sync') HC.sync.open({});
    else if (act === 'dj') HC.djexport.open({ sources: (list || []).filter((x) => x.count).map((x) => ({ spec: { kind: 'smart', id: x.id }, label: x.name })) });
    else if (!p) return;
    else if (act === 'edit') edit(p);
    else if (act === 'export') HC.playlist.export({ kind: 'smart', id: p.id }, { title: t('smart.export_title', { name: p.name }) });
    else if (act === 'sync-one') HC.sync.open({ sources: [{ spec: { kind: 'smart', id: p.id }, label: p.name }] });
    else if (act === 'dj-one') HC.djexport.open({ sources: [{ spec: { kind: 'smart', id: p.id }, label: p.name }] });
    else if (act === 'delete') remove(p);
  }

  HC.smart = {
    /** root = Container in der Bibliothek; h = {opened(), closed(silent)} */
    init(root, h) {
      el = root;
      hooks = h || {};
      el.addEventListener('click', onClick);
      HC.bridge.on('done', () => { if (open) load(); });
      HC.bridge.on('tempo_analysed', util.debounce(() => { if (open) load(); }, 1500));
    },
    open() {
      const fresh = !open;
      open = true;
      el.hidden = false;
      if (hooks.opened) hooks.opened();
      if (fresh) shell();
      try { history.replaceState(null, '', '#library/playlists'); } catch (e) { /* file:// */ }
      return load(fresh);
    },
    close(silent) {
      if (!open) return;
      open = false;
      seq++;
      el.hidden = true;
      el.innerHTML = '';
      if (hooks.closed) hooks.closed(silent);
    },
    active: () => open,
    /** für den Abgleich-Dialog: gespeicherte intelligente Playlists */
    list: async () => { const r = await HC.bridge.safe('get_smart_playlists'); return r && r.ok ? r.playlists : []; },
    reset() { list = null; series = null; djNames = null; if (el) HC.smart.close(true); },
  };
})();
