/* =====================================================================
   views/discover.js – Entdecken: Suche, Genre-Chips, Filter-Panel, Karten
   Die Filter laufen clientseitig auf den Treffern (Spiegel von core/filters.py).
   Plattform-Auswahl (aufklappbar): jede Plattform behält ihre letzten Treffer. «Alle» sucht
   die eingeschalteten Plattformen NACHEINANDER über den normalen Suchaufruf je Plattform
   (Throttle und Suchen/Stunde gelten je Plattform, nie parallel) und mischt die Treffer.
   Die Stichwort-Boxen im Filter-Panel sind ein Sitzungsfilter: Startwert = gespeicherte
   Einstellungen (Filter), Änderungen hier speichern nichts.
   ===================================================================== */
(function () {
  'use strict';
  const HC = window.HC;
  const { $, $$, util, fx, ui } = HC;
  const t = (k, v) => HC.t(k, v);
  const I = HC.icons;
  const PERIODS = ['all', '7d', '30d', '1y', 'year', 'custom'];
  const MIN_YEAR = 2005; // wie core/config.MIN_UPLOAD_YEAR
  const FALLBACK_GENRE = 'Unsortiert'; // hat keine Suchbegriffe
  const maxYear = () => new Date().getFullYear();
  const clampYear = (n) => Math.min(maxYear(), Math.max(MIN_YEAR, Math.round(n)));

  let el;
  let results = null; // null = noch keine Suche
  let searching = false;
  let blocked = new Set();
  const sel = new Set();
  const f = { min: 10, max: 0, period: 'all', year: 0, from: '', to: '', inc: [], exc: [], hide: true, blacklist: true, genres: new Set() };
  let incEd, excEd;
  /* Womit die angezeigten Treffer gesucht wurden (für «Gesucht mit …» und den Veraltet-Hinweis). */
  let last = null; // {query, effective, genre, year, known}
  let platform = 'youtube'; // oder ALL
  const ALL = 'all';
  const STORE_KEY = 'hcl.discover.platform';
  let progress = null; // «Alle»: {p, i, n} – welche Plattform gerade gesucht wird
  let menuOpen = false;
  let showHidden = false; // v0.12.0: Liste «ausgefiltert» offen?
  const stash = {}; // Treffer der gerade nicht gezeigten Plattform: {results, last}
  /* v0.12.0: Details (Dauer) nachladen – YouTube-Treffer ohne Dauer werden nach der Suche einzeln
     im Hintergrund aufgelöst (Backend: resolve_details, Events «details»/«details_done»).
     {job, wait:Set<id>, done, total, stopped, message, running} – null = nichts nachzuladen. */
  let details = null;
  let lastJob = 0; // höchste bekannte Job-Nummer: spätere Events alter Jobs werden ignoriert

  function defaultsFromSettings() {
    const s = HC.settings.values.filters;
    f.min = s.min_duration / 60;
    f.max = s.max_duration / 60;
    f.period = PERIODS.includes(s.upload_period) ? s.upload_period : 'all';
    f.year = s.upload_year ? clampYear(s.upload_year) : maxYear();
    f.from = s.upload_from || '';
    f.to = s.upload_to || '';
    f.inc = s.include_keywords.slice();
    f.exc = s.exclude_keywords.slice();
    f.hide = s.hide_done_ignored;
    f.blacklist = s.apply_channel_blacklist;
    f.genres = new Set(HC.genres.names());
  }
  function syncControls() {
    $('#f-min', el).value = f.min ? util.trimNum(f.min) : 0;
    $('#f-max', el).value = f.max ? util.trimNum(f.max) : '';
    $('#f-date', el).value = f.period;
    $('#f-from', el).value = f.from;
    $('#f-to', el).value = f.to;
    syncPeriod();
    $('#f-hide', el).checked = f.hide;
    $('#f-blacklist', el).checked = f.blacklist;
    incEd.set(f.inc);
    excEd.set(f.exc);
    renderKw('inc');
    renderKw('exc');
    renderChips();
  }

  /** Jahr-/Zeitraum-Felder passend zum gewählten Zeitraum zeigen und füllen. */
  function syncPeriod() {
    const isYear = f.period === 'year', isCustom = f.period === 'custom';
    $('#f-year-box', el).hidden = !isYear;
    $('#f-custom-box', el).hidden = !isCustom;
    const hint = $('#f-date-hint', el);
    hint.hidden = !isYear && !isCustom;
    hint.textContent = isYear ? t('discover.f_hint_year', { year: f.year }) : isCustom ? t('discover.f_hint_custom') : '';
    const inp = $('#f-year', el), rng = $('#f-year-range', el);
    inp.max = rng.max = maxYear();
    if (document.activeElement !== inp || +inp.value !== f.year) inp.value = f.year;
    rng.value = f.year;
    rng.style.setProperty('--p', `${((f.year - MIN_YEAR) / Math.max(1, maxYear() - MIN_YEAR)) * 100}%`);
    $('#f-year-dec', el).disabled = f.year <= MIN_YEAR;
    $('#f-year-inc', el).disabled = f.year >= maxYear();
    $('#f-year-max', el).textContent = maxYear();
  }
  function setYear(n, animate) {
    const y = clampYear(n);
    if (y === f.year) { syncPeriod(); return; }
    f.year = y;
    syncPeriod();
    if (animate) fx.pop($('#f-year', el), 'tick');
    renderScope();
    renderGrid();
  }

  /** Was die nächste Suche mitschickt: genau ein aktiver Genre-Chip und – beim Zeitraum «Jahr» – das Jahr. */
  function searchOpts() {
    const on = [...f.genres];
    return {
      genre: on.length === 1 && on[0] !== FALLBACK_GENRE ? on[0] : null,
      year: f.period === 'year' ? f.year : null,
      platform: platform === ALL ? null : platform,
    };
  }
  /** Das Jahr landet nur im Suchbegriff, wenn search.append_year an ist. */
  const appendYear = () => HC.settings.values.search.append_year !== false;
  const yearInQuery = (o) => (o.year && appendYear() ? o.year : null);

  /** v0.12.0: Filtergrund (Spiegel von core/filters.reason_code, siehe util.filterReason) – null = sichtbar. */
  const reasonOf = (v) => util.filterReason(v, f, { blocked, hideDup: !!HC.settings.values.filters.hide_cross_platform_duplicates });
  const passes = (v) => !reasonOf(v);
  function sorted(list) {
    const by = {
      date: (a, b) => (util.daysAgo(a.upload_date) || 0) - (util.daysAgo(b.upload_date) || 0),
      dur: (a, b) => (b.duration || 0) - (a.duration || 0),
      views: (a, b) => (b.view_count || 0) - (a.view_count || 0),
    }[$('#sort', el).value];
    return by ? list.slice().sort(by) : list;
  }
  /** v0.12.0: Treffer, deren Dauer gerade nachgeladen wird, erscheinen erst mit der Dauer (sichtbar oder ausgefiltert). */
  const waiting = (v) => !!(details && details.running && details.wait.has(v.id));
  const settled = () => (results ? results.filter((v) => !waiting(v)) : []);
  const visible = () => sorted(settled().filter(passes));

  function renderChips() {
    const box = $('#genre-chips', el);
    $$('.chip', box).forEach((c) => c.remove());
    const meta = $('.meta', box);
    HC.genres.list().forEach((g) => {
      const c = document.createElement('button');
      c.type = 'button';
      c.className = `chip${f.genres.has(g.name) ? ' on' : ''}`;
      c.style.setProperty('--c', HC.genres.color(g.name));
      c.style.setProperty('--ink', HC.genres.ink(g.name));
      c.textContent = g.name;
      c.dataset.genre = g.name;
      c.setAttribute('aria-pressed', f.genres.has(g.name));
      c.title = t('discover.chip_title');
      box.insertBefore(c, meta);
    });
    renderScope();
  }
  /** Zeigt, welche Begriffe die nächste Suche anhängt, und ob die Treffer dazu noch passen. */
  function renderScope() {
    const o = searchOpts(), y = yearInQuery(o);
    const parts = [];
    if (o.genre) parts.push(`<span class="scope-tag" style="--c:${HC.genres.color(o.genre)}">${util.esc(o.genre)}</span>`);
    if (y) parts.push(`<span class="scope-tag">${y}</span>`);
    const box = $('#scope', el);
    box.hidden = !parts.length;
    box.innerHTML = parts.length ? `${t('discover.scope')} ${parts.join('')}` : '';
    renderSearchInfo();
  }
  function renderSearchInfo() {
    const box = $('#search-info', el);
    if (!results || !last || searching) { box.hidden = true; return; }
    const o = searchOpts();
    const stale = last.known && (o.genre !== last.genre || (appendYear() && (o.year || null) !== last.year));
    const eff = last.effective;
    const skip = last.skipped && last.skipped.length ? `<span class="skipped" title="${util.esc(t('discover.skipped_title'))}">${I.info}${t('discover.skipped', { list: last.skipped.map(skipText).join(' · ') })}</span>` : '';
    if (!eff && !stale && !skip) { box.hidden = true; return; }
    let q = '';
    if (eff) {
      const base = last.query || '';
      const split = base && eff.toLowerCase().startsWith(base.toLowerCase()) ? base.length : 0;
      q = `<span class="k">${t('discover.searched')}</span><span class="q" title="${util.esc(eff)}">${util.esc(eff.slice(0, split))}<b>${util.esc(eff.slice(split))}</b></span>`;
    }
    box.innerHTML = `${q}${skip}${stale ? `<span class="stale" title="${util.esc(t('discover.re_search_title'))}"><span class="led warn"></span>${t('discover.stale')}<button class="linkbtn" data-re>${t('discover.re_search')}</button></span>` : ''}`;
    box.hidden = false;
  }
  /** v0.12.0: YouTube-Tempo (Einstellungen › Schonung) – Badge, solange es nicht «schonend» ist. */
  const pace = () => ((HC.settings.values.throttle || {}).pace || 'gentle');
  const ytMax = (x) => (pace() === 'unlimited' ? '∞' : util.esc(x));
  function paceBadge() {
    const p = pace();
    if (p === 'gentle' || (platform !== 'youtube' && platform !== ALL)) return '';
    return ` <button type="button" class="pace-badge ${p}" id="pace-badge" title="${util.esc(t('discover.pace_title'))}">${p === 'unlimited' ? I.warn || '' : ''}${t(`discover.pace_${p}`)}</button>`;
  }
  /** v0.12.0: eigenes Stundenkontingent der Detail-Abfragen (YouTube) – neben «Suchen diese Stunde», nicht bei 0 (aus). */
  function detailsQuota() {
    if (platform !== 'youtube' && platform !== ALL) return '';
    const x = HC.platform.state('youtube'), max = +x.limits.details_hour || 0;
    if (max <= 0) return '';
    return ` <span class="quota-sep">·</span> <span id="quota-details" title="${util.esc(t('discover.quota_details_title'))}">${t('discover.quota_details', { n: `<b>${util.esc(x.counters.details_hour || 0)}</b>`, max: ytMax(max) })}</span>`;
  }
  function renderQuota() {
    if (!HC.status) return;
    if (platform === ALL) {
      const list = allTargets().map((p) => { const x = HC.platform.state(p); return `<span title="${util.esc(HC.platform.label(p))}">${HC.platform.short(p)} <b>${util.esc(x.counters.searches_hour || 0)}</b>/${p === 'youtube' ? ytMax(x.limits.searches_hour) : util.esc(x.limits.searches_hour)}</span>`; }).join(' · ');
      $('#quota', el).innerHTML = t('discover.quota_all', { list }) + detailsQuota() + paceBadge();
      return;
    }
    const st = HC.platform.state(platform);
    $('#quota', el).innerHTML = t(pkey('discover.quota'), { p: util.esc(HC.platform.label(platform)), n: `<b>${util.esc(st.counters.searches_hour || 0)}</b>`, max: platform === 'youtube' ? ytMax(st.limits.searches_hour) : util.esc(st.limits.searches_hour) }) + detailsQuota() + paceBadge();
  }
  function renderCount(list) {
    const n = list.length, hidden = results ? settled().length - n : 0;
    const prev = results ? results.filter((v) => v.preview).length : 0;
    const hidBtn = hidden ? `<button type="button" class="linkbtn hid-toggle" id="hid-toggle" aria-expanded="${showHidden}" aria-controls="hidden-box" title="${util.esc(t('discover.filtered_show'))}">${t('discover.filtered_out', { n: util.fmtNum(hidden), count: hidden })}</button>`
      : `<span class="hid-none">${t('discover.filtered_out', { n: 0, count: 0 })}</span>`;
    $('#count', el).innerHTML = searching ? (platform === ALL ? (progress ? `${HC.platform.icon(progress.p)}${t('discover.searching_all', { p: util.esc(HC.platform.label(progress.p)), i: progress.i, n: progress.n })}` : '') : t(pkey('discover.searching'), { p: HC.platform.label(platform) }))
      : !results ? ''
        : `${t('discover.shown', { n: `<b>${util.fmtNum(n)}</b>`, count: n })} · ${hidBtn}` + (prev ? ` · <span class="prevcount" title="${util.esc(t(platform === 'mixcloud' ? 'discover.previews_mc_title' : 'discover.previews_title'))}">${t(platform === 'mixcloud' ? 'discover.previews_mc' : 'discover.previews', { n: prev })}</span>` : '')
          + (sel.size ? ` · ${t('discover.selected', { n: `<b>${sel.size}</b>` })}` : '');
    $('#dl-sel', el).disabled = !sel.size;
    $('#dl-sel-n', el).textContent = sel.size ? ` (${sel.size})` : '';
    $('#sel-all', el).disabled = !list.some(ui.canLoad);
  }
  /** Text eines Filtergrunds (Locale «discover.why.<code>»). */
  function whyText(v, r) {
    const p = {};
    if (r.code === 'too_short') p.min = util.trimNum(f.min);
    if (r.code === 'too_long') p.max = util.trimNum(f.max);
    if (r.code === 'exclude_keyword') p.kw = r.kw;
    if (r.code === 'genre') p.genre = v.genre;
    if (r.code === 'duplicate') p.p = HC.platform.label((v.duplicate_of || {}).platform);
    return t(`discover.why.${r.code}`, p);
  }
  /**
   * v0.12.0: Die ausgefilterten Treffer mit Grund – ruhige Liste unter dem Raster (Klick auf «N ausgefiltert»).
   * Oben eine Zusammenfassung je Grund, darunter eine Zeile pro Treffer (Dauer, Titel, Kanal · Datum, Grund).
   */
  function renderHidden() {
    const box = $('#hidden-box', el);
    const list = results && !searching ? settled().map((v) => [v, reasonOf(v)]).filter((x) => x[1]) : [];
    if (!showHidden || !list.length) { box.hidden = true; box.innerHTML = ''; if (!list.length) showHidden = false; return; }
    const counts = new Map();
    list.forEach(([, r]) => counts.set(r.code, (counts.get(r.code) || 0) + 1));
    const sum = util.REASONS.filter((c) => counts.has(c)).map((c) => `<span class="why-sum" data-code="${c}">${util.esc(t(`discover.why_short.${c}`))} <b>${util.fmtNum(counts.get(c))}</b></span>`).join('');
    const rows = list.map(([v, r]) => {
      const up = util.uploadLabel(v);
      const dur = util.durationKnown(v.duration) ? util.fmtDur(v.duration) : '–';
      return `<li class="hid-row" data-id="${util.esc(v.id)}" data-code="${r.code}">
        <span class="hid-dur mono${util.durationKnown(v.duration) ? '' : ' unknown'}" title="${util.esc(util.durationKnown(v.duration) ? '' : t('card.duration_unknown'))}">${dur}</span>
        <span class="hid-main"><button type="button" class="hid-title" data-open title="${util.esc(t('card.open'))}">${util.esc(v.title)}</button>
          <small>${util.esc(v.channel_name || '')}${up.text ? ` · <span class="${up.approx ? 'approx' : ''}">${util.esc(up.text)}</span>` : ''}</small></span>
        <span class="why-tag why-${r.code}">${util.esc(whyText(v, r))}</span></li>`;
    }).join('');
    box.innerHTML = `<div class="hid-head"><h4>${t('discover.filtered_title')} <span class="mono">${util.fmtNum(list.length)}</span></h4>
        <button type="button" class="linkbtn" data-hid-close>${t('discover.filtered_close')}</button></div>
      <p class="fhint">${t('discover.filtered_hint')}</p>
      <div class="why-sums">${sum}</div>
      <ul class="hid-list">${rows}</ul>`;
    box.hidden = false;
  }
  function renderGrid(animate) {
    const grid = $('#grid', el);
    if (searching) {
      grid.innerHTML = ui.skeletonCards(8);
      renderCount([]);
      return;
    }
    const list = visible();
    [...sel].forEach((id) => { const v = HC.store.get(id); if (!ui.canLoad(v) || !list.includes(v)) sel.delete(id); });
    if (!results) grid.innerHTML = `<div class="empty">${platform !== 'youtube' ? I.wave : I.search}<h4>${t('discover.ready_title')}</h4>${t(pkey('discover.ready_text'), { p: util.esc(plabel(platform)) })}</div>`;
    else if (!list.length) grid.innerHTML = `<div class="empty">${I.filter}<h4>${t('discover.none_title')}</h4>${f.period === 'year' ? t('discover.none_year', { year: f.year }) : t('discover.none_text')}</div>`;
    else grid.innerHTML = list.map((v) => ui.card(v, { selected: sel.has(v.id) })).join('');
    renderCount(list);
    renderHidden();
    renderSearchInfo();
    renderDetails();
    if (animate) fx.stagger(grid);
  }

  /* ---------- v0.12.0: Details nachladen (fortschreitende Treffer) ---------- */
  /**
   * Startet das Nachladen für die Treffer ohne Dauer (`pending` der Suche). Nur Treffer, die sonst
   * sichtbar wären, werden angefragt (billig vor teuer: was ohnehin ausgefiltert ist, kostet nichts).
   */
  async function startDetails(pending, year) {
    const want = (Array.isArray(pending) ? pending : []).filter((id) => { const v = HC.store.get(id); return v && passes(v); });
    details = null;
    if (!want.length) { renderDetails(); return; }
    details = { job: null, wait: new Set(want), done: 0, total: want.length, stopped: '', message: '', running: true };
    const mine = details;
    renderGrid();
    const r = await HC.bridge.safe('resolve_details', want, { year: year || null });
    if (r && r.ok && r.job) lastJob = Math.max(lastJob, r.job); // auch wenn die Antwort verworfen wird: alte Events nie übernehmen (QA m1)
    if (details !== mine) return; // inzwischen neue Suche / abgebrochen
    if (!r || !r.ok || !r.job) {
      details = r && r.ok ? null : Object.assign(mine, { running: false, stopped: 'error', message: (r && r.error) || '', left: mine.total });
      if (details) details.wait.clear();
    } else {
      mine.job = r.job;
      mine.total = r.total || mine.total;
      lastJob = Math.max(lastJob, r.job);
      /* Das Backend kürzt auf das Limit je Suche: der Rest bleibt «Dauer unbekannt». */
      [...mine.wait].slice(mine.total).forEach((id) => mine.wait.delete(id));
    }
    renderGrid();
  }
  /** Gehört ein Event zum laufenden Job? (Events können vor der Antwort von resolve_details eintreffen.) */
  function ours(d) {
    if (!details || !details.running || !d || typeof d.job !== 'number') return false;
    if (details.job === null && d.job > lastJob) { details.job = d.job; lastJob = d.job; }
    return details.job === d.job;
  }
  function onDetail(d) {
    if (!ours(d)) return;
    if (d.video && d.video.id) { HC.store.put([d.video]); details.wait.delete(d.video.id); }
    details.done = Math.max(details.done, +d.done || 0);
    details.total = +d.total || details.total;
    renderGrid();
  }
  function onDetailsDone(d) {
    if (!ours(d)) return;
    details.running = false;
    details.wait.clear();
    details.done = +d.done || details.done;
    details.stopped = d.stopped && d.stopped !== 'cancelled' ? String(d.stopped) : '';
    details.message = String(d.message || '');
    details.left = Math.max(0, (+d.total || details.total) - (+d.done || 0));
    if (!details.stopped) details = null;
    renderGrid();
    renderQuota();
  }
  /** Neue Suche, Plattformwechsel, Ansicht verlassen: Nachladen beenden, Rest zeigt «Dauer unbekannt». */
  function stopDetails(quiet) {
    if (!details) return;
    const run = details.running;
    details = null;
    if (run) HC.bridge.safe('cancel_details');
    if (el && !quiet) renderGrid();
  }
  const DETAIL_WHY = ['backoff', 'detail_limit', 'limit', 'rate_limited', 'busy'];
  function renderDetails() {
    const bar = $('#details-bar', el);
    if (!bar) return;
    const d = !searching && results ? details : null;
    if (!d) { bar.hidden = true; bar.className = 'details-bar'; bar.innerHTML = ''; return; }
    if (d.running) {
      bar.className = 'details-bar run';
      bar.title = t('discover.details_title');
      bar.innerHTML = `<span class="spinner" aria-hidden="true"></span><span class="dtxt">${t('discover.details_loading', { i: Math.min(d.total, d.done + 1), n: d.total })}</span>`
        + `<span class="dsweep" aria-hidden="true"></span>`;
    } else {
      const why = DETAIL_WHY.includes(d.stopped) ? t(`discover.details_why.${d.stopped}`) : t('discover.details_why.error');
      bar.className = 'details-bar stopped';
      bar.title = d.message || '';
      bar.innerHTML = `<span class="led warn" aria-hidden="true"></span><span class="dtxt">${t('discover.details_stopped', { n: d.left || 0, count: d.left || 0, why: util.esc(why) })}</span>`
        + `<button type="button" class="linkbtn" data-details-close>${t('discover.details_dismiss')}</button>`;
    }
    bar.hidden = false;
  }

  async function search() {
    if (searching) return;
    const inp = $('#q', el);
    const q = inp.value.trim();
    if (!q) { ui.toast(t('discover.need_query'), 'info'); inp.focus(); return; }
    const opts = searchOpts();
    stopDetails();
    searching = true;
    const btn = $('#btn-search', el);
    ui.busy(btn, true, t('discover.searching_btn'));
    paintPlatform();
    renderGrid();
    if (platform === ALL) {
      const out = await searchAll(q, opts);
      searching = false;
      progress = null;
      ui.busy(btn, false);
      paintPlatform();
      if (out.ok) {
        results = out.results;
        sel.clear();
        last = { query: q, effective: out.effective, genre: opts.genre, year: opts.year || null, known: true, skipped: out.skipped };
      } else ui.toast(out.error || t('discover.all_none'), 'err');
      renderGrid(true);
      renderQuota();
      if (out.ok) startDetails(out.pending, opts.year);
      return;
    }
    const r = await HC.bridge.safe('search', q, opts);
    searching = false;
    ui.busy(btn, false);
    paintPlatform();
    if (r && r.ok) {
      results = HC.store.put(r.results || []);
      sel.clear();
      last = { query: q, effective: typeof r.effective_query === 'string' ? r.effective_query : '', genre: opts.genre, year: opts.year || null, known: true };
    } else if (r) ui.toast(r.error || t('err.generic'), 'err');
    renderGrid(true);
    if (r && r.ok) startDetails(r.pending, opts.year);
  }

  /* ---------- «Alle»: eine Plattform nach der anderen ---------- */
  const allTargets = () => HC.platform.active();
  const skipText = (x) => `${util.esc(HC.platform.label(x.p))} (${util.esc(x.why === 'backoff' ? t('discover.skip_backoff', { t: util.fmtTime(x.until) }) : x.error || t('discover.skip_error'))})`;
  /** Treffer je Plattform im Reissverschluss mischen (Rang 1 jeder Plattform zuerst) – «Relevanz» bleibt so je Plattform erhalten. */
  function interleave(lists) {
    const out = [], seen = new Set();
    const n = Math.max(0, ...lists.map((l) => l.length));
    for (let i = 0; i < n; i++) lists.forEach((l) => { const v = l[i]; if (v && !seen.has(v.id)) { seen.add(v.id); out.push(v); } });
    return out;
  }
  /**
   * Sucht alle eingeschalteten Plattformen streng nacheinander: der nächste Aufruf startet erst,
   * wenn der vorige beantwortet ist. Plattformen im Backoff werden gar nicht angefragt.
   */
  async function searchAll(q, opts) {
    const targets = allTargets(), lists = [], skipped = [];
    let pending = [];
    let effective = '', lastError = '';
    for (let i = 0; i < targets.length; i++) {
      const p = targets[i];
      const bo = HC.platform.backoff(p);
      if (bo) { skipped.push({ p, why: 'backoff', until: bo.until }); continue; }
      progress = { p, i: i + 1, n: targets.length };
      renderCount([]);
      const r = await HC.bridge.safe('search', q, Object.assign({}, opts, { platform: p }));
      if (r && r.ok) {
        lists.push(HC.store.put(r.results || []));
        if (!effective && typeof r.effective_query === 'string') effective = r.effective_query;
        if (p === 'youtube' && Array.isArray(r.pending)) pending = r.pending;
      } else {
        lastError = (r && r.error) || '';
        skipped.push({ p, why: 'error', error: lastError });
      }
    }
    if (!lists.length) return { ok: false, error: skipped.length === 1 ? lastError : '' };
    return { ok: true, results: interleave(lists), effective, skipped, pending };
  }

  /* ---------- Plattform-Auswahl (aufklappbar) ---------- */
  /** Text-Schlüssel je Plattform: YouTube ohne Zusatz, SoundCloud «_sc» (Phase 7a), Mixcloud/hearthis.at «_p» mit {p}. */
  const pkey = (base) => (platform === 'youtube' ? base : platform === ALL ? `${base}_all` : platform === 'soundcloud' ? `${base}_sc` : `${base}_p`);
  const plabel = (p) => (p === ALL ? t('platform.all') : HC.platform.label(p));
  const picon = (p) => HC.platform.icon(p === ALL ? 'all' : p);
  const allOk = () => allTargets().length > 1;
  const remember = () => { try { localStorage.setItem(STORE_KEY, platform); } catch (e) { /* egal */ } };
  const remembered = () => { try { return localStorage.getItem(STORE_KEY); } catch (e) { return null; } };
  const usable = (p) => (p === ALL ? allOk() : HC.platform.enabled(p));
  const offText = (p) => (p === 'soundcloud' ? t('platform.sc_off') : t('platform.p_off', { p: HC.platform.label(p) }));
  function paintPlatform() {
    const btn = $('#plat-btn', el);
    btn.innerHTML = `${picon(platform)}<span class="psel-name">${util.esc(plabel(platform))}</span>${I.down}`;
    btn.setAttribute('aria-label', t('discover.platform_current', { p: plabel(platform) }));
    btn.disabled = searching;
    if (searching) openMenu(false);
    $$('#plat-list [data-p]', el).forEach((b) => {
      const p = b.dataset.p, on = p === platform;
      const off = p !== ALL && !HC.platform.enabled(p);
      const bo = p !== ALL && !off ? HC.platform.backoff(p) : null;
      b.hidden = p === ALL && !allOk();
      b.classList.toggle('on', on);
      b.classList.toggle('off', off);
      b.setAttribute('aria-selected', on);
      b.setAttribute('aria-disabled', off);
      b.title = off ? offText(p) : p === ALL ? t('discover.platform_all_title') : bo ? t('discover.platform_backoff', { p: HC.platform.label(p), t: util.fmtTime(bo.until) }) : '';
      $('.psel-note', b).textContent = off ? t('common.off') : bo ? t('discover.platform_backoff_short') : p === ALL ? String(allTargets().length) : '';
      $('.psel-note', b).classList.toggle('warn', !!bo);
    });
    $('#q', el).placeholder = t(pkey('discover.placeholder'), { p: plabel(platform) });
    el.dataset.platform = platform;
  }
  const options = () => $$('#plat-list [data-p]', el).filter((b) => !b.hidden);
  function openMenu(open, focusBack) {
    if (open === menuOpen) return;
    menuOpen = open;
    const list = $('#plat-list', el), btn = $('#plat-btn', el);
    list.hidden = !open;
    btn.setAttribute('aria-expanded', open);
    $('#plat', el).classList.toggle('open', open);
    if (open) (options().find((b) => b.classList.contains('on')) || options()[0]).focus();
    else if (focusBack) btn.focus();
  }
  function setPlatform(p, keep) {
    if (!usable(p)) p = 'youtube';
    if (p === platform || searching) { paintPlatform(); return; }
    stopDetails();
    stash[platform] = { results, last, q: $('#q', el).value };
    platform = p;
    if (!keep) remember();
    const x = stash[p] || { results: null, last: null };
    results = x.results;
    last = x.last;
    if (x.q && !$('#q', el).value.trim()) $('#q', el).value = x.q;
    sel.clear();
    paintPlatform();
    renderScope();
    renderGrid(true);
    renderQuota();
  }

  /* ---------- Stichwort-Boxen: «alle entfernen» (mit Rückgängig) und Vorschläge ---------- */
  const KW = { inc: 'include_keywords', exc: 'exclude_keywords' };
  const kwEd = (key) => (key === 'inc' ? incEd : excEd);
  /** Vorschläge = gespeicherte Stichwörter (Einstellungen › Filter), die in der Box gerade fehlen. */
  function renderKw(key) {
    const saved = (HC.settings.values.filters[KW[key]] || []).map((k) => String(k).toLowerCase());
    /* Gross-/Kleinschreibung egal: «Defqon» in der Box deckt den Vorschlag «defqon» ab (Review v0.10.1 m6). */
    const have = f[key].map((k) => String(k).toLowerCase());
    const miss = saved.filter((k, i) => saved.indexOf(k) === i && !have.includes(k));
    const box = $(`#s-${key}`, el);
    box.hidden = !miss.length;
    box.innerHTML = miss.map((k) => `<button type="button" class="kw-sugg" data-k="${util.esc(k)}" title="${util.esc(t('discover.kw_sugg_title'))}"><i>+</i><span>${util.esc(k)}</span></button>`).join('');
    $(`#c-${key}`, el).hidden = !f[key].length;
    $('#f-kw-n', el).textContent = t('discover.kw_count', { inc: util.fmtNum(f.inc.length), exc: util.fmtNum(f.exc.length) });
    renderKwSum();
  }
  /** Zugeklappt: die aktiven Stichwörter als eine Zeile unter dem Zähler (je die ersten drei, sonst «…»),
      die vollständigen Listen im Tooltip – aktive Filter bleiben sichtbar (Review v0.11.0 m8). */
  const KW_SUM_N = 3;
  function renderKwSum() {
    const sum = $('#f-kw-sum', el), list = (key) => {
      const l = f[key].slice(0, KW_SUM_N).join(', ');
      return f[key].length > KW_SUM_N ? t('discover.kw_sum_more', { list: l }) : l;
    };
    const parts = ['inc', 'exc'].filter((k) => f[k].length).map((k) => t(`discover.kw_sum_${k}`, { list: list(k) }));
    sum.hidden = !parts.length;
    sum.textContent = parts.join(' · ');
    sum.title = ['inc', 'exc'].filter((k) => f[k].length).map((k) => t('discover.kw_sum_line', { label: t(`discover.f_${k}`), list: f[k].join(', ') })).join('\n');
  }
  function setKw(key, list) {
    f[key] = list.slice();
    kwEd(key).set(f[key]);
    renderKw(key);
    renderGrid();
  }
  /** byKey: per Tastatur ausgelöst (click mit detail 0) – dann bekommt «Rückgängig» im Toast den Fokus. */
  function clearKw(key, byKey) {
    const before = f[key].slice();
    if (!before.length) return;
    setKw(key, []);
    ui.toast(t(`discover.kw_cleared_${key}`), 'info', 7000, { label: t('common.undo'), focus: !!byKey, fn: () => setKw(key, before.concat(f[key].filter((k) => !before.includes(k)))) });
  }

  async function loadBlacklist() {
    const b = await HC.bridge.safe('get_blacklist');
    blocked = new Set((b || []).map((x) => x.channel_id));
    renderGrid();
  }

  function init(root) {
    el = root;
    el.innerHTML = `
      <div class="searchbar">
        <div class="psel" id="plat">
          <button type="button" class="psel-btn" id="plat-btn" aria-haspopup="listbox" aria-expanded="false" aria-controls="plat-list" title="${util.esc(t('discover.platform_title'))}"></button>
          <div class="psel-list" id="plat-list" role="listbox" aria-label="${util.esc(t('platform.label'))}" hidden>
            ${[ALL].concat(HC.platform.all).map((p) => `<button type="button" role="option" tabindex="-1" data-p="${p}">${picon(p)}<span class="psel-name">${util.esc(plabel(p))}</span><small class="psel-note"></small>${I.check}</button>`).join('')}
          </div>
        </div>
        <div class="search-wrap">${I.search}
          <input class="input" id="q" placeholder="${util.esc(t('discover.placeholder'))}" spellcheck="false" autocomplete="off">
        </div>
        <select class="select" id="sort" style="width:180px" title="${util.esc(t('discover.sort'))}">
          <option value="rel">${t('discover.sort_rel')}</option><option value="date">${t('discover.sort_date')}</option>
          <option value="dur">${t('discover.sort_dur')}</option><option value="views">${t('discover.sort_views')}</option>
        </select>
        <button class="btn primary" id="btn-search">${I.search}${t('discover.search')}</button>
      </div>
      <div class="chips" id="genre-chips"><span class="meta"><span class="scope" id="scope" title="${util.esc(t('discover.scope_title'))}" hidden></span><span id="quota"></span></span></div>
      <div class="discover" id="disc">
        <aside class="filters"><div class="filters-inner">
          <h3>${t('discover.filters')} <button class="linkbtn" id="f-reset">${t('common.reset')}</button></h3>
          <div class="fgroup"><label class="lbl">${t('discover.f_duration')}</label>
            <div class="row2">
              <input class="input mono" id="f-min" type="number" min="0" title="${util.esc(t('discover.f_min'))}">
              <input class="input mono" id="f-max" type="number" min="0" placeholder="${util.esc(t('discover.f_max_ph'))}" title="${util.esc(t('discover.f_max'))}">
            </div></div>
          <div class="fgroup"><label class="lbl" for="f-date">${t('discover.f_period')}</label>
            <select class="select" id="f-date">${PERIODS.map((k) => `<option value="${k}">${t('period.' + k)}</option>`).join('')}</select>
            <div class="yearpick" id="f-year-box" hidden>
              <div class="stepper">
                <button type="button" class="iconbtn" id="f-year-dec" title="${util.esc(t('discover.f_year_prev'))}">${I.left}</button>
                <input class="input" id="f-year" type="number" inputmode="numeric" min="${MIN_YEAR}" step="1" aria-label="${util.esc(t('discover.f_year'))}">
                <button type="button" class="iconbtn" id="f-year-inc" title="${util.esc(t('discover.f_year_next'))}">${I.right}</button>
              </div>
              <input class="range" id="f-year-range" type="range" min="${MIN_YEAR}" step="1" aria-label="${util.esc(t('discover.f_year'))}" tabindex="-1">
              <div class="range-ends"><span>${MIN_YEAR}</span><span id="f-year-max"></span></div>
            </div>
            <div class="datepick" id="f-custom-box" hidden>
              <label><span>${t('discover.f_from')}</span><input class="input mono" id="f-from" type="date" min="${MIN_YEAR}-01-01"></label>
              <label><span>${t('discover.f_to')}</span><input class="input mono" id="f-to" type="date" min="${MIN_YEAR}-01-01"></label>
            </div>
            <p class="fhint" id="f-date-hint" hidden></p></div>
          <details class="fdisc" id="f-kw"><summary><span>${t('discover.kw_group')}</span><small id="f-kw-n"></small><small class="kw-sum" id="f-kw-sum" hidden></small></summary>
          ${['inc', 'exc'].map((k) => `<div class="fgroup"><label class="lbl">${t('discover.f_' + k)}</label>
            <div class="kwbox"><div id="t-${k}"></div><button type="button" class="kw-clear" id="c-${k}" data-kwclear="${k}" title="${util.esc(t('discover.kw_clear'))}" aria-label="${util.esc(t('discover.kw_clear'))}" hidden>${I.trash}</button></div>
            <div class="kw-suggs" id="s-${k}" data-key="${k}" aria-label="${util.esc(t('discover.kw_sugg_label'))}" hidden></div></div>`).join('')}
          <p class="fhint kw-hint">${t('discover.kw_session_hint')}</p>
          </details>
          <div class="fgroup"><label class="lbl">${t('discover.f_show')}</label>
            <label class="check"><input type="checkbox" id="f-hide">${t('discover.f_hide')}</label>
            <label class="check"><input type="checkbox" id="f-blacklist">${t('discover.f_blacklist')}</label></div>
        </div></aside>
        <div class="results-wrap">
          <div class="bulkbar">
            <button class="btn sm ghost" id="f-toggle" title="${util.esc(t('discover.toggle_filters'))}">${I.filter}${t('discover.filters')}</button>
            <span class="count" id="count"></span>
            <span class="spacer"></span>
            <button class="btn sm ghost" id="sel-all">${t('discover.select_all')}</button>
            <button class="btn sm primary" id="dl-sel" disabled>${I.download}${t('discover.download_sel')}<span id="dl-sel-n"></span></button>
          </div>
          <div class="details-bar" id="details-bar" role="status" aria-live="polite" hidden></div>
          <div class="search-info" id="search-info" hidden></div>
          <div class="grid" id="grid"></div>
          <section class="hidden-box" id="hidden-box" aria-label="${util.esc(t('discover.filtered_title'))}" hidden></section>
        </div>
      </div>`;

    defaultsFromSettings();
    const onKw = (key) => (list) => { f[key] = list; renderKw(key); renderGrid(); };
    incEd = ui.chips($('#t-inc', el), { list: f.inc, kind: 'inc', onChange: onKw('inc') });
    excEd = ui.chips($('#t-exc', el), { list: f.exc, kind: 'exc', onChange: onKw('exc') });
    syncControls();

    paintPlatform();
    const plat = $('#plat', el);
    $('#plat-btn', el).addEventListener('click', () => openMenu(!menuOpen));
    $('#plat-btn', el).addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); openMenu(true); }
    });
    $('#plat-list', el).addEventListener('click', (e) => {
      const b = e.target.closest('button[data-p]');
      if (!b) return;
      if (b.classList.contains('off')) { ui.toast(offText(b.dataset.p), 'info'); return; }
      openMenu(false);
      setPlatform(b.dataset.p);
      $('#q', el).focus();
    });
    /* Pfeile/Pos1/Ende wandern (umlaufend), Esc schliesst und gibt den Fokus zurück, Tab schliesst. */
    $('#plat-list', el).addEventListener('keydown', (e) => {
      const opts = options(), i = opts.indexOf(document.activeElement);
      const go = (n) => { e.preventDefault(); opts[(n + opts.length) % opts.length].focus(); };
      if (e.key === 'ArrowDown') go(i + 1);
      else if (e.key === 'ArrowUp') go(i - 1);
      else if (e.key === 'Home') go(0);
      else if (e.key === 'End') go(opts.length - 1);
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); openMenu(false, true); }
      else if (e.key === 'Tab') { e.preventDefault(); openMenu(false, true); }
    });
    document.addEventListener('pointerdown', (e) => { if (menuOpen && !plat.contains(e.target)) openMenu(false); });
    plat.addEventListener('focusout', (e) => { if (menuOpen && e.relatedTarget && !plat.contains(e.relatedTarget)) openMenu(false); });
    $('.filters', el).addEventListener('click', (e) => {
      const c = e.target.closest('[data-kwclear]');
      if (c) { clearKw(c.dataset.kwclear, e.detail === 0); return; }
      const s = e.target.closest('.kw-sugg');
      if (s) { const key = s.parentElement.dataset.key; setKw(key, f[key].concat(s.dataset.k)); }
    });
    $('#btn-search', el).onclick = search;
    $('#q', el).addEventListener('keydown', (e) => { if (e.key === 'Enter') search(); });
    $('#sort', el).addEventListener('change', () => renderGrid(true));
    $('#f-min', el).addEventListener('input', (e) => { f.min = Math.max(0, +e.target.value || 0); renderGrid(); });
    $('#f-max', el).addEventListener('input', (e) => { f.max = Math.max(0, +e.target.value || 0); renderGrid(); });
    $('#f-date', el).addEventListener('change', (e) => {
      f.period = e.target.value;
      syncPeriod();
      renderScope();
      renderGrid();
      if (f.period === 'year') $('#f-year', el).select();
    });
    /* Jahr: Tippen, Pfeiltasten, Mausrad, Stepper und Schieber – alles filtert sofort. */
    const yearInp = $('#f-year', el);
    yearInp.addEventListener('input', () => { const n = +yearInp.value; if (Number.isInteger(n) && n >= MIN_YEAR && n <= maxYear()) setYear(n); });
    yearInp.addEventListener('change', () => { setYear(+yearInp.value || f.year); yearInp.value = f.year; });
    yearInp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { yearInp.blur(); search(); } });
    $('#f-year-dec', el).onclick = () => setYear(f.year - 1, true);
    $('#f-year-inc', el).onclick = () => setYear(f.year + 1, true);
    $('#f-year-range', el).addEventListener('input', (e) => setYear(+e.target.value));
    $('#f-year-box', el).addEventListener('wheel', (e) => { e.preventDefault(); setYear(f.year + (e.deltaY < 0 ? 1 : -1), true); }, { passive: false });
    $('#f-from', el).addEventListener('change', (e) => { f.from = e.target.value; renderGrid(); });
    $('#f-to', el).addEventListener('change', (e) => { f.to = e.target.value; renderGrid(); });
    $('#search-info', el).addEventListener('click', (e) => {
      if (!e.target.closest('[data-re]')) return;
      if (!$('#q', el).value.trim() && last) $('#q', el).value = last.query || '';
      search();
    });
    $('#f-hide', el).addEventListener('change', (e) => { f.hide = e.target.checked; renderGrid(); });
    $('#f-blacklist', el).addEventListener('change', (e) => { f.blacklist = e.target.checked; renderGrid(); });
    $('#f-reset', el).onclick = () => { defaultsFromSettings(); syncControls(); renderGrid(true); };
    $('#f-toggle', el).onclick = () => $('#disc', el).classList.toggle('no-filters');
    $('#quota', el).addEventListener('click', (e) => { if (e.target.closest('#pace-badge')) HC.app.go('settings', 'throttle'); });
    $('#count', el).addEventListener('click', (e) => {
      if (!e.target.closest('#hid-toggle')) return;
      showHidden = !showHidden;
      renderGrid();
      if (showHidden) $('#hidden-box', el).scrollIntoView({ block: 'nearest', behavior: fx.reduced() ? 'auto' : 'smooth' });
    });
    $('#details-bar', el).addEventListener('click', (e) => { if (e.target.closest('[data-details-close]')) { details = null; renderDetails(); } });
    $('#hidden-box', el).addEventListener('click', (e) => {
      if (e.target.closest('[data-hid-close]')) { showHidden = false; renderGrid(); $('#hid-toggle', el) && $('#hid-toggle', el).focus(); return; }
      const row = e.target.closest('[data-open]') && e.target.closest('.hid-row');
      if (row) { const v = HC.store.get(row.dataset.id); if (v) HC.actions.open(v); }
    });
    $('#genre-chips', el).addEventListener('click', (e) => {
      const c = e.target.closest('.chip');
      if (!c) return;
      const g = c.dataset.genre;
      if (f.genres.has(g)) f.genres.delete(g); else f.genres.add(g);
      c.classList.toggle('on', f.genres.has(g));
      c.setAttribute('aria-pressed', f.genres.has(g));
      renderScope();
      renderGrid();
    });
    /* Doppelklick = Solo: nur dieses Genre (wird an die Suche angehängt); nochmals = wieder alle. */
    $('#genre-chips', el).addEventListener('dblclick', (e) => {
      const c = e.target.closest('.chip');
      if (!c) return;
      const g = c.dataset.genre;
      /* Die zwei Klicks davor haben den Chip aus- und wieder eingeschaltet: Zustand = wie vor dem Doppelklick. */
      const solo = f.genres.size === 1 && f.genres.has(g);
      f.genres = solo ? new Set(HC.genres.names()) : new Set([g]);
      renderChips();
      renderGrid();
    });
    $('#sel-all', el).onclick = () => {
      const list = visible().filter(ui.canLoad);
      const all = list.every((v) => sel.has(v.id));
      list.forEach((v) => (all ? sel.delete(v.id) : sel.add(v.id)));
      renderGrid();
    };
    $('#dl-sel', el).onclick = () => { const ids = [...sel]; sel.clear(); HC.actions.download(ids); };
    ui.bindCards($('#grid', el), {
      onSelect(v, card) {
        if (sel.has(v.id)) sel.delete(v.id); else sel.add(v.id);
        card.classList.toggle('sel', sel.has(v.id));
        renderCount(visible());
      },
    });
    document.addEventListener('keydown', (e) => {
      if (HC.app.current() === 'discover' && e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); $('#q', el).focus(); }
    });

    HC.bridge.on('video', () => renderGrid());
    HC.bridge.on('details', onDetail);
    HC.bridge.on('details_done', onDetailsDone);
    HC.bridge.on('status_rendered', renderQuota);
    HC.bridge.on('blacklist_changed', loadBlacklist);
    HC.bridge.on('settings_changed', () => { defaultsFromSettings(); syncControls(); setPlatform(usable(platform) ? platform : 'youtube', true); renderGrid(); renderQuota(); });
    HC.bridge.on('status_rendered', () => { if (!searching && !menuOpen) paintPlatform(); });
    HC.bridge.on('status_rendered', () => { if (maxYear() !== +$('#f-year', el).max) syncPeriod(); }); // Jahreswechsel bei laufender App
  }

  let loaded = false;
  async function show(arg, changed) {
    if (!loaded) {
      loaded = true;
      loadBlacklist();
      const prev = await HC.bridge.safe('get_last_search');
      /* Die gemerkte Auswahl gewinnt, sonst bestimmt die letzte Suche die Plattform beim Start.
         Passt die letzte Suche nicht zur Auswahl (oder ist ihre Plattform aus), wartet sie bei ihrer Plattform. */
      const want = remembered();
      const has = !!(prev && prev.results) && !results;
      const pp = has && HC.platform.all.includes(prev.platform) ? prev.platform : 'youtube';
      const pick = want && usable(want) ? want : HC.platform.enabled(pp) ? pp : 'youtube';
      if (!results) platform = pick;
      if (has) {
        const hits = HC.store.put(prev.results);
        /* genre/year liefert das Backend evtl. nicht mit -> dann kein «veraltet»-Hinweis. */
        const known = 'genre' in prev || 'year' in prev;
        const was = { query: prev.query || '', effective: typeof prev.effective_query === 'string' ? prev.effective_query : '', genre: prev.genre || null, year: prev.year || null, known };
        if (pick === pp) {
          $('#q', el).value = prev.query || '';
          results = hits;
          last = was;
        } else stash[pp] = { results: hits, last: HC.platform.enabled(pp) ? was : null, q: prev.query || '' };
      }
      paintPlatform();
      renderScope();
      renderGrid(true);
    } else if (changed) {
      renderGrid(true);
    }
    renderQuota();
  }

  /** v0.8.0 (DJ-Seite «In Entdecken suchen»): Suchbegriff vorbelegen – gesucht wird erst auf Klick/Enter (Kontingent). */
  function prefill(q) {
    const inp = el && $('#q', el);
    if (!inp) return;
    inp.value = String(q || '');
    inp.focus();
    inp.select();
  }
  /** v0.12.0: Ansicht verlassen → Details-Nachladen abbrechen (app.go ruft hide der vorigen Ansicht). */
  function hide() { stopDetails(); }
  HC.views.discover = { init, show, hide, prefill, reset() { stopDetails(true); loaded = false; results = null; last = null; showHidden = false; sel.clear(); Object.keys(stash).forEach((k) => delete stash[k]); } };
})();
