/* HCLoader UI texts – German (de-CH: «ss» instead of ß, guillemets «»).
   Guide: docs/TRANSLATING.md. Both arguments must stay strict JSON
   (double quotes, no comments, no trailing commas) – tests parse them with Python.
*/
HC.i18n.register({"code": "de", "name": "Deutsch", "dir": "ltr", "intl": "de-CH"}, {
  "app": {
    "title": "HCLoader",
    "tagline": "HARD MUSIC ARCHIVE",
    "mock": "MOCK-MODUS"
  },
  "nav": {
    "discover": "Entdecken",
    "inbox": "Eingang",
    "watchlist": "Watchlist",
    "downloads": "Downloads",
    "library": "Bibliothek",
    "log": "Protokoll",
    "settings": "Einstellungen",
    "stats": "Statistik"
  },
  "common": {
    "ok": "OK",
    "cancel": "Abbrechen",
    "save": "Speichern",
    "delete": "Löschen",
    "edit": "Bearbeiten",
    "remove": "Entfernen",
    "reset": "Zurücksetzen",
    "on": "an",
    "off": "aus",
    "current": "aktuell",
    "loading": "lädt …",
    "add_chip": "+ hinzufügen",
    "empty": "«leer»",
    "empty_list": "«keine»",
    "undo": "Rückgängig"
  },
  "fmt": {
    "today": "heute",
    "yesterday": "gestern",
    "never": "noch nie",
    "no_date": "Datum unbekannt",
    "just_now": "gerade eben",
    "today_at": "heute {t}",
    "tomorrow_at": "morgen {t}",
    "yesterday_at": "gestern {t}",
    "views": {
      "one": "{v} Aufruf",
      "other": "{v} Aufrufe"
    }
  },
  "unit": {
    "s": "s",
    "h": "h",
    "minutes": "Minuten",
    "mbs": "MB/s",
    "bpm": "BPM",
    "chars": "Zeichen",
    "results": "Treffer",
    "entries": "Einträge",
    "clock": "Uhr",
    "req_h": "Anfr./h",
    "lufs": "LUFS",
    "db": "dB",
    "pct": "%"
  },
  "range": {
    "ge_sleep": "≥ Minimum",
    "ge_initial": "≥ Startwert"
  },
  "status": {
    "new": "Neu",
    "inbox": "Im Eingang",
    "queued": "In Queue",
    "downloading": "Lädt",
    "done": "Geladen",
    "ignored": "Ignoriert",
    "failed": "Fehler"
  },
  "period": {
    "all": "Alle",
    "7d": "Letzte 7 Tage",
    "30d": "Letzte 30 Tage",
    "1y": "Letzte 12 Monate",
    "year": "Bestimmtes Jahr",
    "custom": "Benutzerdefiniert"
  },
  "source_type": {
    "channel": "Kanal",
    "playlist": "Playlist",
    "search": "Suche"
  },
  "platform": {
    "youtube": "YouTube",
    "soundcloud": "SoundCloud",
    "label": "Plattform",
    "sc_off": "SoundCloud ist ausgeschaltet – einschalten unter Einstellungen › SoundCloud.",
    "mixcloud": "Mixcloud",
    "hearthis": "hearthis.at",
    "p_off": "{p} ist ausgeschaltet – einschalten unter Einstellungen › Weitere Quellen.",
    "all": "Alle",
    "local": "Lokale Datei",
    "local_short": "Lokal"
  },
  "genre": {
    "change": "Genre ändern",
    "manual": "Genre manuell gesetzt",
    "change_manual": "Genre ändern (manuell gesetzt)"
  },
  "run_kind": {
    "watchlist": "Watchlist",
    "headless": "Aufgabenplanung",
    "manual": "Manuell"
  },
  "phase": {
    "waiting": "Wartet",
    "sleep": "Pause bis zum nächsten Download",
    "download": "Laden",
    "convert": "Konvertieren",
    "tag": "Taggen",
    "failed": "Fehlgeschlagen"
  },
  "po_mode": {
    "off": "Aus",
    "script": "Script",
    "http": "HTTP"
  },
  "po_mode_long": {
    "off": "Aus",
    "script": "Script (Deno)",
    "http": "HTTP-Server (lokal)"
  },
  "statusbar": {
    "ok": "OK",
    "missing": "fehlt",
    "po": "PO-Token",
    "po_active": "aktiv ({mode})",
    "po_inactive": "inaktiv",
    "po_error": "Fehler",
    "backoff": "Backoff",
    "backoff_none": "keiner",
    "backoff_until": "bis {t} · noch {rest}",
    "queue": "Queue",
    "queue_empty": "leer",
    "queue_active": "aktiv",
    "queue_paused": "pausiert",
    "today": "Heute",
    "next": "Nächste Prüfung",
    "next_off": "aus",
    "backoff_until_short": "bis {t}",
    "sc_backoff": "Backoff bis {t}",
    "sc_today": "{n} / {max}",
    "yt_tip": "YouTube · heute {day}/{day_max} geladen · {s}/{s_max} Suchen diese Stunde",
    "sc_tip": "SoundCloud · heute {day}/{day_max} geladen · {s}/{s_max} Suchen diese Stunde",
    "backoff_tip": "{p}: Backoff bis {t} (noch {rest})",
    "p_tip": "{p} · heute geladen {day}/{day_max} · {s}/{s_max} Suchen in dieser Stunde",
    "system": "System",
    "system_title": "Systemstatus",
    "details_tip": "{n}/{max} Detail-Abfragen diese Stunde"
  },
  "schedule": {
    "due": "fällig",
    "kind_app": "App",
    "kind_task": "Aufgabe",
    "tip_app": "Nächste Watchlist-Prüfung in der App: {t} (solange HCLoader läuft).",
    "tip_task": "Nächste Watchlist-Prüfung über die Windows-Aufgabenplanung: {t}.",
    "tip_any": "Nächste Watchlist-Prüfung: {t}.",
    "tip_off": "Keine automatische Prüfung – weder in der App noch über die Windows-Aufgabenplanung.",
    "tip_backoff": "Solange der Backoff aktiv ist, wird nicht geprüft."
  },
  "card": {
    "source": "Gefunden über die Watchlist-Quelle «{name}»",
    "select": "Nur für Abonnenten (Select)",
    "open": "Auf {p} öffnen",
    "ignore": "Ignorieren",
    "unignore": "Nicht mehr ignorieren",
    "more": "Weitere Aktionen",
    "download": "Herunterladen",
    "watch": "Kanal zur Watchlist",
    "block": "Kanal blockieren",
    "set_genre": "Genre setzen",
    "date_approx": "Ungefähres Datum – YouTube liefert in der Suche nur «vor X Jahren»",
    "date_unknown": "Kein Upload-Datum geliefert",
    "duplicate": "Vermutlich bereits geladen ({p})",
    "duplicate_title": "Sehr ähnlicher Titel und gleiche Dauer wie «{title}» von {p} – dort schon geladen oder eingereiht. Laden ist trotzdem möglich.",
    "preview": "Nur Vorschau (Go+) – nicht ladbar",
    "preview_title": "SoundCloud liefert für diesen Track nur eine 30-Sekunden-Vorschau (Go+). Er kann nicht geladen werden.",
    "select_title": "Dieser Mixcloud-Upload ist nur für Abonnenten des Erstellers verfügbar (Mixcloud Select). Er lässt sich nicht laden.",
    "duration_unknown": "Dauer unbekannt",
    "duration_unknown_title": "Die Suche hat für dieses Video keine Länge geliefert. Vor dem Laden prüfen – die Watchlist lädt so einen Treffer nie automatisch."
  },
  "discover": {
    "placeholder": "Suche nach Mix, Liveset, DJ, Event …",
    "search": "Suchen",
    "searching_btn": "Suche …",
    "searching": "Suche läuft – flache Abfrage, schont YouTube …",
    "sort": "Sortierung",
    "sort_rel": "Relevanz",
    "sort_date": "Neueste zuerst",
    "sort_dur": "Längste zuerst",
    "sort_views": "Meiste Aufrufe",
    "quota": "Suchen diese Stunde: {n} / {max}",
    "quota_sc": "SoundCloud-Suchen diese Stunde: {n} / {max}",
    "placeholder_sc": "Auf SoundCloud suchen: Mix, Set, DJ, Podcast …",
    "platform_title": "Wo gesucht wird",
    "searching_sc": "Suche läuft – flache Abfrage, schont SoundCloud …",
    "ready_text_sc": "Suchbegriff eingeben und mit Enter auf SoundCloud suchen.",
    "previews": "{n} nur Vorschau (Go+)",
    "previews_title": "Go+-Vorschauen sind nie ladbar. Sichtbar, wenn «Geladene & ignorierte ausblenden» aus ist.",
    "filters": "Filter",
    "toggle_filters": "Filter-Panel ein-/ausblenden",
    "f_duration": "Dauer (Minuten)",
    "f_min": "Minimum",
    "f_max": "Maximum (leer = offen)",
    "f_max_ph": "max",
    "f_period": "Upload-Zeitraum",
    "f_year": "Jahr",
    "f_year_prev": "Ein Jahr zurück",
    "f_year_next": "Ein Jahr vor",
    "f_from": "Von",
    "f_to": "Bis",
    "f_hint_year": "YouTube liefert das Datum in der Suche nur ungefähr («vor 13 Jahren»). Darum zählt ±1 Jahr – und ebenso jeder Mix mit «{year}» im Titel.",
    "f_hint_custom": "YouTube liefert das Datum in der Suche nur ungefähr. Bei ungefährem Datum gilt an beiden Rändern ±1 Jahr Toleranz.",
    "chip_title": "Klick: Genre ein-/ausblenden · Doppelklick: nur dieses Genre (seine Begriffe werden an die Suche angehängt)",
    "scope": "Suche ergänzt um",
    "scope_title": "Diese Begriffe hängt die nächste Suche an deinen Suchtext an.",
    "searched": "Gesucht mit",
    "stale": "Filter seither geändert",
    "re_search": "Neu suchen",
    "re_search_title": "Die Treffer stammen aus der letzten Suche. Neu suchen, damit Genre und Jahr in den Suchbegriff einfliessen (zählt als eine Suche).",
    "need_query": "Bitte zuerst einen Suchbegriff eingeben.",
    "f_inc": "Include-Keywords",
    "f_exc": "Exclude-Keywords",
    "f_show": "Anzeige",
    "f_hide": "Geladene & ignorierte ausblenden",
    "f_blacklist": "Kanal-Blacklist anwenden",
    "selected": "{n} ausgewählt",
    "select_all": "Alle wählen",
    "download_sel": "Auswahl laden",
    "ready_title": "Bereit",
    "ready_text": "Suchbegriff eingeben und mit Enter starten.",
    "none_title": "Nichts gefunden",
    "none_text": "Filter lockern oder andere Suchbegriffe probieren.",
    "none_year": "Kein Treffer aus {year}. Neu suchen, damit die Jahreszahl in den Suchbegriff einfliesst – oder das Jahr ändern.",
    "quota_p": "{p}-Suchen in dieser Stunde: {n} / {max}",
    "placeholder_p": "{p} durchsuchen: Mix, Set, DJ, Podcast …",
    "searching_p": "Suche läuft – flache Abfrage, schonend für {p} …",
    "ready_text_p": "Suchbegriff eingeben und mit Enter auf {p} suchen.",
    "previews_mc": "{n} nur für Abonnenten (Select)",
    "previews_mc_title": "Mixcloud-Select-Uploads gibt es nur für zahlende Abonnenten, sie lassen sich nie laden. Sichtbar, wenn «Geladene & ignorierte ausblenden» aus ist.",
    "placeholder_all": "Alle Plattformen durchsuchen: Mix, Liveset, DJ, Event …",
    "searching_all": "Suche auf {p} ({i} von {n}) – eine Plattform nach der anderen …",
    "ready_text_all": "Suchbegriff eingeben und Enter drücken – alle eingeschalteten Plattformen werden nacheinander durchsucht.",
    "quota_all": "Suchen diese Stunde: {list}",
    "platform_current": "Plattform: {p}",
    "platform_all_title": "Durchsucht alle eingeschalteten Plattformen nacheinander. Jede Plattform behält ihre eigenen Pausen und ihr eigenes Limit «Suchen pro Stunde».",
    "platform_backoff": "{p}: Backoff bis {t} – wird bei «Alle» übersprungen",
    "platform_backoff_short": "Backoff",
    "skipped": "Übersprungen: {list}",
    "skipped_title": "Diese Plattformen wurden diesmal nicht durchsucht.",
    "skip_backoff": "Backoff bis {t}",
    "skip_error": "keine Antwort",
    "all_none": "Keine Plattform konnte durchsucht werden.",
    "kw_clear": "Alle entfernen",
    "kw_cleared_inc": "Pflicht-Stichwörter entfernt",
    "kw_cleared_exc": "Ausschluss-Stichwörter entfernt",
    "kw_sugg_title": "Wieder hinzufügen (aus den gespeicherten Einstellungen)",
    "kw_sugg_label": "Vorschläge aus den gespeicherten Einstellungen",
    "kw_session_hint": "Gilt nur für diese Sitzung – hier wird nichts gespeichert. Startwerte: Einstellungen › Filter & Keywords.",
    "kw_group": "Keywords",
    "kw_count": "{inc} Include · {exc} Exclude",
    "kw_sum_inc": "+ {list}",
    "kw_sum_exc": "− {list}",
    "kw_sum_more": "{list} …",
    "kw_sum_line": "{label}: {list}",
    "shown": {
      "one": "{n} Treffer",
      "other": "{n} Treffer"
    },
    "filtered_out": {
      "one": "{n} ausgefiltert",
      "other": "{n} ausgefiltert"
    },
    "filtered_show": "Ausgeblendete Treffer und den Grund dafür zeigen",
    "filtered_title": "Ausgefiltert",
    "filtered_hint": "Von deinen Filtern ausgeblendet. Lockere links einen Filter, um einen Treffer zurück ins Raster zu holen. Nicht in dieser Liste = die Suche hat ihn nicht geliefert.",
    "filtered_close": "Liste ausblenden",
    "pace_more": "Tempo: mehr",
    "pace_unlimited": "Tempo: ohne Rücksicht",
    "pace_title": "YouTube-Tempo ist nicht «Schonend» – Klick öffnet Einstellungen › Schonung",
    "why": {
      "live": "Livestream",
      "geo": "In deiner Region nicht verfügbar",
      "select_only": "Nur für Abonnenten (Mixcloud Select)",
      "preview": "Nur Vorschau (Go+)",
      "too_short": "Zu kurz (unter {min} Min.)",
      "too_long": "Zu lang (über {max} Min.)",
      "date_unknown": "Upload-Datum unbekannt",
      "outside_period": "Ausserhalb des Upload-Zeitraums",
      "no_include": "Kein Include-Keyword",
      "exclude_keyword": "Ausgeschlossenes Keyword «{kw}»",
      "channel_blocked": "Kanal auf der Blacklist",
      "downloaded": "Bereits geladen",
      "ignored": "Ignoriert",
      "duplicate": "Duplikat einer anderen Plattform ({p})",
      "genre": "Genre nicht gewählt ({genre})",
      "duration_unknown": "Dauer unbekannt"
    },
    "why_short": {
      "live": "Livestream",
      "geo": "Region",
      "select_only": "Nur Abonnenten",
      "preview": "Vorschau",
      "too_short": "Zu kurz",
      "too_long": "Zu lang",
      "date_unknown": "Datum unbekannt",
      "outside_period": "Ausserhalb Zeitraum",
      "no_include": "Kein Include-Keyword",
      "exclude_keyword": "Ausgeschlossenes Keyword",
      "channel_blocked": "Kanal-Blacklist",
      "downloaded": "Geladen",
      "ignored": "Ignoriert",
      "duplicate": "Duplikat",
      "genre": "Genre nicht gewählt"
    },
    "details_loading": "Details laden … {i} von {n}",
    "details_title": "Treffer ohne Länge werden im Hintergrund einzeln ergänzt – über die Schonung, mit eigenem Stundenkontingent. Es können noch Treffer dazukommen.",
    "details_stopped": "Details laden gestoppt: {why}. Nicht geladen: {n} (Dauer unbekannt).",
    "details_why": {
      "backoff": "Backoff aktiv",
      "limit": "Limit Suchen pro Stunde erreicht",
      "rate_limited": "YouTube blockiert (429 / Bot-Check)",
      "busy": "eine andere Suche oder ein Update läuft",
      "error": "Fehler",
      "detail_limit": "Stundenlimit der Detail-Abfragen erreicht"
    },
    "details_dismiss": "Ausblenden",
    "quota_details": "Details diese Stunde: {n} / {max}",
    "quota_details_title": "Detail-Abfragen für Treffer ohne Länge haben ein eigenes Stundenkontingent (Einstellungen › Schonung); sie zählen nicht als Suchen."
  },
  "inbox": {
    "title": "Eingang",
    "sub": "Neue Treffer aus der Watchlist, die alle Filter bestehen",
    "sub_n": {
      "one": "{n} neuer Treffer aus der Watchlist, der alle Filter besteht",
      "other": "{n} neue Treffer aus der Watchlist, die alle Filter bestehen"
    },
    "ignore_all": "Alle ignorieren",
    "download_all": "Alle laden",
    "ignore_sel": "Auswahl ignorieren",
    "download_sel": "Auswahl laden",
    "select_all": "Alle wählen",
    "select_none": "Auswahl aufheben",
    "src_all": "Alle Quellen",
    "src_none": "Ohne Quelle",
    "src_title": "Nur Treffer dieser Quelle zeigen",
    "count": {
      "one": "{n} Treffer",
      "other": "{n} Treffer"
    },
    "count_of": "{n} von {total} Treffern",
    "selected": "{n} ausgewählt",
    "empty_title": "Eingang leer",
    "empty_text": "Die Watchlist hat keine neuen Mixes gefunden.",
    "empty_nosrc": "Noch keine Quellen in der Watchlist – Kanal, Playlist oder Suche hinzufügen, dann landen neue Mixes hier.",
    "empty_next": "Nächste Prüfung: {t}.",
    "to_watchlist": "Zur Watchlist"
  },
  "watchlist": {
    "title": "Watchlist",
    "sub_n": {
      "one": "{n} Quelle · {active} aktiv",
      "other": "{n} Quellen · {active} aktiv"
    },
    "sub_next": "nächste Prüfung {t}",
    "add": "Quelle",
    "check_all": "Alle jetzt prüfen",
    "check": "Prüfen",
    "checking": "prüft …",
    "queued": "wartet …",
    "running": "Prüft …",
    "running_n": "Prüft {i} / {n} …",
    "col_active": "Aktiv",
    "col_name": "Name",
    "col_type": "Typ",
    "col_genre": "Genre",
    "col_auto": "Neue Treffer",
    "col_max": "Max.",
    "col_last": "Zuletzt geprüft",
    "col_new": "Neu",
    "genre_auto": "automatisch",
    "genre_auto_long": "Automatisch (aus Keywords)",
    "auto_on": "laden",
    "auto_off": "Eingang",
    "auto_title_on": "Neue Treffer werden automatisch heruntergeladen",
    "auto_title_off": "Neue Treffer landen nur im Eingang",
    "new_title": "Im Eingang anzeigen",
    "check_title": "Diese Quelle jetzt prüfen",
    "why_off": "Quelle ist nicht aktiv",
    "why_running": "Eine Prüfung läuft bereits",
    "why_backoff": "Backoff aktiv – Prüfen ist gesperrt",
    "why_backoff_p": "Backoff ({p}) aktiv – Prüfen ist gesperrt",
    "why_sc_off": "SoundCloud ist ausgeschaltet",
    "error_title": "Letzte Prüfung fehlgeschlagen",
    "backoff": "<b>Backoff aktiv bis {t}</b> (noch {rest}). Die Watchlist kann nicht geprüft werden – auch geplante Prüfungen setzen so lange aus.",
    "backoff_p": "<b>Backoff ({p}) aktiv bis {t}</b> (noch {rest}). Quellen von {p} werden so lange übersprungen – {other} läuft weiter.",
    "backoff_link_sc": "SoundCloud öffnen",
    "backoff_link": "Schonung öffnen",
    "none_active": "Keine aktive Quelle zum Prüfen",
    "empty_title": "Keine Quellen",
    "empty_text": "Kanal, Playlist oder gespeicherte Suche hinzufügen.",
    "add_title": "Quelle hinzufügen",
    "edit_title": "Quelle bearbeiten",
    "f_type": "Typ",
    "f_name": "Name",
    "f_url": "URL",
    "f_query": "Suchbegriff",
    "f_genre": "Standard-Genre",
    "f_max": "Max. Einträge",
    "f_newest_last": "Neueste stehen hinten (Playlist rückwärts lesen)",
    "hint_newest_last": "YouTube hängt neue Videos bei vielen Playlists hinten an. Liest die ganze Playlist (ca. 1 Abfrage pro 100 Videos, max. 2000 Einträge).",
    "rev_title": "Neueste stehen hinten – die Playlist wird von hinten gelesen",
    "rev_short": "rückwärts",
    "f_enabled": "Aktiv – bei «Alle prüfen» und im Zeitplan berücksichtigen",
    "f_hits": "Neue Treffer",
    "hits_inbox": "In den Eingang",
    "hits_auto": "Automatisch laden",
    "hint_inbox": "Treffer warten im Eingang, bis du sie lädst oder ignorierst.",
    "hint_auto": "Treffer, die alle Filter bestehen, gehen direkt in die Warteschlange.",
    "hint_channel": "YouTube-Kanal (…/@name oder …/channel/UC…, wahlweise /videos oder /streams), SoundCloud-Profil (soundcloud.com/name), Mixcloud-Nutzer (mixcloud.com/name) oder hearthis.at-Nutzer (hearthis.at/name).",
    "hint_playlist": "YouTube-Playlist mit «list=…», SoundCloud-Set (soundcloud.com/name/sets/set), Mixcloud-Playlist (mixcloud.com/name/playlists/liste) oder hearthis.at-Set (hearthis.at/name/set/set). Geprüft werden die neuesten Einträge.",
    "f_platform": "Suchen auf",
    "detected": "erkannt: {p} · {type}",
    "not_detected": "URL nicht erkannt",
    "suggested": "Vorschlag",
    "suggested_title": "Aus der URL vorgeschlagen. Unverändert ersetzt ihn die erste Prüfung durch den echten Namen – oder einfach überschreiben.",
    "hint_name_auto": "Vorschlag aus der URL – frei änderbar. Unverändert setzt die erste Prüfung den echten Namen.",
    "hint_name_later": "Name kommt bei der ersten Prüfung – oder hier selbst eintragen.",
    "name_auto_title": "Vorläufiger Name – die nächste Prüfung setzt den echten",
    "hint_search": "Gespeicherte Suche, wie unter «Entdecken» – zählt bei jeder Prüfung als eine Suche.",
    "hint_max": "pro Prüfung",
    "max_default": "(Standard)",
    "max_default_title": "Kein eigener Wert: es gilt «Einträge pro Quelle» aus Einstellungen › Zeitplan",
    "max_title": "Leer = Standard aus Einstellungen › Zeitplan. Höchstens 200, bei Suchquellen 100.",
    "ph_name": "z.B. Gabber Vault",
    "ph_name_later": "kommt bei der ersten Prüfung",
    "ph_channel": "https://www.youtube.com/@kanal  oder  https://soundcloud.com/name",
    "ph_playlist": "https://www.youtube.com/playlist?list=…  oder  https://soundcloud.com/name/sets/…",
    "ph_search": "z.B. frenchcore liveset",
    "form_error": "Die Quelle konnte nicht gespeichert werden.",
    "backoff_link_p": "{p} öffnen",
    "why_p_off": "{p} ist ausgeschaltet"
  },
  "downloads": {
    "title": "Downloads",
    "sub": "Sequenziell, ein Download gleichzeitig",
    "pause": "Pausieren",
    "resume": "Fortsetzen",
    "cancel": "Abbrechen",
    "retry": "Wiederholen",
    "remove": "Entfernen",
    "up": "Nach oben",
    "down": "Nach unten",
    "eta": "ETA",
    "position": "Position {n}",
    "sleep_left": "weiter in",
    "sleep_why": "Schonung: zufällige Pause von {min}–{max} s zwischen zwei Downloads",
    "next_up": "Als Nächstes",
    "sleeping": "Pause läuft",
    "sleep_range": "von {min}–{max} s",
    "blocked_wait": "Wartet – {why}",
    "why_backoff": "Backoff",
    "why_day": "Tageslimit",
    "why_run": "Lauf-Limit",
    "why_paused": "pausiert",
    "why_restart": "Neustart nötig",
    "why_busy": "anderer Lauf aktiv",
    "why_pot": "PO-Token-Server nicht bereit",
    "why_target": "Zielordner nicht erreichbar",
    "why_error": "Download-Modul fehlt",
    "summary": "Heute {day}/{day_max} · Lauf {run}/{run_max}",
    "summary_sc": "SoundCloud {day}/{day_max}",
    "platform_blocked": "{reason}",
    "platform_other": "{p} lädt weiter.",
    "steps": "Laden · Konvertieren · Taggen",
    "unlimited": "unbegrenzt",
    "l_run": "Dieser Lauf",
    "l_day": "Heute",
    "l_rate": "Rate-Limit",
    "l_sleep": "Pause zw. Downloads",
    "sec_queue": "Warteschlange",
    "sec_failed": "Fehlgeschlagen",
    "empty_title": "Warteschlange leer",
    "empty_text": "Mixes unter «Entdecken» oder im «Eingang» auswählen.",
    "paused": "<b>Warteschlange pausiert.</b> Der laufende Download wird angehalten, bis du fortsetzt.",
    "backoff": "<b>Backoff aktiv bis {t}</b> (noch {rest}). Downloads, Suche und Watchlist sind gesperrt.",
    "backoff_rest": {
      "one": "<b>Backoff aktiv bis {t}</b> (noch {rest}). Downloads, Suche und Watchlist sind gesperrt – {n} bleibt in der Warteschlange.",
      "other": "<b>Backoff aktiv bis {t}</b> (noch {rest}). Downloads, Suche und Watchlist sind gesperrt – {n} bleiben in der Warteschlange."
    },
    "limit_day": "<b>Tageslimit erreicht ({n}/{max}).</b> Der Rest bleibt in der Warteschlange und läuft morgen weiter.",
    "limit_day_rest": {
      "one": "<b>Tageslimit erreicht ({n}/{max}).</b> {rest} bleibt in der Warteschlange und läuft morgen weiter.",
      "other": "<b>Tageslimit erreicht ({n}/{max}).</b> {rest} bleiben in der Warteschlange und laufen morgen weiter."
    },
    "limit_run": "<b>Limit erreicht – {max}/{max} in diesem Lauf.</b> Der Rest bleibt in der Warteschlange und läuft im nächsten Lauf weiter.",
    "limit_run_rest": {
      "one": "<b>Limit erreicht – {max}/{max} in diesem Lauf.</b> {rest} bleibt in der Warteschlange und läuft im nächsten Lauf weiter.",
      "other": "<b>Limit erreicht – {max}/{max} in diesem Lauf.</b> {rest} bleiben in der Warteschlange und laufen im nächsten Lauf weiter."
    },
    "limits_link": "Limits ändern",
    "new_run": "Neuen Lauf starten",
    "need_restart": "<b>Neustart nötig.</b> yt-dlp wurde aktualisiert – bitte HCLoader neu starten. Die Warteschlange bleibt erhalten.",
    "busy": "Ein anderer Download-Lauf ist aktiv (z.B. die geplante Prüfung). Die Warteschlange wartet, bis er fertig ist.",
    "local_pot": {
      "one": "<b>PO-Token-Server nicht bereit.</b> {rest} bleibt in der Warteschlange und läuft weiter, sobald er läuft.",
      "other": "<b>PO-Token-Server nicht bereit.</b> {rest} bleiben in der Warteschlange und laufen weiter, sobald er läuft."
    },
    "local_target": {
      "one": "<b>Zielordner nicht erreichbar oder nicht beschreibbar.</b> {rest} bleibt in der Warteschlange und läuft weiter, sobald er wieder verfügbar ist.",
      "other": "<b>Zielordner nicht erreichbar oder nicht beschreibbar.</b> {rest} bleiben in der Warteschlange und laufen weiter, sobald er wieder verfügbar ist."
    },
    "local_error": {
      "one": "<b>Download-Modul (yt-dlp) konnte nicht geladen werden.</b> {rest} bleibt in der Warteschlange. Neuer Versuch nach «Fortsetzen», neuen Einträgen oder dem Speichern der Einstellungen.",
      "other": "<b>Download-Modul (yt-dlp) konnte nicht geladen werden.</b> {rest} bleiben in der Warteschlange. Neuer Versuch nach «Fortsetzen», neuen Einträgen oder dem Speichern der Einstellungen."
    },
    "local_link_pot": "Netzwerk-Einstellungen",
    "local_link_target": "Speicherort ändern",
    "local_link_error": "Wartung",
    "summary_p": "{p} {day}/{day_max}"
  },
  "library": {
    "title": "Bibliothek",
    "sub": {
      "one": "{n} Mix",
      "other": "{n} Mixes"
    },
    "sub_shown": "{n} von {total} angezeigt",
    "search": "Titel, Kanal oder Pfad …",
    "all_genres": "Alle Genres",
    "all_channels": "Alle Kanäle",
    "all_years": "Alle Jahre",
    "f_genre": "Genre",
    "f_channel": "Kanal",
    "f_year": "Jahr",
    "f_sort": "Sortierung",
    "sort_newest": "Neueste zuerst",
    "sort_title": "Titel A–Z",
    "sort_channel": "Kanal A–Z",
    "sort_duration": "Längste zuerst",
    "view_list": "Liste",
    "view_grid": "Kacheln",
    "clear": "Filter zurücksetzen",
    "col_title": "Titel",
    "col_channel": "Kanal",
    "col_genre": "Genre",
    "col_year": "Jahr",
    "col_duration": "Dauer",
    "col_size": "Grösse",
    "col_loaded": "Geladen",
    "play": "Abspielen",
    "pause": "Pause",
    "play_external": "Im Standardplayer öffnen",
    "play_internal": "Im App-Player abspielen",
    "play_missing": "Datei fehlt – Abspielen nicht möglich",
    "more": "Weitere {n} anzeigen",
    "now_playing": "Läuft gerade",
    "retag_short": "Neu taggen",
    "genre_working": "Genre wird gesetzt …",
    "open_folder": "Ordner öffnen",
    "retag": "Neu taggen (Tags, Cover und Ablageort nach den aktuellen Einstellungen)",
    "delete": "Datei löschen",
    "remove": "Eintrag entfernen",
    "retagging": "Wird neu getaggt …",
    "cue_title": "Tracklist als .cue-Datei neben der MP3",
    "missing": "Datei fehlt",
    "missing_title": "Die Datei wurde am gespeicherten Ort nicht gefunden (verschoben oder gelöscht?)",
    "missing_chip": {
      "one": "{n} fehlt",
      "other": "{n} fehlen"
    },
    "missing_chip_title": "Nur Einträge zeigen, deren Datei fehlt",
    "stat_count": "Mixes",
    "stat_duration": "Gesamtdauer",
    "stat_size": "Grösse",
    "stat_genres": "Nach Genre",
    "unit_h": "Std.",
    "unit_min": "Min.",
    "unit_gb": "GB",
    "unit_mb": "MB",
    "unit_kb": "KB",
    "group_meta": {
      "one": "{n} Mix · {dur}",
      "other": "{n} Mixes · {dur}"
    },
    "empty_title": "Noch nichts geladen",
    "empty_text": "Hier landet jeder Mix, sobald er fertig geladen und getaggt ist – mit Cover, Genre und Ablageort.",
    "empty_discover": "Mixes entdecken",
    "empty_watchlist": "Watchlist einrichten",
    "target_down": "Zielordner nicht erreichbar: {path}",
    "target_down_hint": "Laufwerk oder Netzfreigabe prüfen. Solange er fehlt, ist der Zustand der Dateien unbekannt: «Neu taggen» und «Eintrag entfernen» sind gesperrt.",
    "unknown_title": "Zielordner nicht erreichbar – Zustand der Datei unbekannt",
    "none_title": "Keine Treffer",
    "none_text": "Kein Eintrag passt zu Suche und Filtern.",
    "group_by": "Gruppieren",
    "group_none": "Keine",
    "group_genre": "Genre",
    "group_festival": "Festival",
    "group_artist": "Artist",
    "group_year": "Jahr",
    "group_unknown": "Unbekannt",
    "continue": "Weiterhören",
    "continue_title": "«{title}» bei {t} fortsetzen",
    "continue_left": "noch {t}",
    "continue_forget": "Aus «Weiterhören» entfernen",
    "export": "M3U",
    "export_title": "Das Angezeigte als M3U8-Playlist exportieren",
    "export_continue": "«Weiterhören» als Playlist exportieren",
    "sections": "Bereiche der Bibliothek",
    "bpm_none": "Noch nicht gemessen (BPM und Tonart werden nach dem Download offline bestimmt)",
    "bpm_range": "{bpm} BPM (Median, {min}–{max} über den Mix)",
    "bpm_one": "{bpm} BPM",
    "key_title": "Tonart {key} ({camelot})",
    "bpm_unsure": "Unsichere Messung",
    "genre_hint_title": "{bpm} BPM deutet auf {genre} – klicken, um dieses Genre zu setzen",
    "col_bpm": "BPM",
    "col_bpm_title": "Tempo (Median-BPM) und Tonart (Camelot)",
    "all_keys": "Alle Tonarten",
    "f_key": "Tonart",
    "f_bpm": "BPM-Bereich",
    "f_bpm_title": "Nur Mixe, deren Median-Tempo in diesem Bereich liegt",
    "bpm_from": "von",
    "bpm_to": "bis",
    "bpm_min": "Minimale BPM",
    "bpm_max": "Maximale BPM",
    "sort_bpm": "BPM aufsteigend",
    "sort_bpm_desc": "BPM absteigend"
  },
  "player": {
    "label": "Mini-Player",
    "play": "Abspielen (Leertaste)",
    "pause": "Pause (Leertaste)",
    "back": "30 Sekunden zurück",
    "fwd": "30 Sekunden vor",
    "prev": "Vorheriger Track",
    "next": "Nächster Track",
    "seek": "Position",
    "mute": "Stumm",
    "unmute": "Ton ein",
    "volume": "Lautstärke",
    "close": "Player schliessen",
    "tracks": "Trackliste",
    "tracks_n": {
      "one": "{n} Track",
      "other": "{n} Tracks"
    },
    "tracks_toggle": "Trackliste ein-/ausblenden",
    "no_tracks": "Keine Kapitel in dieser Datei",
    "total": "Gesamtdauer {t}",
    "keys": "Leertaste: Play/Pause · ←/→: 10 s",
    "err_load": "Abspielen nicht möglich",
    "err_src": "Abspielen nicht möglich: ungültige Dateiadresse",
    "err_play": "Die Datei kann nicht abgespielt werden: {title}",
    "external": "Wird im Standardplayer geöffnet …",
    "norm_title": "Lautheit angeglichen: {lufs} LUFS → Ziel {target} LUFS ({gain})",
    "norm_capped": "nur abgesenkt – Anheben braucht die Audio-Engine",
    "norm_fallback": "Lautheit angleichen: Die Audio-Engine bleibt hier stumm – Wiedergabe ohne sie (nur absenken, kein Anheben)",
    "resume_q": "Dort weiterhören, wo du aufgehört hast?",
    "resume_at": "bei {t}",
    "resume": "Fortsetzen",
    "restart": "Von vorn",
    "resumed_at": "Fortgesetzt bei {t}",
    "sleep": "Schlaf-Timer",
    "sleep_min": "{n} Min.",
    "sleep_end": "Ende dieses Sets",
    "sleep_end_short": "Ende",
    "sleep_off": "Ausschalten",
    "sleep_on": "Schlaf-Timer: stoppt in {t}",
    "sleep_end_on": "Schlaf-Timer: stoppt am Ende dieses Sets",
    "sleep_done": "Schlaf-Timer: Wiedergabe gestoppt",
    "queue_pos": "{i}/{n}",
    "queue_title": "Alle abspielen · {label}: Set {i} von {n}"
  },
  "log": {
    "title": "Protokoll",
    "sub": "Live-Log und Lauf-Historie",
    "live": "Live-Log",
    "history": "Lauf-Historie",
    "lvl_debug": "Debug",
    "lvl_info": "Info",
    "lvl_warn": "Warn",
    "lvl_error": "Fehler",
    "lvl_title": "Stufe «{lvl}» ein-/ausblenden",
    "search": "Im Log suchen …",
    "following": "Live",
    "paused": "Pausiert",
    "follow_title": "Automatisch zur neuesten Zeile scrollen (pausiert beim Hochscrollen)",
    "jump": "Zum Ende",
    "jump_new": {
      "one": "{n} neue Zeile",
      "other": "{n} neue Zeilen"
    },
    "copy": "Kopieren",
    "copy_title": "Sichtbare Zeilen in die Zwischenablage kopieren",
    "open_logs": "Log-Ordner",
    "open_logs_title": "Ordner mit den vollständigen Log-Dateien öffnen",
    "lines": {
      "one": "{n} Zeile",
      "other": "{n} Zeilen"
    },
    "lines_of": "{n} von {total} Zeilen",
    "empty": "Keine Zeilen für diese Stufen.",
    "empty_search": "Keine Zeile enthält «{q}».",
    "no_runs": "Noch keine Läufe.",
    "no_runs_kind": "Keine Läufe dieser Art.",
    "found": "gefunden",
    "downloaded": "geladen",
    "errors": "Fehler",
    "running": "läuft …",
    "kind_all": "Alle",
    "timeline": "Zeitachse",
    "table": "Tabelle",
    "view_title": "Darstellung der Lauf-Historie",
    "col_kind": "Art",
    "col_start": "Start",
    "col_duration": "Dauer",
    "col_found": "Gefunden",
    "col_downloaded": "Geladen",
    "col_errors": "Fehler",
    "col_note": "Notiz",
    "backoff": "Backoff",
    "runs_sum": {
      "one": "{n} Lauf · {dl} geladen · {err} Fehler",
      "other": "{n} Läufe · {dl} geladen · {err} Fehler"
    },
    "today": "Heute",
    "yesterday": "Gestern"
  },
  "settings": {
    "title": "Einstellungen",
    "sub": "Alles, was die App tut, ist hier einstellbar"
  },
  "tabs": {
    "general": "Allgemein",
    "filters": "Filter & Keywords",
    "genres": "Genres",
    "download": "Download & Qualität",
    "storage": "Ablage & Tags",
    "throttle": "Schonung",
    "soundcloud": "SoundCloud",
    "network": "Netzwerk & PO-Token",
    "schedule": "Zeitplan",
    "appearance": "Darstellung",
    "maintenance": "Wartung",
    "festivals": "Festivals & Serien",
    "playback": "Wiedergabe",
    "notifications": "Benachrichtigungen",
    "mediaserver": "Medienserver",
    "sources": "Weitere Quellen",
    "reupload": "Re-Uploads",
    "recognition": "Track-Erkennung"
  },
  "tab_groups": {
    "app": "App",
    "find": "Finden & sortieren",
    "download": "Download",
    "sources": "Quellen & Server",
    "system": "System"
  },
  "tabs_hint": {
    "general": "Grundlegendes Verhalten der App.",
    "filters": "Standardfilter für Suche und Watchlist. Im Filter-Panel unter «Entdecken» temporär überschreibbar.",
    "genres": "Reihenfolge = Priorität. Das erste Genre, dessen Keyword im Titel vorkommt, gewinnt. Manuell gesetzte Genres und das Standard-Genre einer Quelle gehen vor.",
    "download": "YouTube liefert meist Opus mit ca. 130–160 kbps. MP3 ist eine Umwandlung und klingt nicht besser als die Quelle – ist aber überall abspielbar.",
    "storage": "Wohin die Dateien kommen und wie sie heissen. Die Struktur ist auf Medienserver wie Plex oder Jellyfin ausgelegt.",
    "throttle": "Begrenzt die Last auf YouTube. Diese Werte gelten für Suche, Watchlist und Downloads gemeinsam. SoundCloud hat eigene Werte im Tab «SoundCloud», Mixcloud und hearthis.at unter «Weitere Quellen».",
    "soundcloud": "SoundCloud als zweite Quelle für Suche, Watchlist und Downloads – mit eigenen Limits, eigenen Zählern und eigenem Backoff, unabhängig von YouTube.",
    "network": "Der PO-Token weist Requests als echten Browser aus und senkt das Risiko von Bot-Sperren.",
    "schedule": "Wann die Watchlist automatisch geprüft wird – in der App und über die Windows-Aufgabenplanung.",
    "appearance": "Look & Feel. Änderungen sind sofort als Vorschau sichtbar und gelten erst nach dem Speichern dauerhaft.",
    "maintenance": "Versionen, Updates, Datenbank.",
    "festivals": "Erkennt Festival oder Serie, Jahr, Bühne und Set-Art aus den gespeicherten Titeln – offline, ohne eine einzige Zusatzanfrage.",
    "playback": "Eingebauter Player, Lautheitsangleichung, gemerkte Positionen und die Offline-Analyse deiner Dateien.",
    "notifications": "Windows-Benachrichtigungen für neue Sets im Eingang und fertige oder fehlgeschlagene Downloads – gebündelt zu einer Meldung, nie eine Flut. Ein Klick öffnet die App an der richtigen Stelle.",
    "mediaserver": "Nach Downloads deinen Plex- oder Jellyfin-Server die Bibliothek neu einlesen lassen – gebündelt, nur im Heimnetz. Das Token liegt in der Windows-Anmeldeinformationsverwaltung, nie in config.yaml.",
    "sources": "Mixcloud und hearthis.at als weitere Quellen für Suche, Watchlist und Downloads – jeweils mit eigenen Grenzen, Zählern und Backoff, unabhängig von YouTube und SoundCloud.",
    "reupload": "Erkennt denselben Mix, wenn er erneut hochgeladen wurde (anderer Kanal, andere Plattform, neue ID), an einem kompakten Audio-Fingerabdruck – offline aus deinen Dateien berechnet, ohne Netz.",
    "recognition": "Findet die in einem Mix gespielten Tracks: offline gegen deine eigenen Einzeltracks, optional mit einem Erkennungsdienst für die Lücken. Du prüfst jeden Vorschlag, bevor etwas geschrieben wird."
  },
  "set": {
    "default": "Standard",
    "range": "Bereich",
    "browse": "Wählen",
    "not_set": "nicht gesetzt",
    "saving": "Speichert …",
    "discard": "Verwerfen",
    "tab_reset": "Tab auf Standard",
    "tab_reset_title": "Alle Felder dieses Tabs auf die Standardwerte setzen (wird erst mit «Speichern» wirksam)",
    "state_clean": "Alles gespeichert",
    "state_dirty": {
      "one": "{n} ungespeicherte Änderung",
      "other": "{n} ungespeicherte Änderungen"
    },
    "state_errors": {
      "one": "{n} Fehler – bitte korrigieren",
      "other": "{n} Fehler – bitte korrigieren"
    },
    "h": {
      "collector": "Festival-Sammler",
      "search": "Suche",
      "duration": "Dauer & Zeitraum",
      "keywords": "Keywords",
      "display": "Anzeige",
      "cover": "Cover",
      "chapters": "Kapitel & Tracklist",
      "tags": "Tags",
      "soundcloud": "SoundCloud",
      "playback": "Wiedergabe",
      "pauses": "Pausen & Bandbreite",
      "limits": "Limits",
      "backoff": "Backoff bei Sperre",
      "po": "PO-Token-Provider",
      "fallback": "Notlösungen",
      "in_app": "In der App",
      "task": "Windows-Aufgabenplanung",
      "updates": "Updates",
      "app_update": "App-Update",
      "release_notes": "Versionshinweise",
      "database": "Datenbank",
      "reset": "Zurücksetzen",
      "detection": "Erkennung",
      "series": "Serien",
      "backfill": "Alles einlesen (einmalig)",
      "loudness": "Lautheit",
      "memory": "Gedächtnis & Wellenform",
      "analysis": "Analyse (offline, ffmpeg)",
      "playlists": "Playlists (M3U8)",
      "notify_events": "Benachrichtigen bei",
      "quiet": "Ruhezeit",
      "ms_paths": "Pfade & Zeitpunkt",
      "more_sources": "Mixcloud & hearthis.at",
      "fingerprint": "Fingerabdruck",
      "pace": "YouTube-Tempo",
      "backup": "Backup & Wiederherstellen",
      "care": "Import & Prüfung",
      "diagnostics": "Diagnose",
      "tempo": "BPM & Tonart (offline)",
      "setup": "Einrichtungsassistent",
      "dj_export": "DJ-Export",
      "recog_index": "Deine Tracks",
      "recog_scan": "Suche",
      "recog_service": "Erkennungsdienst (optional)"
    },
    "general": {
      "start_view": {
        "label": "Startansicht",
        "help": "Welche Ansicht nach dem Start geöffnet wird."
      },
      "log_level": {
        "label": "Log-Stufe",
        "help": "Wie ausführlich die Log-Datei und das Live-Log sind. DEBUG nur zur Fehlersuche."
      },
      "confirm_delete": {
        "label": "Löschen bestätigen",
        "help": "Vor dem Löschen eines Mixes aus der Bibliothek (Eintrag + Datei) nachfragen."
      },
      "language": {
        "label": "Sprache",
        "help": "Sprache der Oberfläche und der Meldungen. «Automatisch» übernimmt die Windows-Sprache (sonst Englisch). Die Ansicht wird nach dem Speichern sofort neu aufgebaut."
      }
    },
    "player": {
      "mode": {
        "label": "Abspielen mit",
        "help": "Womit ▶ in der Bibliothek abspielt. Der eingebaute Player zeigt Kapitel als Sprungmarken und spielt beim Ansichtswechsel weiter. Die andere Variante steht pro Eintrag im Menü."
      },
      "normalize": {
        "label": "Lautheit angleichen",
        "help": "Spielt jedes Set gleich laut (ReplayGain aus der Offline-Analyse oder vorhandenen Tags). Übersteuert nie: die Verstärkung ist durch den gemessenen True Peak begrenzt."
      },
      "target_lufs": {
        "label": "Ziel-Lautheit",
        "help": "−18 LUFS ist die ReplayGain-2.0-Referenz. Höher (z. B. −14) = lauter, aber mehr Sets stossen an ihre Peak-Grenze."
      },
      "resume": {
        "label": "Position merken",
        "help": "Pro Set, ausserhalb der ersten und letzten 30 Sekunden. «Nachfragen» bietet das Fortsetzen an, «Automatisch» setzt still fort. Die Bibliothek zeigt die letzten fünf unfertigen Sets."
      },
      "waveform": {
        "label": "Wellenform als Zeitleiste",
        "help": "Zeigt das Set als Wellenform mit den Tracklist-Marken. Wird pro Datei einmal mit ffmpeg berechnet (beim ersten Abspielen oder in der Analyse); sonst der einfache Balken."
      }
    },
    "search": {
      "results_count": {
        "label": "Treffer pro Suche",
        "help": "Anzahl Ergebnisse, die eine Suche flach abfragt. Mehr Treffer = mehr Last für YouTube."
      },
      "append_year": {
        "label": "Jahreszahl an Suche anhängen",
        "help": "Beim Upload-Zeitraum «Bestimmtes Jahr» wird die Jahreszahl an den Suchbegriff angehängt (z.B. «hardcore liveset 2013»). So findet YouTube mehr Mixes aus diesem Jahr."
      }
    },
    "filters": {
      "min_duration": {
        "label": "Mindestlänge",
        "help": "Kürzere Videos werden nie als Mix behandelt."
      },
      "max_duration": {
        "label": "Maximallänge",
        "help": "0 = unbegrenzt."
      },
      "upload_period": {
        "label": "Upload-Zeitraum",
        "help": "Welche Uploads standardmässig angezeigt werden. «Bestimmtes Jahr» zeigt nur Mixes aus einem Jahr, «Benutzerdefiniert» einen Bereich von/bis."
      },
      "upload_year": {
        "label": "Jahr",
        "help": "Ein Mix zählt, wenn das Upload-Jahr passt oder die Jahreszahl im Titel steht. YouTube liefert das Datum in der Suche nur ungefähr – dort gilt ±1 Jahr."
      },
      "upload_from": {
        "label": "Von",
        "help": "Frühestes Upload-Datum. Leer = offen."
      },
      "upload_to": {
        "label": "Bis",
        "help": "Spätestes Upload-Datum. Leer = offen. Bei ungefährem Datum gilt an beiden Rändern ±1 Jahr Toleranz."
      },
      "include_keywords": {
        "label": "Include-Keywords",
        "help": "Mindestens eines muss im Titel vorkommen. Leer = alles zulassen. Enter oder Komma fügt hinzu."
      },
      "exclude_keywords": {
        "label": "Exclude-Keywords",
        "help": "Kommt eines davon im Titel vor, wird das Video verworfen."
      },
      "match_description": {
        "label": "Beschreibung durchsuchen",
        "help": "Keywords auch in der Videobeschreibung prüfen. Flache Abfragen liefern sie oft nicht."
      },
      "hide_done_ignored": {
        "label": "Geladene & ignorierte ausblenden",
        "help": "Bereits geladene und ignorierte Videos in den Treffern verstecken."
      },
      "apply_channel_blacklist": {
        "label": "Kanal-Blacklist anwenden",
        "help": "Videos blockierter Kanäle nie anzeigen."
      },
      "hide_cross_platform_duplicates": {
        "label": "Plattform-Duplikate ausblenden",
        "help": "Treffer verstecken, die vermutlich schon von der anderen Plattform (YouTube bzw. SoundCloud) geladen oder eingereiht sind – gleiche Dauer (±5 s) und sehr ähnlicher Titel. Aus: sie erscheinen mit dem Hinweis «Vermutlich bereits geladen»."
      }
    },
    "blacklist": {
      "label": "Blockierte Kanäle",
      "help": "Kanäle blockierst du über das Menü einer Karte. Hier lassen sie sich wieder freigeben.",
      "none": "Keine Kanäle blockiert",
      "unblock": "Freigeben"
    },
    "genres": {
      "add": "Genre",
      "up": "Höhere Priorität",
      "down": "Tiefere Priorität",
      "delete": "Genre löschen",
      "color": "Farbe wählen",
      "name_ph": "Name",
      "kw_ph": "+ Keyword",
      "fallback": "Fallback – greift, wenn kein Keyword passt. Immer vorhanden, immer zuletzt."
    },
    "download": {
      "audio_format": {
        "label": "Ausgabeformat",
        "help": "MP3 oder das Original von YouTube ohne Umwandlung behalten."
      },
      "mp3_quality": {
        "label": "MP3-Qualität",
        "help": "320 kbps CBR ist am kompatibelsten, V0 VBR spart etwas Platz."
      },
      "embed_cover": {
        "label": "Cover einbetten",
        "help": "Thumbnail quadratisch zugeschnitten als Cover in die Datei schreiben."
      },
      "write_cover_jpg": {
        "label": "cover.jpg zusätzlich speichern",
        "help": "Für Medienserver, die Ordner-Cover lesen."
      },
      "write_cue": {
        "label": ".cue-Datei schreiben",
        "help": "Tracklist aus Kapiteln oder Zeitstempeln der Beschreibung, neben der Audiodatei."
      },
      "write_id3_chapters": {
        "label": "ID3-Kapitel schreiben",
        "help": "Kapitelmarken (CHAP/CTOC) direkt in die MP3 einbetten."
      },
      "keep_original_soundcloud": {
        "label": "SoundCloud-Original behalten",
        "help": "SoundCloud-Audio unverändert speichern (AAC 160 kbps als .m4a, MP3 128 kbps als .mp3) – keine zweite verlustbehaftete Umwandlung. Aus: wie «Ausgabeformat»."
      },
      "keep_original_mixcloud": {
        "label": "Mixcloud-Original behalten",
        "help": "Mixcloud-Audio unverändert speichern (AAC, meist 64–128 kbps, als .m4a) – keine zweite verlustbehaftete Umwandlung. Aus: wie «Ausgabeformat»."
      },
      "keep_original_hearthis": {
        "label": "hearthis.at-Original behalten",
        "help": "Den hearthis.at-Stream unverändert speichern (MP3) – keine zweite verlustbehaftete Umwandlung. Aus: wie «Ausgabeformat»."
      }
    },
    "storage": {
      "target_dir": {
        "label": "Zielordner",
        "help": "Wurzel der Musikablage. Temporäre Dateien liegen in «.tmp» darunter. In der Portable-Version wird ein relativer Pfad wie «.\\Music» relativ zum App-Ordner aufgelöst (z.B. auf dem USB-Stick)."
      },
      "path_template": {
        "label": "Pfadmuster",
        "help": "Relativ zum Zielordner, ohne Dateiendung. «/» trennt Ordner. {id} muss enthalten sein (bei SoundCloud «sc-<id>»). {platform} ergibt «YouTube» bzw. «SoundCloud» – z.B. als oberster Ordner, um die Quellen zu trennen."
      },
      "max_title_length": {
        "label": "Max. Titellänge",
        "help": "Längere Titel werden im Dateinamen gekürzt."
      },
      "max_path_length": {
        "label": "Max. Pfadlänge",
        "help": "Gesamtpfad inklusive Zielordner. Windows erlaubt ohne Zusatzeinstellung 259 Zeichen."
      },
      "artist_from_title": {
        "label": "Artist aus Titel lesen",
        "help": "Muster «ARTIST @ EVENT» und «ARTIST - TITEL» erkennen, sonst den Kanalnamen verwenden."
      },
      "title_cleanup_patterns": {
        "label": "Titel bereinigen",
        "help": "Reguläre Ausdrücke, deren Treffer aus dem Titel entfernt werden. Enter fügt hinzu.",
        "ph": "+ Regex"
      },
      "album_from_edition": {
        "label": "Album = Ausgabe",
        "help": "Schreibt die Ausgabe (z.B. «Defqon.1 2024») als Album-Tag, damit Plex und Jellyfin alle Sets eines Festivals als ein Album zeigen. Aus: Album = Titel, wie bisher."
      }
    },
    "path_preview": {
      "label": "Vorschau",
      "help": "Platzhalter anklicken, um sie ins Pfadmuster einzufügen.",
      "fest": "{festival}, {event_year} und {stage} sind nur gefüllt, wenn ein Festival zugeordnet ist. Sonst entfallen sie samt übrig gebliebenen Trennzeichen und leeren Ordnern."
    },
    "throttle": {
      "sleep_requests": {
        "label": "Pause zwischen Requests",
        "help": "Wartezeit zwischen Metadaten-Abfragen (Suche, Watchlist)."
      },
      "sleep_interval": {
        "label": "Download-Pause – Minimum",
        "help": "Nach jedem Download wird zufällig zwischen Minimum und Maximum gewartet."
      },
      "max_sleep_interval": {
        "label": "Download-Pause – Maximum",
        "help": "Obere Grenze der zufälligen Pause."
      },
      "limit_rate_mb": {
        "label": "Download-Rate",
        "help": "Maximale Bandbreite. 0 = unbegrenzt (nicht empfohlen)."
      },
      "max_downloads_per_run": {
        "label": "Max. Downloads pro Lauf",
        "help": "Der Rest bleibt in der Warteschlange."
      },
      "max_downloads_per_day": {
        "label": "Max. Downloads pro Tag",
        "help": "Zähler gilt für manuelle und automatische Downloads zusammen."
      },
      "max_searches_per_hour": {
        "label": "Max. Suchen pro Stunde",
        "help": "Schützt vor versehentlichem Dauersuchen."
      },
      "backoff_initial_hours": {
        "label": "Backoff – Startwert",
        "help": "Sperrzeit nach HTTP 429 oder «confirm you’re not a bot»."
      },
      "backoff_max_hours": {
        "label": "Backoff – Maximum",
        "help": "Die Sperrzeit verdoppelt sich bei jeder weiteren Sperre bis zu diesem Wert."
      },
      "pace": {
        "label": "YouTube-Tempo",
        "help": "Wie stark HCLoader YouTube beanspruchen darf. Gilt nur für YouTube; die anderen Plattformen behalten ihre eigenen Werte. Anfragen laufen immer nacheinander, und HTTP 429 / eine Bot-Prüfung startet immer den Backoff."
      },
      "resolve_missing_per_search": {
        "label": "Fehlende Details pro Suche laden",
        "help": "Nach einer Suche werden YouTube-Treffer ohne Länge im Hintergrund einzeln geladen (eigenes Stundenkontingent, siehe unten). Bei «Schonend» höchstens so viele pro Suche, «Mehr Treffer & Details» und «Ohne Rücksicht» laden alle. 0 = aus."
      },
      "max_details_per_hour": {
        "label": "Detail-Abfragen pro Stunde",
        "help": "Eigenes Stundenkontingent zum Nachladen von Treffern ohne Länge; Suchen behalten ihr eigenes Limit. 0 = keine automatischen Abfragen. «Mehr Treffer & Details» hebt es auf mindestens 120, «Ohne Rücksicht» hebt es auf."
      }
    },
    "backoff": {
      "none": "Kein Backoff aktiv ({p})",
      "none_detail": "Suche, Watchlist und Downloads von {p} sind freigegeben.",
      "active": "Backoff aktiv ({p})",
      "active_detail": "bis {t} · noch {rest} · Stufe {level}",
      "blocked": "{p} hat eine Sperre signalisiert. Suche, Watchlist und Downloads von {p} sind blockiert, bis die Zeit abgelaufen ist.",
      "clear": "Manuell aufheben",
      "sc_off": "SoundCloud ist ausgeschaltet",
      "sc_off_detail": "Keine Suche, keine Watchlist-Prüfung und keine Downloads von SoundCloud.",
      "p_off": "{p} ist ausgeschaltet",
      "p_off_detail": "Keine {p}-Suche, keine Watchlist-Prüfungen und keine Downloads von {p}."
    },
    "soundcloud": {
      "enabled": {
        "label": "SoundCloud verwenden",
        "help": "Aus: keine SoundCloud-Suche, keine Prüfung von SoundCloud-Quellen und keine SoundCloud-Downloads. Bereits Geladenes bleibt in der Bibliothek."
      },
      "sleep_requests": {
        "label": "Pause zwischen Requests",
        "help": "Wartezeit zwischen Metadaten-Abfragen an SoundCloud (Suche, Watchlist)."
      },
      "sleep_interval": {
        "label": "Download-Pause – Minimum",
        "help": "Nach jedem SoundCloud-Download wird zufällig zwischen Minimum und Maximum gewartet."
      },
      "max_sleep_interval": {
        "label": "Download-Pause – Maximum",
        "help": "Obere Grenze der zufälligen Pause."
      },
      "limit_rate_mb": {
        "label": "Download-Rate",
        "help": "Maximale Bandbreite. 0 = unbegrenzt (nicht empfohlen)."
      },
      "max_downloads_per_run": {
        "label": "Max. Downloads pro Lauf",
        "help": "Eigener Zähler für SoundCloud. Der Rest bleibt in der Warteschlange."
      },
      "max_downloads_per_day": {
        "label": "Max. Downloads pro Tag",
        "help": "Eigener Zähler für SoundCloud, manuelle und automatische Downloads zusammen."
      },
      "max_searches_per_hour": {
        "label": "Max. Suchen pro Stunde",
        "help": "Eigener Zähler für SoundCloud."
      },
      "backoff_initial_hours": {
        "label": "Backoff – Startwert",
        "help": "Sperrzeit, nachdem SoundCloud zu viele Anfragen gemeldet hat (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Backoff – Maximum",
        "help": "Die Sperrzeit verdoppelt sich bei jeder weiteren Sperre bis zu diesem Wert."
      }
    },
    "ladder": {
      "label": "Stufen",
      "help": "So steigt die Sperrzeit mit den aktuellen Werten.",
      "reset": "Reset nach erfolgreichem Lauf",
      "invalid": "Ungültige Werte"
    },
    "network": {
      "po_token_mode": {
        "label": "Modus",
        "help": "bgutil-Plugin für yt-dlp. Script startet Deno bei Bedarf, HTTP lässt einen lokalen Server mitlaufen."
      },
      "po_token_port": {
        "label": "HTTP-Port",
        "help": "Nur im HTTP-Modus. Der Server lauscht auf 127.0.0.1."
      },
      "po_token_ttl_hours": {
        "label": "Token-Gültigkeit",
        "help": "Nach dieser Zeit wird ein neuer Token erzeugt. Der Wert wird auf ganze Stunden gerundet (mindestens 1 h)."
      },
      "cookies_from_browser": {
        "label": "Cookies aus Browser",
        "help": "Meldet yt-dlp mit deinem Browser-Login an. Nur einschalten, wenn es ohne nicht mehr geht."
      },
      "proxy": {
        "label": "Proxy",
        "help": "Optional, z.B. socks5://127.0.0.1:1080. Leer = direkte Verbindung.",
        "ph": "kein Proxy"
      }
    },
    "po": {
      "active": "PO-Token aktiv",
      "inactive": "PO-Token inaktiv",
      "error": "PO-Token-Fehler",
      "mode": "Modus",
      "test": "Testen",
      "testing": "Testet …",
      "test_ok": "Test erfolgreich.",
      "test_fail": "Test fehlgeschlagen.",
      "unsaved": "Der Test verwendet die gespeicherten Einstellungen. Änderungen zuerst speichern."
    },
    "cookies": {
      "warn_off": "<b>Empfohlen: Aus.</b> PO-Token und Browser-Cookies kombiniert können Probleme machen.",
      "warn_on": "<b>Notlösung aktiv.</b> PO-Token und Browser-Cookies kombiniert können zu Fehlern oder Sperren führen, und dein YouTube-Konto wird für die Abfragen verwendet. Sobald es ohne geht, wieder ausschalten. Cookies landen nie im Log."
    },
    "schedule": {
      "in_app_check": {
        "label": "Prüfen, während die App läuft",
        "help": "Die Watchlist wird im eingestellten Intervall geprüft, solange das Fenster offen ist."
      },
      "watchlist_interval_hours": {
        "label": "Intervall",
        "help": "Abstand zwischen zwei Prüfungen in der App."
      },
      "entries_per_source": {
        "label": "Einträge pro Quelle",
        "help": "Wie viele neueste Einträge pro Prüfung flach abgefragt werden (Standard für neue Quellen)."
      },
      "task_scheduler_enabled": {
        "label": "Aufgabenplanung verwenden",
        "help": "Prüft die Watchlist auch bei geschlossener App (headless). Wird durch «Aufgabe anlegen» eingeschaltet."
      },
      "task_time": {
        "label": "Uhrzeit",
        "help": "Tägliche Startzeit der geplanten Aufgabe."
      }
    },
    "next": {
      "title": "Nächste Prüfung",
      "off": "Keine automatische Prüfung",
      "off_detail": "Weder die Prüfung in der App noch die Windows-Aufgabe ist aktiv. Die Watchlist wird nur von Hand geprüft.",
      "app_detail": "In der App, alle {h} h – solange HCLoader läuft.",
      "task_detail": "Über die Windows-Aufgabenplanung, täglich um {time} – auch bei geschlossener App.",
      "any_detail": "Der frühere Termin von App-Intervall und Windows-Aufgabe.",
      "also_task": "Zusätzlich: Windows-Aufgabe täglich um {time}.",
      "also_app": "Zusätzlich in der App alle {h} h.",
      "pending": "Noch nicht geplant",
      "pending_detail": "Die App legt den nächsten Termin fest, sobald sie die Watchlist das erste Mal geprüft hat.",
      "due": "Fällig – startet in Kürze",
      "backoff": "<b>Backoff aktiv.</b> Bis {t} wird nicht geprüft; der Termin wird danach nachgeholt bzw. übersprungen.",
      "unsaved": "Ungespeicherte Änderungen am Zeitplan wirken erst nach dem Speichern."
    },
    "task": {
      "loading": "Aufgabe wird abgefragt …",
      "registered": "Aufgabe registriert",
      "registered_detail": "{name} · täglich {time} · nächster Lauf {next}",
      "none": "Keine Aufgabe registriert",
      "none_detail": "Legt in Windows eine tägliche Aufgabe um {time} an (schtasks).",
      "create": "Aufgabe anlegen",
      "remove": "Aufgabe entfernen",
      "moved": "App wurde verschoben – Aufgabe neu anlegen",
      "moved_detail": "Die geplante Aufgabe startet noch {cmd}. Neu anlegen übernimmt den aktuellen App-Ordner.",
      "recreate": "Aufgabe neu anlegen",
      "unknown": "Status der Aufgabe unbekannt",
      "unknown_detail": "Die Windows-Aufgabenplanung hat nicht geantwortet. Die Einstellung bleibt unverändert.",
      "recheck": "Erneut prüfen"
    },
    "appearance": {
      "reduce_effects": {
        "label": "Effekte reduzieren",
        "help": "Schaltet Scanlines, Glitch und alle Animationen ab."
      },
      "scanlines": {
        "label": "Scanlines & Rauschen",
        "help": "Feines Overlay über der ganzen Oberfläche."
      },
      "pulse_bpm": {
        "label": "Kick-Puls",
        "help": "Takt, in dem der Fortschrittsbalken pulsiert."
      }
    },
    "pulse_preview": {
      "label": "Vorschau",
      "help": "So pulsiert ein laufender Download.",
      "off": "Effekte reduziert"
    },
    "versions": {
      "plugin": "PO-Token-Plugin",
      "was": "vorher {v}"
    },
    "update": {
      "label": "yt-dlp & Plugin",
      "help": "YouTube ändert sich laufend. Bei Fehlern zuerst aktualisieren (pip im venv).",
      "button": "yt-dlp & Plugin aktualisieren",
      "running": "Aktualisiert …",
      "last_check": "Letzte Prüfung",
      "restart": "<b>Neustart nötig.</b> yt-dlp wurde aktualisiert. Bis zum Neustart von HCLoader sind Suche und Downloads gesperrt, die Warteschlange bleibt erhalten.",
      "restart_title": "Neustart nötig",
      "restart_text": "yt-dlp wurde aktualisiert. Bitte HCLoader schliessen und neu starten – bis dahin sind Suche und Downloads gesperrt, die Warteschlange bleibt erhalten.",
      "out_live": "Ausgabe · läuft seit {t}",
      "out_done": "Ausgabe · fertig nach {t}",
      "out_failed": "Ausgabe · fehlgeschlagen",
      "out_last": "Ausgabe",
      "waiting": "pip wird gestartet …"
    },
    "maintenance": {
      "check_updates_on_start": {
        "label": "Beim Start nach Updates suchen",
        "help": "yt-dlp und PO-Token-Plugin, höchstens einmal pro Tag."
      },
      "check_app_updates_on_start": {
        "label": "Beim Start nach HCLoader-Updates suchen",
        "help": "Fragt einmal pro Start bei GitHub nach einer neuen Version. Geladen wird erst nach deinem Klick."
      },
      "apply_update_on_exit": {
        "label": "Update beim Beenden einspielen",
        "help": "Ein heruntergeladenes Update wird beim Schliessen von HCLoader eingespielt («Später»). Aus: es wird beim nächsten Start wieder angeboten."
      },
      "update_repo": {
        "label": "Update-Quelle (GitHub)",
        "help": "Repo im Format «besitzer/repo». Nur für Forks ändern."
      },
      "import_fingerprint": {
        "label": "Import: über Audio vergleichen",
        "help": "Dateien ohne ID werden über ihren Audio-Fingerabdruck zugeordnet (braucht ffmpeg)."
      },
      "import_move": {
        "label": "Import: in den Musikordner verschieben",
        "help": "Standard für neue Importe. Aus: Dateien bleiben, wo sie sind."
      },
      "backup_folder": {
        "label": "Backup-Ordner",
        "help": "Wohin Backup-Dateien gespeichert werden. Leer: «backups» im Datenordner.",
        "ph": "leer = Datenordner\\backups"
      }
    },
    "db": {
      "label": "Datenbank",
      "help": "Status aller Videos, Quellen und Läufe. Ein Backup kopiert die Datei in den Ordner «backups».",
      "backup": "DB-Backup erstellen",
      "backing_up": "Sichert …",
      "open": "Datenordner",
      "open_logs": "Log-Ordner",
      "open_title": "Ordner mit Datenbank, Konfiguration und Backups öffnen",
      "open_logs_title": "Ordner mit den Log-Dateien öffnen",
      "info": {
        "one": "{n} Eintrag · {mb} MB",
        "other": "{n} Einträge · {mb} MB"
      },
      "last": "Letztes Backup",
      "never": "noch keines",
      "keep": "Es bleiben die 10 neuesten Backups erhalten, ältere werden beim nächsten Backup gelöscht.",
      "backups": "Backups",
      "backups_more": "+ {n} ältere im Ordner «backups»",
      "fresh": "neu"
    },
    "reset_all": {
      "label": "Alle Einstellungen",
      "help": "Setzt sämtliche Tabs auf die Standardwerte. Datenbank und Musikdateien bleiben unberührt.",
      "button": "Alles auf Standard"
    },
    "festivals": {
      "collector_searches_per_hour": {
        "label": "Suchen pro Stunde",
        "help": "«Fehlende Sets suchen» verteilt die Suchen gleichmässig (10 = alle 6 Min.). Zusätzlich gilt das globale Limit der Suchen pro Stunde."
      },
      "collector_results_per_search": {
        "label": "Treffer pro Suche",
        "help": "Wie viele Treffer eine Suche nach einem fehlenden Set anschaut (eine Anfrage pro Suche)."
      },
      "collector_auto_confirm": {
        "label": "Automatisch bestätigen ab",
        "help": "Ab dieser Sicherheit gilt ein Treffer ohne deine Bestätigung – nur mit DJ, Festival und Jahr im Titel. Alles darunter wartet auf einen Klick."
      },
      "detect": {
        "label": "Automatisch erkennen",
        "help": "Festival oder Serie, Jahr, Bühne und Set-Art bei neuen Treffern und Downloads zuordnen. Manuell gesetzte Werte werden nie überschrieben."
      },
      "min_confidence": {
        "label": "Erkennungsschwelle",
        "help": "Sicherheit, ab der ein Treffer zugeordnet wird. Darunter erscheint er nur als Vorschlag, den du übernehmen kannst."
      },
      "year_from_upload_date": {
        "label": "Jahr aus dem Upload-Datum",
        "help": "Steht im Titel keine Jahreszahl, gilt das Upload-Jahr (zählt als weniger sicher)."
      },
      "match_description": {
        "label": "Auch Beschreibung durchsuchen",
        "help": "Festivalnamen auch in der gespeicherten Beschreibung suchen."
      },
      "extra_stages": {
        "label": "Zusätzliche Bühnen",
        "help": "Bühnennamen neben den eingebauten (RED, BLUE, BLACK, UV, Mainstage …).",
        "ph": "+ Bühne"
      }
    },
    "fest_types": {
      "label": "Eigene Begriffe für Set-Arten",
      "help": "Wörter im Titel, die auf eine Set-Art hinweisen. Sie werden vor den eingebauten Begriffen geprüft.",
      "ph": "Begriff im Titel",
      "add": "Begriff"
    },
    "fest_test": {
      "label": "Titel testen",
      "help": "Zeigt, was die Erkennung in einem Titel findet. Es wird nichts gespeichert; es gelten die gespeicherten Einstellungen.",
      "ph": "z.B. Defqon.1 2024 | RED | Closing Ceremony",
      "none": "Nichts erkannt",
      "assigned": "würde zugeordnet",
      "suggested": "nur Vorschlag"
    },
    "fest_status": {
      "title": "{assigned} von {total} Mixes zugeordnet",
      "last": "Letzter Durchlauf",
      "help": "Läuft offline über die bestehende Bibliothek. Manuelle Werte bleiben; Dateien werden weder neu getaggt noch verschoben.",
      "button": "Festivals jetzt zuordnen",
      "running": "Ordne zu … {done} / {total}"
    },
    "series": {
      "hint": "Bekannte Festivals, Radioshows und Podcasts. Änderungen an dieser Liste werden sofort gespeichert.",
      "add": "Serie",
      "show_hidden": "Ausgeblendete zeigen",
      "reset_all": "Mitgelieferte zurücksetzen",
      "builtin": "mitgeliefert",
      "own": "eigene",
      "modified": "angepasst",
      "hidden": "ausgeblendet",
      "no_aliases": "keine Aliase",
      "enable": "Diese Serie erkennen",
      "hide": "Ausblenden",
      "restore": "Wiederherstellen",
      "new_title": "Neue Serie",
      "edit_title": "Serie bearbeiten",
      "name": "Name",
      "kind": "Art",
      "default_genre": "Standard-Genre",
      "aliases": "Aliase",
      "aliases_help": "Andere Schreibweisen. Ein Treffer im Titel genügt.",
      "weak_aliases": "Schwache Aliase",
      "weak_help": "Allerweltswörter, die nur zusammen mit einer Jahreszahl zählen.",
      "variants": "Varianten",
      "variants_help": "Eigene Ausgaben, z.B. Australia oder at Home.",
      "channels": "Kanäle des Veranstalters",
      "channels_help": "Kanalname, ID oder URL. Erhöht nur die Sicherheit."
    },
    "watchlist": {
      "backfill_max_entries": {
        "label": "Maximale Einträge pro Quelle",
        "help": "«Alles einlesen (einmalig)» in der Watchlist liest höchstens so viele Einträge eines Kanals oder einer Playlist."
      },
      "backfill_requests_per_hour": {
        "label": "Anfragen pro Stunde",
        "help": "Seiten-Anfragen von «Alles einlesen» werden gleichmässig verteilt (120 = alle 30 s); der normale Abstand und der Backoff gelten zusätzlich. Ein geplanter Lauf (Aufgabenplanung) macht höchstens so viele Anfragen weiter."
      }
    },
    "loudness": {
      "analyse_after_download": {
        "label": "Nach jedem Download analysieren",
        "help": "Misst die Lautheit (EBU R128) und berechnet die Wellenform direkt nach einem Download – offline, mit niedriger Priorität, eine Datei nach der anderen."
      },
      "write_tags": {
        "label": "ReplayGain-Tags schreiben",
        "help": "Schreibt REPLAYGAIN_TRACK_GAIN/PEAK (MP3, M4A) bzw. R128_TRACK_GAIN (Opus) in die Datei, damit auch andere Player sie nutzen. Das Audio wird nie neu kodiert."
      },
      "waveforms": {
        "label": "Wellenformen vorberechnen",
        "help": "Berechnet die Wellenformen auch bei der Analyse. Aus: erst wenn ein Set zum ersten Mal abgespielt wird."
      }
    },
    "analysis": {
      "title": "{done} von {total} Dateien analysiert",
      "counts": "{tagged} getaggt · {waves} Wellenformen · {failed} fehlgeschlagen",
      "help": "Läuft offline über die Bibliothek, eine Datei nach der anderen mit niedriger Priorität – kein Netzwerk, das Audio bleibt unverändert. Jederzeit abbrechbar.",
      "button": "Neue Dateien analysieren",
      "button_n": "{n} neue analysieren",
      "all": "Alle neu analysieren",
      "all_title": "Jede Datei nochmals messen (z. B. nach dem Ersetzen von Dateien ausserhalb der App)",
      "running": "Analysiere … {done} / {total}",
      "no_ffmpeg_title": "ffmpeg fehlt",
      "no_ffmpeg": "Lautheit und Wellenformen brauchen ffmpeg (bin\\ffmpeg.exe, installiert von setup.ps1). Einstellungen › Wartung zeigt den Stand."
    },
    "playlists": {
      "folder": {
        "label": "Playlist-Ordner",
        "help": "Hier landen exportierte Playlists. Leer = «Playlists» im Zielordner.",
        "ph": "«Playlists» im Zielordner"
      },
      "relative_paths": {
        "label": "Relative Pfade",
        "help": "Einträge relativ zur Playlist, damit sie weiter funktioniert, wenn der Musikordner umzieht (z.B. auf einen USB-Stick). Dateien auf einem anderen Laufwerk bekommen immer den vollen Pfad."
      },
      "sync_after_download": {
        "label": "Gespeicherte Playlists nach Downloads aktualisieren",
        "help": "Mit «Aktuell halten» exportierte Playlists werden nach jedem Download neu geschrieben – nur lokal, kein Netzwerk."
      }
    },
    "playlists_saved": {
      "label": "Gespeicherte Playlists",
      "help": "Jeder Export wird hier gemerkt. «Aktuell halten» schreibt ihn nach Downloads neu.",
      "none": "Noch keine Playlists exportiert – mit «M3U» in der Bibliothek, auf einer DJ-Seite oder in einer Checkliste.",
      "gone": "Datei fehlt",
      "sync": "Aktuell halten",
      "sync_title": "Diese Playlist nach Downloads neu schreiben",
      "forget": "Aus der Liste nehmen (die Datei bleibt)",
      "now": "Jetzt aktualisieren"
    },
    "notifications": {
      "enabled": {
        "label": "Windows-Benachrichtigungen",
        "help": "Eine Benachrichtigung im Windows-Infocenter zeigen – auch nach einer geplanten Prüfung bei geschlossener App."
      },
      "new_sets": {
        "label": "Neue Sets im Eingang",
        "help": "Eine Watchlist-Prüfung (in der App oder geplant) hat neue Sets gefunden."
      },
      "downloads_done": {
        "label": "Downloads fertig",
        "help": "Eine Meldung pro Download-Lauf mit Anzahl und Titeln."
      },
      "downloads_failed": {
        "label": "Downloads fehlgeschlagen",
        "help": "Eine Meldung pro Lauf, wenn ein Download fehlschlug. Details bleiben unter Downloads."
      },
      "quiet_hours": {
        "label": "Ruhezeit",
        "help": "In dieser Zeit keine Benachrichtigungen. Was passiert ist, kommt danach als eine Zusammenfassung."
      },
      "quiet_from": {
        "label": "Von",
        "help": "Beginn der Ruhezeit (24 h)."
      },
      "quiet_to": {
        "label": "Bis",
        "help": "Ende der Ruhezeit. Früher als der Beginn = über Mitternacht (z.B. 22:00–07:00)."
      }
    },
    "notify": {
      "on": "Benachrichtigungen ein",
      "off": "Benachrichtigungen aus",
      "detail": "Angezeigt über {backend}. Mehrere Ereignisse kurz hintereinander werden zu einer Benachrichtigung.",
      "backend_powershell": "Windows PowerShell (in Windows enthalten)",
      "backend_winrt": "die Windows-Benachrichtigungs-API (pywinrt)",
      "test": "Test senden",
      "testing": "Sende …",
      "test_sent": "Test-Benachrichtigung gesendet – schau unten rechts auf den Bildschirm.",
      "unavailable": "Windows-Benachrichtigungen nicht verfügbar",
      "unavailable_detail": "Dieses System kann sie nicht anzeigen (Windows PowerShell fehlt oder ist gesperrt). Ereignisse landen nur im Protokoll."
    },
    "media_server": {
      "type": {
        "label": "Medienserver",
        "help": "Welcher Server nach Downloads seine Bibliothek neu einlesen soll. Aus = HCLoader kontaktiert keinen Medienserver."
      },
      "url": {
        "label": "Adresse des Servers",
        "help": "Adresse im Heimnetz, z.B. http://192.168.1.10:32400 (Plex) oder http://nas:8096 (Jellyfin). Nur diese Adresse wird kontaktiert.",
        "ph": "http://192.168.1.10:32400"
      },
      "server_root": {
        "label": "Ordner auf dem Server",
        "help": "Wo der Server deinen Zielordner sieht (NAS, Docker), z.B. /data/music/HCLoader. Leer = derselbe Pfad wie hier. Nötig, um nur die neuen Ordner einzulesen.",
        "ph": "gleicher Pfad wie der Zielordner"
      },
      "delay_seconds": {
        "label": "Warten vor dem Einlesen",
        "help": "Nach dem letzten Download so lange warten – mehrere Downloads ergeben dann einen Scan."
      },
      "verify_tls": {
        "label": "Zertifikat prüfen",
        "help": "Für https://-Adressen. Nur bei einem selbst signierten Zertifikat im Heimnetz ausschalten."
      }
    },
    "ms": {
      "off": "Kein Medienserver",
      "off_detail": "Unten Plex oder Jellyfin wählen, damit dessen Bibliothek nach Downloads neu eingelesen wird.",
      "unsaved": "Ungespeicherte Änderungen – der Scan nutzt die gespeicherten Einstellungen.",
      "on": "{server} wird nach Downloads aktualisiert",
      "last_ok": "Letzter Scan {t} ({n} neue Dateien)",
      "last_fail": "Letzter Scan {t} fehlgeschlagen",
      "never": "Noch kein Scan",
      "all_libraries": "Alle Bibliotheken",
      "no_secret": "Noch kein Token / API-Schlüssel gespeichert – unten eingeben und Verbindung testen.",
      "scan_now": "Jetzt einlesen",
      "scanning": "Wird angestossen …",
      "scan_sent": "Scan angestossen – der Server liest die Bibliothek im Hintergrund ein.",
      "secret_plex": {
        "label": "Plex-Token",
        "help": "Dein X-Plex-Token (Plex Web › beliebiger Eintrag › Informationen › XML anzeigen: «X-Plex-Token=» in der Adresse). Nach erfolgreichem Test in der Windows-Anmeldeinformationsverwaltung gespeichert – nie in config.yaml oder im Protokoll."
      },
      "secret_jellyfin": {
        "label": "Jellyfin-API-Schlüssel",
        "help": "Dashboard › API-Schlüssel › «+». Nach erfolgreichem Test in der Windows-Anmeldeinformationsverwaltung gespeichert – nie in config.yaml oder im Protokoll."
      },
      "secret_ph": "hier einfügen",
      "secret_kept": "gespeichert – leer lassen, um es zu behalten",
      "stored_short": "gespeichert",
      "stored_title": "In der Windows-Anmeldeinformationsverwaltung gespeichert",
      "forget": "Entfernen",
      "forgotten": "Token aus der Windows-Anmeldeinformationsverwaltung entfernt",
      "connect": {
        "label": "Verbindung",
        "help": "Prüft Adresse und Token und lädt die Liste der Bibliotheken. Zwei kurze Anfragen an deinen Server, sonst nichts."
      },
      "test": "Verbindung testen",
      "testing": "Teste …",
      "test_ok": "Verbunden mit {name} (Version {v}).",
      "test_libs": "{n} Bibliotheken gefunden.",
      "stored": "Token gespeichert.",
      "library": {
        "label": "Bibliothek",
        "help": "Welche Bibliothek eingelesen wird. «Alle Bibliotheken» liest alles ein (auf grossen Servern langsamer)."
      },
      "lib_paths": "Ordner auf dem Server: {p}"
    },
    "platform": {
      "enabled": {
        "label": "{p} nutzen",
        "help": "Aus: keine {p}-Suche, keine Prüfung von {p}-Quellen und keine {p}-Downloads. Bereits geladene Einträge bleiben in der Bibliothek."
      },
      "sleep_requests": {
        "label": "Pause zwischen Requests",
        "help": "Wartezeit zwischen Metadaten-Abfragen an {p} (Suche, Watchlist)."
      },
      "sleep_interval": {
        "label": "Download-Pause – minimal",
        "help": "Nach jedem {p}-Download folgt eine zufällige Pause zwischen Minimum und Maximum."
      },
      "max_sleep_interval": {
        "label": "Download-Pause – maximal",
        "help": "Obergrenze der zufälligen Pause."
      },
      "limit_rate_mb": {
        "label": "Download-Tempo",
        "help": "Maximale Bandbreite. 0 = unbegrenzt (nicht empfohlen)."
      },
      "max_downloads_per_run": {
        "label": "Max. Downloads pro Lauf",
        "help": "Eigener Zähler für {p}. Der Rest bleibt in der Warteschlange."
      },
      "max_downloads_per_day": {
        "label": "Max. Downloads pro Tag",
        "help": "Eigener Zähler für {p}, manuelle und automatische Downloads zusammen."
      },
      "max_searches_per_hour": {
        "label": "Max. Suchen pro Stunde",
        "help": "Eigener Zähler für {p}."
      },
      "backoff_initial_hours": {
        "label": "Backoff – Startwert",
        "help": "Sperrzeit, nachdem {p} zu viele Anfragen gemeldet hat (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Backoff – Maximum",
        "help": "Die Sperrzeit verdoppelt sich bei jeder weiteren Sperre bis zu diesem Wert."
      }
    },
    "reupload": {
      "enabled": {
        "label": "Re-Uploads erkennen",
        "help": "Berechnet offline mit ffmpeg einen kompakten Audio-Fingerabdruck pro Set und vergleicht neue Downloads mit deiner Bibliothek. Ein Treffer wird als «Vermutlich Re-Upload von …» markiert – gelöscht wird nichts automatisch."
      },
      "fingerprint_after_download": {
        "label": "Fingerabdruck nach jedem Download",
        "help": "Eine Datei nach der anderen mit niedriger Priorität, nach der Lautheitsanalyse. Aus: nur der Abgleich der Bibliothek unten."
      },
      "precheck": {
        "label": "Vor dem Download prüfen",
        "help": "Vergleicht vor einem Download auch Dauer (±5 s) und Titel mit der Bibliothek auf derselben Plattform – ohne zusätzlichen Request. Treffer kommen in den Eingang statt in die Warteschlange und zeigen «Vermutlich bereits geladen»."
      },
      "head_minutes": {
        "label": "Minuten ab Anfang",
        "help": "Wie viel vom Anfang in den Fingerabdruck eingeht. Mehr = sicherer bei Sets mit langem gleichem Intro, etwas langsamer."
      },
      "windows": {
        "label": "Zusätzliche Fenster",
        "help": "30-Sekunden-Fenster an festen Zeiten: halb ab Anfang (5, 10, 15 … Min.), halb vor dem Ende (2, 6, 12 … Min.), damit auch eine Kopie mit längerem Intro oder Outro übereinanderliegt. Damit werden zwei verschiedene Sets unterschieden, die mit demselben Track beginnen. 0 = nur der Anfang."
      },
      "min_score": {
        "label": "Treffer-Schwelle",
        "help": "Anteil übereinstimmender Fingerabdruck-Hashes, ab dem ein Set als Re-Upload gilt. Tiefer = findet mehr, aber mehr Fehltreffer."
      },
      "title": "{done} von {total} Dateien mit Fingerabdruck",
      "marks": "{open} offen · {linked} verknüpft · {kept} behalten",
      "help": "Läuft offline über die Bibliothek, eine Datei nach der anderen mit niedriger Priorität – ohne Netz, das Audio bleibt unverändert. Jederzeit abbrechbar.",
      "button": "Neue Dateien abgleichen",
      "button_n": "{n} neue abgleichen",
      "all": "Alle neu abgleichen",
      "all_title": "Jeden Fingerabdruck neu berechnen (z.B. nach geänderten Fenstern) – deine Entscheide bleiben",
      "running": "Abgleich läuft … {done} / {total} · {found} gefunden",
      "show": "{n} in der Bibliothek zeigen",
      "no_ffmpeg": "Fingerabdrücke brauchen ffmpeg (bin\\ffmpeg.exe, installiert durch setup.ps1). Einstellungen › Wartung zeigt den Zustand."
    },
    "pace": {
      "desc_gentle": "Standard. Die Pausen und Grenzen unten gelten unverändert.",
      "desc_more": "Bis 100 Treffer pro Suche, genaue Länge/Datum für Treffer ohne, höchstens 1 s zwischen Anfragen, 10–30 s zwischen Downloads, mindestens 60 Suchen pro Stunde. Übersteuert strengere Werte unten.",
      "desc_unlimited": "Keine Pausen zwischen Anfragen oder Downloads, keine Stundengrenze für Suchen, keine Tempobegrenzung, bis 200 Treffer pro Suche. Die Download-Grenzen pro Lauf und Tag bleiben.",
      "warn": "<b>YouTube kann deine IP-Adresse zu Recht sperren – vorübergehend oder länger.</b> Nutzung auf eigenes Risiko. Der Backoff nach HTTP 429 / Bot-Prüfung bleibt aktiv, damit eine Sperre nicht weiter mit Anfragen belastet wird."
    },
    "backup": {
      "label": "Backup-Datei",
      "help": "Eine Datei mit Datenbank, Einstellungen (ohne Passwörter und Tokens), Download-Archiv und Metadaten – z.B. für den Umzug auf einen neuen PC.",
      "create": "Backup erstellen",
      "creating": "Speichere …",
      "restore": "Wiederherstellen …",
      "restoring": "Stelle wieder her …",
      "open": "Backup-Ordner",
      "open_title": "Ordner mit den Backup-Dateien öffnen",
      "note": "Vor dem Wiederherstellen wird der aktuelle Stand als Backup gesichert. Musikdateien gehören nicht zum Backup.",
      "too_new": "Dieses Backup stammt von einem neueren HCLoader – bitte zuerst aktualisieren."
    },
    "care": {
      "label": "Sammlung",
      "help": "Vorhandene Mixes importieren oder die Bibliothek auf fehlende Dateien und kaputte Tags prüfen.",
      "import": "Sammlung importieren …",
      "check": "Bibliothek prüfen …"
    },
    "diag": {
      "label": "Diagnose-Paket",
      "help": "Ein ZIP mit Logs, Versionen und Einstellungen für eine Fehlermeldung.",
      "create": "Diagnose-Paket erstellen",
      "creating": "Sammle …",
      "note": "Passwörter, Tokens und Cookies werden entfernt, dein Benutzername in Pfaden ersetzt. Keine Musik und keine Datenbank."
    },
    "tempo": {
      "analyse_after_download": {
        "label": "Nach jedem Download messen",
        "help": "Bestimmt Tempo und Tonart offline mit ffmpeg bei niedriger Priorität. Kein Netzwerkzugriff."
      },
      "write_tags": {
        "label": "BPM/Tonart-Tags schreiben",
        "help": "TBPM und TKEY in der Datei. «Eigene Dateien» betrifft nur Dateien, die HCLoader selbst geladen hat, nie importierte."
      },
      "genre_hint": {
        "label": "Genre-Hinweis aus BPM",
        "help": "Unsortierte Mixe erhalten einen Vorschlag (z. B. 200 BPM → Uptempo). Nur ein Hinweis, wird nie automatisch übernommen."
      }
    },
    "tempo_status": {
      "title": "{done} von {total} Dateien gemessen",
      "counts": "{tagged} getaggt · {failed} fehlgeschlagen",
      "help": "Läuft offline über die Bibliothek, eine Datei nach der anderen mit niedriger Priorität. Jederzeit abbrechbar und setzt später dort fort.",
      "button": "Neue Dateien messen",
      "button_n": "{n} neue messen",
      "all": "Alle neu messen",
      "all_title": "Jede Datei nochmals messen (z. B. nach dem Ersetzen von Dateien ausserhalb der App)",
      "running": "Messe … {done} / {total}",
      "no_numpy_title": "numpy fehlt",
      "no_numpy": "Die BPM- und Tonart-Erkennung braucht das Python-Paket numpy. setup.ps1 nochmals ausführen oder die App aktualisieren.",
      "no_ffmpeg": "Die BPM- und Tonart-Erkennung braucht ffmpeg (bin\\ffmpeg.exe, installiert von setup.ps1). Einstellungen › Wartung zeigt den Stand."
    },
    "setup": {
      "label": "Einrichtungsassistent",
      "help": "Sprache, Werkzeuge, Musikordner, YouTube-Tempo, Interessen, Watchlist-Vorschläge und Analyse – Schritt für Schritt.",
      "button": "Einrichtungsassistent öffnen"
    },
    "dj_export_open": {
      "label": "Export für DJ-Software",
      "help": "rekordbox-XML, Serato-Crates, M3U8 oder CSV – geschrieben nur in Dateien, die du wählst.",
      "button": "DJ-Export öffnen"
    },
    "dj_export": {
      "folder": {
        "label": "Export-Ordner",
        "help": "Wohin rekordbox-XML-, CSV- und M3U8-Exporte kommen. Leer = «DJ export» im Zielordner.",
        "ph": "«DJ export» im Zielordner"
      },
      "serato_folder": {
        "label": "Ordner für Serato-Crates",
        "help": "Meist Musik\\_Serato_\\Subcrates oder _Serato_\\Subcrates auf einem externen Laufwerk. Leer = dieser Ordner, falls vorhanden, sonst «Serato» im Export-Ordner.",
        "ph": "Musik\\_Serato_\\Subcrates"
      },
      "memory_cues": {
        "label": "Memory-Cues",
        "help": "rekordbox: Trackbeginne aus den Tracklisten werden Memory-Cues."
      },
      "hot_cues": {
        "label": "Hot Cues",
        "help": "rekordbox: die ersten acht Trackbeginne werden zusätzlich Hot Cues A–H."
      },
      "beat_grid": {
        "label": "Beatgrid",
        "help": "rekordbox: ein Beatgrid aus dem gemessenen BPM ab 0:00 schreiben. Aus = rekordbox analysiert es."
      },
      "csv_delimiter": {
        "label": "CSV-Trennzeichen",
        "help": "Semikolon für Excel mit deutschen oder Schweizer Ländereinstellungen."
      }
    },
    "recognition": {
      "include_library": {
        "label": "Tracks aus der Bibliothek",
        "help": "Heruntergeladene Dateien bis zur Länge unten gelten als Einzeltracks und kommen in den Index. Längere Dateien sind Mixes."
      },
      "tracks_folder": {
        "label": "Zusätzlicher Track-Ordner",
        "help": "Ein Ordner mit deinen eigenen Einzeltracks (MP3, FLAC, WAV …), offline gelesen inklusive Unterordner. Leer = keiner.",
        "ph": "z.B. D:\\Musik\\Tracks"
      },
      "max_track_minutes": {
        "label": "Längster Einzeltrack",
        "help": "Dateien bis zu dieser Länge gelten als Tracks; längere werden als Mixes behandelt und übersprungen."
      },
      "pitch_range": {
        "label": "Tempo-Toleranz",
        "help": "Wie stark ein DJ einen Track schneller oder langsamer gespielt haben darf (Pitch ±). Mehr findet mehr, sucht aber langsamer. 0 = nur Originaltempo."
      },
      "key_lock": {
        "label": "Auch mit Key-Lock",
        "help": "Sucht auch Tracks, deren Tempo ohne Tonhöhe geändert wurde (Master-Tempo / Key-Lock). Etwas langsamer."
      },
      "service": {
        "label": "Erkennungsdienst",
        "help": "Standardmässig aus. AudD erkennt Tracks, die nicht in deinem Index sind – braucht deinen eigenen API-Schlüssel und kann Geld kosten."
      },
      "service_consent": {
        "label": "Ausschnitte senden erlauben",
        "help": "Kurze Audio-Ausschnitte nicht erkannter Lücken werden an den Drittanbieter gesendet. Ohne diese Zustimmung wird nichts gesendet."
      },
      "service_max_per_mix": {
        "label": "Anfragen pro Mix",
        "help": "Höchstens so viele Ausschnitte pro Mix, die längsten Lücken zuerst."
      },
      "service_max_per_hour": {
        "label": "Anfragen pro Stunde",
        "help": "Stundenlimit über alle Mixes. Lehnt der Dienst ab (HTTP 429 oder Limit erreicht), pausiert er eine Weile – keine Wiederholungen."
      },
      "snippet_seconds": {
        "label": "Länge der Ausschnitte",
        "help": "Länge jedes gesendeten Ausschnitts. 10–12 s reichen meist."
      }
    },
    "recog_status": {
      "title": "{n} eigene Tracks im Index",
      "detail": "{size} MB · {folder} aus dem Ordner · {failed} nicht lesbar",
      "help": "Offline mit ffmpeg aufgebaut, eine Datei nach der anderen mit niedriger Priorität. Neue Tracks kommen vor jeder Suche automatisch dazu.",
      "button": "Index aktualisieren",
      "all": "Alles neu aufbauen",
      "all_title": "Alle Tracks nochmals lesen (z.B. nachdem Dateien ersetzt wurden)",
      "running": "Indexiert … {done} / {total}",
      "done": "Index aktualisiert: {n} Tracks dazu, {failed} nicht lesbar.",
      "cancelled": "Index nach {n} Tracks pausiert – geht nächstes Mal weiter.",
      "no_tools_title": "Erkennung nicht verfügbar",
      "no_numpy": "Die Track-Erkennung braucht das Python-Paket numpy. Führe setup.ps1 nochmals aus oder aktualisiere die App.",
      "no_ffmpeg": "Die Track-Erkennung braucht ffmpeg (bin\\ffmpeg.exe, installiert von setup.ps1). Einstellungen › Wartung zeigt den Zustand.",
      "ram": "{ram} MB Arbeitsspeicher beim Erkennen",
      "ram_high": "Der Index braucht beim Erkennen eines Mixes etwa {ram} MB Arbeitsspeicher (danach wieder frei). Ein kürzerer «Längster Einzeltrack» oder weniger Ordner-Tracks halten ihn kleiner.",
      "stale": "Der Track-Ordner ist nicht erreichbar – seine Tracks bleiben im Index, bis er wieder da ist."
    },
    "recog_key": {
      "label": "API-Schlüssel",
      "help": "Dein eigener Schlüssel des Dienstes. Liegt in der Windows-Anmeldeinformationsverwaltung – nie in config.yaml oder im Log.",
      "ph": "API-Schlüssel einfügen",
      "kept": "Gespeichert – tippen zum Ersetzen",
      "save": "Schlüssel speichern",
      "stored_short": "gespeichert",
      "stored_title": "In der Windows-Anmeldeinformationsverwaltung gespeichert",
      "session_title": "Nur bis zum Schliessen der App gemerkt (keine Anmeldeinformationsverwaltung verfügbar)",
      "forget": "Vergessen",
      "usage": "{hour} von {max} Anfragen in dieser Stunde · {month} in diesem Monat",
      "backoff": "Der Dienst hat Anfragen abgelehnt – pausiert bis {time}.",
      "consent_needed": "Es wird nichts gesendet, bis du oben das Senden von Ausschnitten erlaubst.",
      "saved": "API-Schlüssel gespeichert.",
      "forgotten": "API-Schlüssel vergessen."
    }
  },
  "opt": {
    "general": {
      "log_level": {
        "DEBUG": "DEBUG",
        "INFO": "INFO",
        "WARNING": "WARNING",
        "ERROR": "ERROR"
      },
      "language": {
        "auto": "Automatisch (Systemsprache)"
      }
    },
    "player": {
      "mode": {
        "internal": "Eingebauter Player (empfohlen)",
        "external": "Windows-Standardplayer"
      },
      "resume": {
        "ask": "Nachfragen",
        "auto": "Automatisch",
        "off": "Aus"
      }
    },
    "download": {
      "audio_format": {
        "mp3": "MP3",
        "original": "Original (Opus/M4A, ohne Umwandlung)"
      },
      "mp3_quality": {
        "320": "320 kbps CBR",
        "v0": "V0 VBR"
      }
    },
    "network": {
      "cookies_from_browser": {
        "none": "Aus",
        "edge": "Edge",
        "chrome": "Chrome",
        "firefox": "Firefox",
        "brave": "Brave"
      }
    },
    "media_server": {
      "type": {
        "off": "Aus",
        "plex": "Plex",
        "jellyfin": "Jellyfin"
      }
    },
    "throttle": {
      "pace": {
        "gentle": "Schonend",
        "more": "Mehr Treffer & Details",
        "unlimited": "Ohne Rücksicht"
      }
    },
    "tempo": {
      "write_tags": {
        "off": "Aus",
        "own": "Eigene Dateien",
        "all": "Alle Dateien"
      }
    },
    "dj_export": {
      "csv_delimiter": {
        "comma": "Komma",
        "semicolon": "Semikolon"
      }
    },
    "recognition": {
      "service": {
        "off": "Aus",
        "audd": "AudD"
      }
    }
  },
  "dlg": {
    "block": {
      "title": "Kanal blockieren",
      "text": "Videos von «{ch}» werden künftig nicht mehr angezeigt. Rückgängig unter Einstellungen › Filter & Keywords.",
      "ok": "Blockieren"
    },
    "ignore_all": {
      "title": "Treffer ignorieren",
      "text": {
        "one": "{n} Treffer im Eingang als ignoriert markieren? Er wird nicht geladen und taucht im Eingang nicht mehr auf.",
        "other": "{n} Treffer im Eingang als ignoriert markieren? Sie werden nicht geladen und tauchen im Eingang nicht mehr auf."
      },
      "ok": "Ignorieren"
    },
    "del_source": {
      "title": "Quelle löschen",
      "text": "«{name}» aus der Watchlist entfernen? Bereits geladene Mixes bleiben erhalten."
    },
    "del_mix": {
      "title": "Mix löschen",
      "text": "«{title}» wird aus der Bibliothek entfernt und die Datei von der Festplatte gelöscht:",
      "ok": "Datei löschen",
      "warn": "<b>Lässt sich nicht rückgängig machen.</b> Die Audiodatei und eine zugehörige .cue-Datei werden gelöscht. Der Mix wird als «ignoriert» markiert und <b>nicht erneut geladen</b>.",
      "meta": "{dur} · {size}"
    },
    "outside_mix": {
      "title": "Nur Eintrag entfernen",
      "text": "Die Datei zu «{title}» liegt ausserhalb des aktuellen Zielordners und wird deshalb nicht gelöscht:",
      "ok": "Nur Eintrag entfernen",
      "warn": "Die Datei bleibt unberührt an ihrem Ort liegen. Der Eintrag verschwindet aus der Bibliothek, der Mix wird als «ignoriert» markiert und <b>nicht erneut geladen</b>."
    },
    "remove_mix": {
      "title": "Eintrag entfernen",
      "text": "Die Datei zu «{title}» wurde am gespeicherten Ort nicht gefunden:",
      "ok": "Eintrag entfernen",
      "warn": "Der Eintrag verschwindet aus der Bibliothek. Der Mix wird als «ignoriert» markiert und <b>nicht erneut geladen</b>. Liegt die Datei woanders, bleibt sie unberührt."
    },
    "backoff": {
      "title": "Backoff aufheben",
      "ok": "Trotzdem aufheben",
      "text": "Die Sperrzeit schützt dich: {p} hat signalisiert, dass zu viele Anfragen kamen.",
      "warn": "<b>Nur aufheben, wenn du sicher bist, dass die Sperre vorbei ist.</b> Greift die App zu früh wieder zu, kann {p} deine IP länger oder dauerhaft einschränken."
    },
    "reset_all": {
      "title": "Alles auf Standard",
      "text": "Alle Einstellungen in allen Tabs werden sofort auf die Standardwerte gesetzt und gespeichert.",
      "ok": "Zurücksetzen"
    },
    "series_delete": {
      "title": "Serie löschen?",
      "text": "«{name}» und ihre Ausgaben werden gelöscht.",
      "warn": {
        "one": "{n} Mix verliert seine Zuordnung.",
        "other": "{n} Mixes verlieren ihre Zuordnung."
      }
    },
    "series_hide": {
      "title": "Serie ausblenden?",
      "text": "«{name}» wird nicht mehr erkannt. Mit «Ausgeblendete zeigen» holst du sie zurück."
    },
    "series_reset": {
      "title": "Mitgelieferte Serien zurücksetzen?",
      "text": "Alle mitgelieferten Serien kehren in den Lieferzustand zurück, ausgeblendete kommen wieder. Eigene Serien bleiben.",
      "ok": "Zurücksetzen"
    },
    "reupload_del": {
      "title": "Re-Upload löschen?",
      "ok": "Datei löschen",
      "text": "«{title}» ist vermutlich derselbe Mix wie «{of}». Diese neuere Datei löschen?",
      "note": "Das Original bleibt. Der Eintrag wird auf «ignoriert» gesetzt und nicht erneut geladen."
    },
    "pace": {
      "title": "Auf «Ohne Rücksicht» wechseln?",
      "text": "HCLoader schickt seine Anfragen an YouTube dann ohne Pause und ohne Stundengrenze.",
      "ok": "Auf eigenes Risiko nutzen"
    },
    "restore": {
      "title": "Backup wiederherstellen",
      "text": "Das ersetzt Bibliothek, Einstellungen und Archiv durch das Backup.",
      "file": "Datei",
      "created": "Erstellt",
      "version": "HCLoader",
      "library": "Inhalt",
      "counts": {
        "one": "{n} Set · {sources} Quellen · {playlists} Playlists",
        "other": "{n} Sets · {sources} Quellen · {playlists} Playlists"
      },
      "migrate": "Das Backup ist älter (Datenbank-Version {from}) und wird auf Version {to} aktualisiert.",
      "stripped": "Passwörter wurden nicht im Backup gespeichert – deine aktuellen bleiben.",
      "warn": "Der aktuelle Stand wird zuerst als Backup gesichert. Danach lädt die App neu.",
      "ok": "Wiederherstellen"
    }
  },
  "toast": {
    "enqueued": {
      "one": "{n} Mix zur Warteschlange hinzugefügt",
      "other": "{n} Mixes zur Warteschlange hinzugefügt"
    },
    "enqueued_none": "Nichts hinzugefügt – bereits in der Warteschlange oder geladen",
    "enqueued_skipped": "{n} übersprungen",
    "queue_cancelled": "Abgebrochen: {title}",
    "queue_removed": "Entfernt: {title}",
    "queue_retry": "Erneut eingereiht: {title}",
    "queue_paused": "Warteschlange pausiert",
    "queue_resumed": "Warteschlange läuft weiter",
    "new_run": "Neuer Lauf gestartet",
    "ignored": "Ignoriert: {title}",
    "unignored": "Wieder sichtbar: {title}",
    "ignored_n": {
      "one": "{n} Treffer ignoriert",
      "other": "{n} Treffer ignoriert"
    },
    "opening": "Öffnet {p} im Browser …",
    "watch_added": "Zur Watchlist hinzugefügt: {ch}",
    "blocked": "Kanal blockiert: {ch}",
    "genre_set": "Genre gesetzt: {genre}",
    "done": "Geladen: {title}",
    "failed": "Fehlgeschlagen: {title} – {error}",
    "wl_started": {
      "one": "Watchlist wird geprüft ({n} Quelle, mit Throttle) …",
      "other": "Watchlist wird geprüft ({n} Quellen, mit Throttle) …"
    },
    "wl_started_one": "«{name}» wird geprüft …",
    "wl_none": "Keine aktive Quelle – nichts zu prüfen",
    "wl_done": {
      "one": "Quelle geprüft: nichts Neues",
      "other": "Watchlist geprüft: {n} Quellen, nichts Neues"
    },
    "wl_done_found": {
      "one": "Watchlist geprüft: {n} neuer Treffer",
      "other": "Watchlist geprüft: {n} neue Treffer"
    },
    "wl_errors": {
      "one": "{n} Quelle mit Fehler",
      "other": "{n} Quellen mit Fehler"
    },
    "source_added": "Quelle hinzugefügt: {name}",
    "source_saved": "Quelle gespeichert: {name}",
    "source_deleted": "Quelle gelöscht: {name}",
    "retagged": "Neu getaggt: {title}",
    "retagged_moved": "Neu getaggt und verschoben: {title} → {path}",
    "deleted": "Gelöscht: {title}",
    "removed": "Eintrag entfernt: {title}",
    "folder_opening": "Ordner wird geöffnet …",
    "copied": {
      "one": "{n} Zeile kopiert",
      "other": "{n} Zeilen kopiert"
    },
    "copy_failed": "Kopieren nicht möglich",
    "copy_none": "Keine sichtbaren Zeilen",
    "settings_saved": "Einstellungen gespeichert",
    "settings_errors": {
      "one": "{n} Eingabe ist ungültig",
      "other": "{n} Eingaben sind ungültig"
    },
    "backoff_cleared": "Backoff ({p}) manuell aufgehoben",
    "genre_moved": "Genre: {genre} – verschoben nach {path}",
    "genre_retagged": "Genre: {genre} – Tags angepasst",
    "genre_entry_only": "Genre: {genre} – nur der Eintrag wurde geändert, die Datei ist nicht erreichbar",
    "genre_failed": "Genre konnte nicht gesetzt werden: {error}",
    "task_created": "Aufgabe in der Windows-Aufgabenplanung angelegt",
    "task_removed": "Aufgabe entfernt",
    "updated": "Aktualisiert auf yt-dlp {v}",
    "up_to_date": "Bereits aktuell (yt-dlp {v})",
    "update_failed": "Aktualisierung fehlgeschlagen",
    "restart_required": "Aktualisiert – bitte HCLoader neu starten, damit Suche und Downloads wieder laufen",
    "backup_done": "Backup erstellt: {path}",
    "reset_all": "Alle Einstellungen zurückgesetzt",
    "festival_entry_only": "«{name}» nur im Eintrag gespeichert – die Datei ist nicht erreichbar",
    "series_saved": "Serie «{name}» gespeichert",
    "series_deleted": "Serie «{name}» gelöscht",
    "series_hidden": "Serie «{name}» ausgeblendet",
    "series_reset": "Mitgelieferte Serien wiederhergestellt",
    "assign_done": "Festivals zugeordnet: {assigned} neu, {suggested} Vorschläge",
    "assign_cancelled": "Zuordnung abgebrochen: {assigned} neu, {suggested} Vorschläge",
    "analysis_done": "Lautheit analysiert: {n} Dateien ({failed} fehlgeschlagen)",
    "analysis_cancelled": "Analyse nach {n} Dateien abgebrochen",
    "fp_done": "Bibliothek abgeglichen: {n} Dateien, {found} vermutliche Re-Uploads",
    "fp_cancelled": "Abgleich nach {n} Dateien abgebrochen",
    "backup_file_done": "Backup gespeichert: {path}",
    "restored": "Backup wiederhergestellt",
    "restored_reload": "Backup wiederhergestellt – lade neu …",
    "diag_done": "Diagnose-Paket gespeichert: {path}",
    "tempo_done": "BPM und Tonart gemessen: {n} Dateien ({failed} fehlgeschlagen)",
    "tempo_cancelled": "BPM-Messung nach {n} Dateien abgebrochen"
  },
  "upd": {
    "available": "Version {v} verfügbar",
    "available_sub": "Installiert: {cur}",
    "download": "Herunterladen",
    "notes": "Änderungen",
    "later": "Später",
    "close": "Schliessen",
    "cancel": "Abbrechen",
    "retry": "Erneut versuchen",
    "downloading": "Update {v} wird geladen",
    "phase_download": "Download",
    "phase_verify": "Prüfen",
    "phase_prepare": "Vorbereiten",
    "ready": "Update {v} bereit",
    "ready_sub": "Zum Einspielen wird HCLoader kurz geschlossen und neu gestartet.",
    "restart_now": "Jetzt neu starten",
    "on_exit": "Beim Beenden",
    "applying": "Update wird eingespielt …",
    "applying_sub": "HCLoader schliesst sich und startet gleich neu.",
    "error": "App-Update fehlgeschlagen",
    "blocked": "Automatisches Update nicht möglich",
    "notes_title": "Änderungen in Version {v}",
    "notes_empty": "Keine Änderungsnotizen vorhanden.",
    "notes_link": "Release auf GitHub",
    "notes_all": "Alle Änderungen anzeigen",
    "notes_less": "Nur Highlights anzeigen",
    "confirm_title": "Jetzt neu starten?",
    "confirm_ok": "Neu starten",
    "confirm_text": "HCLoader wird geschlossen, das Update eingespielt und die App neu gestartet. Ein laufender Download wird abgebrochen und bleibt in der Warteschlange. Musik, Einstellungen und Datenbank bleiben unverändert.",
    "on_exit_toast": "Das Update wird beim Beenden von HCLoader eingespielt.",
    "later_toast": "Das Update bleibt bereit und wird beim nächsten Start wieder angeboten.",
    "section_label": "HCLoader-Version",
    "section_help": "Neue Versionen kommen von GitHub. Daten, Einstellungen und die Musik bleiben beim Update unberührt; vor einer Datenbank-Migration wird automatisch eine Sicherung angelegt.",
    "current": "Installiert",
    "latest": "Neueste",
    "checked": "Letzte Prüfung",
    "check_now": "Jetzt prüfen",
    "checking": "Prüft …",
    "st_idle": "Aktuell",
    "st_available": "Neue Version verfügbar",
    "st_checking": "Prüfung läuft …",
    "st_downloading": "Wird geladen …",
    "st_ready": "Bereit zum Einspielen",
    "st_applying": "Wird eingespielt …",
    "st_error": "Fehler",
    "st_unknown": "Noch nicht geprüft",
    "up_to_date": "HCLoader ist aktuell (v{v})",
    "portable": "Portable-Version",
    "installed": "Installiert (Setup)",
    "git": "Git-Checkout",
    "from_repo": "aus {repo} (nicht die offizielle Quelle)",
    "unverified": "ohne Prüfsumme (nur ZIP-Integrität geprüft)",
    "rn_label": "Versionshinweise",
    "rn_help": "Was sich in jeder Version geändert hat – aus den mitgelieferten Notizen (auch offline).",
    "rn_older": "Älter",
    "rn_newer": "Neuer",
    "rn_pos": "{i} von {n}",
    "rn_installed": "installiert",
    "rn_empty": "Keine Versionshinweise gefunden.",
    "rn_version": "Version",
    "notes_more": "mehr"
  },
  "err": {
    "generic": "Unbekannter Fehler",
    "bridge": "Fehler bei «{name}»: {msg}",
    "boot": "Start fehlgeschlagen: {msg}",
    "no_backend": "Keine Verbindung zum Backend"
  },
  "fatal": {
    "title": "Verbindung zum Backend fehlgeschlagen",
    "text": "Die Oberfläche hat keine Antwort vom Python-Teil von HCLoader erhalten. Es wird nichts angezeigt oder gespeichert, was nicht echt ist.",
    "waiting": "Wartet weiter auf das Backend …",
    "reload": "Neu laden",
    "diag": "Diagnose-Paket",
    "diag_hint": "Ohne Backend nicht möglich. HCLoader mit --diagnostics starten oder die Dateien aus dem Ordner «logs» in %APPDATA%\\HCLoader anhängen."
  },
  "fest": {
    "all": "Alle Serien",
    "other": "Übrige / nicht zugeordnet",
    "other_hint": "Kein Festival",
    "sets": {
      "one": "{n} Set",
      "other": "{n} Sets"
    },
    "editions": {
      "one": "{n} Ausgabe",
      "other": "{n} Ausgaben"
    },
    "suggestions": {
      "one": "{n} Vorschlag",
      "other": "{n} Vorschläge"
    },
    "all_years": "Alle",
    "no_stage": "Ohne Bühne",
    "kind": {
      "festival": "Festival",
      "radio": "Radioshow",
      "podcast": "Podcast"
    },
    "set_type": {
      "live_set": "Live-Set",
      "closing_ceremony": "Closing Ceremony",
      "opening": "Opening",
      "endshow": "Endshow",
      "full_show": "Ganze Show",
      "warm_up": "Warm-up",
      "anthem": "Anthem",
      "episode": "Folge"
    },
    "change": "Festival ändern",
    "change_manual": "manuell gesetzt, Klick zum Ändern",
    "add": "Festival oder Serie setzen",
    "suggested": "Unsicherer Vorschlag: {name}",
    "accept": "Vorschlag übernehmen",
    "p_title": "Festival / Serie",
    "p_search": "Serie suchen …",
    "p_none": "Kein Festival",
    "p_no_match": "Keine Serie gefunden",
    "p_year": "Jahr",
    "p_variant": "Variante",
    "p_stage": "Bühne",
    "p_type": "Set-Art",
    "p_apply": "Übernehmen",
    "p_auto": "Zurück auf automatisch"
  },
  "backfill": {
    "action": "Alles einlesen (einmalig)",
    "action_title": "Die komplette Liste dieser Quelle einmal seitenweise einlesen – neue Treffer kommen in den Eingang",
    "again_title": "Nochmals alles einlesen – nur noch Unbekanntes kommt dazu",
    "search_title": "Nicht für gespeicherte Suchen – eine Suche liefert höchstens 100 Treffer",
    "why_open": "Einlesen läuft bereits – unter dem Namen anhalten oder abbrechen",
    "st_pending": "Wartet",
    "st_running": "Liest ein …",
    "st_paused": "Angehalten",
    "progress": "{n} / ~{total}",
    "progress_cap": "{n} / max. {cap}",
    "added": "+{n} im Eingang",
    "done_short": "Alles eingelesen {date}",
    "done_title": "Komplett eingelesen: {date} · {n} Einträge",
    "note_title": "Letzte Unterbrechung",
    "pause": "Anhalten",
    "resume": "Fortsetzen",
    "cancel": "Abbrechen",
    "keep": "Weiter einlesen",
    "dlg_title": "Alles von «{name}» einlesen?",
    "dlg_text": "Liest die komplette Liste dieser Quelle einmal seitenweise ein – flach und günstig, durch die Drosselung; geladen wird nichts. Treffer, die deine Filter bestehen, kommen in den <b>Eingang</b>, auch bei Quellen mit automatischem Download. Bekannte Videos kommen nie doppelt.",
    "dlg_requests": "Anfragen",
    "dlg_time": "Dauer",
    "dlg_entries": "Einträge",
    "dlg_known": "Bekannt aus der letzten Prüfung: <b>{n}</b> Einträge.",
    "dlg_unknown": "Die Grösse ist unbekannt – vorsichtig geschätzt für das Maximum von {cap} Einträgen.",
    "dlg_capped": "Eingelesen werden nur die ersten {cap} Einträge (Einstellungen › Zeitplan).",
    "dlg_resume": "Macht nach {n} bereits gelesenen Einträgen weiter; deren Seiten werden zuerst nochmals abgefragt.",
    "dlg_headless": "Zu gross für einen geplanten Lauf ({n} Anfragen pro Stunde): Wird die App vorher geschlossen, geht es nur in der App weiter.",
    "dlg_pace": "Höchstens {n} Anfragen pro Stunde, gleichmässig verteilt. Ein Backoff (HTTP 429 / Bot-Prüfung), das Schliessen der App oder ein Fehler unterbrechen nur – es geht später automatisch weiter. Anhalten oder abbrechen kannst du jederzeit.",
    "dlg_ok": "Einlesen starten",
    "dlg_ok_resume": "Weiter einlesen",
    "dlg_cancel_title": "Einlesen abbrechen?",
    "dlg_cancel_text": "Das Einlesen von «{name}» stoppt, der Fortschritt wird verworfen. Treffer im Eingang bleiben.",
    "toast_started": "«{name}» wird komplett eingelesen – läuft im Hintergrund",
    "toast_done": "«{name}» komplett eingelesen – +{n} im Eingang",
    "toast_paused": "«{name}» angehalten – weiter mit «Fortsetzen»",
    "toast_cancelled": "Einlesen von «{name}» abgebrochen"
  },
  "collector": {
    "nav": "Sammler",
    "open_title": "Festival-Sammler: alle Sets einer Festival-Ausgabe mit einer Checkliste zusammentragen",
    "title": "Festival-Sammler",
    "sub": "Alle Sets einer Festival-Ausgabe – nach Timetable, mit Checkliste",
    "back_library": "Zurück zur Bibliothek",
    "back_list": "Alle Checklisten",
    "collect": "Diese Ausgabe sammeln",
    "collect_title": "Checkliste aller Sets von {name}: fehlende Sets finden und laden",
    "open_checklist": "Checkliste {n} / {total}",
    "sets": "Sets",
    "lists": "Checklisten",
    "card_empty": "Noch keine Sets",
    "new_title": "Neue Checkliste",
    "new_text": "Festival und Jahr wählen. Die Sets kommen aus der Playlist des Veranstalters, einem eingefügten Timetable oder einer mitgelieferten Datei.",
    "new_ok": "Checkliste öffnen",
    "f_series": "Festival / Serie",
    "f_series_ph": "Wählen …",
    "f_series_other": "Radioshows & Podcasts",
    "err_series": "Bitte ein Festival oder eine Serie wählen.",
    "err_year": "Bitte das Jahr der Ausgabe eingeben.",
    "empty_title": "Noch keine Checkliste",
    "empty_text": "Eine Checkliste führt jedes Set einer Festival-Ausgabe auf und zeigt, was du schon hast.",
    "step1": "Oben Festival und Jahr wählen.",
    "step2": "Playlist des Veranstalters importieren oder den Timetable einfügen.",
    "step3": "Abhaken, was du nicht willst, fehlende Sets suchen und laden.",
    "delete": "Checkliste löschen",
    "dlg_delete_title": "Checkliste löschen?",
    "dlg_delete_text": "Die Checkliste von «{name}» wird mit allen Zeilen entfernt. Eine laufende Suche stoppt.",
    "dlg_delete_keep": "Geladene Dateien, Bibliothekseinträge und gespeicherte Treffer bleiben erhalten.",
    "toast_deleted": "Checkliste «{name}» gelöscht",
    "in_library": "{n} in der Bibliothek",
    "show_library": "In der Bibliothek zeigen ({n})",
    "more": "Mehr",
    "st": {
      "found": "Gefunden",
      "queued": "In Queue",
      "downloaded": "Geladen",
      "missing": "Fehlt",
      "ignored": "Ignoriert"
    },
    "filter_status": "Nur zeigen: {name}",
    "sources": "Quellen",
    "src_playlist": "Playlist des Veranstalters",
    "src_paste": "Timetable einfügen",
    "files": "Mitgelieferte Timetables",
    "src_add": "Zeile hinzufügen",
    "all_stages": "Alle Bühnen",
    "all_days": "Alle Tage",
    "no_day": "Ohne Tag",
    "search": "Nach DJ filtern …",
    "col_dj": "DJ / Set",
    "col_when": "Tag / Zeit",
    "col_status": "Status",
    "col_match": "Gefundenes Video",
    "source": {
      "playlist": "Playlist",
      "timetable": "Timetable",
      "file": "Timetable-Datei",
      "manual": "Von Hand"
    },
    "edited": "Von Hand geändert – diese Werte gelten auch nach späteren Importen",
    "check_title": "Dieses Set sammeln",
    "all_title": "Alle / keine auswählen (angezeigte Zeilen)",
    "m_none": "Noch nicht gesucht",
    "m_searched": "Nichts gefunden ({date})",
    "confirm": "Bestätigen",
    "confirm_title": "Unsicherer Treffer – bestätigen, dass es das richtige Set ist",
    "reject_title": "Nicht dieses Video – für diese Zeile nie mehr vorschlagen",
    "reject": "Treffer verwerfen",
    "candidates": "Weitere Treffer: {n}",
    "candidates_head": "Anderen Treffer verwenden",
    "ignore": "Dieses Set ignorieren",
    "unignore": "Nicht mehr ignorieren",
    "delete_row": "Zeile löschen",
    "f_artist": "DJ / Artist",
    "f_day": "Tag",
    "f_start": "Start",
    "f_end": "Ende",
    "add_ok": "Hinzufügen",
    "err_artist": "DJ / Artist ist Pflicht.",
    "none_title": "Keine Zeilen",
    "none_text": "Keine Zeile passt zu den aktuellen Filtern.",
    "rows_empty_title": "Diese Checkliste ist leer",
    "rows_empty_text": "Am besten mit der offiziellen Playlist des Veranstalters beginnen – eine flache Abfrage deckt meist die meisten Sets ab. Oder den Timetable als Text einfügen.",
    "checked_of": "von {total} angehakt",
    "select_all": "Alle auswählen",
    "select_none": "Keine",
    "shown": "{n} von {total} Zeilen angezeigt",
    "to_confirm": "Zu bestätigen: {n}",
    "to_confirm_title": "Unsichere Treffer warten auf deine Bestätigung – Klick zeigt nur diese",
    "find": "Fehlende Sets suchen ({n})",
    "find_again": "Erneut suchen ({n})",
    "find_title": "Angehakte Sets ohne Treffer einzeln und gedrosselt suchen – zeigt zuerst eine Schätzung",
    "find_again_title": "Alle Sets wurden schon gesucht – die ohne Treffer erneut suchen",
    "find_none": "Nichts zu suchen – jedes angehakte Set hat einen Treffer",
    "find_running": "Die Suche läuft",
    "queue": "Angehakte laden ({n})",
    "queue_title": "Alle angehakten, bestätigten Sets in die Download-Warteschlange stellen",
    "queue_none": "Nichts zu laden – kein angehaktes Set mit bestätigtem, noch nicht geladenem Treffer",
    "job_pending": "Wartet",
    "job_running": "Sucht …",
    "job_paused": "Angehalten",
    "job_hits": "Gefunden: {n}",
    "job_cancel": "Stoppen",
    "job_resume": "Fortsetzen",
    "imp_running": "Playlist wird gelesen …",
    "imp_entries": "Einträge: {n}",
    "imp_hint": "flache Abfrage, Seite für Seite",
    "imp_busy": "Es wird bereits eine Playlist gelesen",
    "imp_added": "neu: {n}",
    "imp_merged": "zusammengeführt: {n}",
    "imp_matched": "in der Bibliothek gefunden: {n}",
    "imp_unchecked": "ohne Haken (zu kurz / Aftermovie): {n}",
    "imp_invalid": "ungültig: {n}",
    "pl_title": "Playlist des Veranstalters importieren",
    "pl_text": "Die offizielle Liveset-Playlist des Veranstalters ist die günstigste Quelle: eine flache Abfrage, nichts wird geladen. Jeder Eintrag wird zu einer bestätigten Zeile; DJ, Bühne und Set-Art kommen aus dem Titel.",
    "pl_url": "Link zur Playlist",
    "pl_hint": "YouTube-Playlist oder SoundCloud-Set. Zu kurze Einträge, Aftermovies und Trailer kommen ohne Haken dazu. Zeilen aus einem Timetable erhalten das passende Video.",
    "pl_ok": "Importieren",
    "pl_err_empty": "Bitte den Link einer Playlist einfügen.",
    "toast_pl_started": "Playlist wird gelesen – läuft im Hintergrund",
    "toast_pl_done": "Playlist gelesen –",
    "toast_pl_cancelled": "Playlist-Import gestoppt –",
    "tt_title": "Timetable einfügen – {name}",
    "tt_text": "Den Timetable als Text oder Tabelle einfügen. Die Vorschau zeigt, wie jede Zeile gelesen wurde: Deutung oder einzelne Zeilen anpassen, bis es stimmt. Gespeichert wird erst beim Importieren.",
    "tt_input": "Timetable",
    "tt_preview": "Vorschau",
    "tt_placeholder": "Samstag – RED\n18:00 – 19:00 Headhunterz\n19:00 – 20:00 Sub Zero Project (Live)\n\nBLUE\nRebelion | 21:00–22:00",
    "tt_empty": "Hier erscheinen die erkannten Sets.",
    "tt_nothing": "Noch kein Set erkannt.",
    "tt_sum": "Sets: {n}",
    "tt_days": "Tage: {n}",
    "tt_stages": "Bühnen: {n}",
    "tt_skipped": "Nicht verstandene Zeilen: {n}",
    "tt_ok": "Importieren ({n})",
    "tt_edit_hint": "Wählen, wie eine Zeile gelesen wird, Zellen direkt korrigieren oder eine Zeile ignorieren. Wird der eingefügte Text geändert, wird er neu gelesen.",
    "tt_map": "Deutung",
    "tt_map_empty": "Timetable einfügen – hier erscheinen die Optionen zum Lesen.",
    "tt_read_as": "Lesen als",
    "tt_mode_text": "Text",
    "tt_mode_table": "Tabelle",
    "tt_sep": "Trennzeichen",
    "tt_sep_tab": "Tabulator",
    "tt_sep_semicolon": "Strichpunkt ;",
    "tt_sep_comma": "Komma ,",
    "tt_sep_pipe": "Senkrechter Strich |",
    "tt_header": "Erste Zeile ist eine Kopfzeile",
    "tt_columns": "Spalten",
    "tt_col": "Spalte {n}",
    "tt_col_role": "Bedeutung von Spalte {n}",
    "tt_role_artist": "DJ / Artist",
    "tt_role_stage": "Bühne",
    "tt_role_day": "Tag",
    "tt_role_time": "Zeit (Start–Ende)",
    "tt_role_start": "Start",
    "tt_role_end": "Ende",
    "tt_role_set_type": "Set-Art",
    "tt_role_ignore": "Ignorieren",
    "tt_stage_from": "Bühne aus",
    "tt_stage_auto": "Automatisch",
    "tt_stage_headings": "Überschriften",
    "tt_stage_prefix": "Zeilenanfang (RED: …)",
    "tt_stage_none": "Keine Bühne",
    "tt_times": "Zeiten sind",
    "tt_times_auto": "Automatisch",
    "tt_times_start": "Nur Start",
    "tt_times_range": "Start–Ende (Ende vom nächsten Set)",
    "tt_times_none": "Ignoriert",
    "tt_tz": "Zeitzonen-Verschiebung (Stunden)",
    "tt_tz_hint": "Wird zu jeder Zeit addiert, z.B. 1 oder -6. 0 lässt die Zeiten wie eingefügt.",
    "tt_join": "Umbrochene Zeilen zusammenfügen",
    "tt_timed_only": "Nur Zeilen mit Zeit sind Sets",
    "tt_credits": "MC-Angaben entfernen",
    "tt_reset": "Zurücksetzen",
    "tt_remembered": "Deutung gemerkt für {name}",
    "tt_h_read": "Lesen als",
    "tt_h_line": "Eingefügte Zeile",
    "tt_line_role": "Wie Zeile {n} gelesen wird",
    "tt_kind_auto": "Auto: {kind}",
    "tt_kind_reset": "Automatisch",
    "tt_kind_set": "Set",
    "tt_kind_stage": "Bühnen-Überschrift",
    "tt_kind_day": "Tages-Überschrift",
    "tt_kind_ignore": "Ignorieren",
    "tt_kind_skip": "Nicht verstanden",
    "tt_kind_info": "Teil eines Sets",
    "tt_kind_header": "Kopfzeile",
    "tt_kind_joined": "Mit der Zeile darüber verbunden",
    "tt_label": "Text der Überschrift",
    "tt_show_all": "Alle {n} Zeilen zeigen",
    "tt_show_less": "Erste {n} Zeilen zeigen",
    "tt_dup": "doppelt – wird einmal importiert",
    "toast_tt": "Timetable importiert –",
    "files_text": "Timetables, die im HCLoader-Repository gepflegt und mit Updates ausgeliefert werden. Ein Import legt die Checkliste der jeweiligen Ausgabe an.",
    "files_empty_title": "Noch keine Timetables mitgeliefert",
    "files_empty": "Ausgeliefert wird nur, was nachweislich stimmt – diese Version bringt noch keine mit. Füge den Timetable stattdessen als Text ein.",
    "files_how_title": "Timetable beisteuern",
    "files_how": "Eine JSON-Datei pro Ausgabe mit den Sets (Artist, Bühne, Tag, Start, Ende) und einem Link zum offiziellen Timetable als Quelle. Einreichen als Issue oder Pull Request auf GitHub; das README neben den Dateien beschreibt das Format.",
    "files_meta": "Sets: {n} · Stand {date}",
    "files_source": "offizielle Quelle",
    "files_import": "Importieren",
    "files_broken": "Ungültige Datei: {error}",
    "files_unknown": "Serie hier unbekannt oder ausgeblendet",
    "est_title": "Fehlende Sets suchen – {name}",
    "est_text": "Sucht jedes angehakte Set ohne Treffer einzeln: <b>DJ + Festival + Jahr</b> als flache Suche über den Throttle. Es wird nichts geladen.",
    "est_requests": "Suchen",
    "est_left": "frei in dieser Stunde",
    "est_again": "Alle Sets wurden schon gesucht – jetzt werden die ohne Treffer erneut gesucht.",
    "est_offline": "Soeben gratis mit der Bibliothek abgeglichen: {n}.",
    "est_resume": "Setzt die unterbrochene Suche fort.",
    "est_wait": "Das Suchlimit dieser Stunde ist aufgebraucht – die erste Suche startet {t}.",
    "est_backoff": "Backoff aktiv bis {t} – vorher kann keine Suche starten.",
    "est_pace": "Höchstens {n} Suchen pro Stunde, gleichmässig verteilt (etwa alle {min} Min.). Unsichere Treffer warten auf deine Bestätigung. Ein Backoff, das Schliessen der App oder ein Fehler unterbricht die Suche nur – sie geht automatisch weiter.",
    "est_ok": "Suche starten",
    "est_ok_resume": "Suche fortsetzen",
    "toast_find_started": "Fehlende Sets von «{name}» werden gesucht – läuft im Hintergrund",
    "toast_find_done": "Suche beendet – {n} von {total} gefunden",
    "toast_find_cancelled": "Suche gestoppt – «Fehlende Sets suchen» setzt sie fort",
    "toast_offline": "Mit der Bibliothek abgeglichen: {n} – keine Suche nötig",
    "toast_confirmed": "«{name}» bestätigt",
    "toast_rejected": "Treffer von «{name}» verworfen",
    "toast_ignored": "«{name}» ignoriert",
    "toast_unignored": "«{name}» wird wieder gesammelt",
    "toast_row_added": "«{name}» hinzugefügt",
    "toast_row_added_hit": "«{name}» hinzugefügt – in der Bibliothek gefunden",
    "toast_row_saved": "«{name}» gespeichert",
    "toast_row_retag": "«{name}» gespeichert – die Datei wird neu getaggt",
    "toast_row_deleted": "Zeile «{name}» gelöscht",
    "q_none": "Nichts in die Warteschlange gestellt",
    "q_unconfirmed": "unbestätigt: {n}",
    "q_missing": "ohne Treffer: {n}",
    "q_other": "nicht ladbar: {n}",
    "q_retag": "neu getaggt: {n}",
    "export": "Playlist",
    "export_title": "Die geladenen Sets dieser Checkliste als M3U8-Playlist exportieren"
  },
  "tracks": {
    "nav": "Tracks",
    "open_title": "Welche Sets spielen einen Track? Tracklisten der Bibliothek durchsuchen",
    "title": "Tracks",
    "sub": "Welche Sets spielen diesen Track?",
    "back": "Zurück zur Bibliothek",
    "search": "Artist oder Titel, z.B. Dragonborn",
    "n_tracks": {
      "one": "{n} Track",
      "other": "{n} Tracks"
    },
    "n_sets": {
      "one": "{n} Set",
      "other": "{n} Sets"
    },
    "status": "{tracks} in {sets}",
    "status_last": "Eingelesen:",
    "scan": "Tracklisten einlesen",
    "scan_title": "Tracklisten aller Sets einlesen (offline: Kapitel, Beschreibungen, CUE-Dateien)",
    "rescan": "Alle neu einlesen",
    "rescan_title": "Tracklisten aller Sets nochmals einlesen",
    "scan_new": "Neue einlesen",
    "scan_new_title": "Nur neue oder seit dem letzten Durchgang geänderte Sets einlesen",
    "running": "Tracklisten werden eingelesen … {done} / {total}",
    "engine_like": "Einfache Suche: dieses SQLite hat keinen Volltextindex",
    "top_title": "Meistgespielte Tracks",
    "top_sub": "in den meisten Sets",
    "top_sets": {
      "one": "{n} Set",
      "other": "{n} Sets"
    },
    "top_find": "Sets mit diesem Track zeigen",
    "top_empty": "Noch kein Track kommt in mehr als einem Set vor.",
    "results": {
      "one": "{n} Set mit «{q}»",
      "other": "{n} Sets mit «{q}»"
    },
    "truncated": "die ersten {n} – Suche verfeinern",
    "more_hits": {
      "one": "+ {n} weiterer Treffer",
      "other": "+ {n} weitere Treffer"
    },
    "no_results_title": "Kein Set spielt «{q}»",
    "no_results_text": "Versuch es mit einem Teil von Artist oder Titel. Gefunden werden nur Sets mit Trackliste (Kapitel, Beschreibung, CUE-Datei).",
    "empty_title": "Noch keine Tracklisten",
    "empty_text": "HCLoader liest Tracklisten aus Kapiteln, Beschreibungen und CUE-Dateien deiner Sets – offline, ohne YouTube zu fragen.",
    "empty_none_title": "Keins deiner Sets hat eine Trackliste",
    "empty_none_text": "Tracklisten stammen aus Kapiteln, Beschreibungen mit Zeitstempeln und CUE-Dateien. Sets ohne lassen sich nicht durchsuchen.",
    "library_empty": "Lade zuerst ein paar Sets – ihre Tracklisten erscheinen dann hier.",
    "jump": "Ab {time} abspielen",
    "jump_external": "Im Standardplayer geöffnet – dort zu {time} springen",
    "no_time": "Kein Zeitstempel in der Trackliste",
    "tracklist": "Trackliste",
    "tracklist_title": "Ganze Trackliste dieses Sets zeigen",
    "panel_source": "Quelle: {source}",
    "source_chapters": "Kapitel",
    "source_description": "Beschreibung",
    "source_id3": "ID3-Kapitel",
    "source_cue": "CUE-Datei",
    "source_none": "keine",
    "panel_empty": "Dieses Set hat keine Trackliste",
    "panel_empty_hint": "Weder Kapitel noch eine Beschreibung mit Trackliste noch eine CUE-Datei gefunden.",
    "close": "Schliessen",
    "id_track": "Unveröffentlichter oder unbekannter Track (ID)",
    "play_set": "Set von Anfang an abspielen",
    "toast_done": "Tracklisten eingelesen: {sets}, {tracks}",
    "toast_cancelled": "Tracklisten einlesen abgebrochen",
    "source_recognised": "erkannt"
  },
  "pl": {
    "title": "Playlist exportieren",
    "export": "Exportieren",
    "overwrite": "Überschreiben",
    "exists": "In diesem Ordner gibt es schon eine Playlist mit diesem Namen. «Überschreiben» ersetzt sie.",
    "nothing": "Nichts zu exportieren – hier gibt es keine geladenen Sets.",
    "missing": "{n} Dateien fehlen – sie werden übersprungen",
    "name": "Dateiname",
    "folder": "Ordner",
    "browse": "Durchsuchen …",
    "paths": "Pfade in der Playlist",
    "relative": "Relativ",
    "absolute": "Absolut",
    "relative_help": "Relativ zur Playlist – funktioniert weiter, wenn du den ganzen Musikordner verschiebst. Dateien auf einem anderen Laufwerk werden mit vollem Pfad geschrieben.",
    "absolute_help": "Volle Pfade – die Playlist kann überall liegen, passt aber nicht mehr, wenn die Musik umzieht.",
    "sync": "Nach Downloads aktuell halten",
    "sync_help": "Wird nach jedem Download automatisch neu geschrieben.",
    "sync_off": "Vorgemerkt – wirkt, sobald «Gespeicherte Playlists nach Downloads aktualisieren» an ist (Einstellungen › Ablage).",
    "done": "Playlist gespeichert ({sets}): {path}",
    "skipped": "{n} fehlende übersprungen",
    "fallback": "{n} auf anderem Laufwerk mit vollem Pfad",
    "synced": "Playlists aktualisiert: {n}",
    "sync_failed": "Playlists nicht aktualisiert: {n} (siehe Protokoll)"
  },
  "djs": {
    "nav": "DJs",
    "open_title": "DJ-Seiten: alle Artists deiner Bibliothek, mit Aliassen und b2b-Sets",
    "title": "DJs",
    "sub": "Artists in deiner Bibliothek",
    "back_library": "Zurück zur Bibliothek",
    "back": "Alle DJs",
    "add": "DJ / Act hinzufügen",
    "search": "DJs oder Aliasse suchen",
    "sort": "Sortieren",
    "sort_sets": "Sets",
    "sort_recent": "Zuletzt",
    "sort_name": "Name",
    "hidden_chip": "Ausgeblendet: {n}",
    "n_festivals": "Festivals: {n}",
    "n_b2b": "b2b: {n}",
    "aka": "alias {names}",
    "unhide": "Wieder in der Liste zeigen",
    "none_title": "Kein DJ gefunden",
    "none_text": "Versuch es mit einem anderen Namen oder Alias.",
    "empty_title": "Noch keine DJs",
    "empty_text": "DJs werden offline aus den Titeln deiner geladenen Sets, aus Festival-Checklisten und aus Artist-Kanälen erkannt.",
    "b2b_title": "Zusammen gespielt (b2b) – das Set zählt für jeden Artist",
    "b2b_with": "b2b mit {names}",
    "aliases": "Aliasse",
    "no_aliases": "Keine Aliasse",
    "split_title": "«{alias}» abtrennen – als eigenen DJ zählen",
    "play_all": "Alle abspielen",
    "export": "M3U exportieren",
    "export_title": "Playlist exportieren: {name}",
    "watch": "Zur Watchlist",
    "discover": "In Entdecken suchen",
    "stat_sets": "Sets",
    "stat_hours": "Stunden",
    "stat_festivals": "Festivals",
    "stat_years": "Jahre",
    "stat_b2b": "b2b",
    "other_sets": "Weitere Sets · {year}",
    "tracks": "Am meisten gespielt in diesen Sets",
    "track_sets": "{n}×",
    "tracks_none": "Für diese Sets gibt es noch keine Tracklisten – Bibliothek › Tracks liest sie offline ein.",
    "play_all_external": "«Alle abspielen» braucht den eingebauten Player (Einstellungen › Wiedergabe).",
    "watch_exists": "Schon in der Watchlist: {name}",
    "watch_title": "{name} beobachten",
    "watch_ok": "Zur Watchlist hinzufügen",
    "watch_channel": "Neue Sets aus dem eigenen Kanal von {name} landen in deinem Eingang:",
    "watch_search": "Kein eigener Kanal bekannt – die Watchlist sucht regelmässig auf YouTube nach:",
    "watch_note": "Es wird nichts automatisch geladen. Du kannst die Quelle in der Watchlist jederzeit ändern oder entfernen.",
    "watch_added": "Zur Watchlist hinzugefügt: {name}",
    "split_q_title": "Alias abtrennen",
    "split_q": "Sets mit «{alias}» als eigenen DJ zählen statt für {name}?",
    "split_ok": "Abtrennen",
    "split_done": "«{alias}» ist wieder ein eigener DJ",
    "edit": "Name und Aliasse bearbeiten",
    "edit_title": "{name} bearbeiten",
    "add_title": "DJ oder Act hinzufügen",
    "f_name": "Name",
    "f_aliases": "Aliasse",
    "f_aliases_help": "Andere Schreibweisen und Kurznamen (z.B. «HH»). Sets mit einem Alias zählen für diesen DJ.",
    "f_act_help": "Optional. Ein Duo mit «&» im Namen (z.B. «D-Block & S-te-Fan») zählt dann als ein Act statt als b2b.",
    "f_alias_add": "+ Alias",
    "f_channel": "Eigener Kanal (optional)",
    "f_channel_help": "URL des YouTube- oder SoundCloud-Kanals – für «Zur Watchlist».",
    "saved": "Gespeichert",
    "merge": "Mit anderem DJ zusammenführen …",
    "merge_title": "{name} zusammenführen",
    "merge_text": "Alle Sets und Schreibweisen von {name} zählen dann für den gewählten DJ. Du kannst ihn später wieder abtrennen.",
    "merge_into": "Zusammenführen mit",
    "merge_ok": "Zusammenführen",
    "merge_none": "Es gibt keinen anderen DJ zum Zusammenführen.",
    "merged": "{name} zusammengeführt",
    "hide": "Kein DJ – ausblenden",
    "hidden_done": "Aus der DJ-Liste ausgeblendet",
    "unhidden_done": "Wieder in der DJ-Liste",
    "sub_n": {
      "one": "{n} DJ",
      "other": "{n} DJs"
    }
  },
  "stats": {
    "title": "Statistik",
    "sub": "Deine Bibliothek in Zahlen – offline, aus der Datenbank",
    "range": "Zeitraum",
    "p_all": "Gesamt",
    "p_12m": "12 Monate",
    "p_30d": "30 Tage",
    "p_year": "Dieses Jahr",
    "p_custom": "Eigener",
    "from": "Von",
    "to": "Bis",
    "n_sets": {
      "one": "{n} Set",
      "other": "{n} Sets"
    },
    "sets_word": {
      "one": "Set",
      "other": "Sets"
    },
    "k_sets": "Sets",
    "k_hours": "Spielzeit",
    "k_size": "Auf der Platte",
    "k_avg": "Set im Schnitt",
    "of_library": "von {n} in der Bibliothek",
    "since": "seit {d}",
    "days_nonstop": "{n} Tage nonstop",
    "last_dl": "letzter Download {d}",
    "avg_size": "{s} pro Set",
    "sizes_missing": {
      "one": "{n} Datei noch nicht gemessen",
      "other": "{n} Dateien noch nicht gemessen"
    },
    "measuring": "Dateigrössen werden gemessen … {done} / {total}",
    "h_months": "Downloads pro Monat",
    "h_years_dl": "Downloads pro Jahr",
    "best_month": "Bester: {m} ({n})",
    "h_genres": "Nach Genre",
    "h_sources": "Quellen",
    "h_festivals": "Top-Festivals",
    "editions": {
      "one": "{n} Ausgabe",
      "other": "{n} Ausgaben"
    },
    "festivals_other": "+ {n} Sets von {f} weiteren Festivals",
    "no_festivals": "Keine Festival-Sets in diesem Zeitraum – Einstellungen › Festivals & Serien ordnet sie zu.",
    "h_djs": "Top-DJs",
    "open_dj": "DJ-Seite von {name} öffnen",
    "no_djs": "Keine DJs in diesem Zeitraum erkannt.",
    "h_years": "Nach Jahr des Sets",
    "year_unknown": "{n} ohne bekanntes Jahr",
    "h_tracks": "Meistgespielte Tracks",
    "no_tracks": "Noch kein Track kommt in zwei Sets vor – Tracklisten stammen aus Kapiteln und Beschreibungen (Bibliothek › Tracks).",
    "h_watchlist": "Watchlist-Aktivität",
    "w_checks": "Prüfungen",
    "w_scheduled": "davon geplant",
    "w_found": "Gefunden",
    "w_inbox": "Im Eingang",
    "w_library": "In der Bibliothek",
    "w_source": "Quelle",
    "w_found_n": "{n} gefunden",
    "w_checks_n": "{n} Prüfungen",
    "w_last": "letzte Prüfung {t}",
    "w_none_range": "Keine Quelle hat in diesem Zeitraum etwas gefunden.",
    "w_no_sources": "Noch keine Watchlist-Quellen.",
    "none": "Nichts in diesem Zeitraum.",
    "range_empty": "In diesem Zeitraum wurde nichts geladen – wähle einen längeren.",
    "error": "Statistik nicht verfügbar",
    "empty_title": "Noch keine Sets",
    "empty_text": "Sobald die ersten Sets in der Bibliothek sind, siehst du hier, was du sammelst – Genres, Festivals, DJs, Stunden.",
    "empty_go": "Sets entdecken"
  },
  "reupload": {
    "tag": "Re-Upload?",
    "tag_title": "Vermutlich ein Re-Upload von «{title}» ({p}, {score} % Übereinstimmung) – klicken zum Entscheiden",
    "linked": "Gleicher Mix",
    "linked_title": "Als gleicher Mix wie «{title}» ({p}) verknüpft",
    "chip": "Re-Uploads ({n})",
    "chip_title": "Nur Sets zeigen, die als vermutlicher Re-Upload markiert sind",
    "menu_head": "Vermutlich Re-Upload von «{title}» · {score} %",
    "menu_head_linked": "Gleicher Mix wie «{title}»",
    "keep": "Beide behalten",
    "link": "Als gleichen Mix verknüpfen",
    "undo": "Entscheid rückgängig",
    "show_original": "Original zeigen",
    "delete_new": "Diese neuere Datei löschen",
    "toast_keep": "Beide behalten – die Markierung ist weg",
    "toast_link": "Als gleicher Mix verknüpft",
    "toast_open": "Entscheid rückgängig gemacht",
    "toast_found": "Vermutlich Re-Upload: «{title}» entspricht «{of}» – siehe Bibliothek",
    "dl_notice": "Neue Downloads, die vermutlich Re-Uploads von Sets sind, die du schon hast ({n}):",
    "review": "In der Bibliothek ansehen",
    "adopt": "Original fehlt – diese Kopie behalten",
    "toast_adopt": "Diese Kopie ersetzt jetzt das fehlende Original",
    "original_missing_head": "Die Originaldatei fehlt – diese Kopie ist die letzte und kann hier nicht gelöscht werden",
    "original_unknown_head": "Zielordner nicht erreichbar – das Original kann nicht geprüft werden"
  },
  "catchup": {
    "cancel": "Nachlauf im Hintergrund stoppen",
    "tip": "Ältere Einträge der Bibliothek werden offline im Hintergrund nachgeholt. Gestoppt geht es beim nächsten Start weiter.",
    "step": {
      "festivals": "Festivals zuordnen",
      "tracklists": "Tracklisten einlesen",
      "analysis": "Lautheit analysieren",
      "fingerprints": "Fingerabdrücke",
      "tempo": "BPM und Tonart messen"
    }
  },
  "care": {
    "nav": "Import & Prüfung",
    "open_title": "Vorhandene Sammlung importieren, Bibliothek prüfen und reparieren",
    "title": "Import & Prüfung",
    "sub": "Offline – deine Dateien bleiben, wo sie sind",
    "back": "Zurück zur Bibliothek",
    "tab_import": "Import",
    "tab_check": "Bibliothek prüfen",
    "import_h": "Vorhandene Sammlung importieren",
    "import_lead": "HCLoader liest einen Ordner mit Mixes, die du schon hast, ordnet sie deiner Bibliothek zu und merkt sie sich, damit sie nie erneut geladen werden.",
    "folder": "Ordner",
    "folder_ph": "z.B. D:\\Musik\\Alte Mixes",
    "opt_fp": "Dateien ohne ID über ihr Audio vergleichen",
    "opt_fp_help": "Findet dasselbe Set unter anderem Namen. Langsamer: einige Sekunden pro Datei.",
    "opt_fp_off": "Braucht ffmpeg – nicht vorhanden, Zuordnung nur über Tags und Namen.",
    "opt_move": "Dateien in den Musikordner verschieben",
    "opt_move_help": "Aus: Dateien bleiben, wo sie sind, und werden nur verknüpft. Ein: verschoben und benannt wie Downloads.",
    "scan": "Ordner einlesen",
    "safe_note": "Nichts geht übers Netz. Dateien werden nicht verändert.",
    "resume_text": "Das Einlesen von {path} wurde nach {n} von {total} Dateien angehalten.",
    "resume": "Fortsetzen",
    "discard": "Verwerfen",
    "pause": "Anhalten",
    "listing": "Suche Audiodateien …",
    "scanning": "Lese {done} von {total} Dateien …",
    "scan_hint": "Du kannst jederzeit anhalten – das Einlesen geht dort weiter, wo es stand.",
    "paused": "Einlesen angehalten – geht beim nächsten Mal weiter",
    "last": "Letzter Import {when}: {added} hinzugefügt, {relinked} neu verknüpft",
    "preview_h": "Vorschau",
    "filter": "Anzeigen",
    "search": "Dateien filtern …",
    "select_all": "Alle angezeigten wählen",
    "select_none": "Keine wählen",
    "truncated": "Gezeigt werden die ersten {n} von {total} Dateien.",
    "col_include": "Hinzufügen",
    "col_file": "Datei",
    "col_cat": "Ergebnis",
    "col_why": "Warum",
    "col_dur": "Länge",
    "col_size": "Grösse",
    "include": "{name} hinzufügen",
    "cat": {
      "all": "Alle",
      "new": "Neu",
      "match": "Gehört zur Bibliothek",
      "duplicate": "Duplikat",
      "unknown": "Unbekannt"
    },
    "conf": {
      "strong": "sicher",
      "medium": "wahrscheinlich"
    },
    "via": {
      "tag": "Gefunden über die ID in den Tags",
      "filename": "Gefunden über die ID im Dateinamen",
      "url": "Gefunden über den Link im Kommentar",
      "title": "Gefunden über Titel, Artist und Länge",
      "fingerprint": "Gefunden über den Audio-Fingerabdruck",
      "none": "Keine Zuordnung",
      "local": "Lokale Datei (keine Plattform)",
      "filename_weak": "Nur eine mögliche ID im Dateinamen (nicht bestätigt)"
    },
    "reason": {
      "new": "Noch nicht in der Bibliothek – wird hinzugefügt",
      "in_queue": "Wartet in der Download-Warteschlange – wird stattdessen hinzugefügt",
      "was_removed": "Dieses Set hast du früher entfernt – wieder hinzufügen?",
      "downloading": "Wird gerade heruntergeladen",
      "same_file": "Schon in der Bibliothek: {title}",
      "in_library": "Schon mit Datei in der Bibliothek: {title}",
      "file_missing": "Datei der Bibliothek fehlt – diese verknüpfen: {title}",
      "same_id_in_folder": "Gleiches Set wie {path}",
      "same_audio_in_folder": "Gleiches Audio wie {path}",
      "no_id": "Keine ID, keine Zuordnung – kann nicht hinzugefügt werden",
      "unreadable": "Keine lesbare Audiodatei",
      "local": "Keine Plattform-ID – wird als lokale Datei hinzugefügt",
      "local_match": "Gleiches Audio wie die lokale Datei {title} – wird hinzugefügt und damit verknüpft",
      "weak_id": "Der Name sieht wie eine YouTube-ID aus, aber nichts bestätigt sie – zum Hinzufügen trotzdem anhaken (keine Archivzeile)"
    },
    "empty_h": "Nichts da",
    "empty_filter": "Keine Datei passt zu diesem Filter.",
    "empty_text": "In diesem Ordner wurden keine Audiodateien gefunden.",
    "chosen": {
      "one": "{n} Datei gewählt",
      "other": "{n} Dateien gewählt"
    },
    "commit": {
      "one": "{n} Datei hinzufügen",
      "other": "{n} Dateien hinzufügen"
    },
    "commit_title": "Zur Bibliothek hinzufügen",
    "commit_text": {
      "one": "{n} Datei kommt in die Bibliothek und ins Download-Archiv. Die Datei wird nicht verändert.",
      "other": "{n} Dateien kommen in die Bibliothek und ins Download-Archiv. Die Dateien werden nicht verändert."
    },
    "commit_text_move": {
      "one": "{n} Datei kommt in die Bibliothek und wird in den Musikordner verschoben.",
      "other": "{n} Dateien kommen in die Bibliothek und werden in den Musikordner verschoben."
    },
    "committing": "Füge {done} von {total} hinzu …",
    "committed": {
      "one": "{n} Set ist jetzt in der Bibliothek ({failed} fehlgeschlagen)",
      "other": "{n} Sets sind jetzt in der Bibliothek ({failed} fehlgeschlagen)"
    },
    "more": "{n} weitere zeigen",
    "check_h": "Bibliothek prüfen",
    "check_lead": "Sucht fehlende Dateien, Dateien im Musikordner ohne Eintrag, kaputte Tags und Lücken im Download-Archiv.",
    "opt_tags": "Auch die Tags prüfen (liest jede Datei)",
    "check": "Bibliothek prüfen",
    "check_again": "Erneut prüfen",
    "check_safe": "Offline. Es wird nie eine Datei gelöscht.",
    "checked": "Geprüft {when}",
    "check_files": "Durchsuche den Musikordner …",
    "check_progress": "Prüfe {done} von {total} Einträgen …",
    "repairing": "Repariere {done} von {total} …",
    "found": {
      "one": "{n} Punkt zum Anschauen",
      "other": "{n} Punkte zum Anschauen"
    },
    "all_good": "Alles in Ordnung.",
    "root_down": "Der Musikordner {path} ist nicht erreichbar – Dateien dort wurden nicht geprüft.",
    "fix_safe": {
      "one": "{n} sicheren beheben",
      "other": "Alle {n} sicheren beheben"
    },
    "fix_safe_title": "Sichere Probleme beheben",
    "fix_safe_text": {
      "one": "{n} Reparatur läuft: gefundene Datei verknüpfen, neu taggen oder Archivzeile ergänzen. Nichts wird gelöscht.",
      "other": "{n} Reparaturen laufen: gefundene Dateien verknüpfen, neu taggen und Archivzeilen ergänzen. Nichts wird gelöscht."
    },
    "repaired": {
      "one": "{n} Problem behoben ({failed} fehlgeschlagen)",
      "other": "{n} Probleme behoben ({failed} fehlgeschlagen)"
    },
    "import_all": {
      "one": "{n} Datei importieren …",
      "other": "{n} Dateien importieren …"
    },
    "capped": "Gezeigt: {n} von {total}.",
    "found_at": "Gefunden unter {path}",
    "archive_status": "Im Archiv, aber der Eintrag ist «{status}» – er würde als schon geladen übersprungen",
    "archive_no_row": "Im Archiv, aber nicht in der Datenbank",
    "kind": {
      "missing": "Fehlende Dateien",
      "orphans": "Dateien ohne Eintrag",
      "tags": "Tag-Probleme",
      "archive_only": "Archivzeilen ohne Eintrag",
      "archive_missing": "Einträge ohne Archivzeile"
    },
    "kind_help": {
      "missing": "Der Eintrag zeigt auf eine Datei, die weg ist",
      "orphans": "Audio im Musikordner, das kein Eintrag kennt",
      "tags": "Tags unlesbar oder ohne Titel/ID",
      "archive_only": "Diese würden nie geladen",
      "archive_missing": "Diese könnten erneut geladen werden"
    },
    "problem": {
      "unreadable": "unlesbar",
      "no_tags": "keine Tags",
      "no_title": "kein Titel",
      "no_id": "ID-Tag fehlt",
      "wrong_id": "andere ID in den Tags"
    },
    "act": {
      "relink": "Gefundene Datei verknüpfen",
      "forget": "Eintrag entfernen",
      "retag": "Neu taggen",
      "archive_add": "Archivzeile ergänzen",
      "archive_remove": "Archivzeile entfernen",
      "import": "Importieren …"
    },
    "confirm": {
      "forget_title": "Eintrag entfernen?",
      "forget": "Der Eintrag verlässt die Bibliothek (keine Datei wird gelöscht). Er bleibt im Archiv und wird nicht erneut geladen.",
      "archive_remove_title": "Archivzeile entfernen?",
      "archive_remove": "Ohne die Zeile kann das Set wieder heruntergeladen werden.",
      "retag_title": "Fremde Datei neu taggen?",
      "retag_intro": "«{title}» hat keinen HCLoader-ID-Tag und stammt wohl nicht von HCLoader. Neu taggen ändert diese Datei:",
      "retag_tags": "Titel, Artist, Album-Artist, Album, Genre, Datum, Link und ID-Tags werden mit den Werten der Bibliothek überschrieben",
      "retag_cover": "Eingebettetes Cover, Kapitelmarken und die .cue-Datei werden ersetzt",
      "retag_move": "Die Datei wird umbenannt und an den Ort verschoben, den deine Ordnervorlage ergibt",
      "retag_keep": "Andere Tags (BPM, Tonart, Bewertung, ReplayGain, Songtext) bleiben. Nichts wird gelöscht.",
      "retag_ok": "Diese Datei neu taggen"
    },
    "foreign": "nicht von HCLoader – nur einzeln neu taggen",
    "fix_safe_rename": "Neu getaggt werden nur Dateien mit HCLoader-ID-Tag; sie können passend zur Ordnervorlage umbenannt oder verschoben werden."
  },
  "smart": {
    "title": "Intelligente Playlists",
    "sub": "Regeln statt Listen – sie aktualisieren sich selbst",
    "sub_n": {
      "one": "{n} intelligente Playlist",
      "other": "{n} intelligente Playlists"
    },
    "new": "Neue intelligente Playlist",
    "nav": "Playlists",
    "open_title": "Intelligente Playlists und Abgleich mit Handy oder USB-Laufwerk",
    "empty_title": "Noch keine intelligenten Playlists",
    "empty_text": "Kombiniere Genre, BPM, Tonart, DJ, Festival oder Gehört-Status – die Liste hält sich selbst aktuell.",
    "no_rules": "Alle Mixe",
    "no_rules_help": "Ohne Regeln enthält die Liste die ganze Bibliothek.",
    "or": "oder",
    "max_n": "max. {n}",
    "sort": {
      "newest": "Neueste zuerst",
      "oldest": "Älteste zuerst",
      "title": "Titel",
      "bpm": "BPM aufsteigend",
      "bpm_desc": "BPM absteigend",
      "duration": "Längste zuerst",
      "played": "Zuletzt gehört",
      "upload": "Upload-Datum"
    },
    "field": {
      "genre": "Genre",
      "series": "Festival/Serie",
      "dj": "DJ",
      "year": "Jahr",
      "uploaded": "Hochgeladen",
      "duration": "Länge",
      "bpm": "BPM",
      "key": "Tonart",
      "platform": "Plattform",
      "played": "Gehört",
      "added": "Hinzugefügt",
      "title": "Titel"
    },
    "op": {
      "in": "ist",
      "not_in": "ist nicht",
      "between": "zwischen",
      "within": "in den letzten",
      "not_within": "nicht in den letzten",
      "is": "ja",
      "is_not": "nein",
      "contains": "enthält",
      "not_contains": "enthält nicht",
      "compatible": "passt harmonisch zu"
    },
    "days": {
      "one": "{n} Tag",
      "other": "{n} Tagen"
    },
    "days_label": "Anzahl Tage",
    "days_unit": "Tage",
    "from": "von",
    "to": "bis",
    "dj_hint": "DJ-Namen, durch Kommas getrennt",
    "field_label": "Feld",
    "op_label": "Bedingung",
    "remove_rule": "Regel entfernen",
    "name": "Name",
    "match": "Mixe müssen erfüllen",
    "match_all": "alle Regeln",
    "match_any": "eine Regel",
    "add_rule": "Regel hinzufügen",
    "sort_label": "Reihenfolge",
    "max": "Höchstzahl",
    "max_none": "unbegrenzt",
    "edit_title": "«{name}» bearbeiten",
    "new_title": "Neue intelligente Playlist",
    "saved": "«{name}» gespeichert",
    "delete": "Intelligente Playlist löschen",
    "delete_title": "Intelligente Playlist löschen?",
    "delete_text": "«{name}» wird entfernt. Die Mixe selbst bleiben in der Bibliothek.",
    "deleted": "«{name}» gelöscht",
    "export_title": "«{name}» als M3U exportieren"
  },
  "sync": {
    "title": "Abgleich mit Handy oder USB-Laufwerk",
    "button": "Abgleichen",
    "button_long": "Auf Gerät abgleichen",
    "from_library_title": "Die aktuelle Ansicht (oder Playlists) auf ein Handy oder USB-Laufwerk kopieren",
    "src_view": "Aktuelle Bibliotheksansicht",
    "n_files": {
      "one": "{n} Datei",
      "other": "{n} Dateien"
    },
    "group_preset": "Aus der Bibliothek",
    "group_smart": "Intelligente Playlists",
    "group_saved": "Playlists",
    "group_genre": "Genres",
    "target": "Zielordner oder Laufwerk",
    "target_hint": "z. B. E:\\Musik",
    "sources": "Was kopieren",
    "limit": "Grössenlimit",
    "limit_none": "kein Limit",
    "strategy": "Wenn nicht alles passt, bevorzugen",
    "strategy_newest": "Neueste",
    "strategy_newest_title": "Zuletzt geladene Mixe zuerst",
    "strategy_random": "Zufällig",
    "strategy_random_title": "Eine zufällige Auswahl, die gleich bleibt, bis sich die Quellen ändern",
    "strategy_played": "Zuletzt gehört",
    "strategy_played_title": "Zuletzt gehörte Mixe zuerst (HCLoader kennt keine Bewertungen)",
    "remove": "Abgewählte Dateien entfernen",
    "remove_help": "Nur Dateien, die HCLoader selbst dorthin kopiert hat (Liste auf dem Ziel). Deine übrigen Dateien bleiben unberührt. Fragt vorher nach.",
    "m3u": "M3U-Playlist schreiben",
    "m3u_help": "Eine Playlist mit relativen Pfaden neben den Dateien auf dem Ziel.",
    "will_copy": "Zu kopieren",
    "already": "Schon vorhanden",
    "will_delete": "Zu entfernen",
    "left_out": "Weggelassen (Limit)",
    "free": "{size} frei",
    "limit_is": "Limit {size}",
    "too_large": "{n} Dateien sind grösser als 4 GB und passen nicht auf FAT32.",
    "kept": "{n} auf dem Ziel veränderte Dateien bleiben erhalten.",
    "need_target": "Zielordner oder Laufwerk wählen.",
    "need_source": "Mindestens eine Playlist oder ein Genre wählen.",
    "close": "Schliessen",
    "start": "Abgleichen",
    "start_delete": "Abgleichen und {n} entfernen",
    "confirm_delete": "{n} Dateien ({size}), die HCLoader früher kopiert hat, werden vom Ziel entfernt. Zum Bestätigen nochmals klicken.",
    "nothing": "Alles ist schon aktuell.",
    "running": "{done} / {total} kopiert · {size} von {all}",
    "stop": "Abbrechen",
    "done_errors": "Abgleich mit {failed} Fehlern beendet – siehe Log.",
    "toast_done": "Abgleich fertig: {copied} kopiert, {skipped} schon vorhanden, {deleted} entfernt",
    "toast_cancelled": "Abgleich abgebrochen: {copied} kopiert, {skipped} schon vorhanden, {deleted} entfernt",
    "space_note": "Platz, den das Entfernen frei macht, wird nicht mitgezählt – danach nochmals abgleichen, um ihn zu füllen.",
    "checking": "Ziel wird geprüft …"
  },
  "dj": {
    "title": "Export für DJ-Software",
    "button": "DJ-Export",
    "button_title": "Für rekordbox oder Serato, als M3U8 oder CSV exportieren",
    "library": "Ganze Bibliothek",
    "format": "Format",
    "fmt_rekordbox": "rekordbox",
    "fmt_serato": "Serato",
    "fmt_m3u8": "M3U8",
    "fmt_csv": "CSV",
    "fmt_rekordbox_help": "Eine XML-Datei mit allen Tracks und Playlists, BPM, Tonart und Cue-Punkten aus den Tracklisten. Du liest sie in rekordbox ein – deine rekordbox-Bibliothek bleibt unberührt.",
    "fmt_serato_help": "Eine Crate pro Playlist unter «HCLoader». Wähle den Ordner Subcrates in _Serato_ – die Serato-Datenbank selbst wird nie verändert.",
    "fmt_m3u8_help": "Eine Playlist-Datei pro Quelle – funktioniert mit fast jedem Player und jeder DJ-Software.",
    "fmt_csv_help": "Eine Tabelle mit allen Tracks, BPM, Tonart und Pfaden – für Tabellenkalkulationen.",
    "sources": "Was exportieren",
    "group_preset": "Aktuelle Auswahl",
    "group_library": "Bibliothek",
    "group_smart": "Intelligente Playlists",
    "group_saved": "Gespeicherte Playlists",
    "group_genre": "Genres",
    "group_festival": "Festivals & Serien",
    "folder": "Ordner",
    "file_name": "Dateiname",
    "name_ph": "Standardname",
    "memory_cues": "Memory-Cues aus Tracklisten",
    "memory_cues_help": "Jeder Trackbeginn mit Zeit wird ein Memory-Cue.",
    "hot_cues": "Die ersten acht auch als Hot Cues A–H",
    "beat_grid": "Beatgrid aus BPM",
    "beat_grid_help": "Beginnt bei 0:00 – nur sinnvoll für Sets mit gleichbleibendem Tempo. Aus: rekordbox analysiert das Grid selbst.",
    "delimiter": "Trennzeichen",
    "delim_comma": "Komma",
    "delim_semicolon": "Semikolon (Excel)",
    "serato_note": "Serato führt Crates pro Laufwerk: Sets auf einem anderen Laufwerk als dieser Ordner werden weggelassen. Serato neu starten, damit neue Crates erscheinen.",
    "need_source": "Mindestens eine Quelle wählen.",
    "checking": "Prüfe …",
    "sum_tracks": {
      "one": "{n} Track",
      "other": "{n} Tracks"
    },
    "sum_playlists": {
      "one": "{n} Playlist",
      "other": "{n} Playlists"
    },
    "sum_cues": "mit Cue-Punkten: {n}",
    "sum_bpm": "mit BPM: {n}",
    "sum_key": "mit Tonart: {n}",
    "missing": "Datei fehlt: {n}",
    "unsupported": "Format nicht unterstützt: {n}",
    "other_drive": "auf anderem Laufwerk, weggelassen: {n}",
    "files": "Dateien: {n}",
    "exists": {
      "one": "{n} Datei gibt es schon, sie wird ersetzt:",
      "other": "{n} Dateien gibt es schon, sie werden ersetzt:"
    },
    "export": "Exportieren",
    "overwrite": "Ersetzen",
    "close": "Schliessen",
    "done": "{tracks} in {playlists} nach {folder} exportiert.",
    "howto_rekordbox": "In rekordbox: Einstellungen › Ansicht › Layout › «rekordbox xml» einschalten, dann Einstellungen › Erweitert › Datenbank › rekordbox xml › diese Datei wählen. Die Playlists erscheinen unter «rekordbox xml».",
    "howto_serato": "Serato DJ neu starten – die Crates erscheinen unter «HCLoader».",
    "howto_m3u8": "Die Dateien im Player oder in der DJ-Software öffnen oder hineinziehen.",
    "howto_csv": "Die Datei in einer Tabellenkalkulation öffnen.",
    "not_serato": "Das ist nicht der Subcrates-Ordner von Serato: Serato sieht diese Crates erst, wenn sie nach _Serato_\\Subcrates kopiert werden."
  },
  "cp": {
    "title": "Befehlspalette",
    "placeholder": "Ansichten, Einstellungen, Aktionen, Mixe suchen …",
    "results": "Treffer",
    "help": "↑↓ wählen · Enter ausführen · Esc schliessen",
    "none": "Nichts gefunden.",
    "count": {
      "one": "{n} Treffer",
      "other": "{n} Treffer"
    },
    "g": {
      "recent": "Zuletzt",
      "action": "Aktionen",
      "view": "Ansichten",
      "setting": "Einstellungen",
      "playlist": "Playlists",
      "dj": "DJs",
      "festival": "Festivals",
      "mix": "Mixe",
      "smart": "Intelligente Playlist"
    },
    "a": {
      "queue_start": "Download-Warteschlange starten",
      "queue_pause": "Download-Warteschlange pausieren",
      "watchlist": "Watchlist jetzt prüfen",
      "loudness": "Lautheit & Wellenform analysieren",
      "tempo": "BPM & Tonart analysieren",
      "fingerprint": "Re-Uploads finden (Fingerabdrücke)",
      "tracklists": "Tracklisten einlesen",
      "festivals": "Festivals zuordnen",
      "dj_export": "Export für DJ-Software",
      "sync": "Mit Handy oder USB-Laufwerk abgleichen",
      "import": "Bestehende Sammlung importieren",
      "check": "Bibliothek prüfen",
      "backup": "Datenbank sichern",
      "update": "Nach App-Update suchen",
      "setup": "Einrichtungsassistent öffnen",
      "shortcuts": "Tastenkürzel"
    },
    "k": {
      "queue": "downloads warteschlange starten fortsetzen pause",
      "watchlist": "watchlist quellen prüfen neue sets",
      "analysis": "analyse durchlauf bibliothek scannen",
      "dj_export": "rekordbox serato crate xml m3u csv dj export",
      "sync": "abgleich handy usb stick kopieren gerät",
      "import": "import sammlung ordner pflege",
      "backup": "backup sicherung datenbank",
      "update": "update version aktualisieren",
      "setup": "einrichtung assistent erster start willkommen",
      "shortcuts": "tasten tastatur kürzel hotkeys hilfe"
    },
    "started": "Gestartet: {what}",
    "already_running": "Läuft bereits: {what}",
    "queue_started": "Download-Warteschlange gestartet",
    "queue_paused": "Download-Warteschlange pausiert",
    "backup_done": "Sicherung gespeichert: {path}",
    "dj_export_hint": "DJ-Export",
    "sc": {
      "palette": "Befehlspalette öffnen (auch in Eingabefeldern)",
      "views": "Ansicht wechseln (Entdecken … Einstellungen)",
      "save": "Einstellungen speichern",
      "search": "Suchfeld fokussieren (Entdecken)",
      "space": "Leertaste",
      "play": "Abspielen oder pausieren im Mini-Player",
      "seek": "10 s zurück oder vor",
      "close": "Dialoge und Menüs schliessen"
    }
  },
  "setup": {
    "title": "Einrichtungsassistent",
    "step_of": "Schritt {n} von {total}",
    "step_language": "Sprache",
    "step_tools": "Werkzeuge",
    "step_folder": "Musikordner",
    "step_pace": "YouTube-Tempo",
    "step_interests": "Interessen",
    "step_watchlist": "Watchlist-Vorschläge",
    "step_analysis": "Analyse",
    "welcome": "Willkommen bei HCLoader! Ein paar Fragen, dann kann es losgehen. Du kannst jederzeit überspringen und alles später in den Einstellungen ändern.",
    "language_note": "Der Assistent wechselt sofort, der Rest der App nach dem Abschluss.",
    "tools_lead": "HCLoader braucht zwei Hilfsprogramme. Hier wird nichts heruntergeladen.",
    "deno_what": "Löst die JavaScript-Aufgaben von YouTube – nötig für YouTube-Downloads.",
    "ffmpeg_what": "Wandelt in MP3 um und misst Lautheit, BPM und Tonart.",
    "tool_ok": "gefunden",
    "tool_missing": "fehlt",
    "tools_ok": "Alles bereit.",
    "fix_portable": "Das Portable-ZIP neu herunterladen und über diesen Ordner entpacken – es enthält beide Programme.",
    "fix_installed": "Das HCLoader-Setup erneut ausführen (Reparatur) – es installiert beide Programme.",
    "fix_venv": "scripts\\fetch_binaries.ps1 in PowerShell ausführen, dann erneut prüfen.",
    "recheck": "Erneut prüfen",
    "folder_lead": "Wohin sollen deine Mixe? HCLoader sortiert sie dort in Genre- und Künstlerordner.",
    "import": "Ich habe schon Mixe auf diesem Computer",
    "import_help": "Nach dem Assistenten öffnet sich der Import: Er liest deinen Ordner einmal offline ein und ändert nichts ohne Rückfrage.",
    "pace_lead": "HCLoader schont YouTube: eine Anfrage nach der anderen, Pausen, Tageslimits und eine lange Pause nach einer Sperre. Du kannst etwas mehr erlauben:",
    "pace_note": "«Ohne Rücksicht» gibt es nur unter Einstellungen › Drosselung – YouTube kann deine IP-Adresse sperren.",
    "interests_lead": "Was hörst du? Das wählt nur die Watchlist-Vorschläge aus.",
    "genres": "Genres",
    "festivals": "Festivals",
    "watchlist_lead": "Watchlist-Quellen werden auf neue Sets geprüft. Jetzt wird nichts gesucht – die erste Prüfung läuft später im schonenden Tempo.",
    "watchlist_title": "Vorschläge",
    "watchlist_none": "Keine Vorschläge – im vorherigen Schritt Genres oder Festivals wählen oder Quellen später in der Watchlist hinzufügen.",
    "watchlist_note": "Neue Sets landen im Eingang; nichts wird automatisch heruntergeladen.",
    "analysis_lead": "Nach jedem Download kann HCLoader die Datei offline analysieren (niedrige Priorität, eine Datei nach der anderen):",
    "an_loudness": "Lautheit & Wellenform",
    "an_loudness_help": "Gleichmässige Lautstärke im Player und eine Wellenform als Zeitleiste.",
    "an_tempo": "BPM & Tonart",
    "an_tempo_help": "Für Filter, intelligente Playlists und den DJ-Export.",
    "an_fingerprint": "Audio-Fingerabdruck",
    "an_fingerprint_help": "Erkennt Re-Uploads von Sets, die du schon hast.",
    "analysis_note": "Diese Durchläufe kannst du später in den Einstellungen für die ganze Bibliothek starten.",
    "back": "Zurück",
    "next": "Weiter",
    "finish": "Fertig",
    "skip": "Assistent überspringen",
    "skipped": "Einrichtungsassistent übersprungen – du findest ihn jederzeit unter Einstellungen › Allgemein.",
    "done": "Alles bereit – viel Spass!",
    "done_sources": {
      "one": "Alles bereit – {n} Watchlist-Quelle hinzugefügt.",
      "other": "Alles bereit – {n} Watchlist-Quellen hinzugefügt."
    },
    "hint_title": "Neu: Einrichtungsassistent",
    "hint_text": "Werkzeuge, Ordner, YouTube-Tempo und Analyse in wenigen Schritten prüfen.",
    "hint_open": "Öffnen",
    "hint_later": "Nicht jetzt"
  },
  "rc": {
    "title": "Tracks erkennen",
    "open": "Tracks erkennen",
    "open_title": "Die in diesem Mix gespielten Tracks finden – offline gegen deine eigenen Tracks, optional mit einem Erkennungsdienst",
    "eta_s": "~{n} s",
    "eta_min": "~{n} Min.",
    "step_index": "Index deiner Tracks wird aktualisiert … {done} / {total}",
    "step_scan": "Mix wird durchsucht … {done} / {total}",
    "step_service": "Erkennungsdienst wird gefragt … {done} / {total}",
    "queued": "Wartet – eine andere Analyse läuft",
    "starting": "Startet …",
    "left": "noch {time}",
    "pause": "Pausieren",
    "service_btn": "Dienst für Lücken (noch {n})",
    "service_title": "Kurze Ausschnitte der Lücken an den Erkennungsdienst senden – für diesen Mix höchstens noch {n}",
    "none": "Noch nicht durchsucht. {n} eigene Tracks im Index – dauert etwa {time}.",
    "none_empty": "Noch nicht durchsucht. Der Index deiner eigenen Tracks ist noch leer – er wird zuerst aufgebaut.",
    "run": "Erkennen",
    "with_service": "Mit Dienst",
    "with_service_title": "Offline-Durchlauf, danach der Erkennungsdienst für die Lücken – etwa {time}",
    "paused": "Pausiert bei {done} von {total} – macht dort weiter.",
    "resume": "Fortsetzen",
    "done": "{n} Vorschläge · {open} offen",
    "done_none": "Durchsucht – kein Track erkannt.",
    "written": "geschrieben",
    "rerun": "Neu durchsuchen",
    "rerun_title": "Den ganzen Mix nochmals durchsuchen – deine Änderungen und Entscheide bleiben",
    "conf_tracklist": "Aus der vorhandenen Trackliste – kein Audio-Treffer",
    "conf_title": "Sicherheit {n} %",
    "artist": "Artist",
    "artist_at": "Artist ({time})",
    "title_ph": "Titel",
    "title_at": "Titel ({time})",
    "src_own": "eigener Track",
    "src_service": "Dienst",
    "src_tracklist": "Trackliste",
    "src_manual": "von Hand",
    "in_tracklist": "Auch in der vorhandenen Trackliste",
    "edited": "Von dir bearbeitet",
    "accept_at": "{time} übernehmen",
    "reject_at": "{time} verwerfen",
    "gap": "{time} – nicht erkannt",
    "add": "Track hinzufügen",
    "add_at": "Track bei {time} hinzufügen",
    "empty_title": "Noch keine Vorschläge",
    "empty_text": "Starte die Suche – du kannst den Dialog inzwischen schliessen, der Job läuft im Hintergrund.",
    "nothing_title": "Nichts erkannt",
    "nothing_text": "Keiner deiner eigenen Tracks wurde in diesem Mix gefunden. Füge Tracks von Hand hinzu oder frag den Erkennungsdienst nach den Lücken.",
    "existing": "Vorhandene Trackliste: {n} Tracks ({source})",
    "write_all": "Alle übernehmen und schreiben ({n})",
    "write": "Trackliste schreiben ({n})",
    "write_title": "Schreibt nur die übernommenen Tracks als CUE-Datei, ID3-Kapitel (MP3) und als Trackliste dieses Mixes",
    "discard": "Vorschläge verwerfen",
    "discard_q": "Alle Vorschläge verwerfen?",
    "discard_text": "Die Vorschläge, deine Änderungen und der Suchstand dieses Mixes werden vergessen. Eine von HCLoader geschriebene CUE-Datei und Kapitel werden durch die früheren ersetzt.",
    "start": "Start (m:ss)",
    "end": "Ende (m:ss)",
    "bad_time": "Zeiten als m:ss oder h:mm:ss eingeben, das Ende nach dem Start.",
    "written_toast": "Trackliste geschrieben ({n} Tracks).",
    "paused_toast": "Pausiert – macht dort weiter, wo es aufgehört hat.",
    "write_all_title": "Auch alle offenen Vorschläge übernehmen und alles schreiben – vorher prüfen",
    "replace_q": "Vorhandene Trackliste ersetzen?",
    "replace_text": "Das Schreiben ersetzt Daten, die nicht von HCLoader stammen:",
    "replace_cue": "die CUE-Datei neben dem Mix",
    "replace_chapters": "{n} ID3-Kapitel in der MP3",
    "replace_tracklist": "die Trackliste mit {n} Tracks ({source})",
    "replace_undo": "Eine Kopie bleibt erhalten: «Vorschläge verwerfen» stellt alles wieder her.",
    "replace_ok": "Ersetzen",
    "restored_toast": "Die frühere CUE-Datei und die Kapitel sind wieder da.",
    "running_title": "Wird durchsucht …",
    "running_text": "Die Vorschläge erscheinen hier, sobald die Suche fertig ist. Du kannst den Dialog inzwischen schliessen.",
    "index_first": "Zuerst kommen {n} neue Tracks in den Index (~{time})."
  }
});
