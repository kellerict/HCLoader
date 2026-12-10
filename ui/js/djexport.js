/* =====================================================================
   djexport.js – Export für DJ-Software (v0.15.0): Dialog HC.djexport.open({sources?:[{spec, label}], format?})
   Formate: rekordbox (eine XML-Datei mit Sammlung + Playlists, Tempo/Tonart, Memory-Cues aus der Tracklist),
   Serato (.crate-Dateien in den gewählten Subcrates-Ordner – nie die Serato-Datenbank), M3U8 (eine Datei pro
   Quelle) und CSV. Quellen wie beim Abgleich (sync.js): ganze Bibliothek, intelligente und gespeicherte
   Playlists, Genres, Festivals – plus die vom Aufrufer vorgegebenen. «Prüfen» passiert laufend
   (preview_dj_export, schreibt nichts); existiert eine Zieldatei, fragt der Dialog im Dialog selbst
   («Überschreiben», zweiter Klick). Nach dem Export zeigt er, wie man die Datei in der DJ-Software einliest.
   ===================================================================== */
(function () {
  'use strict';
  const HC = window.HC;
  const { $, $$, util, ui } = HC;
  const { esc } = util;
  const t = (k, v) => HC.t(k, v);
  const I = HC.icons;
  const FORMATS = ['rekordbox', 'serato', 'm3u8', 'csv'];
  const EXT = { rekordbox: '.xml', csv: '.csv' };
  const GROUPS = ['preset', 'library', 'smart', 'saved', 'genre', 'festival'];
  const n = (key, x) => t(key, { n: util.fmtNum(x || 0), count: x || 0 });

  let live = null;

  function sourceKey(spec) { return JSON.stringify(Object.keys(spec).sort().reduce((o, k) => { o[k] = spec[k]; return o; }, {})); }

  async function sourcesList(preset) {
    const [smart, saved, series] = await Promise.all([HC.smart.list(), HC.bridge.safe('get_saved_playlists'), HC.bridge.safe('get_series')]);
    const out = [];
    (preset || []).forEach((p) => out.push({ spec: p.spec, label: p.label, group: 'preset' }));
    out.push({ spec: { kind: 'library' }, label: t('dj.library'), group: 'library' });
    smart.forEach((p) => out.push({ spec: { kind: 'smart', id: p.id }, label: p.name, meta: n('tracks.n_sets', p.count), group: 'smart' }));
    ((saved && saved.playlists) || []).filter((p) => p.spec && p.spec.kind && p.spec.kind !== 'smart').forEach((p) => out.push({ spec: p.spec, label: p.name, meta: n('tracks.n_sets', p.count), group: 'saved' }));
    HC.genres.names().forEach((g) => out.push({ spec: { kind: 'genre', genre: g }, label: g, group: 'genre' }));
    (Array.isArray(series) ? series : []).filter((s) => !s.hidden && s.count).forEach((s) => out.push({ spec: { kind: 'series', series_id: s.id }, label: s.name, meta: n('tracks.n_sets', s.count), group: 'festival' }));
    const seen = new Set();
    return out.filter((x) => { const k = sourceKey(x.spec); if (seen.has(k)) return false; seen.add(k); return true; });
  }

  function sourcesHtml(st, sources) {
    return GROUPS.map((g) => {
      const list = sources.filter((s) => s.group === g);
      if (!list.length) return '';
      return `<div class="sy-group" role="group" aria-label="${esc(t('dj.group_' + g))}"><span class="sy-gl">${esc(t('dj.group_' + g))}</span>${list.map((s) => {
        const k = sourceKey(s.spec);
        return `<label class="sy-src"><input type="checkbox" data-src="${esc(k)}"${st.chosen.has(k) ? ' checked' : ''}><span>${esc(s.label)}</span>${s.meta ? `<small class="mono">${esc(s.meta)}</small>` : ''}</label>`;
      }).join('')}</div>`;
    }).join('');
  }

  function optionsHtml(st) {
    const tg = (id, on, label, help) => `<div class="pl-f pl-sync"><span>${esc(t(label))}</span>${ui.toggle(on, `id="${id}"`)}${help ? `<small class="pl-help">${esc(t(help))}</small>` : ''}</div>`;
    const seg = (id, label, opts, cur) => `<div class="pl-f"><span id="${id}-l">${esc(t(label))}</span><div class="seg" id="${id}" role="radiogroup" aria-labelledby="${id}-l">${opts.map((o) => `<button type="button" role="radio" data-v="${o[0]}" aria-checked="${cur === o[0]}" class="${cur === o[0] ? 'on' : ''}">${esc(t(o[1]))}</button>`).join('')}</div></div>`;
    if (st.format === 'rekordbox') return tg('dx-mem', st.memory_cues, 'dj.memory_cues', 'dj.memory_cues_help') + tg('dx-hot', st.hot_cues, 'dj.hot_cues') + tg('dx-grid', st.beat_grid, 'dj.beat_grid', 'dj.beat_grid_help');
    if (st.format === 'csv') return seg('dx-delim', 'dj.delimiter', [['comma', 'dj.delim_comma'], ['semicolon', 'dj.delim_semicolon']], st.csv_delimiter);
    if (st.format === 'm3u8') return seg('dx-rel', 'pl.paths', [['1', 'pl.relative'], ['0', 'pl.absolute']], st.relative ? '1' : '0');
    return `<small class="pl-help dx-note">${I.info}${esc(t('dj.serato_note'))}</small>`;
  }

  function body(st, sources) {
    return `<div class="sy-dlg dx-dlg">
      <div class="pl-f"><span id="dx-fmt-l">${esc(t('dj.format'))}</span><div class="seg" id="dx-fmt" role="radiogroup" aria-labelledby="dx-fmt-l">
        ${FORMATS.map((f) => `<button type="button" role="radio" data-f="${f}" aria-checked="${st.format === f}" class="${st.format === f ? 'on' : ''}">${esc(t('dj.fmt_' + f))}</button>`).join('')}</div>
        <small class="pl-help" id="dx-fmt-help">${esc(t('dj.fmt_' + st.format + '_help'))}</small></div>
      <div class="pl-f"><span>${esc(t('dj.sources'))}</span><div class="sy-sources" id="dx-sources">${sourcesHtml(st, sources)}</div></div>
      <label class="pl-f"><span>${esc(t('dj.folder'))}</span><div class="pl-folder"><input class="input mono" id="dx-folder" value="${esc(st.folders[st.format])}" spellcheck="false" autocomplete="off">
        <button type="button" class="btn sm ghost" id="dx-browse">${I.folder}${esc(t('pl.browse'))}</button></div></label>
      <label class="pl-f" id="dx-name-f"${EXT[st.format] ? '' : ' hidden'}><span>${esc(t('dj.file_name'))}</span><div class="pl-name"><input class="input" id="dx-name" value="${esc(st.names[st.format] || '')}" placeholder="${esc(t('dj.name_ph'))}" maxlength="100" spellcheck="false" autocomplete="off"><span class="mono" id="dx-ext">${EXT[st.format] || ''}</span></div></label>
      <div class="dx-opts" id="dx-opts">${optionsHtml(st)}</div>
      <div class="sy-plan" id="dx-plan" role="status" aria-live="polite"></div>
      <div id="dx-msg" aria-live="polite"></div></div>`;
  }

  function planHtml(p) {
    const line = (icon, text, cls) => `<div class="sy-line ${cls || ''}">${icon}<span>${esc(text)}</span></div>`;
    const lists = (p.playlists || []).map((x) => `${x.name} (${util.fmtNum(x.count)})`).join(' · ');
    const notes = [];
    if (p.missing) notes.push(n('dj.missing', p.missing));
    if (p.unsupported) notes.push(n('dj.unsupported', p.unsupported));
    if (p.other_drive) notes.push(n('dj.other_drive', p.other_drive));
    const extra = p.format === 'rekordbox' || p.format === 'csv'
      ? [n('dj.sum_cues', p.with_cues), n('dj.sum_bpm', p.with_bpm), n('dj.sum_key', p.with_key)].join(' · ') : p.format === 'serato' ? n('dj.sum_bpm', p.with_bpm) : '';
    return `<div class="sy-sum">
      ${line(I.vinyl, `${n('dj.sum_tracks', p.tracks)} · ${n('dj.sum_playlists', (p.playlists || []).length)}`, 'copy')}
      ${extra ? `<small class="sy-space">${esc(extra)}</small>` : ''}
      ${lists ? `<small class="sy-space dx-lists" title="${esc(lists)}">${esc(lists)}</small>` : ''}
      ${notes.length ? ui.notice('warn', esc(notes.join(' · '))) : ''}
      ${p.serato_folder === false ? ui.notice('info', esc(t('dj.not_serato'))) : ''}
      <small class="sy-space mono dx-files">${esc(n('dj.files', (p.files || []).length))}: ${esc((p.files || []).slice(0, 3).map((f) => f.replace(/^.*[\\/]/, '')).join(', '))}${(p.files || []).length > 3 ? ' …' : ''}</small></div>`;
  }

  async function open(o) {
    if (live && live.isConnected) { const f = $('#dx-fmt [aria-checked=true]', live); if (f) f.focus(); return null; }
    const opts = o || {};
    const [d, sources] = await Promise.all([HC.bridge.safe('get_dj_export_options'), sourcesList(opts.sources)]);
    if (!d || !d.ok) { ui.toast((d && d.error) || t('err.generic'), 'err'); return null; }
    const s = d.settings || {};
    const st = {
      format: FORMATS.includes(opts.format) ? opts.format : 'rekordbox',
      folders: { rekordbox: d.folder, csv: d.folder, m3u8: d.folder, serato: d.serato_folder },
      names: { rekordbox: '', csv: '' },
      memory_cues: s.memory_cues !== false,
      hot_cues: !!s.hot_cues,
      beat_grid: !!s.beat_grid,
      csv_delimiter: s.csv_delimiter === 'semicolon' ? 'semicolon' : 'comma',
      relative: !!(HC.settings.values.playlists && HC.settings.values.playlists.relative_paths),
      chosen: new Set(),
      overwrite: false,
      plan: null,
      result: null,
    };
    if (opts.sources && opts.sources.length) opts.sources.forEach((x) => st.chosen.add(sourceKey(x.spec)));
    else st.chosen.add(sourceKey({ kind: 'library' }));
    const byKey = new Map(sources.map((x) => [sourceKey(x.spec), x]));
    const collect = (back) => ({
      format: st.format,
      sources: [...st.chosen].map((k) => byKey.get(k)).filter(Boolean).map((x) => ({ spec: x.spec, label: x.group === 'library' ? '' : x.label })),
      folder: $('#dx-folder', back).value.trim(),
      name: EXT[st.format] ? $('#dx-name', back).value.trim() : '',
      memory_cues: st.memory_cues,
      hot_cues: st.hot_cues,
      beat_grid: st.beat_grid,
      csv_delimiter: st.csv_delimiter,
      relative: st.relative,
      overwrite: st.overwrite,
    });
    const okBtnOf = (back) => back.querySelector('[data-act=ok]');
    const resetOk = (back) => {
      st.overwrite = false;
      const b = okBtnOf(back);
      b.textContent = t(st.result ? 'dj.close' : 'dj.export');
      b.classList.remove('danger');
      b.classList.add('primary');
    };
    let seq = 0;
    const replan = async (back) => {
      st.result = null;
      resetOk(back);
      $('#dx-msg', back).innerHTML = '';
      return refreshPlan(back);
    };
    /* Nur die Vorschau neu holen – lässt Knopf und Meldung in Ruhe (auch während/nach einem Export). */
    const refreshPlan = async (back) => {
      const my = ++seq;
      const box = $('#dx-plan', back);
      const o2 = collect(back);
      if (!o2.sources.length) { st.plan = null; box.innerHTML = `<small class="sy-hint">${esc(t('dj.need_source'))}</small>`; return; }
      box.classList.add('busy');
      if (!st.plan) box.innerHTML = `<small class="sy-hint">${esc(t('dj.checking'))}</small>`;
      const r = await HC.bridge.safe('preview_dj_export', o2);
      if (my !== seq || !back.isConnected) return;
      box.classList.remove('busy');
      if (!r || !r.ok) { st.plan = null; box.innerHTML = ui.notice('warn', esc((r && r.error) || t('err.generic'))); return; }
      st.plan = r;
      box.innerHTML = planHtml(r);
    };
    let pending = null; // entprellte Vorschau nach einer Eingabe
    const flush = () => { if (pending) { clearTimeout(pending); pending = null; return true; } return false; };
    /* Jede Änderung nimmt eine Überschreib-Bestätigung sofort zurück, nicht erst nach der Entprellung:
       sonst ersetzt ein schneller Klick Dateien an einem Ort, dessen Liste nie gezeigt wurde (Review v0.15.0 m2). */
    const schedule = (back) => {
      if (st.overwrite || st.result) { st.result = null; resetOk(back); $('#dx-msg', back).innerHTML = ''; }
      flush();
      pending = setTimeout(() => { pending = null; if (back.isConnected) replan(back); }, 300);
    };
    const wireOpts = (back) => {
      const tog = (id, key) => { const b = $(id, back); if (b) b.addEventListener('click', (e) => { st[key] = !st[key]; ui.setToggle(e.currentTarget, st[key]); replan(back); }); };
      tog('#dx-mem', 'memory_cues');
      tog('#dx-hot', 'hot_cues');
      tog('#dx-grid', 'beat_grid');
      const seg = (id, fn) => { const g = $(id, back); if (g) g.addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (!b) return; $$(`${id} [data-v]`, back).forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); }); fn(b.dataset.v); replan(back); }); };
      seg('#dx-delim', (v) => { st.csv_delimiter = v; });
      seg('#dx-rel', (v) => { st.relative = v === '1'; });
    };
    const setFormat = (back, f) => {
      if (f === st.format) return;
      st.folders[st.format] = $('#dx-folder', back).value;
      if (EXT[st.format]) st.names[st.format] = $('#dx-name', back).value;
      st.format = f;
      $$('#dx-fmt [data-f]', back).forEach((x) => { const on = x.dataset.f === f; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); x.tabIndex = on ? 0 : -1; });
      $('#dx-fmt-help', back).textContent = t('dj.fmt_' + f + '_help');
      $('#dx-folder', back).value = st.folders[f];
      $('#dx-name-f', back).hidden = !EXT[f];
      $('#dx-name', back).value = st.names[f] || '';
      $('#dx-ext', back).textContent = EXT[f] || '';
      $('#dx-opts', back).innerHTML = optionsHtml(st);
      wireOpts(back);
      replan(back);
    };
    let result = null;
    await ui.modal({
      title: opts.title || t('dj.title'),
      kind: 'sy-modal dx-modal',
      okLabel: t('dj.export'),
      cancelLabel: t('dj.close'),
      body: body(st, sources),
      onOpen(back) {
        live = back;
        const fmt = $('#dx-fmt', back);
        $$('[data-f]', fmt).forEach((x) => { x.tabIndex = x.dataset.f === st.format ? 0 : -1; });
        fmt.addEventListener('click', (e) => { const b = e.target.closest('[data-f]'); if (b) setFormat(back, b.dataset.f); });
        /* Radiogruppe: Pfeiltasten wechseln das Format (ARIA radiogroup) */
        fmt.addEventListener('keydown', (e) => {
          const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
          if (!step) return;
          e.preventDefault();
          const i = (FORMATS.indexOf(st.format) + step + FORMATS.length) % FORMATS.length;
          setFormat(back, FORMATS[i]);
          $(`[data-f="${FORMATS[i]}"]`, fmt).focus();
        });
        $('#dx-browse', back).addEventListener('click', async () => {
          const r = await HC.bridge.safe('pick_folder', $('#dx-folder', back).value);
          if (r && r.path) { $('#dx-folder', back).value = r.path; replan(back); }
        });
        $('#dx-folder', back).addEventListener('input', () => schedule(back));
        $('#dx-name', back).addEventListener('input', () => schedule(back));
        $('#dx-sources', back).addEventListener('change', (e) => {
          const k = e.target.dataset.src;
          if (!k) return;
          if (e.target.checked) st.chosen.add(k); else st.chosen.delete(k);
          schedule(back);
        });
        wireOpts(back);
        replan(back);
        /* Fokus auf das gewählte Format statt auf das erste Eingabefeld (der Dialog beginnt mit der Formatwahl) */
        queueMicrotask(() => { const cur = $('#dx-fmt [aria-checked=true]', back); if (cur) cur.focus(); }); // nach ui.modal (fokussiert sonst das erste Feld)
      },
      async onOk(back) {
        if (st.result) return true; // «Schliessen» nach dem Export
        /* Eine noch ausstehende entprellte Vorschau darf das Ergebnis dieses Exports nicht hinterher
           wegräumen (sie lief sonst je nach Tempo vor oder nach der Antwort): jetzt nur die Vorschau holen. */
        if (flush()) refreshPlan(back);
        const okBtn = okBtnOf(back);
        const msg = $('#dx-msg', back);
        const o2 = collect(back);
        if (!o2.sources.length) { msg.innerHTML = ui.notice('warn', esc(t('dj.need_source'))); return false; }
        ui.busy(okBtn, true);
        const r = await HC.bridge.safe('export_dj', o2);
        ui.busy(okBtn, false);
        if (r && r.exists && r.exists.length) {
          /* Zieldatei(en) vorhanden: im Dialog fragen, der zweite Klick überschreibt */
          st.overwrite = true;
          okBtn.textContent = t('dj.overwrite');
          okBtn.classList.remove('primary');
          okBtn.classList.add('danger');
          msg.innerHTML = ui.notice('warn', `${esc(n('dj.exists', r.exists.length))}<div class="pathbox">${r.exists.slice(0, 5).map(esc).join('<br>')}${r.exists.length > 5 ? '<br>…' : ''}</div>`);
          return false;
        }
        if (!r || !r.ok) { msg.innerHTML = ui.notice('warn', esc((r && r.error) || t('err.generic'))); return false; }
        st.result = result = r;
        resetOk(back);
        msg.innerHTML = ui.notice('ok', `<b>${esc(t('dj.done', { tracks: n('dj.sum_tracks', r.tracks), playlists: n('dj.sum_playlists', r.playlists), folder: r.folder }))}</b><br>${esc(t('dj.howto_' + r.format))}`);
        HC.bridge.emit('dj_exported', r);
        okBtn.focus();
        return false;
      },
    });
    live = null;
    return result;
  }

  HC.djexport = { open };
})();
