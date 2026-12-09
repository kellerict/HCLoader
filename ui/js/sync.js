/* =====================================================================
   sync.js – Abgleich mit Handy/USB-Laufwerk (v0.14.0): Dialog HC.sync.open({sources?:[{spec, label}]})
   Ziel (Ordner/Laufwerk, pick_folder), Quellen (intelligente Playlists, gespeicherte Playlists, Genres und – aus der
   Bibliothek – die aktuelle Ansicht), Grössenlimit, Füllreihenfolge (neueste/zufällig/zuletzt gehört), «nicht mehr
   gewählte Dateien entfernen» (nur Dateien, die HCLoader selbst dorthin kopiert hat: Manifest auf dem Ziel), M3U.
   «Prüfen» = plan_sync (schreibt nichts) -> Zusammenfassung; «Abgleichen» = start_sync; vorher fragt der Dialog im
   Dialog selbst nach, wenn Dateien gelöscht würden. Fortschritt per Event "sync" (Balken, Abbrechen); der Dialog darf
   geschlossen werden – der Abgleich läuft weiter, das Ergebnis kommt als Toast. Kopiert wird nie verschoben.
   ===================================================================== */
(function () {
  'use strict';
  const HC = window.HC;
  const { $, $$, util, ui } = HC;
  const { esc } = util;
  const t = (k, v) => HC.t(k, v);
  const I = HC.icons;
  const STRATEGIES = ['newest', 'random', 'played'];

  let live = null; // offener Dialog: {back, paintRun}
  const gb = (bytes) => util.fmtSize((bytes || 0) / 1048576);
  const nFiles = (n) => t('sync.n_files', { n: util.fmtNum(n || 0), count: n || 0 });

  function sourceKey(spec) { return JSON.stringify(Object.keys(spec).sort().reduce((o, k) => { o[k] = spec[k]; return o; }, {})); }

  async function sourcesList(preset) {
    const [smart, saved] = await Promise.all([HC.smart.list(), HC.bridge.safe('get_saved_playlists')]);
    const out = [];
    (preset || []).forEach((p) => out.push({ spec: p.spec, label: p.label, group: 'preset' }));
    smart.forEach((p) => out.push({ spec: { kind: 'smart', id: p.id }, label: p.name, meta: nSetsOf(p.count), group: 'smart' }));
    ((saved && saved.playlists) || []).filter((p) => p.spec && p.spec.kind && p.spec.kind !== 'smart').forEach((p) => out.push({ spec: p.spec, label: p.name, meta: nSetsOf(p.count), group: 'saved' }));
    HC.genres.names().forEach((g) => out.push({ spec: { kind: 'genre', genre: g }, label: g, group: 'genre' }));
    const seen = new Set();
    return out.filter((x) => { const k = sourceKey(x.spec); if (seen.has(k)) return false; seen.add(k); return true; });
  }
  const nSetsOf = (n) => t('tracks.n_sets', { n: util.fmtNum(n || 0), count: n || 0 });

  function body(st, sources) {
    const groups = ['preset', 'smart', 'saved', 'genre'].map((g) => {
      const list = sources.filter((s) => s.group === g);
      if (!list.length) return '';
      return `<div class="sy-group"><span class="sy-gl">${esc(t('sync.group_' + g))}</span>${list.map((s) => {
        const k = sourceKey(s.spec), on = st.chosen.has(k);
        return `<label class="sy-src"><input type="checkbox" data-src="${esc(k)}"${on ? ' checked' : ''}><span>${esc(s.label)}</span>${s.meta ? `<small class="mono">${esc(s.meta)}</small>` : ''}</label>`;
      }).join('')}</div>`;
    }).join('');
    return `<div class="sy-dlg">
      <label class="pl-f"><span>${esc(t('sync.target'))}</span><div class="pl-folder"><input class="input mono" id="sy-target" value="${esc(st.target)}" placeholder="${esc(t('sync.target_hint'))}" spellcheck="false" autocomplete="off">
        <button type="button" class="btn sm ghost" id="sy-browse">${I.folder}${esc(t('pl.browse'))}</button></div></label>
      <div class="pl-f"><span>${esc(t('sync.sources'))}</span><div class="sy-sources" id="sy-sources">${groups}</div></div>
      <div class="sy-row">
        <label class="pl-f"><span>${esc(t('sync.limit'))}</span><div class="sy-limit"><input class="input mono sm-num" id="sy-limit" type="number" min="0" step="0.5" value="${esc(st.limit_gb || '')}" placeholder="${esc(t('sync.limit_none'))}"><span class="unit">${esc(t('library.unit_gb'))}</span></div></label>
        <div class="pl-f"><span id="sy-strat-l">${esc(t('sync.strategy'))}</span><div class="seg" id="sy-strat" role="radiogroup" aria-labelledby="sy-strat-l">
          ${STRATEGIES.map((s) => `<button type="button" role="radio" data-s="${s}" aria-checked="${st.strategy === s}" class="${st.strategy === s ? 'on' : ''}" title="${esc(t('sync.strategy_' + s + '_title'))}">${esc(t('sync.strategy_' + s))}</button>`).join('')}</div></div>
      </div>
      <div class="pl-f pl-sync"><span>${esc(t('sync.remove'))}</span>${ui.toggle(st.remove, 'id="sy-remove"')}<small class="pl-help">${esc(t('sync.remove_help'))}</small></div>
      <div class="pl-f pl-sync"><span>${esc(t('sync.m3u'))}</span>${ui.toggle(st.m3u, 'id="sy-m3u"')}<small class="pl-help">${esc(t('sync.m3u_help'))}</small></div>
      <div class="sy-plan" id="sy-plan" role="status" aria-live="polite"></div>
      <div class="sy-run" id="sy-run" hidden></div>
      <div id="sy-msg" aria-live="polite"></div></div>`;
  }

  function planHtml(p) {
    const row = (icon, label, n, bytes, cls) => `<div class="sy-line ${cls || ''}">${icon}<span>${esc(label)}</span><b class="mono">${esc(nFiles(n))}</b><span class="mono">${esc(gb(bytes))}</span></div>`;
    const space = `${esc(t('sync.free', { size: gb(p.free) }))}${p.fs ? ` · ${esc(p.fs)}` : ''}${p.limit ? ` · ${esc(t('sync.limit_is', { size: gb(p.limit) }))}` : ''}`;
    return `<div class="sy-sum">
      ${row(I.download, t('sync.will_copy'), p.copy, p.copy_bytes, 'copy')}
      ${row(I.check, t('sync.already'), p.skip, p.skip_bytes, 'skip')}
      ${p.delete ? row(I.trash, t('sync.will_delete'), p.delete, p.delete_bytes, 'del') : ''}
      ${p.left_out ? row(I.warn, t('sync.left_out'), p.left_out, p.left_out_bytes, 'left') : ''}
      <small class="sy-space">${space}</small>
      ${p.too_large ? ui.notice('warn', esc(t('sync.too_large', { n: util.fmtNum(p.too_large) }))) : ''}
      ${p.kept ? `<small class="sy-kept">${esc(t('sync.kept', { n: util.fmtNum(p.kept) }))}</small>` : ''}
      ${p.space_conservative ? `<small class="sy-kept">${esc(t('sync.space_note'))}</small>` : ''}</div>`;
  }

  async function open(o) {
    if (live && live.back.isConnected) { live.back.querySelector('#sy-target').focus(); return; }
    const opts = o || {};
    const stNow = await HC.bridge.safe('get_sync_state');
    const last = (stNow && stNow.last) || {};
    const sources = await sourcesList(opts.sources);
    const st = {
      target: last.target || '',
      limit_gb: last.limit_mb ? +(last.limit_mb / 1024).toFixed(2) : '',
      strategy: STRATEGIES.includes(last.strategy) ? last.strategy : 'newest',
      remove: !!last.remove,
      m3u: last.m3u !== false,
      chosen: new Set(),
      confirmDelete: false,
      plan: null,
      running: !!(stNow && stNow.running),
    };
    if (opts.sources && opts.sources.length) opts.sources.forEach((s) => st.chosen.add(sourceKey(s.spec)));
    else (last.sources || []).forEach((s) => st.chosen.add(sourceKey(s)));
    const specOf = (k) => { const s = sources.find((x) => sourceKey(x.spec) === k); return s ? s.spec : null; };
    const collect = (back) => ({
      target: $('#sy-target', back).value.trim(),
      sources: [...st.chosen].map(specOf).filter(Boolean),
      limit_mb: Math.max(0, +$('#sy-limit', back).value || 0) * 1024,
      strategy: st.strategy,
      remove: st.remove,
      m3u: st.m3u,
      delete_key: st.plan && st.remove ? st.plan.delete_key : null, // nur bestätigte Löschungen (Review m4)
    });
    let planSeq = 0;
    const replan = async (back) => {
      st.confirmDelete = false;
      resetOk(back);
      const my = ++planSeq;
      const box = $('#sy-plan', back);
      const o2 = collect(back);
      if (!o2.target || !o2.sources.length) { st.plan = null; box.innerHTML = `<small class="sy-hint">${esc(t(!o2.target ? 'sync.need_target' : 'sync.need_source'))}</small>`; return; }
      box.classList.add('busy');
      if (!st.plan) box.innerHTML = `<small class="sy-hint">${esc(t('sync.checking'))}</small>`;
      const r = await HC.bridge.safe('plan_sync', o2);
      if (my !== planSeq || !back.isConnected) return;
      box.classList.remove('busy');
      if (!r || !r.ok) { st.plan = null; box.innerHTML = ui.notice('warn', esc((r && r.error) || t('err.generic'))); return; }
      st.plan = r.plan;
      box.innerHTML = planHtml(r.plan);
    };
    const schedule = util.debounce((back) => replan(back), 350);
    const okLabel = () => t(st.running ? 'sync.close' : 'sync.start');
    function resetOk(back) {
      const okBtn = back.querySelector('[data-act=ok]');
      okBtn.textContent = okLabel();
      okBtn.classList.remove('danger');
      okBtn.classList.add('primary');
    }
    function paintRun(back, d) {
      const box = $('#sy-run', back);
      if (!d) { box.hidden = true; return; }
      box.hidden = false;
      const pct = d.total_bytes ? Math.min(100, Math.round(((d.bytes || 0) / d.total_bytes) * 100)) : d.phase === 'done' ? 100 : 0;
      const doneTxt = d.phase === 'done' || d.phase === 'error'
        ? (d.phase === 'error' || d.ok === false ? ui.notice('warn', esc(d.error || t('sync.done_errors', { failed: util.fmtNum(d.failed || 0) }))) : ui.notice(d.cancelled ? 'warn' : 'ok', esc(t(d.cancelled ? 'sync.toast_cancelled' : 'sync.toast_done', { copied: util.fmtNum(d.copied || 0), skipped: util.fmtNum(d.skipped || 0), deleted: util.fmtNum(d.deleted || 0) }))))
        : '';
      const label = t('sync.running', { done: util.fmtNum(d.copied || 0), total: util.fmtNum(d.total || 0), size: gb(d.bytes), all: gb(d.total_bytes) });
      const bar = box.querySelector('.sy-prog .bar');
      if (d.phase === 'progress' && bar && box.querySelector('#sy-cancel')) {
        /* nur Teile aktualisieren: der Abbrechen-Knopf bleibt (Fokus, Tastatur) */
        bar.style.width = `${pct}%`;
        bar.style.setProperty('--p', pct);
        box.querySelector('.sy-prog .unit').textContent = label;
        let cur = box.querySelector('.sy-cur');
        if (!cur) { cur = document.createElement('small'); cur.className = 'sy-cur'; box.appendChild(cur); }
        cur.textContent = d.current || '';
        cur.title = d.current || '';
        return;
      }
      box.innerHTML = `<div class="sy-prog"><div class="progress${d.total_bytes ? '' : ' indet'}"><div class="bar kick" style="width:${pct}%;--p:${pct}"></div></div>
        <span class="unit mono">${esc(label)}</span>
        ${d.phase === 'start' || d.phase === 'progress' ? `<button type="button" class="btn sm danger" id="sy-cancel">${I.x}${esc(t('sync.stop'))}</button>` : ''}</div>
        ${d.current && d.phase === 'progress' ? `<small class="sy-cur" title="${esc(d.current)}">${esc(d.current)}</small>` : ''}${doneTxt}`;
    }
    await ui.modal({
      title: t('sync.title'),
      kind: 'sy-modal',
      okLabel: okLabel(),
      cancelLabel: t('sync.close'),
      body: body(st, sources),
      onOpen(back) {
        live = { back, paint: (d) => paintRun(back, d) };
        if (st.running && stNow.state) paintRun(back, stNow.state);
        $('#sy-browse', back).addEventListener('click', async () => {
          const r = await HC.bridge.safe('pick_folder', $('#sy-target', back).value);
          if (r && r.path) { $('#sy-target', back).value = r.path; replan(back); }
        });
        $('#sy-target', back).addEventListener('input', () => schedule(back));
        $('#sy-limit', back).addEventListener('input', () => schedule(back));
        $('#sy-sources', back).addEventListener('change', (e) => {
          const k = e.target.dataset.src;
          if (!k) return;
          if (e.target.checked) st.chosen.add(k); else st.chosen.delete(k);
          schedule(back);
        });
        $('#sy-strat', back).addEventListener('click', (e) => {
          const b = e.target.closest('[data-s]');
          if (!b) return;
          st.strategy = b.dataset.s;
          $$('#sy-strat [data-s]', back).forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
          replan(back);
        });
        $('#sy-remove', back).addEventListener('click', (e) => { st.remove = !st.remove; ui.setToggle(e.currentTarget, st.remove); replan(back); });
        $('#sy-m3u', back).addEventListener('click', (e) => { st.m3u = !st.m3u; ui.setToggle(e.currentTarget, st.m3u); replan(back); });
        $('#sy-run', back).addEventListener('click', async (e) => {
          if (!e.target.closest('#sy-cancel')) return;
          e.target.closest('#sy-cancel').disabled = true;
          await HC.bridge.safe('cancel_sync');
        });
        replan(back);
      },
      async onOk(back) {
        if (st.running) return true; // «Schliessen»: der Abgleich läuft im Hintergrund weiter
        const okBtn = back.querySelector('[data-act=ok]');
        const msg = $('#sy-msg', back);
        msg.innerHTML = '';
        const o2 = collect(back);
        if (!st.plan) { await replan(back); if (!st.plan) return false; }
        if (!st.plan.copy && !st.plan.delete && !o2.m3u) { msg.innerHTML = ui.notice('info', esc(t('sync.nothing'))); return false; }
        if (o2.remove && st.plan.delete && !st.confirmDelete) {
          /* Löschen nur nach Rückfrage im Dialog selbst (zweiter Klick) */
          st.confirmDelete = true;
          okBtn.textContent = t('sync.start_delete', { n: util.fmtNum(st.plan.delete) });
          okBtn.classList.remove('primary');
          okBtn.classList.add('danger');
          msg.innerHTML = ui.notice('warn', `${esc(t('sync.confirm_delete', { n: util.fmtNum(st.plan.delete), size: gb(st.plan.delete_bytes) }))}<br><small>${(st.plan.delete_items || []).slice(0, 5).map((d) => esc(d.rel)).join('<br>')}</small>`);
          return false;
        }
        ui.busy(okBtn, true);
        const r = await HC.bridge.safe('start_sync', o2);
        ui.busy(okBtn, false);
        if (!r || !r.ok) {
          if (r && r.plan) { st.plan = r.plan; st.confirmDelete = false; resetOk(back); $('#sy-plan', back).innerHTML = planHtml(r.plan); } // Ziel hat sich geändert: neuer Plan
          msg.innerHTML = ui.notice('warn', esc((r && r.error) || t('err.generic')));
          return false;
        }
        st.running = true;
        st.confirmDelete = false;
        resetOk(back);
        paintRun(back, { phase: 'start', copied: 0, total: r.plan.copy, bytes: 0, total_bytes: r.plan.copy_bytes });
        return false; // offen lassen: Fortschritt im Dialog
      },
    });
    live = null;
  }

  HC.sync = { open };

  /* Fortschritt in den offenen Dialog, Ergebnis immer als Toast (auch bei geschlossenem Dialog). */
  HC.bridge.on('sync', (d) => {
    if (live && live.back.isConnected) live.paint(d);
    if (d.phase === 'done') {
      ui.toast(t(d.cancelled ? 'sync.toast_cancelled' : 'sync.toast_done', { copied: util.fmtNum(d.copied || 0), skipped: util.fmtNum(d.skipped || 0), deleted: util.fmtNum(d.deleted || 0) }), d.cancelled || d.failed ? 'warn' : 'ok', 6000);
      if (live && live.back.isConnected) {
        const okBtn = live.back.querySelector('[data-act=ok]');
        if (okBtn) okBtn.textContent = t('sync.close');
      }
    } else if (d.phase === 'error') ui.toast(d.error || t('err.generic'), 'err');
  });
})();
