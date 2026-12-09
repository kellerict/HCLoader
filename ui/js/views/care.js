/* =====================================================================
   views/care.js – Import & Prüfung (v0.13.0): Unteransicht der Bibliothek (HC.care, #library/import, #library/check)

   Import: Ordner wählen (pick_folder) -> start_import (Event "import": listing/scanning/done/cancelled/error) ->
   Vorschau get_import_preview: Neu / Gehört zur Bibliothek / Duplikat / Unbekannt mit Häkchen pro Zeile ->
   commit_import({include, move}) -> Event "import" phase "committed". Angehaltenes Einlesen geht im selben Ordner weiter.
   Dateien werden nie verändert; verschoben nur mit «In den Musikordner verschieben».

   Prüfung: start_library_check (Event "library_check") -> Bericht get_library_check: fehlende Dateien, Dateien
   ohne Eintrag (-> Import), Tag-Probleme (-> neu taggen), Archiv ohne Eintrag / Eintrag ohne Archiv.
   «Alle sicheren beheben» = repair_library({safe:true}); Entfernen/Archivzeile löschen nur einzeln mit Bestätigung.
   Nie wird eine Datei gelöscht. Vertrag: docs/bridge-api.md «Import and library care».
   ===================================================================== */
(function () {
  'use strict';
  const HC = window.HC;
  const { $, util, ui } = HC;
  const { esc } = util;
  const t = (k, v) => HC.t(k, v);
  const I = HC.icons;
  const CATS = ['new', 'match', 'duplicate', 'unknown'];
  const KINDS = ['missing', 'orphans', 'tags', 'archive_only', 'archive_missing'];
  const PAGE = 150;

  let el = null;
  let hooks = {};
  let open = false;
  let tab = 'import';
  /* Import */
  let st = null; // get_import_status
  let scan = null; // laufend: {phase, scanned, total, current}
  let pv = null; // get_import_preview
  let picked = new Set(); // Pfade mit Häkchen
  let filter = 'all';
  let query = '';
  let limit = PAGE;
  let folder = '';
  let useFp = true;
  let move = false;
  let committing = null; // {done, total}
  /* Prüfung */
  let report = null;
  let checking = null; // {phase, done, total}
  let checkTags = true;
  const shown = {}; // pro Art: wie viele Einträge gezeigt

  const fail = (r) => { if (r && r.ok === false) ui.toast(r.error || t('err.generic'), 'err'); };
  const busyImport = () => !!(scan || committing || (st && (st.running || st.committing)));

  /* ---------- Gerüst ---------- */
  function shell() {
    el.innerHTML = `
      <div class="view-head co-head care-head">
        <button type="button" class="iconbtn co-back" data-c="back" title="${esc(t('care.back'))}" aria-label="${esc(t('care.back'))}">${I.left}</button>
        <h2 class="glitch" data-text="${esc(t('care.title'))}">${esc(t('care.title'))}</h2><span class="sub">${esc(t('care.sub'))}</span>
        <div class="seg care-tabs" role="tablist" aria-label="${esc(t('care.title'))}">
          <button type="button" role="tab" id="care-t-import" data-tab="import" aria-controls="care-body">${esc(t('care.tab_import'))}</button>
          <button type="button" role="tab" id="care-t-check" data-tab="check" aria-controls="care-body">${esc(t('care.tab_check'))}</button>
        </div>
      </div>
      <div class="scroll care-scroll" id="care-scroll"><div id="care-body" role="tabpanel"></div></div>
      <div class="care-foot" id="care-foot" hidden></div>`;
  }
  function paintTabs() {
    el.querySelectorAll('[data-tab]').forEach((b) => {
      const on = b.dataset.tab === tab;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    const body = $('#care-body', el);
    if (body) body.setAttribute('aria-labelledby', `care-t-${tab}`);
  }
  function paint() {
    if (!open) return;
    paintTabs();
    if (tab === 'import') paintImport();
    else paintCheck();
  }

  /* ---------- Import ---------- */
  function progressBox(label, done, total, cancelKey, extra) {
    const pct = total ? Math.round((done / total) * 100) : 0;
    return `<div class="care-prog" role="status" aria-live="polite">
      <div class="progress${total ? '' : ' indet'}"><div class="bar kick" style="width:${pct}%;--p:${pct}"></div></div>
      <div class="care-prog-line"><span>${esc(label)}</span>${extra ? `<small class="mono">${esc(extra)}</small>` : ''}
      ${cancelKey ? `<button type="button" class="btn sm ghost" data-c="${cancelKey}">${I.pause}${esc(t('care.pause'))}</button>` : ''}</div></div>`;
  }
  function paintImport() {
    const body = $('#care-body', el), foot = $('#care-foot', el);
    foot.hidden = true;
    if (committing) {
      body.innerHTML = progressBox(t('care.committing', { done: util.fmtNum(committing.done || 0), total: util.fmtNum(committing.total || 0) }), committing.done || 0, committing.total || 0, 'cancel-import');
      return;
    }
    if (scan) {
      const label = scan.phase === 'listing' ? t('care.listing') : t('care.scanning', { done: util.fmtNum(scan.scanned || 0), total: util.fmtNum(scan.total || 0) });
      body.innerHTML = `<div class="care-card">${progressBox(label, scan.scanned || 0, scan.total || 0, 'cancel-import', scan.current || '')}
        <p class="fhint">${esc(t('care.scan_hint'))}</p></div>`;
      return;
    }
    if (pv && pv.rows) { paintPreview(body, foot); return; }
    const resumable = st && st.resumable;
    const fpOff = st && st.ffmpeg === false;
    const last = st && st.last;
    body.innerHTML = `<div class="care-card care-start">
      <h3>${esc(t('care.import_h'))}</h3>
      <p class="care-lead">${esc(t('care.import_lead'))}</p>
      ${resumable ? ui.notice('info', `${esc(t('care.resume_text', { path: st.root || '', n: util.fmtNum(st.scanned || 0), total: util.fmtNum(st.total || 0) }))}
        <span class="care-inline"><button type="button" class="btn sm primary" data-c="resume">${I.play}${esc(t('care.resume'))}</button>
        <button type="button" class="btn sm ghost" data-c="discard">${I.x}${esc(t('care.discard'))}</button></span>`) : ''}
      <div class="care-row"><label class="care-lbl" for="care-folder">${esc(t('care.folder'))}</label>
        <input class="input mono wide" id="care-folder" value="${esc(folder)}" spellcheck="false" autocomplete="off" placeholder="${esc(t('care.folder_ph'))}">
        <button type="button" class="btn sm" data-c="browse">${I.folder}${esc(t('set.browse'))}</button></div>
      <label class="check"><input type="checkbox" id="care-fp"${useFp && !fpOff ? ' checked' : ''}${fpOff ? ' disabled' : ''}>${esc(t('care.opt_fp'))}</label>
      <div class="fhint care-sub">${esc(t(fpOff ? 'care.opt_fp_off' : 'care.opt_fp_help'))}</div>
      <label class="check"><input type="checkbox" id="care-move"${move ? ' checked' : ''}>${esc(t('care.opt_move'))}</label>
      <div class="fhint care-sub">${esc(t('care.opt_move_help'))}</div>
      <div class="care-acts"><button type="button" class="btn primary" data-c="scan"${folder ? '' : ' disabled'}>${I.search}${esc(t('care.scan'))}</button></div>
      <p class="care-safe">${I.check}<span>${esc(t('care.safe_note'))}</span></p>
      ${last ? `<p class="care-last">${esc(t('care.last', { when: util.fmtWhen(last.at), added: util.fmtNum(last.added || 0), relinked: util.fmtNum(last.relinked || 0) }))}</p>` : ''}
    </div>`;
  }
  function reasonText(r) {
    const m = r.match || {};
    const vars = { title: m.title || m.id || '', path: m.path ? m.path.split(/[\\/]/).pop() : '' };
    return t(`care.reason.${r.reason}`, vars);
  }
  function visibleRows() {
    const q = util.norm(query.trim());
    return pv.rows.filter((r) => (filter === 'all' || r.category === filter) && (!q || util.norm(`${r.title} ${r.artist} ${r.name} ${r.id || ''}`).includes(q)));
  }
  function rowHtml(r) {
    const conf = r.confidence ? `<span class="care-conf ${r.confidence}" title="${esc(t(`care.via.${r.via || 'none'}`))}">${esc(t(`care.conf.${r.confidence}`))}</span>` : '';
    const dur = r.duration ? util.fmtDur(r.duration) : '–';
    return `<tr data-path="${esc(r.path)}" class="cat-${r.category}${picked.has(r.path) ? ' on' : ''}">
      <td class="c-chk"><label class="check"><input type="checkbox" data-pick${picked.has(r.path) ? ' checked' : ''}${r.can_include ? '' : ' disabled'} aria-label="${esc(t('care.include', { name: r.name }))}"></label></td>
      <td class="clip"><div class="care-file"><b title="${esc(r.title)}">${esc(r.title)}</b><small title="${esc(r.path)}">${r.artist ? `${esc(r.artist)} · ` : ''}${esc(r.name)}</small></div></td>
      <td><span class="care-cat cat-${r.category}">${esc(t(`care.cat.${r.category}`))}</span>${conf}${r.platform === 'local' ? ui.pbadge('local') : ''}</td>
      <td class="clip"><span class="care-why" title="${esc(reasonText(r))}">${esc(reasonText(r))}</span></td>
      <td class="num mono">${esc(dur)}</td>
      <td class="num mono">${r.size_mb != null ? esc(util.fmtSize(r.size_mb)) : ''}</td></tr>`;
  }
  function paintPreview(body, foot) {
    const c = pv.counts || {};
    const rows = visibleRows();
    const page = rows.slice(0, limit);
    const chips = ['all'].concat(CATS).map((k) => {
      const n = k === 'all' ? pv.total : c[k] || 0;
      return `<button type="button" class="chip care-chip cat-${k}${filter === k ? ' on' : ''}" data-filter="${k}" aria-pressed="${filter === k}">${esc(t(`care.cat.${k}`))} <b>${util.fmtNum(n)}</b></button>`;
    }).join('');
    body.innerHTML = `<div class="care-pv-top">
        <div class="care-pv-head"><h3>${esc(t('care.preview_h'))}</h3><small class="mono" title="${esc(pv.root || '')}">${esc(pv.root || '')}</small></div>
        <div class="care-chips" role="group" aria-label="${esc(t('care.filter'))}">${chips}</div>
        <div class="care-pv-tools"><div class="search-wrap">${I.search}<input class="input" id="care-q" value="${esc(query)}" placeholder="${esc(t('care.search'))}" aria-label="${esc(t('care.search'))}" spellcheck="false" autocomplete="off"></div>
          <button type="button" class="linkbtn" data-c="all">${esc(t('care.select_all'))}</button><button type="button" class="linkbtn" data-c="none">${esc(t('care.select_none'))}</button></div>
        ${pv.truncated ? ui.notice('warn', esc(t('care.truncated', { n: util.fmtNum(pv.rows.length), total: util.fmtNum(pv.total) }))) : ''}
      </div>
      ${rows.length ? `<table class="care-table"><thead><tr><th class="c-chk"><span class="sr-only">${esc(t('care.col_include'))}</span></th><th>${esc(t('care.col_file'))}</th><th class="c-cat">${esc(t('care.col_cat'))}</th><th>${esc(t('care.col_why'))}</th><th class="num c-dur">${esc(t('care.col_dur'))}</th><th class="num c-size">${esc(t('care.col_size'))}</th></tr></thead>
        <tbody>${page.map(rowHtml).join('')}</tbody></table>
        ${rows.length > page.length ? `<div class="care-more"><button type="button" class="btn sm ghost" data-c="more">${esc(t('care.more', { n: util.fmtNum(rows.length - page.length) }))}</button></div>` : ''}`
        : `<div class="empty"><h4>${esc(t('care.empty_h'))}</h4><p>${esc(t(pv.total ? 'care.empty_filter' : 'care.empty_text'))}</p></div>`}`;
    const n = picked.size;
    foot.hidden = false;
    foot.innerHTML = `<span class="care-count" role="status" aria-live="polite">${esc(t('care.chosen', { n: util.fmtNum(n), count: n }))}</span>
      <label class="check"><input type="checkbox" id="care-move2"${move ? ' checked' : ''}>${esc(t('care.opt_move'))}</label>
      <span class="spacer"></span>
      <button type="button" class="btn ghost" data-c="discard">${I.x}${esc(t('care.discard'))}</button>
      <button type="button" class="btn primary" data-c="commit"${n ? '' : ' disabled'}>${I.plus}${esc(t('care.commit', { n: util.fmtNum(n), count: n }))}</button>`;
  }

  async function loadImport() {
    const s = await HC.bridge.safe('get_import_status');
    if (!s || !open) return;
    st = s;
    if (!folder && s.root) folder = s.root;
    if (s.running && !scan) scan = { phase: 'scanning', scanned: s.scanned || 0, total: s.total || 0 };
    if (s.committing && !committing) committing = { done: 0, total: 0 };
    if (!s.running && !s.committing && s.has_result && !pv) await loadPreview();
    else paint();
  }
  async function loadPreview() {
    const r = await HC.bridge.safe('get_import_preview');
    if (!r || !open) return;
    if (r.ok === false) { fail(r); return; }
    pv = r;
    picked = new Set(r.rows.filter((x) => x.include).map((x) => x.path));
    filter = 'all';
    limit = PAGE;
    paint();
  }
  async function startScan(resume) {
    const f = resume && st && st.root ? st.root : ($('#care-folder', el) || {}).value || folder;
    folder = String(f || '').trim();
    if (!folder) return;
    const fp = $('#care-fp', el);
    if (fp) useFp = fp.checked;
    const r = await HC.bridge.safe('start_import', { folder, fingerprint: useFp });
    if (r && r.ok) { scan = { phase: 'listing', scanned: 0, total: 0 }; pv = null; paint(); }
    else fail(r);
  }
  async function commit() {
    if (!picked.size) return;
    const n = picked.size;
    const yes = await ui.confirm(t('care.commit_title'), t(move ? 'care.commit_text_move' : 'care.commit_text', { n: util.fmtNum(n), count: n }), { okLabel: t('care.commit', { n: util.fmtNum(n), count: n }) });
    if (!yes) return;
    const r = await HC.bridge.safe('commit_import', { include: [...picked], move });
    if (r && r.ok) { committing = { done: 0, total: n }; paint(); }
    else fail(r);
  }
  async function discard() {
    const r = await HC.bridge.safe('discard_import');
    if (r && r.ok) { pv = null; picked.clear(); st = null; scan = null; await loadImport(); }
    else fail(r);
  }

  /* ---------- Prüfung ---------- */
  const KIND_ICON = { missing: 'file_x', orphans: 'folder', tags: 'tag', archive_only: 'db', archive_missing: 'db' };
  function itemHtml(kind, e) {
    const acts = (e.actions || []).map((a) => {
      const label = t(`care.act.${a}`);
      const cls = a === 'forget' || a === 'archive_remove' ? 'ghost' : a === 'relink' || a === 'retag' || a === 'archive_add' ? '' : 'ghost';
      const foreign = a === 'retag' && !e.ours ? ` data-foreign="1" data-moves="${e.moves ? 1 : 0}" data-title="${esc(e.title || e.id || '')}"` : '';
      return `<button type="button" class="btn sm ${cls}" data-act="${a}" data-kind="${kind}" data-id="${esc(e.id || '')}" data-path="${esc(e.path || e.candidate || '')}"${foreign}>${esc(label)}</button>`;
    }).join('');
    let main = '', sub = '';
    if (kind === 'missing') { main = e.title || e.id; sub = e.candidate ? t('care.found_at', { path: e.candidate }) : e.file_path || ''; }
    else if (kind === 'orphans') { main = e.name; sub = e.path; }
    else if (kind === 'tags') { main = e.title || e.id; sub = `${t(`care.problem.${e.problem}`)}${e.ours ? '' : ` · ${t('care.foreign')}`} · ${e.file_path}`; }
    else if (kind === 'archive_only') { main = e.line; sub = t(e.status ? 'care.archive_status' : 'care.archive_no_row', { status: e.status ? t(`status.${e.status}`) : '' }); }
    else { main = e.title || e.id; sub = e.id; }
    return `<li class="care-item"><div class="care-file"><b title="${esc(main)}">${esc(main)}</b><small title="${esc(sub)}">${esc(sub)}</small></div><div class="care-item-acts">${acts}</div></li>`;
  }
  function paintCheck() {
    const body = $('#care-body', el), foot = $('#care-foot', el);
    foot.hidden = true;
    const intro = `<div class="care-card care-start">
      <h3>${esc(t('care.check_h'))}</h3>
      <p class="care-lead">${esc(t('care.check_lead'))}</p>
      <label class="check"><input type="checkbox" id="care-tags"${checkTags ? ' checked' : ''}${checking ? ' disabled' : ''}>${esc(t('care.opt_tags'))}</label>
      <div class="care-acts"><button type="button" class="btn${report ? '' : ' primary'}" data-c="check"${checking ? ' disabled' : ''}>${I.refresh}${esc(t(report ? 'care.check_again' : 'care.check'))}</button>
      ${report ? `<span class="care-when">${esc(t('care.checked', { when: util.fmtWhen(report.checked_at) }))}</span>` : ''}</div>
      <p class="care-safe">${I.check}<span>${esc(t('care.check_safe'))}</span></p></div>`;
    if (checking) {
      const label = checking.phase === 'files' ? t('care.check_files') : checking.phase === 'repair' ? t('care.repairing', { done: util.fmtNum(checking.done || 0), total: util.fmtNum(checking.total || 0) }) : t('care.check_progress', { done: util.fmtNum(checking.done || 0), total: util.fmtNum(checking.total || 0) });
      body.innerHTML = intro + progressBox(label, checking.done || 0, checking.total || 0, checking.phase === 'repair' ? '' : 'cancel-check');
      return;
    }
    if (!report) { body.innerHTML = intro; return; }
    const c = report.counts || {};
    const total = KINDS.reduce((a, k) => a + (c[k] || 0), 0);
    const head = total
      ? `<div class="care-sum"><span>${esc(t('care.found', { n: util.fmtNum(total), count: total }))}</span>
          <button type="button" class="btn primary" data-c="safe"${report.safe ? '' : ' disabled'}>${I.check}${esc(t('care.fix_safe', { n: util.fmtNum(report.safe || 0), count: report.safe || 0 }))}</button></div>`
      : ui.notice('ok', esc(t('care.all_good')));
    const root = report.root_ok === false ? ui.notice('warn', esc(t('care.root_down', { path: report.root || '' }))) : '';
    const sections = KINDS.filter((k) => c[k]).map((k) => {
      const items = (report.items && report.items[k]) || [];
      const n = shown[k] || 40;
      const bulk = k === 'orphans' ? `<button type="button" class="btn sm" data-c="import-orphans">${I.plus}${esc(t('care.import_all', { n: util.fmtNum(items.length), count: items.length }))}</button>` : '';
      return `<details class="care-sec" data-kind="${k}"${c[k] <= 20 ? ' open' : ''}><summary>${I[KIND_ICON[k]] || ''}<b>${esc(t(`care.kind.${k}`))}</b><span class="care-n">${util.fmtNum(c[k])}</span><span class="care-sec-help">${esc(t(`care.kind_help.${k}`))}</span></summary>
        ${bulk ? `<div class="care-bulk">${bulk}</div>` : ''}
        <ul class="care-items">${items.slice(0, n).map((e) => itemHtml(k, e)).join('')}</ul>
        ${items.length > n ? `<button type="button" class="btn sm ghost" data-more-kind="${k}">${esc(t('care.more', { n: util.fmtNum(items.length - n) }))}</button>` : ''}
        ${c[k] > items.length ? `<p class="fhint">${esc(t('care.capped', { n: util.fmtNum(items.length), total: util.fmtNum(c[k]) }))}</p>` : ''}</details>`;
    }).join('');
    body.innerHTML = intro + root + head + sections;
  }
  async function loadCheck() {
    const r = await HC.bridge.safe('get_library_check');
    if (!r || !open) return;
    report = r.report || null;
    if (r.running && !checking) checking = { phase: 'library', done: 0, total: 0 };
    paint();
  }
  async function startCheck() {
    const tg = $('#care-tags', el);
    if (tg) checkTags = tg.checked;
    const r = await HC.bridge.safe('start_library_check', { tags: checkTags });
    if (r && r.ok) { checking = { phase: 'files', done: 0, total: 0 }; paint(); }
    else fail(r);
  }
  async function repair(opts, btn) {
    if (btn) ui.busy(btn, true);
    checking = { phase: 'repair', done: 0, total: 0 };
    paint();
    const r = await HC.bridge.safe('repair_library', opts);
    checking = null;
    if (r && r.ok) ui.toast(t('care.repaired', { n: util.fmtNum(r.done || 0), count: r.done || 0, failed: util.fmtNum(r.failed || 0) }), r.failed ? 'warn' : 'ok', 4200);
    else fail(r);
    await loadCheck();
  }
  async function onAct(b) {
    const a = b.dataset.act, kind = b.dataset.kind, id = b.dataset.id, path = b.dataset.path;
    if (a === 'import') {
      tab = 'import';
      folder = report && report.root ? report.root : folder;
      const r = await HC.bridge.safe('start_import', { folder, files: [path], fingerprint: useFp });
      if (r && r.ok) { scan = { phase: 'listing', scanned: 0, total: 0 }; pv = null; }
      else fail(r);
      paint();
      return;
    }
    if (a === 'forget' || a === 'archive_remove') {
      const yes = await ui.confirm(t(`care.confirm.${a}_title`), t(`care.confirm.${a}`), { okLabel: t(`care.act.${a}`), danger: true, kind: 'warn' });
      if (!yes) return;
    }
    /* Review v0.13.0 M1: eine Datei ohne unseren ID-Tag (z.B. importiert) wird nur einzeln und nach einer
       Bestätigung neu getaggt, die aufzählt, was sich ändert (Tags, Cover/Kapitel, Umbenennen/Verschieben). */
    let confirmed = false;
    if (a === 'retag' && b.dataset.foreign) {
      const li = (k) => `<li>${esc(t(`care.confirm.${k}`))}</li>`;
      const body = `<p>${esc(t('care.confirm.retag_intro', { title: b.dataset.title || id }))}</p>
        <ul class="care-changes">${li('retag_tags')}${li('retag_cover')}${b.dataset.moves === '1' ? li('retag_move') : ''}</ul>
        <p class="fhint">${esc(t('care.confirm.retag_keep'))}</p>`;
      const yes = await ui.modal({ title: t('care.confirm.retag_title'), body, okLabel: t('care.confirm.retag_ok'), kind: 'warn' });
      if (!yes) return;
      confirmed = true;
    }
    repair({ actions: [{ kind, action: a, id, path, ...(confirmed ? { confirmed: true } : {}) }] }, b);
  }
  async function importOrphans() {
    const items = (report && report.items && report.items.orphans) || [];
    if (!items.length) return;
    tab = 'import';
    folder = report.root || folder;
    const r = await HC.bridge.safe('start_import', { folder, files: items.map((e) => e.path), fingerprint: useFp });
    if (r && r.ok) { scan = { phase: 'listing', scanned: 0, total: items.length }; pv = null; }
    else fail(r);
    paint();
  }

  /* ---------- Ereignisse ---------- */
  async function onClick(e) {
    const tb = e.target.closest('[data-tab]');
    if (tb) { if (tb.dataset.tab !== tab) HC.app.go('library', tb.dataset.tab); return; }
    const f = e.target.closest('[data-filter]');
    if (f) { filter = f.dataset.filter; limit = PAGE; paint(); return; }
    const mk = e.target.closest('[data-more-kind]');
    if (mk) { shown[mk.dataset.moreKind] = (shown[mk.dataset.moreKind] || 40) + 200; paint(); return; }
    const act = e.target.closest('[data-act]');
    if (act && !act.disabled) { onAct(act); return; }
    const b = e.target.closest('[data-c]');
    if (!b || b.disabled) return;
    const c = b.dataset.c;
    if (c === 'back') HC.app.go('library');
    else if (c === 'browse') {
      const r = await HC.bridge.safe('pick_folder', ($('#care-folder', el) || {}).value || folder);
      if (r && r.path) { folder = r.path; paint(); }
    } else if (c === 'scan') startScan(false);
    else if (c === 'resume') startScan(true);
    else if (c === 'discard') discard();
    else if (c === 'cancel-import') { HC.bridge.safe('cancel_import'); b.disabled = true; }
    else if (c === 'all') { visibleRows().forEach((r) => { if (r.can_include) picked.add(r.path); }); paint(); }
    else if (c === 'none') { visibleRows().forEach((r) => picked.delete(r.path)); paint(); }
    else if (c === 'more') { limit += PAGE * 2; paint(); }
    else if (c === 'commit') commit();
    else if (c === 'check') startCheck();
    else if (c === 'cancel-check') { HC.bridge.safe('cancel_library_check'); b.disabled = true; }
    else if (c === 'safe') {
      const n = report ? report.safe : 0;
      const yes = await ui.confirm(t('care.fix_safe_title'), t('care.fix_safe_text', { n: util.fmtNum(n), count: n }), { okLabel: t('care.fix_safe', { n: util.fmtNum(n), count: n }), warning: esc(t('care.fix_safe_rename')) });
      if (yes) repair({ safe: true }, b);
    } else if (c === 'import-orphans') importOrphans();
  }
  function onChange(e) {
    const p = e.target.closest('[data-pick]');
    if (p) {
      const tr = p.closest('[data-path]');
      if (!tr) return;
      if (p.checked) picked.add(tr.dataset.path); else picked.delete(tr.dataset.path);
      tr.classList.toggle('on', p.checked);
      const foot = $('#care-foot', el);
      const n = picked.size;
      $('.care-count', foot).textContent = t('care.chosen', { n: util.fmtNum(n), count: n });
      const cb = $('[data-c=commit]', foot);
      cb.disabled = !n;
      cb.lastChild.textContent = t('care.commit', { n: util.fmtNum(n), count: n });
      return;
    }
    if (e.target.id === 'care-move' || e.target.id === 'care-move2') move = e.target.checked;
    else if (e.target.id === 'care-fp') useFp = e.target.checked;
    else if (e.target.id === 'care-tags') checkTags = e.target.checked;
  }
  function onInput(e) {
    if (e.target.id === 'care-folder') {
      folder = e.target.value.trim();
      const b = $('[data-c=scan]', el);
      if (b) b.disabled = !folder;
    } else if (e.target.id === 'care-q') {
      query = e.target.value;
      searchLater();
    }
  }
  const searchLater = util.debounce(() => {
    if (!pv) return;
    limit = PAGE;
    paint();
    const q = $('#care-q', el);
    if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
  }, 200);
  function onKey(e) {
    /* Tabs: Pfeiltasten wechseln (WAI-ARIA tablist) */
    const tb = e.target.closest('[data-tab]');
    if (tb && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      HC.app.go('library', tab === 'import' ? 'check' : 'import');
      setTimeout(() => { const n = $(`[data-tab=${tab}]`, el); if (n) n.focus(); }, 0);
    }
  }

  function wire() {
    HC.bridge.on('import', (d) => {
      if (d.phase === 'listing' || d.phase === 'scanning') { scan = Object.assign(scan || {}, d); if (open && tab === 'import') paint(); return; }
      if (d.phase === 'committing') { committing = { done: d.done || 0, total: d.total || 0 }; if (open && tab === 'import') paint(); return; }
      if (d.phase === 'committed') {
        committing = null; pv = null; picked.clear();
        ui.toast(t('care.committed', { n: util.fmtNum((d.added || 0) + (d.relinked || 0)), count: (d.added || 0) + (d.relinked || 0), failed: util.fmtNum(d.failed || 0) }), d.failed ? 'warn' : 'ok', 5200);
        if (open) loadImport();
        return;
      }
      scan = null;
      if (d.phase === 'error') { committing = null; ui.toast(d.error || t('err.generic'), 'err'); }
      else if (d.phase === 'cancelled') ui.toast(t('care.paused'), 'info', 3600);
      if (open) { st = null; loadImport(); }
    });
    HC.bridge.on('library_check', (d) => {
      if (['files', 'library', 'repair'].includes(d.phase)) { checking = Object.assign(checking || {}, d); if (open && tab === 'check') paint(); return; }
      if (d.phase === 'repaired') return; // repair() lädt selbst nach
      checking = null;
      if (d.phase === 'error') ui.toast(d.error || t('err.generic'), 'err');
      if (open) loadCheck();
    });
  }

  HC.care = {
    /** root = Container in der Bibliothek; h = {opened(), closed(silent)} */
    init(root, h) {
      el = root;
      hooks = h || {};
      el.addEventListener('click', onClick);
      el.addEventListener('change', onChange);
      el.addEventListener('input', onInput);
      el.addEventListener('keydown', onKey);
      wire();
    },
    /** arg: "import" | "check" */
    async open(arg) {
      const fresh = !open;
      tab = arg === 'check' ? 'check' : arg === 'import' ? 'import' : tab;
      open = true;
      el.hidden = false;
      if (hooks.opened) hooks.opened();
      if (fresh) {
        shell();
        const m = (HC.settings.values && HC.settings.values.maintenance) || {};
        useFp = m.import_fingerprint !== false;
        move = !!m.import_move;
      }
      paint();
      if (tab === 'import') await loadImport();
      else await loadCheck();
      if (fresh && open) { const f = $(`[data-tab=${tab}]`, el); if (f) f.focus(); }
    },
    close(silent) {
      if (!open) return;
      open = false;
      el.hidden = true;
      el.innerHTML = '';
      if (hooks.closed) hooks.closed(silent);
    },
    active: () => open,
    reset() { st = null; scan = null; pv = null; picked = new Set(); report = null; checking = null; committing = null; folder = ''; query = ''; if (el) HC.care.close(true); },
  };
})();
