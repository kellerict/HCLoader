/* =====================================================================
   setup.js – Einrichtungsassistent (v0.15.0): HC.setup.open()
   Schritte: Sprache · Werkzeuge (Deno/ffmpeg mit Lösungsweg, «Erneut prüfen») · Musikordner (+ bestehende Sammlung
   danach importieren, v0.13.0) · YouTube-Tempo (Erklärung; «Ohne Rücksicht» nur in den Einstellungen) · Interessen
   (Genres, Festivals) · Watchlist-Vorschläge (lokale Vorlagen, kein Netz) · Analyse-Durchläufe. Jeder Schritt ist
   überspringbar («Assistent überspringen»), Zurück/Weiter per Tastatur; Escape = überspringen.
   Erster Start (get_setup_state.mode "first") öffnet ihn selbst; bestehende User bekommen nach dem Update einmal einen
   ruhigen Hinweis (mode "hint", setup_hint_seen). Wieder öffnen: Einstellungen › Allgemein.
   finish_setup speichert die Einstellungen (normale Prüfung) und legt die gewählten Quellen an.
   ===================================================================== */
(function () {
  'use strict';
  const HC = window.HC;
  const { $, $$, util, ui } = HC;
  const { esc } = util;
  const t = (k, v) => HC.t(k, v);
  const I = HC.icons;
  const STEPS = ['language', 'tools', 'folder', 'pace', 'interests', 'watchlist', 'analysis'];
  const PACES = ['gentle', 'more'];
  /* Gewählte Interessen zählen (Anzeige neben der Gruppenüberschrift) */
  const countSel = (root) => {
    root.querySelectorAll('.su-count').forEach((c) => {
      const n = root.querySelectorAll(`.su-chip[data-${c.dataset.count}][aria-pressed="true"]`).length;
      c.textContent = n ? `✓ ${n}` : '';
    });
  };

  let box = null;

  const toggle = (id, on, label, help) => `<div class="su-row"><div><b id="${id}-l">${esc(t(label))}</b>${help ? `<small>${esc(t(help))}</small>` : ''}</div>${ui.toggle(on, `id="${id}" aria-labelledby="${id}-l"`)}</div>`;

  function stepHtml(st) {
    const s = STEPS[st.i];
    const d = st.data;
    if (s === 'language') {
      const opts = ['auto', ...HC.i18n.SUPPORTED].map((c) => `<option value="${c}"${st.language === c ? ' selected' : ''}>${esc(c === 'auto' ? t('opt.general.language.auto') : HC.i18n.meta(c).name)}</option>`).join('');
      return `<p class="su-lead">${esc(t('setup.welcome'))}</p>
        <label class="pl-f"><span>${esc(t('set.general.language.label'))}</span><select class="select" id="su-lang">${opts}</select></label>
        <small class="su-note">${esc(t('setup.language_note'))}</small>`;
    }
    if (s === 'tools') {
      const tl = d.tools || {};
      const row = (name, ok, what, path) => `<div class="su-tool ${ok ? 'ok' : 'bad'}"><span class="led ${ok ? '' : 'err'}"></span><div><b>${esc(name)}</b> <span class="su-st">${esc(t(ok ? 'setup.tool_ok' : 'setup.tool_missing'))}</span><small>${esc(t(what))}</small>${ok ? '' : `<small class="mono">${esc(path || '')}</small>`}</div></div>`;
      const allOk = tl.deno_ok && tl.ffmpeg_ok;
      return `<p class="su-lead">${esc(t('setup.tools_lead'))}</p>
        ${row('Deno', tl.deno_ok, 'setup.deno_what', tl.deno_path)}${row('ffmpeg', tl.ffmpeg_ok, 'setup.ffmpeg_what', tl.ffmpeg_path)}
        ${allOk ? ui.notice('ok', esc(t('setup.tools_ok'))) : ui.notice('warn', esc(t('setup.fix_' + (tl.fix || 'venv'))))}
        <button type="button" class="btn sm ghost" id="su-recheck">${I.refresh}${esc(t('setup.recheck'))}</button>`;
    }
    if (s === 'folder') {
      return `<p class="su-lead">${esc(t('setup.folder_lead'))}</p>
        <label class="pl-f"><span>${esc(t('set.storage.target_dir.label'))}</span><div class="pl-folder"><input class="input mono" id="su-folder" value="${esc(st.target_dir)}" spellcheck="false" autocomplete="off">
          <button type="button" class="btn sm ghost" id="su-browse">${I.folder}${esc(t('pl.browse'))}</button></div></label>
        ${toggle('su-import', st.import_after, 'setup.import', 'setup.import_help')}`;
    }
    if (s === 'pace') {
      return `<p class="su-lead">${esc(t('setup.pace_lead'))}</p>
        <div class="seg su-pace" id="su-pace" role="radiogroup" aria-label="${esc(t('set.throttle.pace.label'))}">${PACES.map((p, n) => `<button type="button" role="radio" data-v="${p}" aria-checked="${st.pace === p}" class="${st.pace === p ? 'on' : ''}" tabindex="${st.pace === p || (!PACES.includes(st.pace) && n === 0) ? 0 : -1}">${esc(t('opt.throttle.pace.' + p))}</button>`).join('')}</div>
        <p class="su-desc" id="su-pace-desc">${PACES.includes(st.pace) ? '' : `<b>${esc(t('opt.throttle.pace.' + st.pace))}</b> – `}${t('set.pace.desc_' + st.pace)}</p>
        <small class="su-note">${esc(t('setup.pace_note'))}</small>`;
    }
    if (s === 'interests') {
      const chip = (kind, v, label) => `<button type="button" class="chip su-chip" data-${kind}="${esc(v)}" aria-pressed="${st[kind === 'g' ? 'genres' : 'fests'].has(v)}">${esc(label)}</button>`;
      const genres = HC.genres.names().filter((g) => g !== (d.unsorted || 'Unsortiert'));
      return `<p class="su-lead">${esc(t('setup.interests_lead'))}</p>
        <div class="su-grp" role="group" aria-labelledby="su-g-l"><b id="su-g-l">${esc(t('setup.genres'))}<span class="su-count" data-count="g"></span></b><div class="su-chips">${genres.map((g) => chip('g', g, g)).join('')}</div></div>
        <div class="su-grp" role="group" aria-labelledby="su-f-l"><b id="su-f-l">${esc(t('setup.festivals'))}<span class="su-count" data-count="f"></span></b><div class="su-chips">${(d.festivals || []).map((f) => chip('f', f.key, f.name)).join('')}</div></div>`;
    }
    if (s === 'watchlist') {
      const list = suggestions(st);
      return `<p class="su-lead">${esc(t('setup.watchlist_lead'))}</p>
        ${list.length ? `<div class="sy-sources su-sugg" id="su-sugg" role="group" aria-label="${esc(t('setup.watchlist_title'))}">${list.map((p) => `<label class="sy-src"><input type="checkbox" data-p="${esc(p.id)}"${st.picked.has(p.id) ? ' checked' : ''}><span>${esc(p.source.name)}</span><small class="mono">${esc(p.source.default_genre)}</small></label>`).join('')}</div>`
    : `<small class="su-note">${esc(t('setup.watchlist_none'))}</small>`}
        <small class="su-note">${esc(t('setup.watchlist_note'))}</small>`;
    }
    return `<p class="su-lead">${esc(t('setup.analysis_lead'))}</p>
      ${toggle('su-an-loudness', st.analysis.loudness, 'setup.an_loudness', 'setup.an_loudness_help')}
      ${toggle('su-an-tempo', st.analysis.tempo, 'setup.an_tempo', 'setup.an_tempo_help')}
      ${toggle('su-an-fingerprint', st.analysis.fingerprint, 'setup.an_fingerprint', 'setup.an_fingerprint_help')}
      <small class="su-note">${esc(t('setup.analysis_note'))}</small>`;
  }

  /** Nur die gegenüber dem Start geänderten Werte (rein, testbar über HC.setup.changes). */
  function changes(st, start) {
    const out = {};
    if (st.language !== start.language) out.language = st.language;
    if (st.target_dir.trim() !== String(start.target_dir || '').trim()) out.target_dir = st.target_dir.trim();
    if (st.pace !== start.pace && PACES.includes(st.pace)) out.pace = st.pace;
    const an = {};
    Object.keys(st.analysis).forEach((k) => { if (st.analysis[k] !== start.analysis[k]) an[k] = st.analysis[k]; });
    if (Object.keys(an).length) out.analysis = an;
    return out;
  }

  function suggestions(st) {
    return (st.data.presets || []).filter((p) => (p.kind === 'genre' ? st.genres.has(p.ref) : st.fests.has(p.ref)));
  }

  function paint(st) {
    const s = STEPS[st.i];
    const last = st.i === STEPS.length - 1;
    $('#su-title', box).textContent = t('setup.step_' + s);
    $('#su-count', box).textContent = t('setup.step_of', { n: st.i + 1, total: STEPS.length });
    $('#su-dots', box).innerHTML = STEPS.map((x, i) => `<i class="${i === st.i ? 'on' : i < st.i ? 'done' : ''}"></i>`).join('');
    $('#su-body', box).innerHTML = stepHtml(st);
    $('#su-back', box).disabled = st.i === 0;
    $('#su-next', box).innerHTML = last ? `${I.check}${esc(t('setup.finish'))}` : `${esc(t('setup.next'))}${I.right}`;
    $('#su-skip', box).textContent = t('setup.skip');
    $('#su-back', box).lastChild.textContent = t('setup.back');
    box.querySelector('.su').setAttribute('aria-label', t('setup.title'));
    $('#su-head', box).textContent = t('setup.title');
    wire(st);
    const first = $('#su-body', box).querySelector('select,input,[role=radio][tabindex="0"],.su-chip,button');
    (first || $('#su-next', box)).focus();
  }

  function wire(st) {
    const body = $('#su-body', box);
    const s = STEPS[st.i];
    if (s === 'language') {
      $('#su-lang', body).addEventListener('change', (e) => {
        st.language = e.target.value;
        HC.i18n.set(st.language === 'auto' ? (st.autoLang || 'auto') : st.language); // nur der Assistent wechselt sofort
        paint(st);
      });
    } else if (s === 'tools') {
      $('#su-recheck', body).addEventListener('click', async (e) => {
        ui.busy(e.currentTarget, true);
        const r = await HC.bridge.safe('get_setup_state', { recheck: true });
        if (!box) return;
        if (r && r.ok) st.data.tools = r.tools;
        paint(st);
        const again = $('#su-recheck', box);
        if (again) again.focus();
      });
    } else if (s === 'folder') {
      $('#su-folder', body).addEventListener('input', (e) => { st.target_dir = e.target.value; });
      $('#su-browse', body).addEventListener('click', async () => {
        const r = await HC.bridge.safe('pick_folder', st.target_dir);
        if (r && r.path && box) { st.target_dir = r.path; $('#su-folder', body).value = r.path; }
      });
      $('#su-import', body).addEventListener('click', (e) => { st.import_after = !st.import_after; ui.setToggle(e.currentTarget, st.import_after); });
    } else if (s === 'pace') {
      const g = $('#su-pace', body);
      const pick = (v) => {
        st.pace = v;
        $$('[data-v]', g).forEach((b) => { const on = b.dataset.v === v; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
        $('#su-pace-desc', body).innerHTML = t('set.pace.desc_' + v);
      };
      g.addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) pick(b.dataset.v); });
      g.addEventListener('keydown', (e) => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        const v = PACES[(PACES.indexOf(st.pace) + step + PACES.length) % PACES.length];
        pick(v);
        $(`[data-v="${v}"]`, g).focus();
      });
    } else if (s === 'interests') {
      countSel(body);
      body.addEventListener('click', (e) => {
        const b = e.target.closest('.su-chip');
        if (!b) return;
        const set = b.dataset.g != null ? st.genres : st.fests;
        const v = b.dataset.g != null ? b.dataset.g : b.dataset.f;
        if (set.has(v)) set.delete(v); else set.add(v);
        b.setAttribute('aria-pressed', set.has(v));
        countSel(body);
        st.autoPick = true;
      });
    } else if (s === 'watchlist') {
      const sg = $('#su-sugg', body);
      if (sg) sg.addEventListener('change', (e) => { const id = e.target.dataset.p; if (!id) return; if (e.target.checked) st.picked.add(id); else st.picked.delete(id); });
    } else {
      ['loudness', 'tempo', 'fingerprint'].forEach((k) => {
        $(`#su-an-${k}`, body).addEventListener('click', (e) => { st.analysis[k] = !st.analysis[k]; ui.setToggle(e.currentTarget, st.analysis[k]); });
      });
    }
  }

  function close() {
    if (!box) return;
    document.removeEventListener('keydown', box._onKey, true);
    box.remove();
    box = null;
  }

  async function open(o) {
    if (box) { $('#su-next', box).focus(); return; }
    const d = (o && o.state) || await HC.bridge.safe('get_setup_state');
    if (!d || !d.ok) return;
    hideHint();
    const v = d.values || {};
    const origLang = HC.i18n.lang;
    const st = {
      i: 0,
      data: d,
      language: (HC.settings.values && HC.settings.values.general.language) || v.language || 'auto',
      autoLang: origLang,
      target_dir: v.target_dir || '',
      import_after: false,
      pace: v.pace || 'gentle', // «unlimited» (nur in den Einstellungen wählbar) bleibt, solange der User nichts anklickt
      genres: new Set(),
      fests: new Set(),
      picked: new Set(),
      autoPick: false,
      analysis: Object.assign({ loudness: true, tempo: true, fingerprint: true }, v.analysis || {}),
    };
    /* Ausgangswerte: beim Abschliessen gehen nur geänderte Werte an finish_setup – ein wieder geöffneter Assistent
       überschreibt nichts, was der User nicht selbst angefasst hat (Review v0.15.0 m1). */
    const start = { language: st.language, target_dir: st.target_dir, pace: st.pace, analysis: Object.assign({}, st.analysis) };
    const prev = document.activeElement;
    box = document.createElement('div');
    box.className = 'modal-back su-back';
    box.innerHTML = `<div class="modal su" role="dialog" aria-modal="true" aria-labelledby="su-head" aria-describedby="su-title">
      <div class="su-top"><span class="su-ic" aria-hidden="true">${I.compass}</span><div><h3 id="su-head"></h3><small><span id="su-count"></span> · <span id="su-title"></span></small></div>
        <div class="su-dots" id="su-dots" aria-hidden="true"></div></div>
      <div class="modal-body su-body" id="su-body"></div>
      <div class="modal-foot su-foot"><button type="button" class="linkbtn" id="su-skip"></button><span class="spacer"></span>
        <button type="button" class="btn ghost" id="su-back">${I.left}<span></span></button>
        <button type="button" class="btn primary" id="su-next"></button></div></div>`;
    $('#overlays').appendChild(box);
    const restoreLang = () => { if (HC.i18n.lang !== origLang) HC.i18n.set(origLang); };
    const done = () => { close(); restoreLang(); if (prev && prev.isConnected && prev.focus) prev.focus(); };
    const skip = async () => {
      done();
      if (d.done) return; // schon einmal abgeschlossen/übersprungen: nur schliessen, Status bleibt (Review v0.15.0 m3)
      await HC.bridge.safe('finish_setup', { skipped: true });
      ui.toast(t('setup.skipped'), 'info', 4000);
    };
    const finish = async () => {
      const btn = $('#su-next', box);
      ui.busy(btn, true);
      const r = await HC.bridge.safe('finish_setup', {
        choices: changes(st, start),
        presets: [...st.picked].filter((id) => suggestions(st).some((p) => p.id === id)),
      });
      if (!box) return;
      ui.busy(btn, false);
      if (!r) return;
      if (!r.ok) {
        const msg = Object.values(r.errors || {}).join(' · ') || r.error || t('err.generic');
        const to = r.errors && r.errors['storage.target_dir'] ? STEPS.indexOf('folder') : st.i;
        st.i = to;
        paint(st);
        $('#su-body', box).insertAdjacentHTML('beforeend', ui.notice('warn', esc(msg)));
        return;
      }
      const importAfter = st.import_after;
      done();
      ui.toast(r.added ? t('setup.done_sources', { n: util.fmtNum(r.added), count: r.added }) : t('setup.done'), 'ok', 5000);
      if (importAfter) HC.app.go('library', 'import');
      if (r.values) HC.app.settingsSaved(r.values, r.language); // neue Sprache: die Oberfläche lädt neu
    };
    box._onKey = (e) => {
      if (!box || box.nextElementSibling) return; // ein Dialog darüber (Ordnerwahl o. ä.)
      if (ui.trapFocus(box.querySelector('.su'), e)) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); skip(); }
    };
    document.addEventListener('keydown', box._onKey, true);
    $('#su-skip', box).addEventListener('click', skip);
    $('#su-back', box).addEventListener('click', () => { if (st.i > 0) { st.i--; paint(st); } });
    $('#su-next', box).addEventListener('click', () => {
      if (st.i === STEPS.length - 1) { finish(); return; }
      st.i++;
      /* Vorschläge: beim ersten Besuch nach der Interessenwahl alle passenden vorwählen */
      if (STEPS[st.i] === 'watchlist' && st.autoPick) { suggestions(st).forEach((p) => st.picked.add(p.id)); st.autoPick = false; }
      paint(st);
    });
    paint(st);
  }

  /* ---------- Ruhiger Hinweis für bestehende User (einmal) ---------- */
  function hideHint() { const h = $('#su-hint'); if (h) h.remove(); }
  function showHint() {
    if ($('#su-hint')) return;
    const h = document.createElement('div');
    h.id = 'su-hint';
    h.className = 'su-hint';
    h.setAttribute('role', 'status');
    h.innerHTML = `<span class="su-ic" aria-hidden="true">${I.compass}</span><div><b>${esc(t('setup.hint_title'))}</b><small>${esc(t('setup.hint_text'))}</small></div>
      <button type="button" class="btn sm" id="su-hint-open">${esc(t('setup.hint_open'))}</button>
      <button type="button" class="iconbtn" id="su-hint-x" title="${esc(t('setup.hint_later'))}" aria-label="${esc(t('setup.hint_later'))}">${I.x}</button>`;
    document.body.appendChild(h);
    $('#su-hint-open', h).addEventListener('click', () => open());
    $('#su-hint-x', h).addEventListener('click', hideHint);
    HC.bridge.safe('setup_hint_seen');
  }

  /** Nach dem Laden der App (app.js): erster Start -> Assistent, bestehende User -> einmal der Hinweis. */
  async function boot() {
    const d = await HC.bridge.safe('get_setup_state');
    if (!d || !d.ok) return;
    if (d.mode === 'first') open({ state: d });
    else if (d.mode === 'hint') showHint();
  }

  HC.setup = { open, boot, changes, isOpen: () => !!box };
})();
