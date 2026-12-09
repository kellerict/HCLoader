/* =====================================================================
   components.js – wiederverwendbare Bausteine (HC.ui) und Video-Aktionen
   Toast, Dialog, Menü, Chip-Editor, Schalter, Mix-Karte.
   ===================================================================== */
(function () {
  'use strict';
  const HC = window.HC;
  const { esc } = HC.util;
  const t = (k, v) => HC.t(k, v);
  const I = HC.icons;
  const ui = (HC.ui = {});

  /* ---------- Toast ---------- */
  const TOAST_ICON = { ok: I.check, err: I.warn, warn: I.warn, info: I.info };
  /** action = {label, fn}: kleiner Knopf im Toast (z.B. «Rückgängig»); ein Klick daneben schliesst nur. */
  ui.toast = function (msg, kind, ms, action) {
    const host = HC.$('#toasts');
    if (!host) return;
    const k = kind || 'ok';
    const dur = ms || (k === 'err' ? 5200 : 3000);
    /* Gleiche Meldung nicht stapeln (z.B. Backend-Toast + Rückgabe derselben Aktion). */
    const last = host.lastElementChild;
    if (last && last._msg === String(msg) && !last.classList.contains('out')) { HC.fx.pop(last, 'again'); return; }
    const el = document.createElement('div');
    el._msg = String(msg);
    el.className = `toast ${k}`;
    el.setAttribute('role', 'status');
    el.innerHTML = `${TOAST_ICON[k] || I.check}<span>${esc(msg)}</span>${action ? `<button type="button" class="toast-act">${esc(action.label)}</button>` : ''}<i class="timer" style="animation-duration:${dur}ms"></i>`;
    host.appendChild(el);
    while (host.children.length > 4) host.firstChild.remove();
    const close = () => {
      if (!el.isConnected) return;
      el.classList.add('out');
      setTimeout(() => el.remove(), HC.fx.reduced() ? 0 : 190);
    };
    el.addEventListener('click', (e) => { if (action && e.target.closest('.toast-act')) action.fn(); close(); });
    /* Review v0.10.1 m7: kam die Aktion per Tastatur (Fokus in einem Eingabe-/Knopf-Element), bekommt «Rückgängig»
       den Fokus, damit Enter/Leertaste ihn erreicht; der Fokus kehrt danach zurück. */
    const act = action && el.querySelector('.toast-act');
    if (act && action.focus) {
      const prev = document.activeElement;
      act.focus({ preventScroll: true });
      act.addEventListener('blur', () => { if (!el.isConnected && prev && prev.isConnected && prev.focus) prev.focus(); }, { once: true });
      act.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); if (prev && prev.focus) prev.focus(); } });
    }
    setTimeout(close, dur);
  };

  /* ---------- Dialog ---------- */
  /* QA v0.13.0: Fokusfalle für modale Dialoge – Tab/Umschalt+Tab bleiben im Dialog (vom letzten zum ersten
     Element und umgekehrt), auch wenn der Fokus irgendwie ausserhalb gelandet ist. true = Taste behandelt. */
  const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])';
  ui.trapFocus = function (box, e) {
    if (e.key !== 'Tab' || !box || !box.isConnected) return false;
    const list = [...box.querySelectorAll(FOCUSABLE)].filter((n) => n.getClientRects().length && !n.closest('[hidden],[inert]'));
    if (!list.length) { e.preventDefault(); return true; }
    const first = list[0], last = list[list.length - 1], cur = document.activeElement;
    const inside = box.contains(cur);
    if (e.shiftKey && (cur === first || !inside)) { e.preventDefault(); last.focus(); return true; }
    if (!e.shiftKey && (cur === last || !inside)) { e.preventDefault(); first.focus(); return true; }
    return false;
  };
  /**
   * ui.modal({title, body (HTML), kind, okLabel, cancelLabel, danger, onOpen(el), onOk(el) -> false = offen lassen})
   * -> Promise<boolean>
   */
  ui.modal = function (o) {
    return new Promise((resolve) => {
      const back = document.createElement('div');
      back.className = 'modal-back';
      back.innerHTML = `<div class="modal ${o.kind || ''}" role="dialog" aria-modal="true">
        <h3>${esc(o.title)}</h3>
        <div class="modal-body">${o.body || ''}</div>
        <div class="modal-foot">
          <button class="btn ghost" data-act="cancel">${esc(o.cancelLabel || t('common.cancel'))}</button>
          <button class="btn ${o.danger ? 'danger' : 'primary'}" data-act="ok">${esc(o.okLabel || t('common.ok'))}</button>
        </div></div>`;
      const prev = document.activeElement;
      const done = (val) => {
        document.removeEventListener('keydown', onKey, true);
        back.remove();
        if (prev && prev.focus) prev.focus();
        resolve(val);
      };
      const ok = async () => {
        if (o.onOk && (await o.onOk(back)) === false) return;
        done(true);
      };
      const onKey = (e) => {
        if (!back.nextElementSibling && ui.trapFocus(back.querySelector('.modal'), e)) return; // nur der oberste Dialog
        if (e.key === 'Escape') { e.stopPropagation(); done(false); }
        if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && !e.target.closest('.tags,.modal-body a,.modal-body button,.modal-body [data-own-enter]')) { e.preventDefault(); ok(); }
      };
      back.addEventListener('mousedown', (e) => { if (e.target === back) done(false); });
      back.querySelector('[data-act=cancel]').onclick = () => done(false);
      back.querySelector('[data-act=ok]').onclick = ok;
      document.addEventListener('keydown', onKey, true);
      HC.$('#overlays').appendChild(back);
      if (o.onOpen) o.onOpen(back);
      const first = back.querySelector('.modal-body input,.modal-body select') || back.querySelector(o.danger ? '[data-act=cancel]' : '[data-act=ok]');
      first.focus();
    });
  };
  ui.confirm = (title, text, opts) =>
    ui.modal(Object.assign({ title, body: `<p>${esc(text)}</p>${opts && opts.warning ? ui.notice('warn', opts.warning) : ''}` }, opts));

  ui.notice = (kind, html) => `<div class="notice ${kind}">${kind === 'ok' ? I.check : kind === 'info' ? I.info : I.warn}<div>${html}</div></div>`;

  /* ---------- Kontextmenü ---------- */
  /** items: [{label, icon, onClick, danger, current, key (data-k), disabled}] | {head} | 'sep'
   *  Ein zweiter Aufruf mit demselben Anker, solange dessen Menü offen ist, schliesst es nur (Umschalten). */
  ui.menu = function (anchor, items, o) {
    if (toggledOff(anchor)) return null;
    ui.closeMenu();
    const el = document.createElement('div');
    el.className = 'menu';
    el.setAttribute('role', 'menu');
    el.innerHTML = items.map((it, i) => {
      if (it === 'sep') return '<hr>';
      if (it.head) return `<div class="mhead" role="presentation">${esc(it.head)}</div>`;
      return `<button type="button" role="menuitem" data-i="${i}"${it.key ? ` data-k="${esc(it.key)}"` : ''} class="${it.danger ? 'danger' : ''}"${it.title ? ` title="${esc(it.title)}"` : ''}${it.disabled ? ' disabled' : ''}>${it.icon || ''}${it.dot ? `<span class="dot" style="background:${esc(it.dot)}"></span>` : ''}<span>${esc(it.label)}</span>${it.current ? `<span class="cur">${t('common.current')}</span>` : ''}</button>`;
    }).join('');
    /* Tastatur: per Tastatur geöffnet -> Fokus auf den ersten Punkt; Pfeile/Pos1/Ende wandern, Tab und Escape
       schliessen und geben den Fokus an den Anker zurück (ui.closeMenu). */
    const byKeys = !!anchor && anchor.matches && anchor.matches(':focus-visible');
    el._anchor = anchor;
    place(el, anchor, o);
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const it = items[+b.dataset.i];
      ui.closeMenu();
      if (it && it.onClick) it.onClick();
    });
    el.addEventListener('keydown', (e) => {
      const btns = [...el.querySelectorAll('button:not(:disabled)')];
      const i = btns.indexOf(document.activeElement);
      const to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: btns.length - 1 }[e.key];
      if (to != null && btns.length) { e.preventDefault(); btns[(to + btns.length) % btns.length].focus(); }
      else if (e.key === 'Tab') { e.preventDefault(); ui.closeMenu(); }
    });
    arm(el, true);
    if (byKeys) { const first = el.querySelector('button:not(:disabled)'); if (first) first.focus(); }
    return el;
  };
  /** Ist das Overlay dieses Ankers offen? Dann schliessen und true (der Klick auf den Anker schaltet um). */
  function toggledOff(anchor) {
    if (!anchor || !ui._menu || ui._menu._anchor !== anchor) return false;
    ui.closeMenu();
    return true;
  }
  /** Overlay an den Anker setzen (unter ihm, sonst darüber; bleibt im Fenster). */
  function place(el, anchor, o) {
    if (!el.isConnected) HC.$('#overlays').appendChild(el); // erneut einhängen würde den Fokus verlieren (_place)
    const r = anchor.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight;
    const left = Math.max(8, Math.min(o && o.align === 'left' ? r.left : r.right - w, window.innerWidth - w - 8));
    if (o && o.align === 'left') el.classList.add('from-left');
    const top = r.bottom + 4 + h > window.innerHeight - 40 ? Math.max(8, r.top - h - 4) : r.bottom + 4;
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
  }
  /** Schliessen bei Klick daneben und Escape (blur: auch wenn das Fenster den Fokus verliert).
   *  Ein Mausklick auf den eigenen Anker schliesst hier nicht: dessen Klick-Handler ruft ui.menu/ui.popover
   *  erneut auf und schaltet damit um (toggledOff) – kein Zustand, der zwischen mousedown und click hängen bleibt.
   *  Pfeiltasten mit Fokus ausserhalb eines Menüs (z.B. per Maus geöffnet, Fokus am Anker) springen hinein. */
  function arm(el, blur) {
    setTimeout(() => {
      if (ui._menu !== el) return;
      const off = (e) => {
        if (e.type === 'keydown') {
          const a = document.activeElement;
          if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && el.getAttribute('role') === 'menu' && !el.contains(a)
              && (!a || a === document.body || a === el._anchor)) {
            const btns = el.querySelectorAll('button:not(:disabled)');
            if (btns.length) { e.preventDefault(); btns[e.key === 'ArrowDown' ? 0 : btns.length - 1].focus(); }
            return;
          }
          if (e.key !== 'Escape') return;
        }
        if (e.type === 'mousedown' && (el.contains(e.target) || (el._anchor && el._anchor.contains(e.target)))) return;
        ui.closeMenu();
      };
      ui._menuOff = () => { document.removeEventListener('mousedown', off, true); document.removeEventListener('keydown', off, true); window.removeEventListener('blur', off); };
      document.addEventListener('mousedown', off, true);
      document.addEventListener('keydown', off, true);
      if (blur) window.addEventListener('blur', off);
      el.dataset.armed = '1'; // ab jetzt schliessen Escape und ein Klick daneben (Tests warten darauf)
    }, 0);
    ui._menu = el;
  }
  /**
   * Kleines Formular am Anker (z.B. Festival eines Eintrags). html = Inhalt, o: {align, cls, label}.
   * Schliesst wie ein Menü (Klick daneben, Escape, ui.closeMenu()); liefert das Element – oder null, wenn der
   * Aufruf nur das offene Popover desselben Ankers geschlossen hat (Umschalten).
   */
  ui.popover = function (anchor, html, o) {
    if (toggledOff(anchor)) return null;
    ui.closeMenu();
    const byKeys = !!anchor && anchor.matches && anchor.matches(':focus-visible');
    const el = document.createElement('div');
    el.className = `popover ${(o && o.cls) || ''}`;
    el.setAttribute('role', 'dialog');
    el.tabIndex = -1;
    if (o && o.label) el.setAttribute('aria-label', o.label);
    el.innerHTML = html;
    /* Escape/Tab geben den Fokus an den Anker zurück (ui.closeMenu); per Tastatur geöffnet -> Fokus in den Dialog. */
    el._anchor = anchor;
    place(el, anchor, o);
    el.addEventListener('keydown', (e) => { if (e.key === 'Tab' && document.activeElement === el) { e.preventDefault(); ui.closeMenu(); } });
    arm(el, false);
    if (byKeys) el.focus();
    /* Nach Änderungen am Inhalt (andere Höhe) neu ausrichten. */
    el._place = () => place(el, anchor, o);
    return el;
  };
  ui.closeMenu = function () {
    const m = ui._menu;
    /* Fokus lag im Menü (Tastatur): zurück an den Anker, bevor das Menü verschwindet. */
    if (m && m._anchor && m.contains(document.activeElement) && m._anchor.isConnected && m._anchor.focus) m._anchor.focus();
    if (m) m.remove();
    if (ui._menuOff) ui._menuOff();
    ui._menu = ui._menuOff = null;
    if (m && m._onClose) m._onClose();
  };

  /* ---------- Schalter ---------- */
  ui.toggle = (on, attrs) => `<button type="button" class="toggle${on ? ' on' : ''}" role="switch" aria-checked="${on ? 'true' : 'false'}" ${attrs || ''}></button>`;
  ui.setToggle = (el, on) => { el.classList.toggle('on', !!on); el.setAttribute('aria-checked', on ? 'true' : 'false'); };

  /* ---------- Button «beschäftigt» ---------- */
  ui.busy = function (btn, on, label) {
    if (!btn) return;
    if (on) {
      btn._html = btn.innerHTML;
      btn.disabled = true;
      btn.classList.add('busy');
      btn.innerHTML = `<span class="spinner"></span>${esc(label || btn.textContent.trim())}`;
    } else if (btn._html != null) {
      btn.innerHTML = btn._html;
      btn._html = null;
      btn.disabled = false;
      btn.classList.remove('busy');
    }
  };

  /* ---------- Chip-Editor für Listen (Keywords, Regex-Muster) ---------- */
  /**
   * ui.chips(el, {list, kind: 'inc'|'exc'|'', placeholder, lower, commaSplits, onChange(list)})
   * Enter (oder Komma) fügt hinzu, Backspace im leeren Feld entfernt das letzte.
   */
  ui.chips = function (el, o) {
    const opt = Object.assign({ list: [], kind: '', lower: true, commaSplits: true, placeholder: t('common.add_chip') }, o);
    let list = opt.list.slice();
    el.classList.add('tags');
    if (opt.kind) el.classList.add(opt.kind);
    const render = (fresh) => {
      el.innerHTML = list.map((k, i) => `<span class="tag${fresh === i ? ' new' : ''}" title="${esc(k)}"><span>${esc(k)}</span><button type="button" data-i="${i}" aria-label="${esc(t('common.remove'))}">×</button></span>`).join('')
        + `<input type="text" placeholder="${esc(opt.placeholder)}" spellcheck="false" autocomplete="off">`;
    };
    const changed = (fresh, focus) => {
      render(fresh);
      if (focus) el.querySelector('input').focus();
      if (opt.onChange) opt.onChange(list.slice());
    };
    const add = (raw, focus) => {
      let v = String(raw || '').trim();
      if (opt.lower) v = v.toLowerCase();
      if (!v) return false;
      if (list.includes(v)) {
        const dup = el.querySelectorAll('.tag')[list.indexOf(v)];
        HC.fx.pop(dup, 'new');
        el.querySelector('input').value = '';
        return false;
      }
      list.push(v);
      changed(list.length - 1, focus);
      return true;
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-i]');
      if (b) { list.splice(+b.dataset.i, 1); changed(-1, true); return; }
      el.querySelector('input').focus();
    });
    el.addEventListener('keydown', (e) => {
      const inp = e.target;
      if (inp.tagName !== 'INPUT') return;
      if (e.key === 'Enter' || (opt.commaSplits && e.key === ',')) { e.preventDefault(); add(inp.value, true); }
      else if (e.key === 'Backspace' && !inp.value && list.length) { list.pop(); changed(-1, true); }
    });
    el.addEventListener('focusout', (e) => { if (e.target.tagName === 'INPUT' && e.target.value.trim()) add(e.target.value, false); });
    render(-1);
    return {
      get: () => list.slice(),
      set(next) { list = next.slice(); render(-1); },
    };
  };

  /* ---------- Thumbnail (generiert, falls keine URL) ---------- */
  ui.thumb = function (v, cls) {
    const g = HC.genres.color(v.genre);
    const h = HC.util.hash(v.id);
    const bars = Array.from({ length: 34 }, (_, i) => `<i style="height:${Math.round((Math.abs(Math.sin(i * 0.7 + h)) * 0.8 + 0.15) * 100)}%;--n:${(i * 7 + h) % 11}"></i>`).join('');
    const art = `<div class="art" style="background:linear-gradient(${h % 360}deg,#000 15%,${g}55 60%,#000),radial-gradient(circle at ${h % 100}% 30%,${g}aa,transparent 45%)"></div><div class="wave">${bars}</div>`;
    /* Bild nur von den Bild-CDNs von YouTube/SoundCloud/Mixcloud/hearthis.at (m10); alles andere zeigt den generierten Platzhalter. */
    const src = HC.util.safeThumb(v.thumbnail);
    const img = src ? `<img src="${esc(src)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : '';
    return `<div class="thumb ${cls || ''}">${art}${img}`;
  };
  /* Kaputte Thumbnails entfernen -> Platzhalter bleibt sichtbar (kein Inline-onerror wegen CSP). */
  document.addEventListener('error', (e) => {
    const n = e.target;
    if (n && n.tagName === 'IMG' && n.parentElement && n.parentElement.classList.contains('thumb')) n.remove();
  }, true);
  /** Genre-Badge. o: {edit: klickbar (data-act="genre"), manual: von Hand gesetzt, busy: wird gerade neu getaggt,
      dot: ruhige Form für Tabellen – Farbpunkt + Text statt farbiger Plakette} */
  ui.gtag = (genre, o) => {
    const opt = o || {}, cls = opt.dot ? 'gtag plain' : 'gtag';
    const style = opt.dot ? `--g:${HC.genres.color(genre)}` : `background:${HC.genres.color(genre)};color:${HC.genres.ink(genre)}`;
    const mark = opt.manual && !opt.dot ? `<i class="gm" title="${esc(t('genre.manual'))}"></i>` : '';
    if (!opt.edit) return `<span class="${cls}" style="${style}">${esc(genre)}${mark}</span>`;
    return `<button type="button" class="${cls} edit${opt.busy ? ' busy' : ''}" data-act="genre" style="${style}" title="${esc(t(opt.manual ? 'genre.change_manual' : 'genre.change'))}" aria-haspopup="menu"${opt.busy ? ' disabled' : ''}>${opt.busy ? '<span class="spinner"></span>' : ''}${esc(genre)}${opt.manual && !opt.busy && !opt.dot ? '<i class="gm"></i>' : ''}</button>`;
  };
  ui.genreMenu = (anchor, current, onPick) => ui.menu(anchor, [{ head: t('card.set_genre') }]
    .concat(HC.genres.list().map((g) => ({ label: g.name, dot: g.color, current: g.name === current, key: `genre-${g.name}`, onClick: () => { if (g.name !== current) onPick(g.name); } }))), { align: 'left' });
  /** Kleines Plattform-Badge. YouTube nur, solange eine weitere Plattform eingeschaltet ist (sonst wäre es überall dasselbe). */
  const PCLS = { youtube: 'yt', soundcloud: 'sc', mixcloud: 'mc', hearthis: 'ht', local: 'lc' };
  ui.pbadge = (x, force) => {
    const p = typeof x === 'string' ? x : HC.platform.of(x);
    if (p === 'youtube' && !force && !HC.platform.anyOther()) return '';
    return `<span class="pbadge ${PCLS[p] || 'yt'}" title="${esc(HC.platform.label(p))}" aria-label="${esc(HC.platform.label(p))}">${HC.platform.icon(p)}${HC.platform.short(p)}</span>`;
  };
  /** Kleine Equalizer-Balken (laufende Wiedergabe). */
  ui.eq = (cls) => `<span class="eqb ${cls || ''}" aria-hidden="true"><i></i><i></i><i></i></span>`;
  ui.genreDot = (genre) => `<span class="okline"><span class="dot" style="background:${HC.genres.color(genre)}"></span>${esc(genre)}</span>`;

  /* ---------- Mix-Karte ---------- */
  const CAN_LOAD = ['new', 'inbox', 'failed'];
  /** Ladbar: passender Status und keine SoundCloud-Go+-Vorschau (die ist nie ladbar). */
  ui.canLoad = (v) => !!v && CAN_LOAD.includes(v.status) && !v.preview;
  /** Hinweiszeile einer Karte: Go+-Vorschau bzw. vermutlich schon von der anderen Plattform geladen. */
  function cardNote(v) {
    if (v.preview && v.platform === 'mixcloud') return `<div class="cnote prev" title="${esc(t('card.select_title'))}">${I.ban}<span>${esc(t('card.select'))}</span></div>`;
    if (v.preview) return `<div class="cnote prev" title="${esc(t('card.preview_title'))}">${I.ban}<span>${esc(t('card.preview'))}</span></div>`;
    const d = v.duplicate_of;
    if (d) return `<div class="cnote dup" title="${esc(t('card.duplicate_title', { title: d.title || '', p: HC.platform.label(d.platform) }))}">${I.copy}<span>${esc(t('card.duplicate', { p: HC.platform.label(d.platform) }))}</span></div>`;
    /* v0.12.0: flacher Treffer ohne Länge – sichtbar, aber mit Hinweis (die Watchlist lädt so etwas nie automatisch). */
    if (!HC.util.durationKnown(v.duration) && !v.is_live) return `<div class="cnote nodur" title="${esc(t('card.duration_unknown_title'))}">${I.info}<span>${esc(t('card.duration_unknown'))}</span></div>`;
    return '';
  }
  /** o: {selected, source: Name der Watchlist-Quelle (Badge im Eingang),
      quiet: Status, der in dieser Ansicht für jede Karte gilt und darum nicht angeschrieben wird (Eingang: 'inbox')} */
  ui.card = function (v, o) {
    const opt = o || {};
    const can = ui.canLoad(v);
    const plat = HC.platform.of(v);
    const up = HC.util.uploadLabel(v);
    const upTitle = up.approx ? t('card.date_approx') : up.known ? HC.util.fmtDate(v.upload_date) : t('card.date_unknown');
    return `<div class="card is-${esc(v.status)}${v.preview ? ' is-preview' : ''}${opt.selected ? ' sel' : ''}" data-id="${esc(v.id)}">
      ${ui.thumb(v)}
        <span class="tl">${ui.gtag(v.genre, { edit: true, manual: v.genre_manual })}${ui.pbadge(v)}</span>
        ${can ? `<span class="selbox" data-act="sel" title="${esc(t('card.select'))}"></span>` : ''}
        ${opt.source ? `<span class="src" title="${esc(t('card.source', { name: opt.source }))}">${I.eye}<span>${esc(opt.source)}</span></span>` : ''}
        <span class="dur">${HC.util.fmtDur(v.duration)}</span></div>
      <div class="cbody">
        <div class="ctitle" title="${esc(v.title)}">${esc(v.title)}</div>
        <div class="cmeta"><span class="ch" title="${esc(v.channel_name)}">${esc(v.channel_name)}</span><span>·</span><span class="${up.approx ? 'approx' : up.known ? '' : 'nodate'}" title="${esc(upTitle)}">${esc(up.text)}</span><span>·</span><span>${HC.util.fmtViews(v.view_count)}</span></div>
        ${cardNote(v)}
        <div class="cfoot">
          ${opt.quiet === v.status ? '' : `<span class="status st-${esc(v.status)}">${esc(t('status.' + v.status))}</span>`}<span class="spacer"></span>
          <button class="iconbtn" data-act="yt" title="${esc(t('card.open', { p: HC.platform.label(plat) }))}">${I.external}</button>
          <button class="iconbtn" data-act="ign" title="${esc(t(v.status === 'ignored' ? 'card.unignore' : 'card.ignore'))}" ${(can || v.status === 'ignored') && !v.preview ? '' : 'disabled'}>${v.status === 'ignored' ? I.retry : I.ban}</button>
          <button class="iconbtn" data-act="more" title="${esc(t('card.more'))}">${I.more}</button>
          <button class="iconbtn dl" data-act="dl" title="${esc(t('card.download'))}" ${can ? '' : 'disabled'}>${I.download}</button>
        </div>
      </div></div>`;
  };
  ui.skeletonCards = (n) => Array.from({ length: n }, () => `<div class="card skeleton"><div class="thumb"><div class="skel"></div></div>
      <div class="cbody"><div class="skel skel-line" style="width:92%;margin-top:2px"></div><div class="skel skel-line" style="width:64%"></div>
      <div class="skel skel-line" style="width:45%;margin-top:14px"></div><div class="skel skel-line" style="width:100%;height:26px;margin-top:12px;opacity:.5"></div></div></div>`).join('');

  /** Klicks einer Karten-Liste verarbeiten (einmal pro Container binden). */
  ui.bindCards = function (root, o) {
    root.addEventListener('click', (e) => {
      const c = e.target.closest('.card[data-id]');
      const a = e.target.closest('[data-act]');
      if (!c || !a || a.disabled) return;
      const v = HC.store.get(c.dataset.id);
      if (!v) return;
      const act = a.dataset.act;
      if (act === 'sel' && o && o.onSelect) o.onSelect(v, c);
      else if (act === 'dl') HC.actions.download([v.id]);
      else if (act === 'ign') HC.actions.ignore(v, v.status !== 'ignored');
      else if (act === 'yt') HC.actions.open(v);
      else if (act === 'more') HC.actions.menu(v, a);
      else if (act === 'genre') ui.genreMenu(a, v.genre, (name) => HC.actions.genre(v, name));
    });
  };

  /* ---------- Video-Aktionen (über die Bridge) ---------- */
  /** Fehlermeldung einer Aktion zeigen ({ok:false, error}); null = Bridge-Fehler, den hat safe() schon gemeldet. */
  const fail = (r) => { if (r && !r.ok) ui.toast(r.error || t('err.generic'), 'err'); };
  HC.actions = {
    async download(ids) {
      if (!ids.length) return;
      const r = await HC.bridge.safe('enqueue', ids);
      if (!r || !r.ok) return fail(r);
      const done = r.ids || [];
      const skipped = typeof r.skipped === 'number' ? r.skipped : ids.length - done.length;
      /* Sofort sichtbar machen, auch wenn das Backend kein «video»-Event pro Eintrag sendet. */
      done.forEach((id) => {
        const v = HC.store.get(id);
        if (ui.canLoad(v)) HC.bridge.emit('video', { id, status: 'queued' });
      });
      if (!done.length) ui.toast(t('toast.enqueued_none'), 'info');
      else ui.toast(t('toast.enqueued', { n: done.length }) + (skipped > 0 ? ` · ${t('toast.enqueued_skipped', { n: skipped })}` : ''));
    },
    async ignore(v, on) {
      const r = await HC.bridge.safe('set_video_status', v.id, on ? 'ignored' : 'new');
      if (r && r.ok) ui.toast(t(on ? 'toast.ignored' : 'toast.unignored', { title: v.title }), 'info');
      else fail(r);
    },
    async open(v) {
      const r = await HC.bridge.safe('open_video', v.id);
      if (r && r.ok) ui.toast(t('toast.opening', { p: HC.platform.label(HC.platform.of(v)) }), 'info', 1800);
      else fail(r);
    },
    async watch(v) {
      const r = await HC.bridge.safe('add_channel_source', v.channel_id, v.channel_name);
      if (r && r.ok) { ui.toast(t('toast.watch_added', { ch: v.channel_name })); HC.bridge.emit('sources_changed', {}); }
      else fail(r);
    },
    async block(v) {
      const yes = await ui.confirm(t('dlg.block.title'), t('dlg.block.text', { ch: v.channel_name }), { okLabel: t('dlg.block.ok'), danger: true });
      if (!yes) return;
      const r = await HC.bridge.safe('block_channel', v.channel_id, v.channel_name);
      if (r && r.ok) { ui.toast(t('toast.blocked', { ch: v.channel_name }), 'warn'); HC.bridge.emit('blacklist_changed', {}); }
      else fail(r);
    },
    async genre(v, name) {
      const r = await HC.bridge.safe('set_genre', v.id, name);
      if (r && r.ok) {
        /* Sofort sichtbar, auch wenn das Backend kein «video»-Event schickt. */
        HC.store.patch(v.id, { genre: name, genre_manual: true });
        HC.bridge.emit('video', { id: v.id, status: v.status, genre: name });
        ui.toast(t('toast.genre_set', { genre: name }), 'info', 1800);
      } else fail(r);
    },
    menu(v, anchor) {
      ui.menu(anchor, [
        { label: t('card.watch'), icon: I.eye, onClick: () => HC.actions.watch(v) },
        { label: t('card.block'), icon: I.ban, danger: true, onClick: () => HC.actions.block(v) },
        'sep',
        { head: t('card.set_genre') },
        ...HC.genres.list().map((g) => ({ label: g.name, dot: g.color, current: g.name === v.genre, onClick: () => HC.actions.genre(v, g.name) })),
      ]);
    },
  };
})();
