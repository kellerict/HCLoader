/* HCLoader UI texts – Dutch (Netherlands).
   Guide: docs/TRANSLATING.md. Both arguments must stay strict JSON
   (double quotes, no comments, no trailing commas) – tests parse them with Python.
*/
HC.i18n.register({"code": "nl", "name": "Nederlands", "dir": "ltr", "intl": "nl-NL"}, {
  "app": {
    "title": "HCLoader",
    "tagline": "HARD MUSIC ARCHIVE",
    "mock": "DEMOMODUS"
  },
  "nav": {
    "discover": "Ontdekken",
    "inbox": "Inbox",
    "watchlist": "Volglijst",
    "downloads": "Downloads",
    "library": "Bibliotheek",
    "log": "Logboek",
    "settings": "Instellingen",
    "stats": "Statistieken"
  },
  "common": {
    "ok": "OK",
    "cancel": "Annuleren",
    "save": "Opslaan",
    "delete": "Verwijderen",
    "edit": "Bewerken",
    "remove": "Verwijderen",
    "reset": "Herstellen",
    "on": "aan",
    "off": "uit",
    "current": "huidig",
    "loading": "laden …",
    "add_chip": "+ toevoegen",
    "empty": "“leeg”",
    "empty_list": "“geen”",
    "undo": "Ongedaan maken"
  },
  "fmt": {
    "today": "vandaag",
    "yesterday": "gisteren",
    "never": "nooit",
    "no_date": "Datum onbekend",
    "just_now": "zojuist",
    "today_at": "vandaag {t}",
    "tomorrow_at": "morgen {t}",
    "yesterday_at": "gisteren {t}",
    "views": {
      "one": "{v} weergave",
      "other": "{v} weergaven"
    }
  },
  "unit": {
    "s": "s",
    "h": "u",
    "minutes": "minuten",
    "mbs": "MB/s",
    "bpm": "BPM",
    "chars": "tekens",
    "results": "resultaten",
    "entries": "items",
    "clock": "uur",
    "req_h": "verz./u",
    "lufs": "LUFS",
    "db": "dB",
    "pct": "%"
  },
  "range": {
    "ge_sleep": "≥ minimum",
    "ge_initial": "≥ beginwaarde"
  },
  "status": {
    "new": "Nieuw",
    "inbox": "In inbox",
    "queued": "In wachtrij",
    "downloading": "Downloaden",
    "done": "Gedownload",
    "ignored": "Genegeerd",
    "failed": "Fout"
  },
  "period": {
    "all": "Alles",
    "7d": "Laatste 7 dagen",
    "30d": "Laatste 30 dagen",
    "1y": "Laatste 12 maanden",
    "year": "Specifiek jaar",
    "custom": "Aangepast"
  },
  "source_type": {
    "channel": "Kanaal",
    "playlist": "Afspeellijst",
    "search": "Zoekopdracht"
  },
  "platform": {
    "youtube": "YouTube",
    "soundcloud": "SoundCloud",
    "label": "Platform",
    "sc_off": "SoundCloud staat uit – zet het aan onder Instellingen › SoundCloud.",
    "mixcloud": "Mixcloud",
    "hearthis": "hearthis.at",
    "p_off": "{p} staat uit – zet het aan onder Instellingen › Meer bronnen.",
    "all": "Alle",
    "local": "Lokaal bestand",
    "local_short": "Lokaal"
  },
  "genre": {
    "change": "Genre wijzigen",
    "manual": "Genre handmatig ingesteld",
    "change_manual": "Genre wijzigen (handmatig ingesteld)"
  },
  "run_kind": {
    "watchlist": "Volglijst",
    "headless": "Taakplanner",
    "manual": "Handmatig"
  },
  "phase": {
    "waiting": "Wachten",
    "sleep": "Pauze tot de volgende download",
    "download": "Downloaden",
    "convert": "Converteren",
    "tag": "Taggen",
    "failed": "Mislukt"
  },
  "po_mode": {
    "off": "Uit",
    "script": "Script",
    "http": "HTTP"
  },
  "po_mode_long": {
    "off": "Uit",
    "script": "Script (Deno)",
    "http": "HTTP-server (lokaal)"
  },
  "statusbar": {
    "ok": "OK",
    "missing": "ontbreekt",
    "po": "PO-Token",
    "po_active": "actief ({mode})",
    "po_inactive": "inactief",
    "po_error": "Fout",
    "backoff": "Backoff",
    "backoff_none": "geen",
    "backoff_until": "tot {t} · nog {rest}",
    "queue": "Wachtrij",
    "queue_empty": "leeg",
    "queue_active": "actief",
    "queue_paused": "gepauzeerd",
    "today": "Vandaag",
    "next": "Volgende controle",
    "next_off": "uit",
    "backoff_until_short": "tot {t}",
    "sc_backoff": "Backoff tot {t}",
    "sc_today": "{n} / {max}",
    "yt_tip": "YouTube · vandaag gedownload {day}/{day_max} · {s}/{s_max} zoekopdrachten dit uur",
    "sc_tip": "SoundCloud · vandaag gedownload {day}/{day_max} · {s}/{s_max} zoekopdrachten dit uur",
    "backoff_tip": "{p}: backoff tot {t} (nog {rest})",
    "p_tip": "{p} · vandaag gedownload {day}/{day_max} · {s}/{s_max} zoekopdrachten dit uur",
    "system": "Systeem",
    "system_title": "Systeemstatus",
    "details_tip": "{n}/{max} detailopvragingen dit uur"
  },
  "schedule": {
    "due": "aan de beurt",
    "kind_app": "App",
    "kind_task": "Taak",
    "tip_app": "Volgende volglijstcontrole in de app: {t} (zolang HCLoader draait).",
    "tip_task": "Volgende volglijstcontrole via de Windows-taakplanner: {t}.",
    "tip_any": "Volgende volglijstcontrole: {t}.",
    "tip_off": "Geen automatische controle – niet in de app en niet via de Windows-taakplanner.",
    "tip_backoff": "Geen controles zolang de backoff actief is."
  },
  "card": {
    "source": "Gevonden via volglijstbron “{name}”",
    "select": "Alleen abonnees (Select)",
    "open": "Openen op {p}",
    "ignore": "Negeren",
    "unignore": "Niet meer negeren",
    "more": "Meer acties",
    "download": "Downloaden",
    "watch": "Kanaal aan volglijst toevoegen",
    "block": "Kanaal blokkeren",
    "set_genre": "Genre instellen",
    "date_approx": "Geschatte datum – de zoekfunctie van YouTube geeft alleen “X jaar geleden”",
    "date_unknown": "Geen uploaddatum beschikbaar",
    "duplicate": "Waarschijnlijk al gedownload ({p})",
    "duplicate_title": "Zeer vergelijkbare titel en dezelfde duur als “{title}” van {p} – daar al gedownload of in de wachtrij. Je kunt het toch downloaden.",
    "preview": "Alleen preview (Go+) – kan niet worden gedownload",
    "preview_title": "SoundCloud levert voor deze track alleen een preview van 30 seconden (Go+). Hij kan niet worden gedownload.",
    "select_title": "Deze Mixcloud-upload is alleen beschikbaar voor abonnees van de maker (Mixcloud Select). Hij kan niet worden gedownload.",
    "duration_unknown": "Duur onbekend",
    "duration_unknown_title": "De zoekopdracht gaf voor deze video geen lengte terug. Controleer die vóór het downloaden – de volglijst downloadt zo’n resultaat nooit automatisch."
  },
  "discover": {
    "placeholder": "Zoek naar mix, liveset, dj, evenement …",
    "search": "Zoeken",
    "searching_btn": "Zoeken …",
    "searching": "Zoeken – lichte zoekopdracht, spaarzaam voor YouTube …",
    "sort": "Sorteren",
    "sort_rel": "Relevantie",
    "sort_date": "Nieuwste eerst",
    "sort_dur": "Langste eerst",
    "sort_views": "Meeste weergaven",
    "quota": "Zoekopdrachten dit uur: {n} / {max}",
    "quota_sc": "SoundCloud-zoekopdrachten dit uur: {n} / {max}",
    "placeholder_sc": "Zoek op SoundCloud: mix, set, dj, podcast …",
    "platform_title": "Waar zoeken",
    "searching_sc": "Zoeken – lichte zoekopdracht, spaarzaam voor SoundCloud …",
    "ready_text_sc": "Voer een zoekterm in en druk op Enter om op SoundCloud te zoeken.",
    "previews": "{n} alleen preview (Go+)",
    "previews_title": "Go+-previews kunnen nooit worden gedownload. Zichtbaar als “Gedownload en genegeerd verbergen” uit staat.",
    "filters": "Filters",
    "toggle_filters": "Filterpaneel tonen/verbergen",
    "f_duration": "Duur (minuten)",
    "f_min": "Minimum",
    "f_max": "Maximum (leeg = geen limiet)",
    "f_max_ph": "max",
    "f_period": "Uploadperiode",
    "f_year": "Jaar",
    "f_year_prev": "Een jaar terug",
    "f_year_next": "Een jaar vooruit",
    "f_from": "Van",
    "f_to": "Tot",
    "f_hint_year": "De zoekfunctie van YouTube geeft alleen een geschatte datum (“13 jaar geleden”). Daarom geldt ±1 jaar – en ook elke mix met “{year}” in de titel.",
    "f_hint_custom": "De zoekfunctie van YouTube geeft alleen een geschatte datum. Bij geschatte datums geldt aan beide kanten een marge van ±1 jaar.",
    "chip_title": "Klik: genre tonen/verbergen · Dubbelklik: alleen dit genre (de termen worden aan de zoekopdracht toegevoegd)",
    "scope": "Zoekopdracht uitgebreid met",
    "scope_title": "De volgende zoekopdracht voegt deze termen toe aan je zoektekst.",
    "searched": "Gezocht met",
    "stale": "Filters gewijzigd sinds",
    "re_search": "Opnieuw zoeken",
    "re_search_title": "De resultaten komen van de laatste zoekopdracht. Zoek opnieuw zodat genre en jaar in de zoekterm worden opgenomen (telt als één zoekopdracht).",
    "need_query": "Voer eerst een zoekterm in.",
    "f_inc": "Verplichte trefwoorden",
    "f_exc": "Uitgesloten trefwoorden",
    "f_show": "Weergave",
    "f_hide": "Gedownload en genegeerd verbergen",
    "f_blacklist": "Kanaalzwarte lijst toepassen",
    "selected": "{n} geselecteerd",
    "select_all": "Alles selecteren",
    "download_sel": "Selectie downloaden",
    "ready_title": "Klaar",
    "ready_text": "Voer een zoekterm in en druk op Enter.",
    "none_title": "Niets gevonden",
    "none_text": "Versoepel de filters of probeer andere zoektermen.",
    "none_year": "Geen resultaat uit {year}. Zoek opnieuw zodat het jaar in de zoekterm wordt opgenomen – of wijzig het jaar.",
    "quota_p": "{p}-zoekopdrachten dit uur: {n} / {max}",
    "placeholder_p": "Zoek op {p}: mix, set, dj, podcast …",
    "searching_p": "Zoeken – lichte zoekopdracht, spaarzaam voor {p} …",
    "ready_text_p": "Voer een zoekterm in en druk op Enter om op {p} te zoeken.",
    "previews_mc": "{n} alleen voor abonnees (Select)",
    "previews_mc_title": "Mixcloud Select-uploads zijn alleen voor betalende abonnees en kunnen nooit worden gedownload. Zichtbaar als ‘Gedownloade & genegeerde verbergen’ uit staat.",
    "placeholder_all": "Alle platforms doorzoeken: mix, liveset, dj, event …",
    "searching_all": "Zoeken op {p} ({i} van {n}) – het ene platform na het andere …",
    "ready_text_all": "Typ een zoekterm en druk op Enter – alle ingeschakelde platforms worden na elkaar doorzocht.",
    "quota_all": "Zoekopdrachten dit uur: {list}",
    "platform_current": "Platform: {p}",
    "platform_all_title": "Doorzoekt alle ingeschakelde platforms na elkaar. Elk platform houdt zijn eigen pauzes en zijn eigen limiet ‘zoekopdrachten per uur’.",
    "platform_backoff": "{p}: backoff tot {t} – wordt bij ‘Alle’ overgeslagen",
    "platform_backoff_short": "backoff",
    "skipped": "Overgeslagen: {list}",
    "skipped_title": "Deze platforms zijn dit keer niet doorzocht.",
    "skip_backoff": "backoff tot {t}",
    "skip_error": "geen antwoord",
    "all_none": "Geen enkel platform kon worden doorzocht.",
    "kw_clear": "Alles verwijderen",
    "kw_cleared_inc": "Verplichte trefwoorden verwijderd",
    "kw_cleared_exc": "Uitgesloten trefwoorden verwijderd",
    "kw_sugg_title": "Opnieuw toevoegen (uit de opgeslagen instellingen)",
    "kw_sugg_label": "Suggesties uit de opgeslagen instellingen",
    "kw_session_hint": "Geldt alleen voor deze sessie – hier wordt niets opgeslagen. Startwaarden: Instellingen › Filters en trefwoorden.",
    "kw_group": "Trefwoorden",
    "kw_count": "{inc} incl. · {exc} excl.",
    "kw_sum_inc": "+ {list}",
    "kw_sum_exc": "− {list}",
    "kw_sum_more": "{list} …",
    "kw_sum_line": "{label}: {list}",
    "shown": {
      "one": "{n} resultaat",
      "other": "{n} resultaten"
    },
    "filtered_out": {
      "one": "{n} weggefilterd",
      "other": "{n} weggefilterd"
    },
    "filtered_show": "Verborgen resultaten tonen en waarom ze verborgen zijn",
    "filtered_title": "Weggefilterd",
    "filtered_hint": "Verborgen door je filters. Versoepel links een filter om een resultaat terug in het raster te halen. Niet in deze lijst = de zoekopdracht gaf het niet terug.",
    "filtered_close": "Lijst verbergen",
    "pace_more": "Tempo: meer",
    "pace_unlimited": "Tempo: zonder rekening te houden",
    "pace_title": "YouTube-tempo is niet ‘Zuinig’ – klik om Instellingen › Beperkingen te openen",
    "why": {
      "live": "Livestream",
      "geo": "Niet beschikbaar in je regio",
      "select_only": "Alleen abonnees (Mixcloud Select)",
      "preview": "Alleen voorbeeld (Go+)",
      "too_short": "Te kort (minder dan {min} min)",
      "too_long": "Te lang (meer dan {max} min)",
      "date_unknown": "Uploaddatum onbekend",
      "outside_period": "Buiten de uploadperiode",
      "no_include": "Geen include-trefwoord",
      "exclude_keyword": "Uitgesloten trefwoord ‘{kw}’",
      "channel_blocked": "Kanaal op de zwarte lijst",
      "downloaded": "Al gedownload",
      "ignored": "Genegeerd",
      "duplicate": "Duplicaat van een ander platform ({p})",
      "genre": "Genre niet gekozen ({genre})",
      "duration_unknown": "Duur onbekend"
    },
    "why_short": {
      "live": "Livestream",
      "geo": "Regio",
      "select_only": "Alleen abonnees",
      "preview": "Voorbeeld",
      "too_short": "Te kort",
      "too_long": "Te lang",
      "date_unknown": "Datum onbekend",
      "outside_period": "Buiten periode",
      "no_include": "Geen include-trefwoord",
      "exclude_keyword": "Uitgesloten trefwoord",
      "channel_blocked": "Kanaal op zwarte lijst",
      "downloaded": "Gedownload",
      "ignored": "Genegeerd",
      "duplicate": "Duplicaat",
      "genre": "Genre niet gekozen"
    },
    "details_loading": "Details laden … {i} van {n}",
    "details_title": "Resultaten zonder lengte worden één voor één op de achtergrond aangevuld – via de beperkingen, met een eigen uurquotum. Er kunnen nog resultaten bijkomen.",
    "details_stopped": "Details laden gestopt: {why}. Niet geladen: {n} (duur onbekend).",
    "details_why": {
      "backoff": "backoff actief",
      "limit": "limiet zoekopdrachten per uur bereikt",
      "rate_limited": "YouTube blokkeert (429 / botcontrole)",
      "busy": "een andere zoekopdracht of een update loopt",
      "error": "fout",
      "detail_limit": "uurlimiet van detailopvragingen bereikt"
    },
    "details_dismiss": "Verbergen",
    "quota_details": "Details dit uur: {n} / {max}",
    "quota_details_title": "Detailopvragingen voor resultaten zonder lengte hebben een eigen uurquotum (Instellingen › Beperkingen); ze tellen niet als zoekopdrachten."
  },
  "inbox": {
    "title": "Inbox",
    "sub": "Nieuwe volglijsttreffers die alle filters doorstaan",
    "sub_n": {
      "one": "{n} nieuwe volglijsttreffer die alle filters doorstaat",
      "other": "{n} nieuwe volglijsttreffers die alle filters doorstaan"
    },
    "ignore_all": "Alles negeren",
    "download_all": "Alles downloaden",
    "ignore_sel": "Selectie negeren",
    "download_sel": "Selectie downloaden",
    "select_all": "Alles selecteren",
    "select_none": "Selectie wissen",
    "src_all": "Alle bronnen",
    "src_none": "Geen bron",
    "src_title": "Alleen treffers van deze bron tonen",
    "count": {
      "one": "{n} treffer",
      "other": "{n} treffers"
    },
    "count_of": "{n} van {total} treffers",
    "selected": "{n} geselecteerd",
    "empty_title": "Inbox leeg",
    "empty_text": "De volglijst heeft geen nieuwe mixes gevonden.",
    "empty_nosrc": "Nog geen bronnen in de volglijst – voeg een kanaal, afspeellijst of zoekopdracht toe en nieuwe mixes verschijnen hier.",
    "empty_next": "Volgende controle: {t}.",
    "to_watchlist": "Naar volglijst"
  },
  "watchlist": {
    "title": "Volglijst",
    "sub_n": {
      "one": "{n} bron · {active} actief",
      "other": "{n} bronnen · {active} actief"
    },
    "sub_next": "volgende controle {t}",
    "add": "Bron",
    "check_all": "Alles nu controleren",
    "check": "Controleren",
    "checking": "controleren …",
    "queued": "wachten …",
    "running": "Controleren …",
    "running_n": "Controleren {i} / {n} …",
    "col_active": "Actief",
    "col_name": "Naam",
    "col_type": "Type",
    "col_genre": "Genre",
    "col_auto": "Nieuwe treffers",
    "col_max": "Max.",
    "col_last": "Laatst gecontroleerd",
    "col_new": "Nieuw",
    "genre_auto": "automatisch",
    "genre_auto_long": "Automatisch (uit trefwoorden)",
    "auto_on": "downloaden",
    "auto_off": "inbox",
    "auto_title_on": "Nieuwe treffers worden automatisch gedownload",
    "auto_title_off": "Nieuwe treffers gaan alleen naar de inbox",
    "new_title": "In inbox tonen",
    "check_title": "Deze bron nu controleren",
    "why_off": "Bron is niet actief",
    "why_running": "Er loopt al een controle",
    "why_backoff": "Backoff actief – controleren is geblokkeerd",
    "why_backoff_p": "Backoff ({p}) actief – controleren is geblokkeerd",
    "why_sc_off": "SoundCloud staat uit",
    "error_title": "Laatste controle mislukt",
    "backoff": "<b>Backoff actief tot {t}</b> (nog {rest}). De volglijst kan niet worden gecontroleerd – geplande controles zijn ook gepauzeerd.",
    "backoff_p": "<b>Backoff ({p}) actief tot {t}</b> (nog {rest}). Bronnen van {p} worden tot dan overgeslagen – {other} blijft doorlopen.",
    "backoff_link_sc": "SoundCloud openen",
    "backoff_link": "Beperkingen openen",
    "none_active": "Geen actieve bron om te controleren",
    "empty_title": "Geen bronnen",
    "empty_text": "Voeg een kanaal, afspeellijst of opgeslagen zoekopdracht toe.",
    "add_title": "Bron toevoegen",
    "edit_title": "Bron bewerken",
    "f_type": "Type",
    "f_name": "Naam",
    "f_url": "URL",
    "f_query": "Zoekterm",
    "f_genre": "Standaardgenre",
    "f_max": "Max. items",
    "f_newest_last": "Nieuwste staan achteraan (afspeellijst achterstevoren lezen)",
    "hint_newest_last": "Bij veel afspeellijsten voegt YouTube nieuwe video’s achteraan toe. Leest de hele afspeellijst (ongeveer 1 verzoek per 100 video’s, max. 2000 items).",
    "rev_title": "Nieuwste staan achteraan – de afspeellijst wordt van achteren gelezen",
    "rev_short": "achterstevoren",
    "f_enabled": "Actief – meenemen bij “Alles controleren” en in het schema",
    "f_hits": "Nieuwe treffers",
    "hits_inbox": "Naar de inbox",
    "hits_auto": "Automatisch downloaden",
    "hint_inbox": "Treffers wachten in de inbox tot je ze downloadt of negeert.",
    "hint_auto": "Treffers die alle filters doorstaan, gaan direct naar de wachtrij.",
    "hint_channel": "YouTube-kanaal (…/@naam of …/channel/UC…, eventueel /videos of /streams), SoundCloud-profiel (soundcloud.com/naam), Mixcloud-gebruiker (mixcloud.com/naam) of hearthis.at-gebruiker (hearthis.at/naam).",
    "hint_playlist": "YouTube-playlist met ‘list=…’, SoundCloud-set (soundcloud.com/naam/sets/set), Mixcloud-playlist (mixcloud.com/naam/playlists/lijst) of hearthis.at-set (hearthis.at/naam/set/set). De nieuwste items worden gecontroleerd.",
    "f_platform": "Zoeken op",
    "detected": "herkend: {p} · {type}",
    "not_detected": "URL niet herkend",
    "suggested": "Suggestie",
    "suggested_title": "Voorgesteld op basis van de URL. Als je het ongewijzigd laat, vervangt de eerste controle het door de echte naam – of overschrijf het gewoon.",
    "hint_name_auto": "Voorgesteld op basis van de URL – pas het gerust aan. Ongewijzigd stelt de eerste controle de echte naam in.",
    "hint_name_later": "De naam wordt door de eerste controle ingesteld – of vul hem hier zelf in.",
    "name_auto_title": "Voorlopige naam – de volgende controle stelt de echte in",
    "hint_search": "Opgeslagen zoekopdracht, zoals onder “Ontdekken” – telt als één zoekopdracht per controle.",
    "hint_max": "per controle",
    "max_default": "(standaard)",
    "max_default_title": "Geen eigen waarde: “Items per bron” uit Instellingen › Schema geldt",
    "max_title": "Leeg = standaard uit Instellingen › Schema. Maximaal 200, 100 voor zoekbronnen.",
    "ph_name": "bijv. Gabber Vault",
    "ph_name_later": "wordt door de eerste controle ingesteld",
    "ph_channel": "https://www.youtube.com/@kanaal  of  https://soundcloud.com/naam",
    "ph_playlist": "https://www.youtube.com/playlist?list=…  of  https://soundcloud.com/naam/sets/…",
    "ph_search": "bijv. frenchcore liveset",
    "form_error": "De bron kon niet worden opgeslagen.",
    "backoff_link_p": "{p} openen",
    "why_p_off": "{p} staat uit"
  },
  "downloads": {
    "title": "Downloads",
    "sub": "Na elkaar, steeds één download tegelijk",
    "pause": "Pauzeren",
    "resume": "Hervatten",
    "cancel": "Annuleren",
    "retry": "Opnieuw proberen",
    "remove": "Verwijderen",
    "up": "Omhoog",
    "down": "Omlaag",
    "eta": "Resterend",
    "position": "Positie {n}",
    "sleep_left": "gaat verder over",
    "sleep_why": "Beperking: willekeurige pauze van {min}–{max} s tussen twee downloads",
    "next_up": "Hierna",
    "sleeping": "Pauze",
    "sleep_range": "van {min}–{max} s",
    "blocked_wait": "Wachten – {why}",
    "why_backoff": "Backoff",
    "why_day": "Daglimiet",
    "why_run": "Runlimiet",
    "why_paused": "gepauzeerd",
    "why_restart": "Herstart nodig",
    "why_busy": "andere run actief",
    "why_pot": "PO-Token-server niet gereed",
    "why_target": "Doelmap onbereikbaar",
    "why_error": "Downloadmodule ontbreekt",
    "summary": "Vandaag {day}/{day_max} · Run {run}/{run_max}",
    "summary_sc": "SoundCloud {day}/{day_max}",
    "platform_blocked": "{reason}",
    "platform_other": "{p} blijft downloaden.",
    "steps": "Downloaden · Converteren · Taggen",
    "unlimited": "onbeperkt",
    "l_run": "Deze run",
    "l_day": "Vandaag",
    "l_rate": "Snelheidslimiet",
    "l_sleep": "Pauze tussen downloads",
    "sec_queue": "Wachtrij",
    "sec_failed": "Mislukt",
    "empty_title": "Wachtrij leeg",
    "empty_text": "Selecteer mixes onder “Ontdekken” of in de “Inbox”.",
    "paused": "<b>Wachtrij gepauzeerd.</b> De huidige download ligt stil totdat je hervat.",
    "backoff": "<b>Backoff actief tot {t}</b> (nog {rest}). Downloads, zoeken en volglijst zijn geblokkeerd.",
    "backoff_rest": {
      "one": "<b>Backoff actief tot {t}</b> (nog {rest}). Downloads, zoeken en volglijst zijn geblokkeerd – {n} blijft in de wachtrij.",
      "other": "<b>Backoff actief tot {t}</b> (nog {rest}). Downloads, zoeken en volglijst zijn geblokkeerd – {n} blijven in de wachtrij."
    },
    "limit_day": "<b>Daglimiet bereikt ({n}/{max}).</b> De rest blijft in de wachtrij en gaat morgen verder.",
    "limit_day_rest": {
      "one": "<b>Daglimiet bereikt ({n}/{max}).</b> {rest} blijft in de wachtrij en gaat morgen verder.",
      "other": "<b>Daglimiet bereikt ({n}/{max}).</b> {rest} blijven in de wachtrij en gaan morgen verder."
    },
    "limit_run": "<b>Limiet bereikt – {max}/{max} in deze run.</b> De rest blijft in de wachtrij en gaat in de volgende run verder.",
    "limit_run_rest": {
      "one": "<b>Limiet bereikt – {max}/{max} in deze run.</b> {rest} blijft in de wachtrij en gaat in de volgende run verder.",
      "other": "<b>Limiet bereikt – {max}/{max} in deze run.</b> {rest} blijven in de wachtrij en gaan in de volgende run verder."
    },
    "limits_link": "Limieten wijzigen",
    "new_run": "Nieuwe run starten",
    "need_restart": "<b>Herstart nodig.</b> yt-dlp is bijgewerkt – start HCLoader opnieuw. De wachtrij blijft bewaard.",
    "busy": "Er loopt nog een downloadrun (bijv. de geplande controle). De wachtrij wacht tot die klaar is.",
    "local_pot": {
      "one": "<b>PO-Token-server niet gereed.</b> {rest} blijft in de wachtrij en gaat verder zodra de server draait.",
      "other": "<b>PO-Token-server niet gereed.</b> {rest} blijven in de wachtrij en gaan verder zodra de server draait."
    },
    "local_target": {
      "one": "<b>Doelmap onbereikbaar of niet beschrijfbaar.</b> {rest} blijft in de wachtrij en gaat verder zodra de map weer beschikbaar is.",
      "other": "<b>Doelmap onbereikbaar of niet beschrijfbaar.</b> {rest} blijven in de wachtrij en gaan verder zodra de map weer beschikbaar is."
    },
    "local_error": {
      "one": "<b>De downloadmodule (yt-dlp) kon niet worden geladen.</b> {rest} blijft in de wachtrij. Volgende poging na “Hervatten”, nieuwe items of het opslaan van de instellingen.",
      "other": "<b>De downloadmodule (yt-dlp) kon niet worden geladen.</b> {rest} blijven in de wachtrij. Volgende poging na “Hervatten”, nieuwe items of het opslaan van de instellingen."
    },
    "local_link_pot": "Netwerkinstellingen",
    "local_link_target": "Opslaglocatie wijzigen",
    "local_link_error": "Onderhoud",
    "summary_p": "{p} {day}/{day_max}"
  },
  "library": {
    "title": "Bibliotheek",
    "sub": {
      "one": "{n} mix",
      "other": "{n} mixes"
    },
    "sub_shown": "{n} van {total} getoond",
    "search": "Titel, kanaal of pad …",
    "all_genres": "Alle genres",
    "all_channels": "Alle kanalen",
    "all_years": "Alle jaren",
    "f_genre": "Genre",
    "f_channel": "Kanaal",
    "f_year": "Jaar",
    "f_sort": "Sorteren",
    "sort_newest": "Nieuwste eerst",
    "sort_title": "Titel A–Z",
    "sort_channel": "Kanaal A–Z",
    "sort_duration": "Langste eerst",
    "view_list": "Lijst",
    "view_grid": "Tegels",
    "clear": "Filters herstellen",
    "col_title": "Titel",
    "col_channel": "Kanaal",
    "col_genre": "Genre",
    "col_year": "Jaar",
    "col_duration": "Duur",
    "col_size": "Grootte",
    "col_loaded": "Gedownload",
    "play": "Afspelen",
    "pause": "Pauzeren",
    "play_external": "Openen in standaardspeler",
    "play_internal": "Afspelen in de app-speler",
    "play_missing": "Bestand ontbreekt – kan niet worden afgespeeld",
    "more": "Nog {n} tonen",
    "now_playing": "Nu aan het afspelen",
    "retag_short": "Opnieuw taggen",
    "genre_working": "Genre instellen …",
    "open_folder": "Map openen",
    "retag": "Opnieuw taggen (tags, cover en locatie volgens de huidige instellingen)",
    "delete": "Bestand verwijderen",
    "remove": "Item verwijderen",
    "retagging": "Opnieuw taggen …",
    "cue_title": "Tracklist als .cue-bestand naast de MP3",
    "missing": "Bestand ontbreekt",
    "missing_title": "Het bestand is niet gevonden op de opgeslagen locatie (verplaatst of verwijderd?)",
    "missing_chip": {
      "one": "{n} ontbreekt",
      "other": "{n} ontbreken"
    },
    "missing_chip_title": "Alleen items tonen waarvan het bestand ontbreekt",
    "stat_count": "Mixes",
    "stat_duration": "Totale duur",
    "stat_size": "Grootte",
    "stat_genres": "Per genre",
    "unit_h": "u",
    "unit_min": "min",
    "unit_gb": "GB",
    "unit_mb": "MB",
    "unit_kb": "KB",
    "group_meta": {
      "one": "{n} mix · {dur}",
      "other": "{n} mixes · {dur}"
    },
    "empty_title": "Nog niets gedownload",
    "empty_text": "Elke mix verschijnt hier zodra hij is gedownload en getagd – met cover, genre en locatie.",
    "empty_discover": "Mixes ontdekken",
    "empty_watchlist": "Volglijst instellen",
    "target_down": "Doelmap onbereikbaar: {path}",
    "target_down_hint": "Controleer de schijf of netwerkmap. Zolang die ontbreekt, is de toestand van de bestanden onbekend: “Opnieuw taggen” en “Item verwijderen” zijn uitgeschakeld.",
    "unknown_title": "Doelmap onbereikbaar – toestand van het bestand onbekend",
    "none_title": "Geen resultaten",
    "none_text": "Geen enkel item komt overeen met de zoekopdracht en filters.",
    "group_by": "Groeperen op",
    "group_none": "Geen",
    "group_genre": "Genre",
    "group_festival": "Festival",
    "group_artist": "Artiest",
    "group_year": "Jaar",
    "group_unknown": "Onbekend",
    "continue": "Verder luisteren",
    "continue_title": "„{title}” hervatten bij {t}",
    "continue_left": "nog {t}",
    "continue_forget": "Verwijderen uit „Verder luisteren”",
    "export": "M3U",
    "export_title": "Wat je ziet als M3U8-playlist exporteren",
    "export_continue": "“Verder luisteren” als playlist exporteren",
    "sections": "Onderdelen van de bibliotheek",
    "bpm_none": "Nog niet geanalyseerd (BPM en toonsoort worden na de download offline gemeten)",
    "bpm_range": "{bpm} BPM (mediaan, {min}–{max} over de mix)",
    "bpm_one": "{bpm} BPM",
    "key_title": "Toonsoort {key} ({camelot})",
    "bpm_unsure": "Onzekere meting",
    "genre_hint_title": "{bpm} BPM wijst op {genre} – klik om dit genre in te stellen",
    "col_bpm": "BPM",
    "col_bpm_title": "Tempo (mediaan-BPM) en toonsoort (Camelot)",
    "all_keys": "Alle toonsoorten",
    "f_key": "Toonsoort",
    "f_bpm": "BPM-bereik",
    "f_bpm_title": "Alleen mixen waarvan het mediane tempo in dit bereik ligt",
    "bpm_from": "van",
    "bpm_to": "tot",
    "bpm_min": "Minimale BPM",
    "bpm_max": "Maximale BPM",
    "sort_bpm": "BPM oplopend",
    "sort_bpm_desc": "BPM aflopend"
  },
  "player": {
    "label": "Miniplayer",
    "play": "Afspelen (spatie)",
    "pause": "Pauzeren (spatie)",
    "back": "30 seconden terug",
    "fwd": "30 seconden vooruit",
    "prev": "Vorige track",
    "next": "Volgende track",
    "seek": "Positie",
    "mute": "Dempen",
    "unmute": "Geluid aan",
    "volume": "Volume",
    "close": "Speler sluiten",
    "tracks": "Tracklist",
    "tracks_n": {
      "one": "{n} track",
      "other": "{n} tracks"
    },
    "tracks_toggle": "Tracklist tonen/verbergen",
    "no_tracks": "Geen hoofdstukken in dit bestand",
    "total": "Totale duur {t}",
    "keys": "Spatie: afspelen/pauzeren · ←/→: 10 s",
    "err_load": "Kan niet worden afgespeeld",
    "err_src": "Kan niet worden afgespeeld: ongeldig bestandsadres",
    "err_play": "Het bestand kan niet worden afgespeeld: {title}",
    "external": "Openen in standaardspeler …",
    "norm_title": "Luidheid gelijkgetrokken: {lufs} LUFS → doel {target} LUFS ({gain})",
    "norm_capped": "alleen verlaagd – versterken vereist de audio-engine",
    "norm_fallback": "Normalisatie: de audio-engine blijft hier stil – afspelen zonder (alleen verlagen, niet versterken)",
    "resume_q": "Verder waar je gebleven was?",
    "resume_at": "bij {t}",
    "resume": "Hervatten",
    "restart": "Opnieuw beginnen",
    "resumed_at": "Hervat bij {t}",
    "sleep": "Slaaptimer",
    "sleep_min": "{n} min",
    "sleep_end": "Einde van deze set",
    "sleep_end_short": "einde",
    "sleep_off": "Uitzetten",
    "sleep_on": "Slaaptimer: stopt over {t}",
    "sleep_end_on": "Slaaptimer: stopt aan het einde van deze set",
    "sleep_done": "Slaaptimer: afspelen gestopt",
    "queue_pos": "{i}/{n}",
    "queue_title": "Alles afspelen · {label}: set {i} van {n}"
  },
  "log": {
    "title": "Logboek",
    "sub": "Live logboek en runhistorie",
    "live": "Live logboek",
    "history": "Runhistorie",
    "lvl_debug": "Debug",
    "lvl_info": "Info",
    "lvl_warn": "Waarschuwing",
    "lvl_error": "Fout",
    "lvl_title": "Niveau “{lvl}” tonen/verbergen",
    "search": "Logboek doorzoeken …",
    "following": "Live",
    "paused": "Gepauzeerd",
    "follow_title": "Automatisch naar de nieuwste regel scrollen (pauzeert bij omhoog scrollen)",
    "jump": "Naar einde",
    "jump_new": {
      "one": "{n} nieuwe regel",
      "other": "{n} nieuwe regels"
    },
    "copy": "Kopiëren",
    "copy_title": "Zichtbare regels naar het klembord kopiëren",
    "open_logs": "Logmap",
    "open_logs_title": "De map met de volledige logbestanden openen",
    "lines": {
      "one": "{n} regel",
      "other": "{n} regels"
    },
    "lines_of": "{n} van {total} regels",
    "empty": "Geen regels voor deze niveaus.",
    "empty_search": "Geen enkele regel bevat “{q}”.",
    "no_runs": "Nog geen runs.",
    "no_runs_kind": "Geen runs van dit soort.",
    "found": "gevonden",
    "downloaded": "gedownload",
    "errors": "fouten",
    "running": "bezig …",
    "kind_all": "Alles",
    "timeline": "Tijdlijn",
    "table": "Tabel",
    "view_title": "Weergave van de runhistorie",
    "col_kind": "Soort",
    "col_start": "Start",
    "col_duration": "Duur",
    "col_found": "Gevonden",
    "col_downloaded": "Gedownload",
    "col_errors": "Fouten",
    "col_note": "Opmerking",
    "backoff": "Backoff",
    "runs_sum": {
      "one": "{n} run · {dl} gedownload · {err} fouten",
      "other": "{n} runs · {dl} gedownload · {err} fouten"
    },
    "today": "Vandaag",
    "yesterday": "Gisteren"
  },
  "settings": {
    "title": "Instellingen",
    "sub": "Alles wat de app doet, is hier in te stellen"
  },
  "tabs": {
    "general": "Algemeen",
    "filters": "Filters en trefwoorden",
    "genres": "Genres",
    "download": "Download en kwaliteit",
    "storage": "Opslag en tags",
    "throttle": "Beperkingen",
    "soundcloud": "SoundCloud",
    "network": "Netwerk en PO-Token",
    "schedule": "Schema",
    "appearance": "Uiterlijk",
    "maintenance": "Onderhoud",
    "festivals": "Festivals & reeksen",
    "playback": "Afspelen",
    "notifications": "Meldingen",
    "mediaserver": "Mediaserver",
    "sources": "Meer bronnen",
    "reupload": "Heruploads",
    "recognition": "Trackherkenning"
  },
  "tab_groups": {
    "app": "App",
    "find": "Vinden en sorteren",
    "download": "Download",
    "sources": "Bronnen en servers",
    "system": "Systeem"
  },
  "tabs_hint": {
    "general": "Basisgedrag van de app.",
    "filters": "Standaardfilters voor zoeken en volglijst. Tijdelijk te overschrijven in het filterpaneel onder “Ontdekken”.",
    "genres": "Volgorde = prioriteit. Het eerste genre waarvan een trefwoord in de titel voorkomt, wint. Handmatig ingestelde genres en het standaardgenre van een bron gaan voor.",
    "download": "YouTube levert meestal Opus met ongeveer 130–160 kbps. MP3 is een conversie en klinkt niet beter dan de bron – maar speelt overal af.",
    "storage": "Waar de bestanden komen en hoe ze heten. De structuur is ontworpen voor mediaservers zoals Plex of Jellyfin.",
    "throttle": "Beperkt de belasting van YouTube. Deze waarden gelden samen voor zoeken, volglijst en downloads. SoundCloud heeft eigen waarden op het tabblad “SoundCloud”. Mixcloud en hearthis.at hebben hun eigen waarden onder ‘Meer bronnen’.",
    "soundcloud": "SoundCloud als tweede bron voor zoeken, volglijst en downloads – met eigen limieten, tellers en backoff, onafhankelijk van YouTube.",
    "network": "Het PO-Token laat verzoeken eruitzien als van een echte browser en verkleint het risico op botblokkades.",
    "schedule": "Wanneer de volglijst automatisch wordt gecontroleerd – in de app en via de Windows-taakplanner.",
    "appearance": "Look-and-feel. Wijzigingen zijn direct te zien en worden pas permanent na opslaan.",
    "maintenance": "Versies, updates, database.",
    "festivals": "Herkent festival of reeks, jaar, stage en soort set uit de opgeslagen titels – offline, zonder één extra verzoek.",
    "playback": "Ingebouwde speler, luidheidsnormalisatie, onthouden posities en de offline analyse van je bestanden.",
    "notifications": "Windows-meldingen voor nieuwe sets in de inbox en voltooide of mislukte downloads – gebundeld tot één melding, nooit een stortvloed. Een klik opent de app op de juiste plek.",
    "mediaserver": "Laat na downloads je Plex- of Jellyfin-server de bibliotheek opnieuw scannen – gebundeld, alleen in het thuisnetwerk. De token staat in Windows Referentiebeheer, nooit in config.yaml.",
    "sources": "Mixcloud en hearthis.at als extra bronnen voor zoeken, watchlist en downloads – elk met eigen limieten, tellers en backoff, los van YouTube en SoundCloud.",
    "reupload": "Herkent dezelfde mix die opnieuw is geüpload (ander kanaal, ander platform, nieuwe id) aan een compacte audiovingerafdruk – offline berekend uit je bestanden, zonder netwerk.",
    "recognition": "Vindt de tracks in een mix: offline tegen je eigen losse tracks, optioneel met een herkenningsdienst voor de gaten. Je controleert elk voorstel voordat er iets wordt geschreven."
  },
  "set": {
    "default": "Standaard",
    "range": "Bereik",
    "browse": "Bladeren",
    "not_set": "niet ingesteld",
    "saving": "Opslaan …",
    "discard": "Verwerpen",
    "tab_reset": "Tabblad herstellen",
    "tab_reset_title": "Alle velden van dit tabblad op de standaardwaarden zetten (pas van kracht na “Opslaan”)",
    "state_clean": "Alles opgeslagen",
    "state_dirty": {
      "one": "{n} niet-opgeslagen wijziging",
      "other": "{n} niet-opgeslagen wijzigingen"
    },
    "state_errors": {
      "one": "{n} fout – corrigeer deze",
      "other": "{n} fouten – corrigeer deze"
    },
    "h": {
      "collector": "Festivalverzamelaar",
      "search": "Zoeken",
      "duration": "Duur en periode",
      "keywords": "Trefwoorden",
      "display": "Weergave",
      "cover": "Cover",
      "chapters": "Hoofdstukken en tracklist",
      "tags": "Tags",
      "soundcloud": "SoundCloud",
      "playback": "Afspelen",
      "pauses": "Pauzes en bandbreedte",
      "limits": "Limieten",
      "backoff": "Backoff bij blokkade",
      "po": "PO-Token-provider",
      "fallback": "Noodoplossingen",
      "in_app": "In de app",
      "task": "Windows-taakplanner",
      "updates": "Updates",
      "app_update": "App-update",
      "release_notes": "Release-opmerkingen",
      "database": "Database",
      "reset": "Herstellen",
      "detection": "Herkenning",
      "series": "Reeksen",
      "backfill": "Alles inlezen (eenmalig)",
      "loudness": "Luidheid",
      "memory": "Geheugen & golfvorm",
      "analysis": "Analyse (offline, ffmpeg)",
      "playlists": "Playlists (M3U8)",
      "notify_events": "Meld me bij",
      "quiet": "Stille uren",
      "ms_paths": "Paden & moment",
      "more_sources": "Mixcloud & hearthis.at",
      "fingerprint": "Vingerafdruk",
      "pace": "YouTube-tempo",
      "backup": "Back-up en herstel",
      "care": "Importeren en controleren",
      "diagnostics": "Diagnose",
      "tempo": "BPM & toonsoort (offline)",
      "setup": "Installatie-assistent",
      "dj_export": "DJ-export",
      "recog_index": "Je tracks",
      "recog_scan": "Doorzoeken",
      "recog_service": "Herkenningsdienst (optioneel)"
    },
    "general": {
      "language": {
        "label": "Taal",
        "help": "Taal van de interface en meldingen. “Automatisch” volgt de weergavetaal van Windows (anders Engels). De weergave wordt direct na het opslaan opnieuw opgebouwd."
      },
      "start_view": {
        "label": "Startweergave",
        "help": "Welke weergave na het starten opent."
      },
      "log_level": {
        "label": "Logniveau",
        "help": "Hoe gedetailleerd het logbestand en het live logboek zijn. DEBUG alleen voor probleemoplossing."
      },
      "confirm_delete": {
        "label": "Verwijderen bevestigen",
        "help": "Vragen voordat een mix uit de bibliotheek wordt verwijderd (item + bestand)."
      }
    },
    "player": {
      "mode": {
        "label": "Afspelen met",
        "help": "Wat ▶ in de bibliotheek gebruikt. De ingebouwde speler toont hoofdstukken als sprongmarkeringen en speelt door als je van weergave wisselt. De andere optie is per item beschikbaar in het menu."
      },
      "normalize": {
        "label": "Luidheid gelijktrekken",
        "help": "Speelt elke set even luid af (ReplayGain uit de offline analyse of bestaande tags). Vervormt nooit: de versterking wordt begrensd door de gemeten true peak."
      },
      "target_lufs": {
        "label": "Doelluidheid",
        "help": "−18 LUFS is de ReplayGain 2.0-referentie. Hoger (bijv. −14) = luider, maar meer sets bereiken hun piekgrens."
      },
      "resume": {
        "label": "Positie onthouden",
        "help": "Per set, buiten de eerste en laatste 30 seconden. „Vragen” biedt hervatten aan, „Automatisch” gaat stil verder. De bibliotheek toont de laatste vijf onafgemaakte sets."
      },
      "waveform": {
        "label": "Golfvorm als tijdbalk",
        "help": "Toont de set als golfvorm met de tracklist-markeringen. Eén keer per bestand berekend met ffmpeg (bij het eerste afspelen of in de analyse); anders de gewone balk."
      }
    },
    "search": {
      "results_count": {
        "label": "Resultaten per zoekopdracht",
        "help": "Aantal resultaten dat een zoekopdracht ophaalt (licht). Meer resultaten = meer belasting van YouTube."
      },
      "append_year": {
        "label": "Jaar aan zoekopdracht toevoegen",
        "help": "Bij de uploadperiode “Specifiek jaar” wordt het jaar aan de zoekterm toegevoegd (bijv. “hardcore liveset 2013”). Zo vindt YouTube meer mixes uit dat jaar."
      }
    },
    "filters": {
      "min_duration": {
        "label": "Minimale lengte",
        "help": "Kortere video’s worden nooit als mix beschouwd."
      },
      "max_duration": {
        "label": "Maximale lengte",
        "help": "0 = onbeperkt."
      },
      "upload_period": {
        "label": "Uploadperiode",
        "help": "Welke uploads standaard worden getoond. “Specifiek jaar” toont alleen mixes uit één jaar, “Aangepast” een van/tot-bereik."
      },
      "upload_year": {
        "label": "Jaar",
        "help": "Een mix telt mee als het uploadjaar overeenkomt of het jaar in de titel staat. De zoekfunctie van YouTube geeft alleen een geschatte datum – daar geldt ±1 jaar."
      },
      "upload_from": {
        "label": "Van",
        "help": "Vroegste uploaddatum. Leeg = open."
      },
      "upload_to": {
        "label": "Tot",
        "help": "Laatste uploaddatum. Leeg = open. Bij geschatte datums geldt aan beide kanten een marge van ±1 jaar."
      },
      "include_keywords": {
        "label": "Verplichte trefwoorden",
        "help": "Minstens één moet in de titel staan. Leeg = alles toestaan. Enter of komma voegt toe."
      },
      "exclude_keywords": {
        "label": "Uitgesloten trefwoorden",
        "help": "Als een ervan in de titel staat, wordt de video verworpen."
      },
      "match_description": {
        "label": "Beschrijving doorzoeken",
        "help": "Controleer trefwoorden ook in de videobeschrijving. Lichte zoekopdrachten leveren die vaak niet."
      },
      "hide_done_ignored": {
        "label": "Gedownload en genegeerd verbergen",
        "help": "Reeds gedownloade en genegeerde video’s in de resultaten verbergen."
      },
      "apply_channel_blacklist": {
        "label": "Kanaalzwarte lijst toepassen",
        "help": "Video’s van geblokkeerde kanalen nooit tonen."
      },
      "hide_cross_platform_duplicates": {
        "label": "Platformduplicaten verbergen",
        "help": "Treffers verbergen die waarschijnlijk al van het andere platform (YouTube of SoundCloud) zijn gedownload of in de wachtrij staan – dezelfde duur (±5 s) en zeer vergelijkbare titel. Uit: ze verschijnen met de opmerking “Waarschijnlijk al gedownload”."
      }
    },
    "blacklist": {
      "label": "Geblokkeerde kanalen",
      "help": "Je blokkeert kanalen via het menu van een kaart. Hier kun je ze weer deblokkeren.",
      "none": "Geen kanalen geblokkeerd",
      "unblock": "Deblokkeren"
    },
    "genres": {
      "add": "Genre",
      "up": "Hogere prioriteit",
      "down": "Lagere prioriteit",
      "delete": "Genre verwijderen",
      "color": "Kleur kiezen",
      "name_ph": "Naam",
      "kw_ph": "+ trefwoord",
      "fallback": "Terugval – geldt als geen trefwoord overeenkomt. Altijd aanwezig, altijd laatst."
    },
    "download": {
      "audio_format": {
        "label": "Uitvoerformaat",
        "help": "MP3, of het origineel van YouTube behouden zonder conversie."
      },
      "mp3_quality": {
        "label": "MP3-kwaliteit",
        "help": "320 kbps CBR is het meest compatibel, V0 VBR bespaart wat ruimte."
      },
      "embed_cover": {
        "label": "Cover insluiten",
        "help": "De thumbnail, vierkant bijgesneden, als cover in het bestand schrijven."
      },
      "write_cover_jpg": {
        "label": "Ook cover.jpg opslaan",
        "help": "Voor mediaservers die mapcovers lezen."
      },
      "write_cue": {
        "label": ".cue-bestand schrijven",
        "help": "Tracklist uit hoofdstukken of tijdstempels in de beschrijving, naast het audiobestand."
      },
      "write_id3_chapters": {
        "label": "ID3-hoofdstukken schrijven",
        "help": "Hoofdstukmarkeringen (CHAP/CTOC) direct in de MP3 insluiten."
      },
      "keep_original_soundcloud": {
        "label": "SoundCloud-origineel behouden",
        "help": "SoundCloud-audio ongewijzigd opslaan (AAC 160 kbps als .m4a, MP3 128 kbps als .mp3) – geen tweede lossy conversie. Uit: zoals “Uitvoerformaat”."
      },
      "keep_original_mixcloud": {
        "label": "Mixcloud-origineel behouden",
        "help": "Mixcloud-audio ongewijzigd opslaan (AAC, meestal 64–128 kbps, als .m4a) – geen tweede verliesgevende conversie. Uit: zoals ‘Uitvoerformaat’."
      },
      "keep_original_hearthis": {
        "label": "hearthis.at-origineel behouden",
        "help": "De hearthis.at-stream ongewijzigd opslaan (MP3) – geen tweede verliesgevende conversie. Uit: zoals ‘Uitvoerformaat’."
      }
    },
    "storage": {
      "target_dir": {
        "label": "Doelmap",
        "help": "Hoofdmap van de muziekopslag. Tijdelijke bestanden staan in “.tmp” eronder. In de draagbare versie wordt een relatief pad zoals “.\\Music” opgelost ten opzichte van de app-map (bijv. op een USB-stick)."
      },
      "path_template": {
        "label": "Padpatroon",
        "help": "Relatief ten opzichte van de doelmap, zonder bestandsextensie. “/” scheidt mappen. {id} moet erin staan (bij SoundCloud “sc-<id>”). {platform} wordt “YouTube” of “SoundCloud” – bijv. als bovenste map om de bronnen te scheiden."
      },
      "max_title_length": {
        "label": "Max. titellengte",
        "help": "Langere titels worden in de bestandsnaam ingekort."
      },
      "max_path_length": {
        "label": "Max. padlengte",
        "help": "Volledig pad inclusief de doelmap. Zonder extra configuratie staat Windows 259 tekens toe."
      },
      "artist_from_title": {
        "label": "Artiest uit titel halen",
        "help": "De patronen “ARTIEST @ EVENEMENT” en “ARTIEST - TITEL” herkennen, anders de kanaalnaam gebruiken."
      },
      "title_cleanup_patterns": {
        "label": "Titel opschonen",
        "help": "Reguliere expressies waarvan de treffers uit de titel worden verwijderd. Enter voegt toe.",
        "ph": "+ regex"
      },
      "album_from_edition": {
        "label": "Album = editie",
        "help": "Schrijft de editie (bijv. “Defqon.1 2024”) als albumtag, zodat Plex en Jellyfin alle sets van een festival als één album tonen. Uit: album = titel, zoals voorheen."
      }
    },
    "path_preview": {
      "label": "Voorbeeld",
      "help": "Klik op plaatsaanduidingen om ze in het padpatroon in te voegen.",
      "fest": "{festival}, {event_year} en {stage} zijn alleen gevuld als er een festival is toegewezen. Anders vervallen ze, samen met overgebleven scheidingstekens en lege mappen."
    },
    "throttle": {
      "sleep_requests": {
        "label": "Pauze tussen verzoeken",
        "help": "Wachttijd tussen metadataverzoeken (zoeken, volglijst)."
      },
      "sleep_interval": {
        "label": "Downloadpauze – minimum",
        "help": "Na elke download volgt een willekeurige pauze tussen minimum en maximum."
      },
      "max_sleep_interval": {
        "label": "Downloadpauze – maximum",
        "help": "Bovengrens van de willekeurige pauze."
      },
      "limit_rate_mb": {
        "label": "Downloadsnelheid",
        "help": "Maximale bandbreedte. 0 = onbeperkt (niet aanbevolen)."
      },
      "max_downloads_per_run": {
        "label": "Max. downloads per run",
        "help": "De rest blijft in de wachtrij."
      },
      "max_downloads_per_day": {
        "label": "Max. downloads per dag",
        "help": "De teller omvat handmatige en automatische downloads samen."
      },
      "max_searches_per_hour": {
        "label": "Max. zoekopdrachten per uur",
        "help": "Beschermt tegen per ongeluk non-stop zoeken."
      },
      "backoff_initial_hours": {
        "label": "Backoff – beginwaarde",
        "help": "Blokkeertijd na HTTP 429 of “bevestig dat je geen bot bent”."
      },
      "backoff_max_hours": {
        "label": "Backoff – maximum",
        "help": "De blokkeertijd verdubbelt bij elke volgende blokkade tot deze waarde."
      },
      "pace": {
        "label": "YouTube-tempo",
        "help": "Hoe zwaar HCLoader YouTube mag belasten. Geldt alleen voor YouTube; de andere platforms houden hun eigen waarden. Verzoeken lopen altijd na elkaar, en HTTP 429 / een botcontrole start altijd de backoff."
      },
      "resolve_missing_per_search": {
        "label": "Ontbrekende details per zoekopdracht laden",
        "help": "Na een zoekopdracht worden YouTube-resultaten zonder lengte één voor één op de achtergrond geladen (eigen uurquotum, zie hieronder). Bij ‘Zuinig’ hoogstens zoveel per zoekopdracht; ‘Meer resultaten & details’ en ‘Zonder rekening te houden’ laden ze allemaal. 0 = uit."
      },
      "max_details_per_hour": {
        "label": "Detailopvragingen per uur",
        "help": "Eigen uurquotum om resultaten zonder lengte aan te vullen; zoekopdrachten houden hun eigen limiet. 0 = geen automatische opvragingen. ‘Meer resultaten & details’ verhoogt het tot minstens 120, ‘Zonder rekening te houden’ heft het op."
      }
    },
    "backoff": {
      "none": "Geen backoff actief ({p})",
      "none_detail": "Zoeken, volglijst en downloads van {p} zijn toegestaan.",
      "active": "Backoff actief ({p})",
      "active_detail": "tot {t} · nog {rest} · niveau {level}",
      "blocked": "{p} meldde een blokkade. Zoeken, volglijst en downloads van {p} zijn geblokkeerd tot de tijd is verstreken.",
      "clear": "Handmatig opheffen",
      "sc_off": "SoundCloud staat uit",
      "sc_off_detail": "Geen SoundCloud-zoekopdrachten, geen volglijstcontroles en geen downloads van SoundCloud.",
      "p_off": "{p} staat uit",
      "p_off_detail": "Geen {p}-zoekopdrachten, geen volglijstcontroles en geen downloads van {p}."
    },
    "soundcloud": {
      "enabled": {
        "label": "SoundCloud gebruiken",
        "help": "Uit: geen SoundCloud-zoekopdrachten, geen controle van SoundCloud-bronnen en geen SoundCloud-downloads. Reeds gedownloade items blijven in de bibliotheek."
      },
      "sleep_requests": {
        "label": "Pauze tussen verzoeken",
        "help": "Wachttijd tussen metadataverzoeken aan SoundCloud (zoeken, volglijst)."
      },
      "sleep_interval": {
        "label": "Downloadpauze – minimum",
        "help": "Na elke SoundCloud-download volgt een willekeurige pauze tussen minimum en maximum."
      },
      "max_sleep_interval": {
        "label": "Downloadpauze – maximum",
        "help": "Bovengrens van de willekeurige pauze."
      },
      "limit_rate_mb": {
        "label": "Downloadsnelheid",
        "help": "Maximale bandbreedte. 0 = onbeperkt (niet aanbevolen)."
      },
      "max_downloads_per_run": {
        "label": "Max. downloads per run",
        "help": "Aparte teller voor SoundCloud. De rest blijft in de wachtrij."
      },
      "max_downloads_per_day": {
        "label": "Max. downloads per dag",
        "help": "Aparte teller voor SoundCloud, handmatige en automatische downloads samen."
      },
      "max_searches_per_hour": {
        "label": "Max. zoekopdrachten per uur",
        "help": "Aparte teller voor SoundCloud."
      },
      "backoff_initial_hours": {
        "label": "Backoff – beginwaarde",
        "help": "Blokkeertijd nadat SoundCloud te veel verzoeken meldde (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Backoff – maximum",
        "help": "De blokkeertijd verdubbelt bij elke volgende blokkade tot deze waarde."
      }
    },
    "ladder": {
      "label": "Niveaus",
      "help": "Hoe de blokkeertijd groeit met de huidige waarden.",
      "reset": "Herstellen na een geslaagde run",
      "invalid": "Ongeldige waarden"
    },
    "network": {
      "po_token_mode": {
        "label": "Modus",
        "help": "bgutil-plug-in voor yt-dlp. Script start Deno wanneer nodig, HTTP houdt een lokale server draaiend."
      },
      "po_token_port": {
        "label": "HTTP-poort",
        "help": "Alleen HTTP-modus. De server luistert op 127.0.0.1."
      },
      "po_token_ttl_hours": {
        "label": "Geldigheid van token",
        "help": "Na deze tijd wordt een nieuw token gegenereerd. De waarde wordt afgerond op hele uren (minstens 1 u)."
      },
      "cookies_from_browser": {
        "label": "Cookies uit browser",
        "help": "Meldt yt-dlp aan met je browserlogin. Alleen inschakelen als het zonder niet meer werkt."
      },
      "proxy": {
        "label": "Proxy",
        "help": "Optioneel, bijv. socks5://127.0.0.1:1080. Leeg = directe verbinding.",
        "ph": "geen proxy"
      }
    },
    "po": {
      "active": "PO-Token actief",
      "inactive": "PO-Token inactief",
      "error": "PO-Token-fout",
      "mode": "Modus",
      "test": "Testen",
      "testing": "Testen …",
      "test_ok": "Test geslaagd.",
      "test_fail": "Test mislukt.",
      "unsaved": "De test gebruikt de opgeslagen instellingen. Sla eerst je wijzigingen op."
    },
    "cookies": {
      "warn_off": "<b>Aanbevolen: uit.</b> PO-Token en browsercookies samen kunnen problemen veroorzaken.",
      "warn_on": "<b>Noodoplossing actief.</b> PO-Token en browsercookies samen kunnen tot fouten of blokkades leiden, en je YouTube-account wordt voor de verzoeken gebruikt. Zet het weer uit zodra het zonder werkt. Cookies komen nooit in het logboek."
    },
    "schedule": {
      "in_app_check": {
        "label": "Controleren terwijl de app draait",
        "help": "De volglijst wordt op het ingestelde interval gecontroleerd zolang het venster open is."
      },
      "watchlist_interval_hours": {
        "label": "Interval",
        "help": "Tijd tussen twee controles in de app."
      },
      "entries_per_source": {
        "label": "Items per bron",
        "help": "Hoeveel van de nieuwste items per controle worden opgehaald (licht) (standaard voor nieuwe bronnen)."
      },
      "task_scheduler_enabled": {
        "label": "Taakplanner gebruiken",
        "help": "Controleert de volglijst ook als de app gesloten is (headless). Wordt ingeschakeld door “Taak maken”."
      },
      "task_time": {
        "label": "Tijd",
        "help": "Dagelijkse starttijd van de geplande taak."
      }
    },
    "next": {
      "title": "Volgende controle",
      "off": "Geen automatische controle",
      "off_detail": "Noch de controle in de app, noch de Windows-taak is actief. De volglijst wordt alleen handmatig gecontroleerd.",
      "app_detail": "In de app, elke {h} u – zolang HCLoader draait.",
      "task_detail": "Via de Windows-taakplanner, dagelijks om {time} – ook als de app gesloten is.",
      "any_detail": "De vroegste van het app-interval en de Windows-taak.",
      "also_task": "Ook: Windows-taak dagelijks om {time}.",
      "also_app": "Ook in de app elke {h} u.",
      "pending": "Nog niet gepland",
      "pending_detail": "De app bepaalt de volgende datum zodra hij de volglijst voor het eerst heeft gecontroleerd.",
      "due": "Aan de beurt – start zo meteen",
      "backoff": "<b>Backoff actief.</b> Geen controles tot {t}; de datum wordt daarna ingehaald of overgeslagen.",
      "unsaved": "Niet-opgeslagen schemawijzigingen werken pas na opslaan."
    },
    "task": {
      "loading": "Taak opvragen …",
      "registered": "Taak geregistreerd",
      "registered_detail": "{name} · dagelijks {time} · volgende run {next}",
      "none": "Geen taak geregistreerd",
      "none_detail": "Maakt een dagelijkse Windows-taak om {time} (schtasks).",
      "create": "Taak maken",
      "remove": "Taak verwijderen",
      "moved": "App is verplaatst – maak de taak opnieuw",
      "moved_detail": "De geplande taak start nog steeds {cmd}. Opnieuw maken gebruikt de huidige app-map.",
      "recreate": "Taak opnieuw maken",
      "unknown": "Taakstatus onbekend",
      "unknown_detail": "De Windows-taakplanner reageerde niet. De instelling blijft ongewijzigd.",
      "recheck": "Opnieuw controleren"
    },
    "appearance": {
      "reduce_effects": {
        "label": "Effecten verminderen",
        "help": "Schakelt scanlines, glitch en alle animaties uit."
      },
      "scanlines": {
        "label": "Scanlines en ruis",
        "help": "Fijne overlay over de hele interface."
      },
      "pulse_bpm": {
        "label": "Kickpuls",
        "help": "De beat waarop de voortgangsbalk pulseert."
      }
    },
    "pulse_preview": {
      "label": "Voorbeeld",
      "help": "Zo pulseert een lopende download.",
      "off": "Effecten verminderd"
    },
    "versions": {
      "plugin": "PO-Token-plug-in",
      "was": "eerder {v}"
    },
    "update": {
      "label": "yt-dlp en plug-in",
      "help": "YouTube verandert voortdurend. Werk bij fouten eerst bij (pip in de venv).",
      "button": "yt-dlp en plug-in bijwerken",
      "running": "Bijwerken …",
      "last_check": "Laatste controle",
      "restart": "<b>Herstart nodig.</b> yt-dlp is bijgewerkt. Zoeken en downloads zijn geblokkeerd totdat HCLoader opnieuw is gestart; de wachtrij blijft bewaard.",
      "restart_title": "Herstart nodig",
      "restart_text": "yt-dlp is bijgewerkt. Sluit HCLoader en start het opnieuw – tot dan zijn zoeken en downloads geblokkeerd, de wachtrij blijft bewaard.",
      "out_live": "Uitvoer · loopt al {t}",
      "out_done": "Uitvoer · klaar na {t}",
      "out_failed": "Uitvoer · mislukt",
      "out_last": "Uitvoer",
      "waiting": "pip starten …"
    },
    "maintenance": {
      "check_updates_on_start": {
        "label": "Bij start op updates controleren",
        "help": "yt-dlp en PO-Token-plug-in, hooguit één keer per dag."
      },
      "check_app_updates_on_start": {
        "label": "Bij start op HCLoader-updates controleren",
        "help": "Vraagt GitHub één keer per start om een nieuwe versie. Er wordt niets gedownload totdat je klikt."
      },
      "apply_update_on_exit": {
        "label": "Update installeren bij afsluiten",
        "help": "Een gedownloade update wordt geïnstalleerd wanneer HCLoader sluit (“Later”). Uit: hij wordt bij de volgende start opnieuw aangeboden."
      },
      "update_repo": {
        "label": "Updatebron (GitHub)",
        "help": "Repo in het formaat “eigenaar/repo”. Alleen wijzigen voor forks."
      },
      "import_fingerprint": {
        "label": "Importeren: vergelijken op audio",
        "help": "Bestanden zonder id worden vergeleken via hun audio-vingerafdruk (vereist ffmpeg)."
      },
      "import_move": {
        "label": "Importeren: naar de muziekmap verplaatsen",
        "help": "Standaard voor nieuwe imports. Uit: bestanden blijven waar ze zijn."
      },
      "backup_folder": {
        "label": "Back-upmap",
        "help": "Waar back-upbestanden worden opgeslagen. Leeg: „backups” in de gegevensmap.",
        "ph": "leeg = gegevensmap\\backups"
      }
    },
    "db": {
      "label": "Database",
      "help": "Status van alle video’s, bronnen en runs. Een back-up kopieert het bestand naar de map “backups”.",
      "backup": "DB-back-up maken",
      "backing_up": "Back-up maken …",
      "open": "Gegevensmap",
      "open_logs": "Logmap",
      "open_title": "De map met database, configuratie en back-ups openen",
      "open_logs_title": "De map met de logbestanden openen",
      "info": {
        "one": "{n} item · {mb} MB",
        "other": "{n} items · {mb} MB"
      },
      "last": "Laatste back-up",
      "never": "nog geen",
      "keep": "De 10 nieuwste back-ups blijven bewaard, oudere worden bij de volgende back-up verwijderd.",
      "backups": "Back-ups",
      "backups_more": "+ {n} oudere in de map “backups”",
      "fresh": "nieuw"
    },
    "reset_all": {
      "label": "Alle instellingen",
      "help": "Zet alle tabbladen terug op de standaardwaarden. Database en muziekbestanden blijven onaangeroerd.",
      "button": "Alles herstellen"
    },
    "festivals": {
      "collector_searches_per_hour": {
        "label": "Zoekopdrachten per uur",
        "help": "‘Ontbrekende sets zoeken’ verdeelt de zoekopdrachten gelijkmatig (10 = één per 6 min). Daarnaast geldt de algemene limiet voor zoekopdrachten per uur."
      },
      "collector_results_per_search": {
        "label": "Resultaten per zoekopdracht",
        "help": "Hoeveel resultaten één zoekopdracht naar een ontbrekende set bekijkt (één verzoek per zoekopdracht)."
      },
      "collector_auto_confirm": {
        "label": "Automatisch bevestigen vanaf",
        "help": "Vanaf deze zekerheid telt een treffer zonder je bevestiging – alleen met DJ, festival en jaar in de titel. Alles daaronder wacht op een klik."
      },
      "detect": {
        "label": "Automatisch herkennen",
        "help": "Wijst festival of reeks, jaar, stage en soort set toe aan nieuwe resultaten en downloads. Handmatig ingestelde waarden worden nooit overschreven."
      },
      "min_confidence": {
        "label": "Herkenningsdrempel",
        "help": "Zekerheid vanaf waar een treffer wordt toegewezen. Daaronder verschijnt hij alleen als suggestie die je kunt overnemen."
      },
      "year_from_upload_date": {
        "label": "Jaar uit de uploaddatum",
        "help": "Staat er geen jaartal in de titel, dan geldt het uploadjaar (telt als minder zeker)."
      },
      "match_description": {
        "label": "Ook de beschrijving doorzoeken",
        "help": "Zoekt festivalnamen ook in de opgeslagen beschrijving."
      },
      "extra_stages": {
        "label": "Extra stages",
        "help": "Stagenamen naast de ingebouwde (RED, BLUE, BLACK, UV, Mainstage …).",
        "ph": "+ stage"
      }
    },
    "fest_types": {
      "label": "Eigen termen voor soorten sets",
      "help": "Woorden in de titel die op een soort set wijzen. Ze worden vóór de ingebouwde termen gecontroleerd.",
      "ph": "Term in de titel",
      "add": "Term"
    },
    "fest_test": {
      "label": "Titel testen",
      "help": "Toont wat de herkenning in een titel vindt. Er wordt niets opgeslagen; de opgeslagen instellingen gelden.",
      "ph": "bijv. Defqon.1 2024 | RED | Closing Ceremony",
      "none": "Niets herkend",
      "assigned": "zou worden toegewezen",
      "suggested": "alleen suggestie"
    },
    "fest_status": {
      "title": "{assigned} van {total} mixes toegewezen",
      "last": "Laatste doorloop",
      "help": "Loopt offline over de bestaande bibliotheek. Handmatige waarden blijven; bestanden worden niet opnieuw getagd of verplaatst.",
      "button": "Festivals nu toewijzen",
      "running": "Toewijzen … {done} / {total}"
    },
    "series": {
      "hint": "Bekende festivals, radioshows en podcasts. Wijzigingen in deze lijst worden direct opgeslagen.",
      "add": "Reeks",
      "show_hidden": "Verborgen tonen",
      "reset_all": "Ingebouwde reeksen herstellen",
      "builtin": "ingebouwd",
      "own": "eigen",
      "modified": "aangepast",
      "hidden": "verborgen",
      "no_aliases": "geen aliassen",
      "enable": "Deze reeks herkennen",
      "hide": "Verbergen",
      "restore": "Terugzetten",
      "new_title": "Nieuwe reeks",
      "edit_title": "Reeks bewerken",
      "name": "Naam",
      "kind": "Soort",
      "default_genre": "Standaardgenre",
      "aliases": "Aliassen",
      "aliases_help": "Andere schrijfwijzen. Eén treffer in de titel volstaat.",
      "weak_aliases": "Zwakke aliassen",
      "weak_help": "Alledaagse woorden die alleen samen met een jaartal tellen.",
      "variants": "Varianten",
      "variants_help": "Eigen edities, bijv. Australia of at Home.",
      "channels": "Kanalen van de organisator",
      "channels_help": "Kanaalnaam, ID of URL. Verhoogt alleen de zekerheid."
    },
    "watchlist": {
      "backfill_max_entries": {
        "label": "Max. items per bron",
        "help": "‘Alles inlezen (eenmalig)’ in de watchlist leest maximaal zoveel items van een kanaal of playlist."
      },
      "backfill_requests_per_hour": {
        "label": "Verzoeken per uur",
        "help": "Paginaverzoeken van ‘Alles inlezen’ worden gelijkmatig verdeeld (120 = één per 30 s); de normale tussenpauze en de backoff gelden ook. Een geplande run (Taakplanner) gaat met maximaal zoveel verzoeken verder."
      }
    },
    "loudness": {
      "analyse_after_download": {
        "label": "Analyseren na elke download",
        "help": "Meet de luidheid (EBU R128) en berekent de golfvorm direct na een download – offline, met lage prioriteit, één bestand tegelijk."
      },
      "write_tags": {
        "label": "ReplayGain-tags schrijven",
        "help": "Schrijft REPLAYGAIN_TRACK_GAIN/PEAK (MP3, M4A) of R128_TRACK_GAIN (Opus) in het bestand, zodat ook andere spelers het gebruiken. De audio wordt nooit opnieuw gecodeerd."
      },
      "waveforms": {
        "label": "Golfvormen vooraf berekenen",
        "help": "Berekent golfvormen ook tijdens de analyse. Uit: pas wanneer een set voor het eerst wordt afgespeeld."
      }
    },
    "analysis": {
      "title": "{done} van {total} bestanden geanalyseerd",
      "counts": "{tagged} getagd · {waves} golfvormen · {failed} mislukt",
      "help": "Loopt offline over de bibliotheek, één bestand tegelijk met lage prioriteit – geen netwerk, de audio blijft onaangeroerd. Altijd te annuleren.",
      "button": "Nieuwe bestanden analyseren",
      "button_n": "{n} nieuwe analyseren",
      "all": "Alles opnieuw analyseren",
      "all_title": "Elk bestand opnieuw meten (bijv. na het vervangen van bestanden buiten de app)",
      "running": "Analyseren … {done} / {total}",
      "no_ffmpeg_title": "ffmpeg ontbreekt",
      "no_ffmpeg": "Luidheid en golfvormen hebben ffmpeg nodig (bin\\ffmpeg.exe, geïnstalleerd door setup.ps1). Instellingen › Onderhoud toont de status."
    },
    "playlists": {
      "folder": {
        "label": "Playlistmap",
        "help": "Hier komen geëxporteerde playlists. Leeg = “Playlists” in de doelmap.",
        "ph": "“Playlists” in de doelmap"
      },
      "relative_paths": {
        "label": "Relatieve paden",
        "help": "Items relatief ten opzichte van de playlist, zodat hij blijft werken als de muziekmap verhuist (bijv. naar een USB-stick). Bestanden op een ander station krijgen altijd het volledige pad."
      },
      "sync_after_download": {
        "label": "Opgeslagen playlists bijwerken na downloads",
        "help": "Playlists die met “Bijwerken” zijn geëxporteerd, worden na elke download opnieuw geschreven – alleen lokaal, geen netwerk."
      }
    },
    "playlists_saved": {
      "label": "Opgeslagen playlists",
      "help": "Elke export wordt hier onthouden. “Bijwerken” schrijft hem na downloads opnieuw.",
      "none": "Nog geen playlists geëxporteerd – gebruik “M3U” in de bibliotheek, op een DJ-pagina of in een checklist.",
      "gone": "bestand ontbreekt",
      "sync": "Bijwerken",
      "sync_title": "Deze playlist na downloads opnieuw schrijven",
      "forget": "Uit de lijst halen (het bestand blijft)",
      "now": "Nu bijwerken"
    },
    "notifications": {
      "enabled": {
        "label": "Windows-meldingen",
        "help": "Een melding tonen in het Windows-meldingencentrum – ook na een geplande controle terwijl de app dicht is."
      },
      "new_sets": {
        "label": "Nieuwe sets in de inbox",
        "help": "Een watchlist-controle (in de app of gepland) vond nieuwe sets."
      },
      "downloads_done": {
        "label": "Downloads voltooid",
        "help": "Eén melding per downloadronde met het aantal sets en hun titels."
      },
      "downloads_failed": {
        "label": "Downloads mislukt",
        "help": "Eén melding per ronde als een download mislukte. Details blijven onder Downloads."
      },
      "quiet_hours": {
        "label": "Stille uren",
        "help": "Geen meldingen in deze tijd. Wat er gebeurde, volgt daarna als één samenvatting."
      },
      "quiet_from": {
        "label": "Van",
        "help": "Begin van de stille uren (24 u)."
      },
      "quiet_to": {
        "label": "Tot",
        "help": "Einde van de stille uren. Vroeger dan het begin = over middernacht (bv. 22:00–07:00)."
      }
    },
    "notify": {
      "on": "Meldingen aan",
      "off": "Meldingen uit",
      "detail": "Getoond via {backend}. Meerdere gebeurtenissen kort na elkaar worden één melding.",
      "backend_powershell": "Windows PowerShell (onderdeel van Windows)",
      "backend_winrt": "de Windows-meldings-API (pywinrt)",
      "test": "Test sturen",
      "testing": "Versturen …",
      "test_sent": "Testmelding verstuurd – kijk rechtsonder op het scherm.",
      "unavailable": "Windows-meldingen niet beschikbaar",
      "unavailable_detail": "Dit systeem kan ze niet tonen (Windows PowerShell ontbreekt of is geblokkeerd). Gebeurtenissen gaan alleen naar het logboek."
    },
    "media_server": {
      "type": {
        "label": "Mediaserver",
        "help": "Welke server na downloads zijn bibliotheek opnieuw moet scannen. Uit = HCLoader neemt geen contact op met een mediaserver."
      },
      "url": {
        "label": "Serveradres",
        "help": "Adres in je thuisnetwerk, bv. http://192.168.1.10:32400 (Plex) of http://nas:8096 (Jellyfin). Alleen dit adres wordt gecontacteerd.",
        "ph": "http://192.168.1.10:32400"
      },
      "server_root": {
        "label": "Map op de server",
        "help": "Waar de server je doelmap ziet (NAS, Docker), bv. /data/music/HCLoader. Leeg = hetzelfde pad als hier. Nodig om alleen de nieuwe mappen te scannen.",
        "ph": "zelfde pad als de doelmap"
      },
      "delay_seconds": {
        "label": "Wachten voor het scannen",
        "help": "Na de laatste download zo lang wachten – meerdere downloads worden dan één scan."
      },
      "verify_tls": {
        "label": "Certificaat controleren",
        "help": "Voor https://-adressen. Alleen uitzetten bij een zelfondertekend certificaat in je thuisnetwerk."
      }
    },
    "ms": {
      "off": "Geen mediaserver",
      "off_detail": "Kies hieronder Plex of Jellyfin om de bibliotheek na downloads opnieuw te laten scannen.",
      "unsaved": "Niet-opgeslagen wijzigingen – de scan gebruikt de opgeslagen instellingen.",
      "on": "{server} wordt na downloads bijgewerkt",
      "last_ok": "Laatste scan {t} ({n} nieuwe bestanden)",
      "last_fail": "Laatste scan {t} mislukt",
      "never": "Nog geen scan",
      "all_libraries": "Alle bibliotheken",
      "no_secret": "Nog geen token / API-sleutel opgeslagen – voer hem hieronder in en test de verbinding.",
      "scan_now": "Nu scannen",
      "scanning": "Aanvragen …",
      "scan_sent": "Scan aangevraagd – de server leest de bibliotheek op de achtergrond in.",
      "secret_plex": {
        "label": "Plex-token",
        "help": "Je X-Plex-Token (Plex Web › een item › Info › XML bekijken: “X-Plex-Token=” in het adres). Na een geslaagde test opgeslagen in Windows Referentiebeheer – nooit in config.yaml of het logboek."
      },
      "secret_jellyfin": {
        "label": "Jellyfin-API-sleutel",
        "help": "Dashboard › API-sleutels › “+”. Na een geslaagde test opgeslagen in Windows Referentiebeheer – nooit in config.yaml of het logboek."
      },
      "secret_ph": "hier plakken",
      "secret_kept": "opgeslagen – leeg laten om te behouden",
      "stored_short": "opgeslagen",
      "stored_title": "Opgeslagen in Windows Referentiebeheer",
      "forget": "Verwijderen",
      "forgotten": "Token verwijderd uit Windows Referentiebeheer",
      "connect": {
        "label": "Verbinding",
        "help": "Controleert adres en token en laadt de lijst met bibliotheken. Twee korte verzoeken aan je server, verder niets."
      },
      "test": "Verbinding testen",
      "testing": "Testen …",
      "test_ok": "Verbonden met {name} (versie {v}).",
      "test_libs": "{n} bibliotheken gevonden.",
      "stored": "Token opgeslagen.",
      "library": {
        "label": "Bibliotheek",
        "help": "Welke bibliotheek gescand wordt. “Alle bibliotheken” scant alles (trager op grote servers)."
      },
      "lib_paths": "Mappen op de server: {p}"
    },
    "platform": {
      "enabled": {
        "label": "{p} gebruiken",
        "help": "Uit: geen {p}-zoekopdrachten, geen controle van {p}-bronnen en geen {p}-downloads. Reeds gedownloade items blijven in de bibliotheek."
      },
      "sleep_requests": {
        "label": "Pauze tussen verzoeken",
        "help": "Wachttijd tussen metadataverzoeken aan {p} (zoeken, volglijst)."
      },
      "sleep_interval": {
        "label": "Downloadpauze – minimum",
        "help": "Na elke {p}-download volgt een willekeurige pauze tussen minimum en maximum."
      },
      "max_sleep_interval": {
        "label": "Downloadpauze – maximum",
        "help": "Bovengrens van de willekeurige pauze."
      },
      "limit_rate_mb": {
        "label": "Downloadsnelheid",
        "help": "Maximale bandbreedte. 0 = onbeperkt (niet aanbevolen)."
      },
      "max_downloads_per_run": {
        "label": "Max. downloads per run",
        "help": "Aparte teller voor {p}. De rest blijft in de wachtrij."
      },
      "max_downloads_per_day": {
        "label": "Max. downloads per dag",
        "help": "Aparte teller voor {p}, handmatige en automatische downloads samen."
      },
      "max_searches_per_hour": {
        "label": "Max. zoekopdrachten per uur",
        "help": "Aparte teller voor {p}."
      },
      "backoff_initial_hours": {
        "label": "Backoff – beginwaarde",
        "help": "Blokkeertijd nadat {p} te veel verzoeken meldde (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Backoff – maximum",
        "help": "De blokkeertijd verdubbelt bij elke volgende blokkade tot deze waarde."
      }
    },
    "reupload": {
      "enabled": {
        "label": "Heruploads herkennen",
        "help": "Berekent offline met ffmpeg een compacte audiovingerafdruk per set en vergelijkt nieuwe downloads met je bibliotheek. Een treffer wordt gemarkeerd als ‘Waarschijnlijk herupload van …’ – er wordt niets automatisch verwijderd."
      },
      "fingerprint_after_download": {
        "label": "Vingerafdruk na elke download",
        "help": "Eén bestand tegelijk met lage prioriteit, na de luidheidsanalyse. Uit: alleen de bibliotheekvergelijking hieronder."
      },
      "precheck": {
        "label": "Vóór het downloaden controleren",
        "help": "Vergelijkt vóór een download ook duur (±5 s) en titel met de bibliotheek op hetzelfde platform – zonder extra verzoek. Treffers gaan naar de inbox in plaats van de wachtrij en tonen ‘Waarschijnlijk al gedownload’."
      },
      "head_minutes": {
        "label": "Minuten vanaf het begin",
        "help": "Hoeveel van het begin in de vingerafdruk gaat. Meer = veiliger bij sets met een lange identieke intro, iets trager."
      },
      "windows": {
        "label": "Extra vensters",
        "help": "Vensters van 30 seconden op vaste tijden: de helft vanaf het begin (5, 10, 15 … min), de helft voor het einde (2, 6, 12 … min), zodat een kopie met een langere intro of outro toch overeenkomt. Hiermee worden twee verschillende sets met dezelfde openingstrack onderscheiden. 0 = alleen het begin."
      },
      "min_score": {
        "label": "Drempel voor een treffer",
        "help": "Aandeel overeenkomende vingerafdruk-hashes vanaf wanneer een set als herupload telt. Lager = vindt meer, maar meer valse treffers."
      },
      "title": "{done} van {total} bestanden met vingerafdruk",
      "marks": "{open} open · {linked} gekoppeld · {kept} behouden",
      "help": "Loopt offline door de bibliotheek, één bestand tegelijk met lage prioriteit – zonder netwerk, de audio blijft onveranderd. Altijd te annuleren.",
      "button": "Nieuwe bestanden vergelijken",
      "button_n": "{n} nieuwe vergelijken",
      "all": "Alles opnieuw vergelijken",
      "all_title": "Elke vingerafdruk opnieuw berekenen (bv. na gewijzigde vensters) – je beslissingen blijven",
      "running": "Vergelijken … {done} / {total} · {found} gevonden",
      "show": "{n} tonen in de bibliotheek",
      "no_ffmpeg": "Vingerafdrukken hebben ffmpeg nodig (bin\\ffmpeg.exe, geïnstalleerd door setup.ps1). Instellingen › Onderhoud toont de status."
    },
    "pace": {
      "desc_gentle": "Standaard. De pauzes en limieten hieronder gelden ongewijzigd.",
      "desc_more": "Tot 100 resultaten per zoekopdracht, exacte lengte/datum voor resultaten zonder, hoogstens 1 s tussen verzoeken, 10–30 s tussen downloads, minstens 60 zoekopdrachten per uur. Overschrijft strengere waarden hieronder.",
      "desc_unlimited": "Geen pauzes tussen verzoeken of downloads, geen uurlimiet voor zoekopdrachten, geen snelheidslimiet, tot 200 resultaten per zoekopdracht. De downloadlimieten per run en per dag blijven.",
      "warn": "<b>YouTube kan je IP-adres terecht blokkeren – tijdelijk of langer.</b> Gebruik op eigen risico. De backoff na HTTP 429 / botcontrole blijft actief, zodat een blokkade niet verder wordt belast."
    },
    "backup": {
      "label": "Back-upbestand",
      "help": "Eén bestand met database, instellingen (zonder wachtwoorden en tokens), downloadarchief en metadata – bijv. om naar een nieuwe pc te verhuizen.",
      "create": "Back-up maken",
      "creating": "Opslaan …",
      "restore": "Herstellen …",
      "restoring": "Herstellen …",
      "open": "Back-upmap",
      "open_title": "De map met de back-upbestanden openen",
      "note": "Bij herstellen wordt eerst de huidige stand als back-up opgeslagen. Muziekbestanden horen niet bij een back-up.",
      "too_new": "Deze back-up komt van een nieuwere HCLoader – werk eerst bij."
    },
    "care": {
      "label": "Collectie",
      "help": "Importeer mixes die je al hebt, of controleer de bibliotheek op ontbrekende bestanden en kapotte tags.",
      "import": "Collectie importeren …",
      "check": "Bibliotheek controleren …"
    },
    "diag": {
      "label": "Diagnosepakket",
      "help": "Een ZIP met logs, versies en instellingen voor een foutmelding.",
      "create": "Diagnosepakket maken",
      "creating": "Verzamelen …",
      "note": "Wachtwoorden, tokens en cookies worden verwijderd; je gebruikersnaam in paden wordt vervangen. Geen muziek en geen database."
    },
    "tempo": {
      "analyse_after_download": {
        "label": "Na elke download analyseren",
        "help": "Meet tempo en toonsoort offline met ffmpeg op lage prioriteit. Geen netwerktoegang."
      },
      "write_tags": {
        "label": "BPM-/toonsoort-tags schrijven",
        "help": "TBPM en TKEY in het bestand. „Eigen bestanden” raakt alleen bestanden die HCLoader zelf heeft gedownload, nooit geïmporteerde."
      },
      "genre_hint": {
        "label": "Genresuggestie op basis van BPM",
        "help": "Ongesorteerde mixen krijgen een suggestie (bijv. 200 BPM → Uptempo). Alleen een hint, wordt nooit automatisch toegepast."
      }
    },
    "tempo_status": {
      "title": "{done} van {total} bestanden gemeten",
      "counts": "{tagged} getagd · {failed} mislukt",
      "help": "Loopt offline door de bibliotheek, één bestand tegelijk op lage prioriteit. Altijd te annuleren en gaat later verder waar hij stopte.",
      "button": "Nieuwe bestanden meten",
      "button_n": "{n} nieuwe meten",
      "all": "Alles opnieuw meten",
      "all_title": "Elk bestand opnieuw meten (bijv. na het vervangen van bestanden buiten de app)",
      "running": "Meten … {done} / {total}",
      "no_numpy_title": "numpy ontbreekt",
      "no_numpy": "BPM- en toonsoortherkenning heeft het Python-pakket numpy nodig. Voer setup.ps1 opnieuw uit of werk de app bij.",
      "no_ffmpeg": "BPM- en toonsoortherkenning heeft ffmpeg nodig (bin\\ffmpeg.exe, geïnstalleerd door setup.ps1). Instellingen › Onderhoud toont de status."
    },
    "setup": {
      "label": "Installatie-assistent",
      "help": "Taal, hulpprogramma’s, muziekmap, YouTube-tempo, interesses, suggesties voor de volglijst en analyse – stap voor stap.",
      "button": "Installatie-assistent openen"
    },
    "dj_export_open": {
      "label": "Export voor DJ-software",
      "help": "rekordbox-XML, Serato-crates, M3U8 of CSV – alleen in bestanden die jij kiest.",
      "button": "DJ-export openen"
    },
    "dj_export": {
      "folder": {
        "label": "Exportmap",
        "help": "Waar rekordbox-XML-, CSV- en M3U8-exports komen. Leeg = ‘DJ export’ in de doelmap.",
        "ph": "‘DJ export’ in de doelmap"
      },
      "serato_folder": {
        "label": "Map voor Serato-crates",
        "help": "Meestal Muziek\\_Serato_\\Subcrates, of _Serato_\\Subcrates op een externe schijf. Leeg = die map als hij bestaat, anders ‘Serato’ in de exportmap.",
        "ph": "Muziek\\_Serato_\\Subcrates"
      },
      "memory_cues": {
        "label": "Memory cues",
        "help": "rekordbox: trackbegins uit tracklists worden memory cues."
      },
      "hot_cues": {
        "label": "Hot cues",
        "help": "rekordbox: de eerste acht trackbegins worden ook hot cues A–H."
      },
      "beat_grid": {
        "label": "Beatgrid",
        "help": "rekordbox: een beatgrid uit de gemeten BPM schrijven, vanaf 0:00. Uit = rekordbox analyseert het."
      },
      "csv_delimiter": {
        "label": "CSV-scheidingsteken",
        "help": "Puntkomma voor Excel met Duitse of Zwitserse landinstellingen."
      }
    },
    "recognition": {
      "include_library": {
        "label": "Tracks uit de bibliotheek gebruiken",
        "help": "Gedownloade bestanden tot de lengte hieronder gelden als losse tracks en komen in de index. Langere bestanden zijn mixes."
      },
      "tracks_folder": {
        "label": "Extra map met tracks",
        "help": "Een map met je eigen losse tracks (MP3, FLAC, WAV …), offline gelezen inclusief submappen. Leeg = geen.",
        "ph": "bv. D:\\Muziek\\Tracks"
      },
      "max_track_minutes": {
        "label": "Langste losse track",
        "help": "Bestanden tot deze lengte gelden als tracks; langere worden als mixes behandeld en overgeslagen."
      },
      "pitch_range": {
        "label": "Tempotolerantie",
        "help": "Hoeveel een dj een track sneller of trager kan hebben gespeeld (pitch ±). Meer vindt meer, maar zoekt trager. 0 = alleen origineel tempo."
      },
      "key_lock": {
        "label": "Ook met key lock",
        "help": "Zoekt ook tracks waarvan het tempo veranderd is zonder de toonhoogte (master tempo / key lock). Iets trager."
      },
      "service": {
        "label": "Herkenningsdienst",
        "help": "Standaard uit. AudD herkent tracks die niet in je index staan – vraagt je eigen API-sleutel en kan geld kosten."
      },
      "service_consent": {
        "label": "Fragmenten versturen toestaan",
        "help": "Korte audiofragmenten van niet-herkende gaten worden naar de externe dienst gestuurd. Zonder deze toestemming wordt niets verstuurd."
      },
      "service_max_per_mix": {
        "label": "Verzoeken per mix",
        "help": "Hoogstens zoveel fragmenten per mix, de langste gaten eerst."
      },
      "service_max_per_hour": {
        "label": "Verzoeken per uur",
        "help": "Uurlimiet over alle mixes. Weigert de dienst (HTTP 429 of limiet bereikt), dan pauzeert hij een tijd – geen herhalingen."
      },
      "snippet_seconds": {
        "label": "Lengte van fragmenten",
        "help": "Lengte van elk verstuurd fragment. 10–12 s is meestal genoeg."
      }
    },
    "recog_status": {
      "title": "{n} eigen tracks in de index",
      "detail": "{size} MB · {folder} uit de map · {failed} onleesbaar",
      "help": "Offline opgebouwd met ffmpeg, één bestand tegelijk met lage prioriteit. Nieuwe tracks komen voor elke zoekbeurt automatisch erbij.",
      "button": "Index bijwerken",
      "all": "Alles opnieuw opbouwen",
      "all_title": "Alle tracks opnieuw lezen (bv. na het vervangen van bestanden)",
      "running": "Indexeren … {done} / {total}",
      "done": "Index bijgewerkt: {n} tracks erbij, {failed} onleesbaar.",
      "cancelled": "Index gepauzeerd na {n} tracks – gaat de volgende keer verder.",
      "no_tools_title": "Herkenning niet beschikbaar",
      "no_numpy": "Trackherkenning heeft het Python-pakket numpy nodig. Voer setup.ps1 opnieuw uit of werk de app bij.",
      "no_ffmpeg": "Trackherkenning heeft ffmpeg nodig (bin\\ffmpeg.exe, geïnstalleerd door setup.ps1). Instellingen › Onderhoud toont de status.",
      "ram": "{ram} MB geheugen tijdens het herkennen",
      "ram_high": "De index gebruikt ongeveer {ram} MB geheugen terwijl een mix wordt herkend (daarna vrij). Een kortere «Langste losse track» of minder maptracks houden het lager.",
      "stale": "De map met tracks is niet bereikbaar – de tracks blijven in de index tot de map terug is."
    },
    "recog_key": {
      "label": "API-sleutel",
      "help": "Je eigen sleutel van de dienst. Opgeslagen in Windows Referentiebeheer – nooit in config.yaml of het logboek.",
      "ph": "API-sleutel plakken",
      "kept": "Opgeslagen – typ om te vervangen",
      "save": "Sleutel opslaan",
      "stored_short": "opgeslagen",
      "stored_title": "Opgeslagen in Windows Referentiebeheer",
      "session_title": "Alleen bewaard tot de app sluit (geen Referentiebeheer beschikbaar)",
      "forget": "Vergeten",
      "usage": "{hour} van {max} verzoeken dit uur · {month} deze maand",
      "backoff": "De dienst weigerde verzoeken – gepauzeerd tot {time}.",
      "consent_needed": "Er wordt niets verstuurd tot je hierboven het versturen van fragmenten toestaat.",
      "saved": "API-sleutel opgeslagen.",
      "forgotten": "API-sleutel vergeten."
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
        "auto": "Automatisch (systeemtaal)"
      }
    },
    "player": {
      "mode": {
        "internal": "Ingebouwde speler (aanbevolen)",
        "external": "Windows-standaardspeler"
      },
      "resume": {
        "ask": "Vragen",
        "auto": "Automatisch",
        "off": "Uit"
      }
    },
    "download": {
      "audio_format": {
        "mp3": "MP3",
        "original": "Origineel (Opus/M4A, geen conversie)"
      },
      "mp3_quality": {
        "320": "320 kbps CBR",
        "v0": "V0 VBR"
      }
    },
    "network": {
      "cookies_from_browser": {
        "none": "Uit",
        "edge": "Edge",
        "chrome": "Chrome",
        "firefox": "Firefox",
        "brave": "Brave"
      }
    },
    "media_server": {
      "type": {
        "off": "Uit",
        "plex": "Plex",
        "jellyfin": "Jellyfin"
      }
    },
    "throttle": {
      "pace": {
        "gentle": "Zuinig",
        "more": "Meer resultaten & details",
        "unlimited": "Zonder rekening te houden"
      }
    },
    "tempo": {
      "write_tags": {
        "off": "Uit",
        "own": "Eigen bestanden",
        "all": "Alle bestanden"
      }
    },
    "dj_export": {
      "csv_delimiter": {
        "comma": "Komma",
        "semicolon": "Puntkomma"
      }
    },
    "recognition": {
      "service": {
        "off": "Uit",
        "audd": "AudD"
      }
    }
  },
  "dlg": {
    "block": {
      "title": "Kanaal blokkeren",
      "text": "Video’s van “{ch}” worden niet meer getoond. Ongedaan maken kan onder Instellingen › Filters en trefwoorden.",
      "ok": "Blokkeren"
    },
    "ignore_all": {
      "title": "Treffers negeren",
      "text": {
        "one": "{n} treffer in de inbox als genegeerd markeren? Hij wordt niet gedownload en verschijnt niet meer in de inbox.",
        "other": "{n} treffers in de inbox als genegeerd markeren? Ze worden niet gedownload en verschijnen niet meer in de inbox."
      },
      "ok": "Negeren"
    },
    "del_source": {
      "title": "Bron verwijderen",
      "text": "“{name}” uit de volglijst verwijderen? Reeds gedownloade mixes blijven bewaard."
    },
    "del_mix": {
      "title": "Mix verwijderen",
      "text": "“{title}” wordt uit de bibliotheek verwijderd en het bestand wordt van schijf gewist:",
      "ok": "Bestand verwijderen",
      "warn": "<b>Dit kan niet ongedaan worden gemaakt.</b> Het audiobestand en een bijbehorend .cue-bestand worden gewist. De mix wordt als “genegeerd” gemarkeerd en <b>wordt niet opnieuw gedownload</b>.",
      "meta": "{dur} · {size}"
    },
    "outside_mix": {
      "title": "Alleen item verwijderen",
      "text": "Het bestand van “{title}” staat buiten de huidige doelmap en wordt daarom niet gewist:",
      "ok": "Alleen item verwijderen",
      "warn": "Het bestand blijft onaangeroerd staan waar het staat. Het item verdwijnt uit de bibliotheek, de mix wordt als “genegeerd” gemarkeerd en <b>wordt niet opnieuw gedownload</b>."
    },
    "remove_mix": {
      "title": "Item verwijderen",
      "text": "Het bestand van “{title}” is niet gevonden op de opgeslagen locatie:",
      "ok": "Item verwijderen",
      "warn": "Het item verdwijnt uit de bibliotheek. De mix wordt als “genegeerd” gemarkeerd en <b>wordt niet opnieuw gedownload</b>. Als het bestand ergens anders staat, blijft het onaangeroerd."
    },
    "backoff": {
      "title": "Backoff opheffen",
      "ok": "Toch opheffen",
      "text": "De blokkeertijd beschermt je: {p} meldde dat er te veel verzoeken binnenkwamen.",
      "warn": "<b>Hef alleen op als je zeker weet dat de blokkade voorbij is.</b> Als de app te vroeg opnieuw toegang probeert, kan {p} je IP langer of permanent beperken."
    },
    "reset_all": {
      "title": "Alles herstellen",
      "text": "Alle instellingen op alle tabbladen worden direct op de standaardwaarden gezet en opgeslagen.",
      "ok": "Herstellen"
    },
    "series_delete": {
      "title": "Reeks verwijderen?",
      "text": "“{name}” en de bijbehorende edities worden verwijderd.",
      "warn": {
        "one": "{n} mix verliest zijn toewijzing.",
        "other": "{n} mixes verliezen hun toewijzing."
      }
    },
    "series_hide": {
      "title": "Reeks verbergen?",
      "text": "“{name}” wordt niet meer herkend. Met “Verborgen tonen” haal je hem terug."
    },
    "series_reset": {
      "title": "Ingebouwde reeksen herstellen?",
      "text": "Alle ingebouwde reeksen keren terug naar de oorspronkelijke staat, verborgen reeksen komen terug. Je eigen reeksen blijven.",
      "ok": "Herstellen"
    },
    "reupload_del": {
      "title": "Herupload verwijderen?",
      "ok": "Bestand verwijderen",
      "text": "‘{title}’ is waarschijnlijk dezelfde mix als ‘{of}’. Dit nieuwere bestand verwijderen?",
      "note": "Het origineel blijft. Het item wordt op ‘genegeerd’ gezet en niet opnieuw gedownload."
    },
    "pace": {
      "title": "Overschakelen naar ‘Zonder rekening te houden’?",
      "text": "HCLoader stuurt zijn verzoeken dan zonder enige pauze en zonder uurlimiet naar YouTube.",
      "ok": "Op eigen risico gebruiken"
    },
    "restore": {
      "title": "Back-up herstellen",
      "text": "Dit vervangt de huidige bibliotheek, instellingen en het archief door de back-up.",
      "file": "Bestand",
      "created": "Gemaakt",
      "version": "HCLoader",
      "library": "Inhoud",
      "counts": {
        "one": "{n} set · {sources} bronnen · {playlists} playlists",
        "other": "{n} sets · {sources} bronnen · {playlists} playlists"
      },
      "migrate": "De back-up is ouder (databaseversie {from}) en wordt bijgewerkt naar versie {to}.",
      "stripped": "Wachtwoorden zijn niet in de back-up opgeslagen – je huidige blijven behouden.",
      "warn": "De huidige stand wordt eerst als back-up opgeslagen. Daarna herlaadt de app.",
      "ok": "Herstellen"
    }
  },
  "toast": {
    "enqueued": {
      "one": "{n} mix aan de wachtrij toegevoegd",
      "other": "{n} mixes aan de wachtrij toegevoegd"
    },
    "enqueued_none": "Niets toegevoegd – al in de wachtrij of gedownload",
    "enqueued_skipped": "{n} overgeslagen",
    "queue_cancelled": "Geannuleerd: {title}",
    "queue_removed": "Verwijderd: {title}",
    "queue_retry": "Opnieuw in de wachtrij: {title}",
    "queue_paused": "Wachtrij gepauzeerd",
    "queue_resumed": "Wachtrij hervat",
    "new_run": "Nieuwe run gestart",
    "ignored": "Genegeerd: {title}",
    "unignored": "Weer zichtbaar: {title}",
    "ignored_n": {
      "one": "{n} treffer genegeerd",
      "other": "{n} treffers genegeerd"
    },
    "opening": "{p} openen in de browser …",
    "watch_added": "Aan volglijst toegevoegd: {ch}",
    "blocked": "Kanaal geblokkeerd: {ch}",
    "genre_set": "Genre ingesteld: {genre}",
    "done": "Gedownload: {title}",
    "failed": "Mislukt: {title} – {error}",
    "wl_started": {
      "one": "Volglijst controleren ({n} bron, beperkt) …",
      "other": "Volglijst controleren ({n} bronnen, beperkt) …"
    },
    "wl_started_one": "“{name}” controleren …",
    "wl_none": "Geen actieve bron – niets te controleren",
    "wl_done": {
      "one": "Bron gecontroleerd: niets nieuws",
      "other": "Volglijst gecontroleerd: {n} bronnen, niets nieuws"
    },
    "wl_done_found": {
      "one": "Volglijst gecontroleerd: {n} nieuwe treffer",
      "other": "Volglijst gecontroleerd: {n} nieuwe treffers"
    },
    "wl_errors": {
      "one": "{n} bron met fouten",
      "other": "{n} bronnen met fouten"
    },
    "source_added": "Bron toegevoegd: {name}",
    "source_saved": "Bron opgeslagen: {name}",
    "source_deleted": "Bron verwijderd: {name}",
    "retagged": "Opnieuw getagd: {title}",
    "retagged_moved": "Opnieuw getagd en verplaatst: {title} → {path}",
    "deleted": "Verwijderd: {title}",
    "removed": "Item verwijderd: {title}",
    "folder_opening": "Map openen …",
    "copied": {
      "one": "{n} regel gekopieerd",
      "other": "{n} regels gekopieerd"
    },
    "copy_failed": "Kopiëren niet mogelijk",
    "copy_none": "Geen zichtbare regels",
    "settings_saved": "Instellingen opgeslagen",
    "settings_errors": {
      "one": "{n} invoer is ongeldig",
      "other": "{n} invoeren zijn ongeldig"
    },
    "backoff_cleared": "Backoff ({p}) handmatig opgeheven",
    "genre_moved": "Genre: {genre} – verplaatst naar {path}",
    "genre_retagged": "Genre: {genre} – tags bijgewerkt",
    "genre_entry_only": "Genre: {genre} – alleen het item is gewijzigd, het bestand is niet bereikbaar",
    "genre_failed": "Genre kon niet worden ingesteld: {error}",
    "task_created": "Taak aangemaakt in de Windows-taakplanner",
    "task_removed": "Taak verwijderd",
    "updated": "Bijgewerkt naar yt-dlp {v}",
    "up_to_date": "Al up-to-date (yt-dlp {v})",
    "update_failed": "Bijwerken mislukt",
    "restart_required": "Bijgewerkt – start HCLoader opnieuw zodat zoeken en downloads weer werken",
    "backup_done": "Back-up gemaakt: {path}",
    "reset_all": "Alle instellingen hersteld",
    "festival_entry_only": "“{name}” alleen in het item opgeslagen – het bestand is niet bereikbaar",
    "series_saved": "Reeks “{name}” opgeslagen",
    "series_deleted": "Reeks “{name}” verwijderd",
    "series_hidden": "Reeks “{name}” verborgen",
    "series_reset": "Ingebouwde reeksen hersteld",
    "assign_done": "Festivals toegewezen: {assigned} nieuw, {suggested} suggesties",
    "assign_cancelled": "Toewijzen afgebroken: {assigned} nieuw, {suggested} suggesties",
    "analysis_done": "Luidheid geanalyseerd: {n} bestanden ({failed} mislukt)",
    "analysis_cancelled": "Analyse geannuleerd na {n} bestanden",
    "fp_done": "Bibliotheek vergeleken: {n} bestanden, {found} waarschijnlijke heruploads",
    "fp_cancelled": "Vergelijken geannuleerd na {n} bestanden",
    "backup_file_done": "Back-up opgeslagen: {path}",
    "restored": "Back-up hersteld",
    "restored_reload": "Back-up hersteld – herladen …",
    "diag_done": "Diagnosepakket opgeslagen: {path}",
    "tempo_done": "BPM en toonsoort gemeten: {n} bestanden ({failed} mislukt)",
    "tempo_cancelled": "BPM-meting geannuleerd na {n} bestanden"
  },
  "upd": {
    "available": "Versie {v} beschikbaar",
    "available_sub": "Geïnstalleerd: {cur}",
    "download": "Downloaden",
    "notes": "Wijzigingen",
    "later": "Later",
    "close": "Sluiten",
    "cancel": "Annuleren",
    "retry": "Opnieuw proberen",
    "downloading": "Update {v} downloaden",
    "phase_download": "Downloaden",
    "phase_verify": "Controleren",
    "phase_prepare": "Voorbereiden",
    "ready": "Update {v} gereed",
    "ready_sub": "Om te installeren wordt HCLoader even gesloten en opnieuw gestart.",
    "restart_now": "Nu herstarten",
    "on_exit": "Bij afsluiten",
    "applying": "Update installeren …",
    "applying_sub": "HCLoader sluit zo en start opnieuw.",
    "error": "App-update mislukt",
    "blocked": "Automatisch bijwerken niet mogelijk",
    "notes_title": "Wijzigingen in versie {v}",
    "notes_empty": "Geen release-opmerkingen beschikbaar.",
    "notes_link": "Release op GitHub",
    "notes_all": "Alle wijzigingen tonen",
    "notes_less": "Alleen hoogtepunten tonen",
    "confirm_title": "Nu herstarten?",
    "confirm_ok": "Herstarten",
    "confirm_text": "HCLoader wordt gesloten, de update geïnstalleerd en de app opnieuw gestart. Een lopende download wordt geannuleerd en blijft in de wachtrij. Muziek, instellingen en database blijven ongewijzigd.",
    "on_exit_toast": "De update wordt geïnstalleerd wanneer HCLoader afsluit.",
    "later_toast": "De update blijft gereed en wordt bij de volgende start opnieuw aangeboden.",
    "section_label": "HCLoader-versie",
    "section_help": "Nieuwe versies komen van GitHub. Gegevens, instellingen en muziek blijven bij updates onaangeroerd; vóór een databasemigratie wordt automatisch een back-up gemaakt.",
    "current": "Geïnstalleerd",
    "latest": "Nieuwste",
    "checked": "Laatste controle",
    "check_now": "Nu controleren",
    "checking": "Controleren …",
    "st_idle": "Up-to-date",
    "st_available": "Nieuwe versie beschikbaar",
    "st_checking": "Controleren …",
    "st_downloading": "Downloaden …",
    "st_ready": "Klaar om te installeren",
    "st_applying": "Installeren …",
    "st_error": "Fout",
    "st_unknown": "Nog niet gecontroleerd",
    "up_to_date": "HCLoader is up-to-date (v{v})",
    "portable": "Draagbare versie",
    "installed": "Geïnstalleerd (setup)",
    "git": "Git-checkout",
    "from_repo": "van {repo} (niet de officiële bron)",
    "unverified": "zonder controlesom (alleen ZIP-integriteit gecontroleerd)",
    "rn_label": "Release-opmerkingen",
    "rn_help": "Wat er in elke versie veranderd is, uit de meegeleverde opmerkingen (werkt ook offline).",
    "rn_older": "Ouder",
    "rn_newer": "Nieuwer",
    "rn_pos": "{i} van {n}",
    "rn_installed": "geïnstalleerd",
    "rn_empty": "Geen release-opmerkingen gevonden.",
    "rn_version": "Versie",
    "notes_more": "meer"
  },
  "err": {
    "generic": "Onbekende fout",
    "bridge": "Fout in “{name}”: {msg}",
    "boot": "Starten mislukt: {msg}",
    "no_backend": "Geen verbinding met de backend"
  },
  "fatal": {
    "title": "Verbinding met de backend mislukt",
    "text": "De interface kreeg geen antwoord van het Python-deel van HCLoader. Er wordt niets getoond of opgeslagen dat niet echt is.",
    "waiting": "Nog steeds wachten op de backend …",
    "reload": "Opnieuw laden",
    "diag": "Diagnosepakket",
    "diag_hint": "Niet mogelijk zonder de backend. Start HCLoader met --diagnostics of voeg de bestanden uit de map „logs” in %APPDATA%\\HCLoader toe."
  },
  "fest": {
    "all": "Alle reeksen",
    "other": "Overig / niet toegewezen",
    "other_hint": "Geen festival",
    "sets": {
      "one": "{n} set",
      "other": "{n} sets"
    },
    "editions": {
      "one": "{n} editie",
      "other": "{n} edities"
    },
    "suggestions": {
      "one": "{n} suggestie",
      "other": "{n} suggesties"
    },
    "all_years": "Alle",
    "no_stage": "Geen stage",
    "kind": {
      "festival": "Festival",
      "radio": "Radioshow",
      "podcast": "Podcast"
    },
    "set_type": {
      "live_set": "Liveset",
      "closing_ceremony": "Closing ceremony",
      "opening": "Opening",
      "endshow": "Endshow",
      "full_show": "Volledige show",
      "warm_up": "Warm-up",
      "anthem": "Anthem",
      "episode": "Aflevering"
    },
    "change": "festival wijzigen",
    "change_manual": "handmatig ingesteld, klik om te wijzigen",
    "add": "Festival of reeks instellen",
    "suggested": "Onzekere suggestie: {name}",
    "accept": "Suggestie overnemen",
    "p_title": "Festival / reeks",
    "p_search": "Reeks zoeken …",
    "p_none": "Geen festival",
    "p_no_match": "Geen reeks gevonden",
    "p_year": "Jaar",
    "p_variant": "Variant",
    "p_stage": "Stage",
    "p_type": "Soort set",
    "p_apply": "Toepassen",
    "p_auto": "Terug naar automatisch"
  },
  "backfill": {
    "action": "Alles inlezen (eenmalig)",
    "action_title": "De volledige lijst van deze bron één keer pagina voor pagina inlezen – nieuwe treffers gaan naar de inbox",
    "again_title": "Alles opnieuw inlezen – alleen nog onbekende items komen erbij",
    "search_title": "Niet voor opgeslagen zoekopdrachten – een zoekopdracht levert maximaal 100 resultaten",
    "why_open": "Inlezen is al gestart – pauzeer of annuleer het onder de naam",
    "st_pending": "Wacht",
    "st_running": "Leest in …",
    "st_paused": "Gepauzeerd",
    "progress": "{n} / ~{total}",
    "progress_cap": "{n} / max. {cap}",
    "added": "+{n} in de inbox",
    "done_short": "Alles ingelezen {date}",
    "done_title": "Volledig ingelezen: {date} · {n} items",
    "note_title": "Laatste onderbreking",
    "pause": "Pauzeren",
    "resume": "Hervatten",
    "cancel": "Annuleren",
    "keep": "Verder inlezen",
    "dlg_title": "Alles van ‘{name}’ inlezen?",
    "dlg_text": "Leest de volledige lijst van deze bron één keer pagina voor pagina in – plat en goedkoop, via de begrenzer; er wordt niets gedownload. Treffers die door je filters komen, gaan naar de <b>inbox</b>, ook bij bronnen met automatische download. Video’s die je al kent komen er nooit dubbel in.",
    "dlg_requests": "verzoeken",
    "dlg_time": "duur",
    "dlg_entries": "items",
    "dlg_known": "Bekend van de laatste controle: <b>{n}</b> items.",
    "dlg_unknown": "De grootte is onbekend – voorzichtig geschat voor het maximum van {cap} items.",
    "dlg_capped": "Alleen de eerste {cap} items worden ingelezen (Instellingen › Planning).",
    "dlg_resume": "Gaat verder na {n} al gelezen items; hun pagina’s worden eerst opnieuw opgevraagd.",
    "dlg_headless": "Te groot voor een geplande run ({n} verzoeken per uur): als de app eerder wordt gesloten, gaat het alleen in de app verder.",
    "dlg_pace": "Maximaal {n} verzoeken per uur, gelijkmatig verdeeld. Een backoff (HTTP 429 / botcontrole), het sluiten van de app of een fout onderbreken alleen – het gaat later automatisch verder. Pauzeren of annuleren kan altijd.",
    "dlg_ok": "Inlezen starten",
    "dlg_ok_resume": "Verder inlezen",
    "dlg_cancel_title": "Inlezen annuleren?",
    "dlg_cancel_text": "Het inlezen van ‘{name}’ stopt en de voortgang vervalt. Treffers in de inbox blijven.",
    "toast_started": "‘{name}’ wordt volledig ingelezen – loopt op de achtergrond",
    "toast_done": "‘{name}’ volledig ingelezen – +{n} in de inbox",
    "toast_paused": "‘{name}’ gepauzeerd – ga verder met ‘Hervatten’",
    "toast_cancelled": "Inlezen van ‘{name}’ geannuleerd"
  },
  "collector": {
    "nav": "Verzamelaar",
    "open_title": "Festivalverzamelaar: alle sets van een festivaleditie bijeenbrengen met een checklist",
    "title": "Festivalverzamelaar",
    "sub": "Alle sets van één festivaleditie – volgens de timetable, met een checklist",
    "back_library": "Terug naar de bibliotheek",
    "back_list": "Alle checklists",
    "collect": "Deze editie verzamelen",
    "collect_title": "Checklist van alle sets van {name}: ontbrekende sets zoeken en downloaden",
    "open_checklist": "Checklist {n} / {total}",
    "sets": "Sets",
    "lists": "Checklists",
    "card_empty": "Nog geen sets",
    "new_title": "Nieuwe checklist",
    "new_text": "Kies een festival en een jaar. De sets komen uit de playlist van de organisator, een geplakte timetable of een meegeleverd bestand.",
    "new_ok": "Checklist openen",
    "f_series": "Festival / reeks",
    "f_series_ph": "Kiezen …",
    "f_series_other": "Radioshows & podcasts",
    "err_series": "Kies een festival of reeks.",
    "err_year": "Vul het jaar van de editie in.",
    "empty_title": "Nog geen checklist",
    "empty_text": "Een checklist somt elke set van één festivaleditie op en laat zien wat je al hebt.",
    "step1": "Kies hierboven het festival en het jaar.",
    "step2": "Importeer de playlist van de organisator of plak de timetable.",
    "step3": "Vink uit wat je niet wilt, zoek de ontbrekende sets en download.",
    "delete": "Checklist verwijderen",
    "dlg_delete_title": "Checklist verwijderen?",
    "dlg_delete_text": "De checklist van ‘{name}’ wordt met alle regels verwijderd. Een lopende zoekactie stopt.",
    "dlg_delete_keep": "Gedownloade bestanden, bibliotheekitems en opgeslagen treffers blijven staan.",
    "toast_deleted": "Checklist ‘{name}’ verwijderd",
    "in_library": "{n} in de bibliotheek",
    "show_library": "In de bibliotheek tonen ({n})",
    "more": "Meer",
    "st": {
      "found": "Gevonden",
      "queued": "In wachtrij",
      "downloaded": "Gedownload",
      "missing": "Ontbreekt",
      "ignored": "Genegeerd"
    },
    "filter_status": "Alleen tonen: {name}",
    "sources": "Bronnen",
    "src_playlist": "Playlist van organisator importeren",
    "src_paste": "Timetable plakken",
    "files": "Meegeleverde timetables",
    "src_add": "Regel toevoegen",
    "all_stages": "Alle stages",
    "all_days": "Alle dagen",
    "no_day": "Geen dag",
    "search": "Filteren op DJ …",
    "col_dj": "DJ / set",
    "col_when": "Dag / tijd",
    "col_status": "Status",
    "col_match": "Gevonden video",
    "source": {
      "playlist": "Playlist",
      "timetable": "Timetable",
      "file": "Timetablebestand",
      "manual": "Handmatig toegevoegd"
    },
    "edited": "Handmatig aangepast – deze waarden gaan voor op latere imports",
    "check_title": "Deze set verzamelen",
    "all_title": "Alles / niets selecteren (getoonde regels)",
    "m_none": "Nog niet gezocht",
    "m_searched": "Niets gevonden ({date})",
    "confirm": "Bevestigen",
    "confirm_title": "Onzekere treffer – bevestig dat dit de juiste set is",
    "reject_title": "Niet deze video – nooit meer voorstellen voor deze regel",
    "reject": "Treffer verwerpen",
    "candidates": "Andere treffers: {n}",
    "candidates_head": "Andere treffer gebruiken",
    "ignore": "Deze set negeren",
    "unignore": "Niet meer negeren",
    "delete_row": "Regel verwijderen",
    "f_artist": "DJ / artiest",
    "f_day": "Dag",
    "f_start": "Start",
    "f_end": "Einde",
    "add_ok": "Toevoegen",
    "err_artist": "DJ / artiest is verplicht.",
    "none_title": "Geen regels",
    "none_text": "Geen enkele regel past bij de huidige filters.",
    "rows_empty_title": "Deze checklist is leeg",
    "rows_empty_text": "Begin met de officiële playlist van de organisator – één vlakke opvraging dekt meestal de meeste sets. Of plak de timetable als tekst.",
    "checked_of": "van {total} aangevinkt",
    "select_all": "Alles selecteren",
    "select_none": "Geen",
    "shown": "{n} van {total} regels getoond",
    "to_confirm": "Te bevestigen: {n}",
    "to_confirm_title": "Onzekere treffers wachten op je bevestiging – klik om alleen die te tonen",
    "find": "Ontbrekende sets zoeken ({n})",
    "find_again": "Opnieuw zoeken ({n})",
    "find_title": "Zoekt aangevinkte sets zonder treffer, één voor één en gedoseerd – toont eerst een schatting",
    "find_again_title": "Alle sets zijn al gezocht – die zonder treffer opnieuw zoeken",
    "find_none": "Niets te zoeken – elke aangevinkte set heeft een treffer",
    "find_running": "De zoekactie loopt",
    "queue": "Aangevinkte downloaden ({n})",
    "queue_title": "Alle aangevinkte, bevestigde sets aan de downloadwachtrij toevoegen",
    "queue_none": "Niets te downloaden – geen aangevinkte set met een bevestigde, nog niet gedownloade treffer",
    "job_pending": "Wacht",
    "job_running": "Zoekt …",
    "job_paused": "Gepauzeerd",
    "job_hits": "Gevonden: {n}",
    "job_cancel": "Stoppen",
    "job_resume": "Hervatten",
    "imp_running": "Playlist wordt gelezen …",
    "imp_entries": "Items: {n}",
    "imp_hint": "vlakke opvraging, pagina per pagina",
    "imp_busy": "Er wordt al een playlist gelezen",
    "imp_added": "nieuw: {n}",
    "imp_merged": "samengevoegd: {n}",
    "imp_matched": "gevonden in de bibliotheek: {n}",
    "imp_unchecked": "uitgevinkt (te kort / aftermovie): {n}",
    "imp_invalid": "ongeldig: {n}",
    "pl_title": "Playlist van organisator importeren",
    "pl_text": "De officiële liveset-playlist van de organisator is de goedkoopste bron: één vlakke opvraging, er wordt niets gedownload. Elk item wordt een bevestigde regel; DJ, stage en settype komen uit de titel.",
    "pl_url": "Link naar de playlist",
    "pl_hint": "YouTube-playlist of SoundCloud-set. Te korte items, aftermovies en trailers worden uitgevinkt toegevoegd. Regels uit een timetable krijgen de bijpassende video.",
    "pl_ok": "Importeren",
    "pl_err_empty": "Plak de link van een playlist.",
    "toast_pl_started": "Playlist wordt gelezen – loopt op de achtergrond",
    "toast_pl_done": "Playlist gelezen –",
    "toast_pl_cancelled": "Playlistimport gestopt –",
    "tt_title": "Timetable plakken – {name}",
    "tt_text": "Plak de timetable als tekst of tabel. De preview laat zien hoe elke regel is gelezen: pas de interpretatie of losse regels aan tot het klopt. Er wordt pas iets opgeslagen bij het importeren.",
    "tt_input": "Timetable",
    "tt_preview": "Voorbeeld",
    "tt_placeholder": "Zaterdag – RED\n18:00 – 19:00 Headhunterz\n19:00 – 20:00 Sub Zero Project (Live)\n\nBLUE\nRebelion | 21:00–22:00",
    "tt_empty": "Hier verschijnen de herkende sets.",
    "tt_nothing": "Nog geen set herkend.",
    "tt_sum": "Sets: {n}",
    "tt_days": "Dagen: {n}",
    "tt_stages": "Stages: {n}",
    "tt_skipped": "Niet begrepen regels: {n}",
    "tt_ok": "Importeren ({n})",
    "tt_edit_hint": "Kies hoe een regel wordt gelezen, corrigeer cellen hier direct of negeer een regel. Als je de geplakte tekst wijzigt, wordt die opnieuw gelezen.",
    "tt_map": "Interpretatie",
    "tt_map_empty": "Plak een timetable – hier verschijnen de leesopties.",
    "tt_read_as": "Lezen als",
    "tt_mode_text": "Tekst",
    "tt_mode_table": "Tabel",
    "tt_sep": "Scheidingsteken",
    "tt_sep_tab": "Tab",
    "tt_sep_semicolon": "Puntkomma ;",
    "tt_sep_comma": "Komma ,",
    "tt_sep_pipe": "Verticale streep |",
    "tt_header": "Eerste regel is een kopregel",
    "tt_columns": "Kolommen",
    "tt_col": "Kolom {n}",
    "tt_col_role": "Betekenis van kolom {n}",
    "tt_role_artist": "DJ / artiest",
    "tt_role_stage": "Podium",
    "tt_role_day": "Dag",
    "tt_role_time": "Tijd (start–eind)",
    "tt_role_start": "Start",
    "tt_role_end": "Eind",
    "tt_role_set_type": "Settype",
    "tt_role_ignore": "Negeren",
    "tt_stage_from": "Podium uit",
    "tt_stage_auto": "Automatisch",
    "tt_stage_headings": "Kopregels",
    "tt_stage_prefix": "Begin van de regel (RED: …)",
    "tt_stage_none": "Geen podium",
    "tt_times": "Tijden zijn",
    "tt_times_auto": "Automatisch",
    "tt_times_start": "Alleen start",
    "tt_times_range": "Start–eind (eind = volgende set)",
    "tt_times_none": "Genegeerd",
    "tt_tz": "Tijdzoneverschil (uren)",
    "tt_tz_hint": "Wordt bij elke tijd opgeteld, bijv. 1 of -6. 0 laat de tijden zoals geplakt.",
    "tt_join": "Afgebroken regels samenvoegen",
    "tt_timed_only": "Alleen regels met een tijd zijn sets",
    "tt_credits": "MC-vermeldingen verwijderen",
    "tt_reset": "Herstellen",
    "tt_remembered": "Interpretatie onthouden voor {name}",
    "tt_h_read": "Lezen als",
    "tt_h_line": "Geplakte regel",
    "tt_line_role": "Hoe regel {n} wordt gelezen",
    "tt_kind_auto": "Auto: {kind}",
    "tt_kind_reset": "Automatisch",
    "tt_kind_set": "Set",
    "tt_kind_stage": "Podiumkop",
    "tt_kind_day": "Dagkop",
    "tt_kind_ignore": "Negeren",
    "tt_kind_skip": "Niet begrepen",
    "tt_kind_info": "Deel van een set",
    "tt_kind_header": "Kopregel",
    "tt_kind_joined": "Samengevoegd met de regel erboven",
    "tt_label": "Tekst van de kop",
    "tt_show_all": "Alle {n} regels tonen",
    "tt_show_less": "Eerste {n} regels tonen",
    "tt_dup": "dubbel – wordt één keer geïmporteerd",
    "toast_tt": "Timetable geïmporteerd –",
    "files_text": "Timetables die in de HCLoader-repository worden bijgehouden en met updates worden meegeleverd. Een import maakt de checklist van die editie aan.",
    "files_empty_title": "Nog geen timetables meegeleverd",
    "files_empty": "Alleen aantoonbaar juiste timetables worden meegeleverd – deze versie bevat er nog geen. Plak de timetable in plaats daarvan als tekst.",
    "files_how_title": "Een timetable bijdragen",
    "files_how": "Eén JSON-bestand per editie met de sets (artiest, stage, dag, start, einde) en een link naar de officiële timetable als bron. Stuur het in als issue of pull request op GitHub; de README naast de bestanden beschrijft het formaat.",
    "files_meta": "Sets: {n} · bijgewerkt {date}",
    "files_source": "officiële bron",
    "files_import": "Importeren",
    "files_broken": "Ongeldig bestand: {error}",
    "files_unknown": "Reeks hier onbekend of verborgen",
    "est_title": "Ontbrekende sets zoeken – {name}",
    "est_text": "Zoekt elke aangevinkte set zonder treffer, één voor één: <b>DJ + festival + jaar</b> als vlakke zoekopdracht via de throttle. Er wordt niets gedownload.",
    "est_requests": "zoekopdrachten",
    "est_left": "vrij dit uur",
    "est_again": "Alle sets zijn al gezocht – nu worden die zonder treffer opnieuw gezocht.",
    "est_offline": "Zojuist gratis gekoppeld aan je bibliotheek: {n}.",
    "est_resume": "Zet de onderbroken zoekactie voort.",
    "est_wait": "De zoeklimiet van dit uur is op – de eerste zoekopdracht start {t}.",
    "est_backoff": "Backoff actief tot {t} – eerder kan er geen zoekactie starten.",
    "est_pace": "Hoogstens {n} zoekopdrachten per uur, gelijkmatig verdeeld (ongeveer één per {min} min). Onzekere treffers wachten op je bevestiging. Een backoff, het sluiten van de app of een fout onderbreekt de zoekactie alleen – ze gaat automatisch verder.",
    "est_ok": "Zoeken starten",
    "est_ok_resume": "Zoeken voortzetten",
    "toast_find_started": "Ontbrekende sets van ‘{name}’ worden gezocht – loopt op de achtergrond",
    "toast_find_done": "Zoeken klaar – {n} van {total} gevonden",
    "toast_find_cancelled": "Zoeken gestopt – ‘Ontbrekende sets zoeken’ zet het voort",
    "toast_offline": "Gekoppeld aan je bibliotheek: {n} – zoeken niet nodig",
    "toast_confirmed": "‘{name}’ bevestigd",
    "toast_rejected": "Treffer van ‘{name}’ verworpen",
    "toast_ignored": "‘{name}’ genegeerd",
    "toast_unignored": "‘{name}’ wordt weer verzameld",
    "toast_row_added": "‘{name}’ toegevoegd",
    "toast_row_added_hit": "‘{name}’ toegevoegd – gevonden in de bibliotheek",
    "toast_row_saved": "‘{name}’ opgeslagen",
    "toast_row_retag": "‘{name}’ opgeslagen – het bestand wordt opnieuw getagd",
    "toast_row_deleted": "Regel ‘{name}’ verwijderd",
    "q_none": "Niets aan de wachtrij toegevoegd",
    "q_unconfirmed": "onbevestigd: {n}",
    "q_missing": "zonder treffer: {n}",
    "q_other": "niet te downloaden: {n}",
    "q_retag": "opnieuw getagd: {n}",
    "export": "Playlist",
    "export_title": "De gedownloade sets van deze checklist als M3U8-playlist exporteren"
  },
  "tracks": {
    "nav": "Tracks",
    "open_title": "Welke sets draaien een track? Doorzoek de tracklists van je bibliotheek",
    "title": "Tracks",
    "sub": "Welke sets draaien deze track?",
    "back": "Terug naar de bibliotheek",
    "search": "Artiest of titel, bv. Dragonborn",
    "n_tracks": {
      "one": "{n} track",
      "other": "{n} tracks"
    },
    "n_sets": {
      "one": "{n} set",
      "other": "{n} sets"
    },
    "status": "{tracks} in {sets}",
    "status_last": "Ingelezen:",
    "scan": "Tracklists inlezen",
    "scan_title": "Tracklists van alle sets inlezen (offline: hoofdstukken, beschrijvingen, CUE-bestanden)",
    "rescan": "Alles opnieuw inlezen",
    "rescan_title": "De tracklists van alle sets opnieuw inlezen",
    "scan_new": "Nieuwe inlezen",
    "scan_new_title": "Alleen sets inlezen die nieuw zijn of sinds de vorige keer gewijzigd",
    "running": "Tracklists inlezen … {done} / {total}",
    "engine_like": "Eenvoudig zoeken: deze SQLite heeft geen volledige-tekstindex",
    "top_title": "Meest gedraaide tracks",
    "top_sub": "in de meeste sets",
    "top_sets": {
      "one": "{n} set",
      "other": "{n} sets"
    },
    "top_find": "Sets met deze track tonen",
    "top_empty": "Nog geen track komt in meer dan één set voor.",
    "results": {
      "one": "{n} set met ‘{q}’",
      "other": "{n} sets met ‘{q}’"
    },
    "truncated": "de eerste {n} – verfijn de zoekopdracht",
    "more_hits": {
      "one": "+ nog {n} treffer",
      "other": "+ nog {n} treffers"
    },
    "no_results_title": "Geen set draait ‘{q}’",
    "no_results_text": "Probeer een deel van artiest of titel. Alleen sets met tracklist (hoofdstukken, beschrijving, CUE-bestand) worden gevonden.",
    "empty_title": "Nog geen tracklists",
    "empty_text": "HCLoader leest tracklists uit hoofdstukken, beschrijvingen en CUE-bestanden van je sets – offline, zonder YouTube te vragen.",
    "empty_none_title": "Geen van je sets heeft een tracklist",
    "empty_none_text": "Tracklists komen uit hoofdstukken, beschrijvingen met tijdstempels en CUE-bestanden. Sets zonder kun je niet doorzoeken.",
    "library_empty": "Download eerst een paar sets – hun tracklists verschijnen hier.",
    "jump": "Afspelen vanaf {time}",
    "jump_external": "Geopend in de standaardspeler – spring daar naar {time}",
    "no_time": "Geen tijdstempel in de tracklist",
    "tracklist": "Tracklist",
    "tracklist_title": "Hele tracklist van deze set tonen",
    "panel_source": "Bron: {source}",
    "source_chapters": "hoofdstukken",
    "source_description": "beschrijving",
    "source_id3": "ID3-hoofdstukken",
    "source_cue": "CUE-bestand",
    "source_none": "geen",
    "panel_empty": "Deze set heeft geen tracklist",
    "panel_empty_hint": "Geen hoofdstukken, geen beschrijving met tracklist en geen CUE-bestand gevonden.",
    "close": "Sluiten",
    "id_track": "Onuitgebrachte of onbekende track (ID)",
    "play_set": "Set vanaf het begin afspelen",
    "toast_done": "Tracklists ingelezen: {sets}, {tracks}",
    "toast_cancelled": "Tracklists inlezen geannuleerd",
    "source_recognised": "herkend"
  },
  "pl": {
    "title": "Playlist exporteren",
    "export": "Exporteren",
    "overwrite": "Overschrijven",
    "exists": "In deze map staat al een playlist met deze naam. “Overschrijven” vervangt hem.",
    "nothing": "Niets te exporteren – hier zijn geen gedownloade sets.",
    "missing": "{n} bestanden ontbreken – ze worden overgeslagen",
    "name": "Bestandsnaam",
    "folder": "Map",
    "browse": "Bladeren …",
    "paths": "Paden in de playlist",
    "relative": "Relatief",
    "absolute": "Absoluut",
    "relative_help": "Relatief ten opzichte van de playlist – blijft werken als je de hele muziekmap verplaatst. Bestanden op een ander station krijgen hun volledige pad.",
    "absolute_help": "Volledige paden – de playlist kan overal staan, maar werkt niet meer als de muziek verhuist.",
    "sync": "Bijwerken na downloads",
    "sync_help": "Wordt na elke download automatisch opnieuw geschreven.",
    "sync_off": "Onthouden – werkt zodra “Opgeslagen playlists bijwerken na downloads” aan staat (Instellingen › Opslag).",
    "done": "Playlist opgeslagen ({sets}): {path}",
    "skipped": "{n} ontbrekende overgeslagen",
    "fallback": "{n} op een ander station met volledig pad",
    "synced": "Playlists bijgewerkt: {n}",
    "sync_failed": "Playlists niet bijgewerkt: {n} (zie logboek)"
  },
  "djs": {
    "nav": "DJ’s",
    "open_title": "DJ-pagina’s: alle artiesten in je bibliotheek, met aliassen en b2b-sets",
    "title": "DJ’s",
    "sub": "Artiesten in je bibliotheek",
    "back_library": "Terug naar de bibliotheek",
    "back": "Alle DJ’s",
    "add": "DJ / act toevoegen",
    "search": "DJ’s of aliassen zoeken",
    "sort": "Sorteren",
    "sort_sets": "Sets",
    "sort_recent": "Recent",
    "sort_name": "Naam",
    "hidden_chip": "Verborgen: {n}",
    "n_festivals": "Festivals: {n}",
    "n_b2b": "b2b: {n}",
    "aka": "alias {names}",
    "unhide": "Weer in de lijst tonen",
    "none_title": "Geen DJ gevonden",
    "none_text": "Probeer een andere naam of alias.",
    "empty_title": "Nog geen DJ’s",
    "empty_text": "DJ’s worden offline herkend aan de titels van je gedownloade sets, festival-checklists en artiestenkanalen.",
    "b2b_title": "Samen gedraaid (b2b) – de set telt voor elke artiest",
    "b2b_with": "b2b met {names}",
    "aliases": "Aliassen",
    "no_aliases": "Geen aliassen",
    "split_title": "“{alias}” afsplitsen – als eigen DJ tellen",
    "play_all": "Alles afspelen",
    "export": "M3U exporteren",
    "export_title": "Playlist exporteren: {name}",
    "watch": "Aan volglijst toevoegen",
    "discover": "Zoeken in Ontdekken",
    "stat_sets": "Sets",
    "stat_hours": "Uren",
    "stat_festivals": "Festivals",
    "stat_years": "Jaren",
    "stat_b2b": "b2b",
    "other_sets": "Andere sets · {year}",
    "tracks": "Meest gedraaid in de sets",
    "track_sets": "{n}×",
    "tracks_none": "Nog geen tracklists voor deze sets – Bibliotheek › Tracks leest ze offline in.",
    "play_all_external": "“Alles afspelen” werkt alleen met de ingebouwde speler (Instellingen › Afspelen).",
    "watch_exists": "Staat al in de volglijst: {name}",
    "watch_title": "{name} volgen",
    "watch_ok": "Aan volglijst toevoegen",
    "watch_channel": "Nieuwe sets van het eigen kanaal van {name} komen in je inbox:",
    "watch_search": "Geen eigen kanaal bekend – de volglijst zoekt regelmatig op YouTube naar:",
    "watch_note": "Er wordt niets automatisch gedownload. Je kunt de bron in de volglijst altijd wijzigen of verwijderen.",
    "watch_added": "Toegevoegd aan de volglijst: {name}",
    "split_q_title": "Alias afsplitsen",
    "split_q": "Sets met “{alias}” als aparte DJ tellen in plaats van {name}?",
    "split_ok": "Afsplitsen",
    "split_done": "“{alias}” is weer een eigen DJ",
    "edit": "Naam en aliassen bewerken",
    "edit_title": "{name} bewerken",
    "add_title": "DJ of act toevoegen",
    "f_name": "Naam",
    "f_aliases": "Aliassen",
    "f_aliases_help": "Andere schrijfwijzen en korte namen (bijv. “HH”). Sets met een alias tellen voor deze DJ.",
    "f_act_help": "Optioneel. Een duo met “&” in de naam (bijv. “D-Block & S-te-Fan”) telt dan als één act in plaats van als b2b.",
    "f_alias_add": "+ alias",
    "f_channel": "Eigen kanaal (optioneel)",
    "f_channel_help": "URL van het YouTube- of SoundCloud-kanaal – voor “Aan volglijst toevoegen”.",
    "saved": "Opgeslagen",
    "merge": "Samenvoegen met andere DJ …",
    "merge_title": "{name} samenvoegen",
    "merge_text": "Alle sets en schrijfwijzen van {name} tellen dan voor de gekozen DJ. Je kunt hem later weer afsplitsen.",
    "merge_into": "Samenvoegen met",
    "merge_ok": "Samenvoegen",
    "merge_none": "Er is geen andere DJ om mee samen te voegen.",
    "merged": "{name} samengevoegd",
    "hide": "Geen DJ – verbergen",
    "hidden_done": "Verborgen in de DJ-lijst",
    "unhidden_done": "Weer in de DJ-lijst",
    "sub_n": {
      "one": "{n} DJ",
      "other": "{n} DJ’s"
    }
  },
  "stats": {
    "title": "Statistieken",
    "sub": "Je bibliotheek in cijfers – offline, uit de database",
    "range": "Periode",
    "p_all": "Alles",
    "p_12m": "12 maanden",
    "p_30d": "30 dagen",
    "p_year": "Dit jaar",
    "p_custom": "Aangepast",
    "from": "Van",
    "to": "Tot",
    "n_sets": {
      "one": "{n} set",
      "other": "{n} sets"
    },
    "sets_word": {
      "one": "set",
      "other": "sets"
    },
    "k_sets": "Sets",
    "k_hours": "Speelduur",
    "k_size": "Op schijf",
    "k_avg": "Gemiddelde set",
    "of_library": "van {n} in de bibliotheek",
    "since": "sinds {d}",
    "days_nonstop": "{n} dagen non-stop",
    "last_dl": "laatste download {d}",
    "avg_size": "{s} per set",
    "sizes_missing": {
      "one": "{n} bestand nog niet gemeten",
      "other": "{n} bestanden nog niet gemeten"
    },
    "measuring": "Bestandsgroottes worden gemeten … {done} / {total}",
    "h_months": "Downloads per maand",
    "h_years_dl": "Downloads per jaar",
    "best_month": "Beste: {m} ({n})",
    "h_genres": "Per genre",
    "h_sources": "Bronnen",
    "h_festivals": "Topfestivals",
    "editions": {
      "one": "{n} editie",
      "other": "{n} edities"
    },
    "festivals_other": "+ {n} sets van {f} andere festivals",
    "no_festivals": "Geen festivalsets in deze periode – Instellingen › Festivals & series wijst ze toe.",
    "h_djs": "Top-dj's",
    "open_dj": "Dj-pagina van {name} openen",
    "no_djs": "Geen dj's herkend in deze periode.",
    "h_years": "Per jaar van de set",
    "year_unknown": "{n} zonder bekend jaar",
    "h_tracks": "Meest gedraaide tracks",
    "no_tracks": "Nog geen track komt in twee sets voor – tracklists komen uit hoofdstukken en beschrijvingen (Bibliotheek › Tracks).",
    "h_watchlist": "Watchlist-activiteit",
    "w_checks": "Controles",
    "w_scheduled": "waarvan gepland",
    "w_found": "Gevonden",
    "w_inbox": "In de inbox",
    "w_library": "In de bibliotheek",
    "w_source": "Bron",
    "w_found_n": "{n} gevonden",
    "w_checks_n": "{n} controles",
    "w_last": "laatste controle {t}",
    "w_none_range": "Geen enkele bron vond iets in deze periode.",
    "w_no_sources": "Nog geen watchlist-bronnen.",
    "none": "Niets in deze periode.",
    "range_empty": "In deze periode is niets gedownload – kies een langere.",
    "error": "Statistieken niet beschikbaar",
    "empty_title": "Nog geen sets",
    "empty_text": "Zodra de eerste sets in je bibliotheek staan, zie je hier wat je verzamelt – genres, festivals, dj's, uren.",
    "empty_go": "Sets ontdekken"
  },
  "reupload": {
    "tag": "Herupload?",
    "tag_title": "Waarschijnlijk een herupload van ‘{title}’ ({p}, {score} % overeenkomst) – klik om te beslissen",
    "linked": "Zelfde mix",
    "linked_title": "Gekoppeld als dezelfde mix als ‘{title}’ ({p})",
    "chip": "Heruploads ({n})",
    "chip_title": "Alleen sets tonen die als waarschijnlijke herupload zijn gemarkeerd",
    "menu_head": "Waarschijnlijk herupload van ‘{title}’ · {score} %",
    "menu_head_linked": "Zelfde mix als ‘{title}’",
    "keep": "Beide behouden",
    "link": "Koppelen als dezelfde mix",
    "undo": "Beslissing ongedaan maken",
    "show_original": "Origineel tonen",
    "delete_new": "Dit nieuwere bestand verwijderen",
    "toast_keep": "Beide behouden – de markering is weg",
    "toast_link": "Gekoppeld als dezelfde mix",
    "toast_open": "Beslissing ongedaan gemaakt",
    "toast_found": "Waarschijnlijk herupload: ‘{title}’ komt overeen met ‘{of}’ – zie bibliotheek",
    "dl_notice": "Recente downloads die waarschijnlijk heruploads zijn van sets die je al hebt ({n}):",
    "review": "Bekijken in de bibliotheek",
    "adopt": "Origineel ontbreekt – deze kopie houden",
    "toast_adopt": "Deze kopie vervangt nu het ontbrekende origineel",
    "original_missing_head": "Het originele bestand ontbreekt – deze kopie is de laatste en kan hier niet worden verwijderd",
    "original_unknown_head": "Doelmap niet bereikbaar – het origineel kan niet worden gecontroleerd"
  },
  "catchup": {
    "cancel": "Inhalen op de achtergrond stoppen",
    "tip": "Oudere items in de bibliotheek worden offline op de achtergrond verwerkt. Gestopt gaat het verder bij de volgende start.",
    "step": {
      "festivals": "Festivals toewijzen",
      "tracklists": "Tracklists inlezen",
      "analysis": "Luidheid analyseren",
      "fingerprints": "Vingerafdrukken",
      "tempo": "BPM en toonsoort meten"
    }
  },
  "care": {
    "nav": "Importeren en controleren",
    "open_title": "Een bestaande collectie importeren, de bibliotheek controleren en herstellen",
    "title": "Importeren en controleren",
    "sub": "Offline – je bestanden blijven waar ze zijn",
    "back": "Terug naar de bibliotheek",
    "tab_import": "Importeren",
    "tab_check": "Bibliotheek controleren",
    "import_h": "Een bestaande collectie importeren",
    "import_lead": "HCLoader leest een map met mixes die je al hebt, koppelt ze aan je bibliotheek en onthoudt ze, zodat ze nooit opnieuw worden gedownload.",
    "folder": "Map",
    "folder_ph": "bijv. D:\\Muziek\\Oude mixes",
    "opt_fp": "Bestanden zonder id op audio vergelijken",
    "opt_fp_help": "Vindt dezelfde set onder een andere naam. Trager: een paar seconden per bestand.",
    "opt_fp_off": "Vereist ffmpeg – niet beschikbaar, bestanden worden alleen op tags en namen vergeleken.",
    "opt_move": "Bestanden naar de muziekmap verplaatsen",
    "opt_move_help": "Uit: bestanden blijven waar ze zijn en worden alleen gekoppeld. Aan: verplaatst en hernoemd zoals downloads.",
    "scan": "Map inlezen",
    "safe_note": "Er gaat niets over het netwerk. Bestanden worden niet gewijzigd.",
    "resume_text": "Het inlezen van {path} is gepauzeerd na {n} van {total} bestanden.",
    "resume": "Doorgaan",
    "discard": "Verwerpen",
    "pause": "Pauzeren",
    "listing": "Audiobestanden zoeken …",
    "scanning": "{done} van {total} bestanden inlezen …",
    "scan_hint": "Je kunt altijd pauzeren – het inlezen gaat verder waar het stopte.",
    "paused": "Inlezen gepauzeerd – gaat de volgende keer verder",
    "last": "Laatste import {when}: {added} toegevoegd, {relinked} opnieuw gekoppeld",
    "preview_h": "Voorbeeld",
    "filter": "Tonen",
    "search": "Bestanden filteren …",
    "select_all": "Alle getoonde selecteren",
    "select_none": "Niets selecteren",
    "truncated": "De eerste {n} van {total} bestanden worden getoond.",
    "col_include": "Toevoegen",
    "col_file": "Bestand",
    "col_cat": "Resultaat",
    "col_why": "Waarom",
    "col_dur": "Duur",
    "col_size": "Grootte",
    "include": "{name} toevoegen",
    "cat": {
      "all": "Alle",
      "new": "Nieuw",
      "match": "Komt overeen met bibliotheek",
      "duplicate": "Dubbel",
      "unknown": "Onbekend"
    },
    "conf": {
      "strong": "zeker",
      "medium": "waarschijnlijk"
    },
    "via": {
      "tag": "Gevonden via het id in de tags",
      "filename": "Gevonden via het id in de bestandsnaam",
      "url": "Gevonden via de link in het commentaar",
      "title": "Gevonden via titel, artiest en duur",
      "fingerprint": "Gevonden via de audio-vingerafdruk",
      "none": "Geen overeenkomst",
      "local": "Lokaal bestand (geen platform)",
      "filename_weak": "Alleen een mogelijk id in de bestandsnaam (niet bevestigd)"
    },
    "reason": {
      "new": "Nog niet in de bibliotheek – wordt toegevoegd",
      "in_queue": "Wacht in de downloadwachtrij – wordt in plaats daarvan toegevoegd",
      "was_removed": "Je hebt deze set eerder verwijderd – opnieuw toevoegen?",
      "downloading": "Wordt nu gedownload",
      "same_file": "Al in de bibliotheek: {title}",
      "in_library": "Al in de bibliotheek met bestand: {title}",
      "file_missing": "Bibliotheekbestand ontbreekt – dit koppelen: {title}",
      "same_id_in_folder": "Zelfde set als {path}",
      "same_audio_in_folder": "Zelfde audio als {path}",
      "no_id": "Geen id, geen overeenkomst – kan niet worden toegevoegd",
      "unreadable": "Geen leesbaar audiobestand",
      "local": "Geen platform-id – wordt als lokaal bestand toegevoegd",
      "local_match": "Zelfde audio als het lokale bestand {title} – wordt toegevoegd en eraan gekoppeld",
      "weak_id": "De naam lijkt op een YouTube-id, maar niets bevestigt het – vink aan om het toch toe te voegen (geen archiefregel)"
    },
    "empty_h": "Niets hier",
    "empty_filter": "Geen bestand past bij dit filter.",
    "empty_text": "Er zijn geen audiobestanden in deze map gevonden.",
    "chosen": {
      "one": "{n} bestand gekozen",
      "other": "{n} bestanden gekozen"
    },
    "commit": {
      "one": "{n} bestand toevoegen",
      "other": "{n} bestanden toevoegen"
    },
    "commit_title": "Aan de bibliotheek toevoegen",
    "commit_text": {
      "one": "{n} bestand wordt aan de bibliotheek en het downloadarchief toegevoegd. Het bestand wordt niet gewijzigd.",
      "other": "{n} bestanden worden aan de bibliotheek en het downloadarchief toegevoegd. De bestanden worden niet gewijzigd."
    },
    "commit_text_move": {
      "one": "{n} bestand wordt aan de bibliotheek toegevoegd en naar de muziekmap verplaatst.",
      "other": "{n} bestanden worden aan de bibliotheek toegevoegd en naar de muziekmap verplaatst."
    },
    "committing": "{done} van {total} toevoegen …",
    "committed": {
      "one": "{n} set staat nu in de bibliotheek ({failed} mislukt)",
      "other": "{n} sets staan nu in de bibliotheek ({failed} mislukt)"
    },
    "more": "Nog {n} tonen",
    "check_h": "De bibliotheek controleren",
    "check_lead": "Zoekt naar ontbrekende bestanden, bestanden in de muziekmap die niet in de bibliotheek staan, kapotte tags en gaten in het downloadarchief.",
    "opt_tags": "Ook de tags controleren (leest elk bestand)",
    "check": "Bibliotheek controleren",
    "check_again": "Opnieuw controleren",
    "check_safe": "Offline. Er wordt nooit een bestand verwijderd.",
    "checked": "Gecontroleerd {when}",
    "check_files": "Muziekmap doorzoeken …",
    "check_progress": "{done} van {total} items controleren …",
    "repairing": "{done} van {total} herstellen …",
    "found": {
      "one": "{n} punt om te bekijken",
      "other": "{n} punten om te bekijken"
    },
    "all_good": "Alles is in orde.",
    "root_down": "De muziekmap {path} is niet bereikbaar – bestanden daar zijn niet gecontroleerd.",
    "fix_safe": {
      "one": "{n} veilige herstellen",
      "other": "Alle {n} veilige herstellen"
    },
    "fix_safe_title": "Veilige herstellen",
    "fix_safe_text": {
      "one": "{n} herstelling wordt uitgevoerd: gevonden bestand koppelen, opnieuw taggen of een archiefregel toevoegen. Er wordt niets verwijderd.",
      "other": "{n} herstellingen worden uitgevoerd: gevonden bestanden koppelen, opnieuw taggen en archiefregels toevoegen. Er wordt niets verwijderd."
    },
    "repaired": {
      "one": "{n} probleem opgelost ({failed} mislukt)",
      "other": "{n} problemen opgelost ({failed} mislukt)"
    },
    "import_all": {
      "one": "{n} bestand importeren …",
      "other": "{n} bestanden importeren …"
    },
    "capped": "{n} van {total} getoond.",
    "found_at": "Gevonden in {path}",
    "archive_status": "In het archief, maar de vermelding is „{status}” – zou als al gedownload worden overgeslagen",
    "archive_no_row": "In het archief, maar niet in de database",
    "kind": {
      "missing": "Ontbrekende bestanden",
      "orphans": "Bestanden niet in de bibliotheek",
      "tags": "Tagproblemen",
      "archive_only": "Archiefregels zonder vermelding",
      "archive_missing": "Vermeldingen zonder archiefregel"
    },
    "kind_help": {
      "missing": "De vermelding wijst naar een bestand dat weg is",
      "orphans": "Audio in de muziekmap die geen vermelding kent",
      "tags": "Tags onleesbaar of zonder titel/id",
      "archive_only": "Deze zouden nooit worden gedownload",
      "archive_missing": "Deze kunnen opnieuw worden gedownload"
    },
    "problem": {
      "unreadable": "onleesbaar",
      "no_tags": "geen tags",
      "no_title": "geen titel",
      "no_id": "id-tag ontbreekt",
      "wrong_id": "ander id in de tags"
    },
    "act": {
      "relink": "Gevonden bestand koppelen",
      "forget": "Vermelding verwijderen",
      "retag": "Opnieuw taggen",
      "archive_add": "Archiefregel toevoegen",
      "archive_remove": "Archiefregel verwijderen",
      "import": "Importeren …"
    },
    "confirm": {
      "forget_title": "Vermelding verwijderen?",
      "forget": "De vermelding verlaat de bibliotheek (er wordt geen bestand verwijderd). Ze blijft in het archief en wordt dus niet opnieuw gedownload.",
      "archive_remove_title": "Archiefregel verwijderen?",
      "archive_remove": "Zonder de regel kan de set opnieuw worden gedownload.",
      "retag_title": "Bestand van elders opnieuw taggen?",
      "retag_intro": "“{title}” heeft geen HCLoader-id-tag en komt dus waarschijnlijk niet van HCLoader. Opnieuw taggen wijzigt dit bestand:",
      "retag_tags": "Titel, artiest, albumartiest, album, genre, datum, link en id worden overschreven met de waarden uit de bibliotheek",
      "retag_cover": "De ingesloten cover, de hoofdstukmarkeringen en het .cue-bestand worden vervangen",
      "retag_move": "Het bestand wordt hernoemd en verplaatst naar de plek die je mapsjabloon aangeeft",
      "retag_keep": "Andere tags (BPM, toonsoort, waardering, ReplayGain, songtekst) blijven. Er wordt niets verwijderd.",
      "retag_ok": "Dit bestand opnieuw taggen"
    },
    "foreign": "niet van HCLoader – één voor één opnieuw taggen",
    "fix_safe_rename": "Alleen bestanden met een HCLoader-id-tag worden opnieuw getagd; ze kunnen volgens je mapsjabloon hernoemd of verplaatst worden."
  },
  "smart": {
    "title": "Slimme playlists",
    "sub": "Regels in plaats van lijsten – ze werken zichzelf bij",
    "sub_n": {
      "one": "{n} slimme playlist",
      "other": "{n} slimme playlists"
    },
    "new": "Nieuwe slimme playlist",
    "nav": "Playlists",
    "open_title": "Slimme playlists en synchronisatie met telefoon of USB-stick",
    "empty_title": "Nog geen slimme playlists",
    "empty_text": "Combineer genre, BPM, toonsoort, dj, festival of beluisterd – de lijst houdt zichzelf actueel.",
    "no_rules": "Alle mixen",
    "no_rules_help": "Zonder regels bevat de lijst de hele bibliotheek.",
    "or": "of",
    "max_n": "max. {n}",
    "sort": {
      "newest": "Nieuwste eerst",
      "oldest": "Oudste eerst",
      "title": "Titel",
      "bpm": "BPM oplopend",
      "bpm_desc": "BPM aflopend",
      "duration": "Langste eerst",
      "played": "Recent beluisterd",
      "upload": "Uploaddatum"
    },
    "field": {
      "genre": "Genre",
      "series": "Festival/reeks",
      "dj": "Dj",
      "year": "Jaar",
      "uploaded": "Geüpload",
      "duration": "Lengte",
      "bpm": "BPM",
      "key": "Toonsoort",
      "platform": "Platform",
      "played": "Beluisterd",
      "added": "Toegevoegd",
      "title": "Titel"
    },
    "op": {
      "in": "is",
      "not_in": "is niet",
      "between": "tussen",
      "within": "in de laatste",
      "not_within": "niet in de laatste",
      "is": "ja",
      "is_not": "nee",
      "contains": "bevat",
      "not_contains": "bevat niet",
      "compatible": "past harmonisch bij"
    },
    "days": {
      "one": "{n} dag",
      "other": "{n} dagen"
    },
    "days_label": "Aantal dagen",
    "days_unit": "dagen",
    "from": "van",
    "to": "tot",
    "dj_hint": "Dj-namen, gescheiden door komma's",
    "field_label": "Veld",
    "op_label": "Voorwaarde",
    "remove_rule": "Regel verwijderen",
    "name": "Naam",
    "match": "Mixen moeten voldoen aan",
    "match_all": "alle regels",
    "match_any": "één regel",
    "add_rule": "Regel toevoegen",
    "sort_label": "Volgorde",
    "max": "Limiet",
    "max_none": "geen limiet",
    "edit_title": "„{name}” bewerken",
    "new_title": "Nieuwe slimme playlist",
    "saved": "„{name}” opgeslagen",
    "delete": "Slimme playlist verwijderen",
    "delete_title": "Slimme playlist verwijderen?",
    "delete_text": "„{name}” wordt verwijderd. De mixen zelf blijven in de bibliotheek.",
    "deleted": "„{name}” verwijderd",
    "export_title": "„{name}” als M3U exporteren"
  },
  "sync": {
    "title": "Synchroniseren met telefoon of USB-stick",
    "button": "Synchroniseren",
    "button_long": "Naar apparaat synchroniseren",
    "from_library_title": "De huidige weergave (of playlists) naar een telefoon of USB-stick kopiëren",
    "src_view": "Huidige bibliotheekweergave",
    "n_files": {
      "one": "{n} bestand",
      "other": "{n} bestanden"
    },
    "group_preset": "Uit de bibliotheek",
    "group_smart": "Slimme playlists",
    "group_saved": "Playlists",
    "group_genre": "Genres",
    "target": "Doelmap of -station",
    "target_hint": "bijv. E:\\Muziek",
    "sources": "Wat kopiëren",
    "limit": "Groottelimiet",
    "limit_none": "geen limiet",
    "strategy": "Als niet alles past, voorrang aan",
    "strategy_newest": "Nieuwste",
    "strategy_newest_title": "Meest recent gedownloade mixen eerst",
    "strategy_random": "Willekeurig",
    "strategy_random_title": "Een willekeurige selectie die gelijk blijft zolang de bronnen niet veranderen",
    "strategy_played": "Recent beluisterd",
    "strategy_played_title": "Meest recent beluisterde mixen eerst (HCLoader kent geen beoordelingen)",
    "remove": "Gedeselecteerde bestanden verwijderen",
    "remove_help": "Alleen bestanden die HCLoader daar zelf heeft gekopieerd (lijst op het doel). Je andere bestanden blijven onaangeroerd. Vraagt eerst.",
    "m3u": "M3U-playlist schrijven",
    "m3u_help": "Een playlist met relatieve paden naast de bestanden op het doel.",
    "will_copy": "Te kopiëren",
    "already": "Al aanwezig",
    "will_delete": "Te verwijderen",
    "left_out": "Weggelaten (limiet)",
    "free": "{size} vrij",
    "limit_is": "limiet {size}",
    "too_large": "{n} bestanden zijn groter dan 4 GB en passen niet op FAT32.",
    "kept": "{n} op het doel gewijzigde bestanden blijven behouden.",
    "need_target": "Kies een doelmap of -station.",
    "need_source": "Kies minstens één playlist of genre.",
    "close": "Sluiten",
    "start": "Synchroniseren",
    "start_delete": "Synchroniseren en {n} verwijderen",
    "confirm_delete": "{n} bestanden ({size}) die HCLoader eerder kopieerde, worden van het doel verwijderd. Klik nogmaals om te bevestigen.",
    "nothing": "Alles is al actueel.",
    "running": "{done} / {total} gekopieerd · {size} van {all}",
    "stop": "Annuleren",
    "done_errors": "Synchronisatie klaar met {failed} fouten – zie het logboek.",
    "toast_done": "Synchronisatie klaar: {copied} gekopieerd, {skipped} al aanwezig, {deleted} verwijderd",
    "toast_cancelled": "Synchronisatie geannuleerd: {copied} gekopieerd, {skipped} al aanwezig, {deleted} verwijderd",
    "space_note": "Ruimte die het verwijderen vrijmaakt, telt niet mee – synchroniseer daarna opnieuw om ze te vullen.",
    "checking": "Doel controleren …"
  },
  "dj": {
    "title": "Export voor DJ-software",
    "button": "DJ-export",
    "button_title": "Exporteren voor rekordbox of Serato, als M3U8 of CSV",
    "library": "Hele bibliotheek",
    "format": "Formaat",
    "fmt_rekordbox": "rekordbox",
    "fmt_serato": "Serato",
    "fmt_m3u8": "M3U8",
    "fmt_csv": "CSV",
    "fmt_rekordbox_help": "Eén XML-bestand met alle tracks en playlists, BPM, toonsoort en cuepunten uit tracklists. Je importeert het in rekordbox – je rekordbox-bibliotheek blijft onaangeroerd.",
    "fmt_serato_help": "Eén crate per playlist onder ‘HCLoader’. Kies de map Subcrates in _Serato_ – de Serato-database zelf wordt nooit gewijzigd.",
    "fmt_m3u8_help": "Eén playlistbestand per bron – werkt met bijna elke speler en DJ-software.",
    "fmt_csv_help": "Eén tabel met alle tracks, BPM, toonsoort en paden – voor spreadsheets.",
    "sources": "Wat exporteren",
    "group_preset": "Huidige selectie",
    "group_library": "Bibliotheek",
    "group_smart": "Slimme playlists",
    "group_saved": "Opgeslagen playlists",
    "group_genre": "Genres",
    "group_festival": "Festivals en reeksen",
    "folder": "Map",
    "file_name": "Bestandsnaam",
    "name_ph": "Standaardnaam",
    "memory_cues": "Memory cues uit tracklists",
    "memory_cues_help": "Elk trackbegin met een tijd wordt een memory cue.",
    "hot_cues": "De eerste acht ook als hot cues A–H",
    "beat_grid": "Beatgrid uit BPM",
    "beat_grid_help": "Begint op 0:00 – alleen nuttig voor sets met een vast tempo. Uit: rekordbox analyseert het grid zelf.",
    "delimiter": "Scheidingsteken",
    "delim_comma": "Komma",
    "delim_semicolon": "Puntkomma (Excel)",
    "serato_note": "Serato houdt crates per schijf bij: sets op een andere schijf dan deze map worden weggelaten. Start Serato opnieuw om nieuwe crates te zien.",
    "need_source": "Kies ten minste één bron.",
    "checking": "Controleren …",
    "sum_tracks": {
      "one": "{n} track",
      "other": "{n} tracks"
    },
    "sum_playlists": {
      "one": "{n} playlist",
      "other": "{n} playlists"
    },
    "sum_cues": "met cuepunten: {n}",
    "sum_bpm": "met BPM: {n}",
    "sum_key": "met toonsoort: {n}",
    "missing": "bestand ontbreekt: {n}",
    "unsupported": "formaat niet ondersteund: {n}",
    "other_drive": "op andere schijf, weggelaten: {n}",
    "files": "Bestanden: {n}",
    "exists": {
      "one": "{n} bestand bestaat al en wordt vervangen:",
      "other": "{n} bestanden bestaan al en worden vervangen:"
    },
    "export": "Exporteren",
    "overwrite": "Vervangen",
    "close": "Sluiten",
    "done": "{tracks} in {playlists} geëxporteerd naar {folder}.",
    "howto_rekordbox": "In rekordbox: Voorkeuren › Weergave › Lay-out › ‘rekordbox xml’ aanzetten, dan Voorkeuren › Geavanceerd › Database › rekordbox xml › dit bestand kiezen. De playlists verschijnen onder ‘rekordbox xml’.",
    "howto_serato": "Start Serato DJ opnieuw – de crates verschijnen onder ‘HCLoader’.",
    "howto_m3u8": "Open de bestanden in je speler of DJ-software, of sleep ze erin.",
    "howto_csv": "Open het bestand in een spreadsheetprogramma.",
    "not_serato": "Dit is niet de Subcrates-map van Serato: Serato ziet deze crates pas als ze naar _Serato_\\Subcrates zijn gekopieerd."
  },
  "cp": {
    "title": "Opdrachtpalet",
    "placeholder": "Zoek weergaven, instellingen, acties, mixen …",
    "results": "Resultaten",
    "help": "↑↓ kiezen · Enter uitvoeren · Esc sluiten",
    "none": "Niets gevonden.",
    "count": {
      "one": "{n} resultaat",
      "other": "{n} resultaten"
    },
    "g": {
      "recent": "Recent",
      "action": "Acties",
      "view": "Weergaven",
      "setting": "Instellingen",
      "playlist": "Playlists",
      "dj": "DJ’s",
      "festival": "Festivals",
      "mix": "Mixen",
      "smart": "Slimme playlist"
    },
    "a": {
      "queue_start": "Downloadwachtrij starten",
      "queue_pause": "Downloadwachtrij pauzeren",
      "watchlist": "Volglijst nu controleren",
      "loudness": "Luidheid en golfvorm analyseren",
      "tempo": "BPM en toonsoort analyseren",
      "fingerprint": "Re-uploads zoeken (vingerafdrukken)",
      "tracklists": "Tracklists inlezen",
      "festivals": "Festivals toewijzen",
      "dj_export": "Export voor DJ-software",
      "sync": "Synchroniseren met telefoon of USB-schijf",
      "import": "Bestaande collectie importeren",
      "check": "Bibliotheek controleren",
      "backup": "Database back-uppen",
      "update": "Zoeken naar app-update",
      "setup": "Installatie-assistent openen",
      "shortcuts": "Sneltoetsen"
    },
    "k": {
      "queue": "downloads wachtrij starten hervatten pauze",
      "watchlist": "volglijst bronnen controleren nieuwe sets",
      "analysis": "analyse doorloop bibliotheek scannen",
      "dj_export": "rekordbox serato crate xml m3u csv dj export",
      "sync": "synchroniseren telefoon usb stick kopiëren apparaat",
      "import": "import collectie map onderhoud",
      "backup": "back-up database",
      "update": "update versie",
      "setup": "installatie assistent eerste start welkom",
      "shortcuts": "toetsen toetsenbord sneltoetsen hulp"
    },
    "started": "Gestart: {what}",
    "already_running": "Loopt al: {what}",
    "queue_started": "Downloadwachtrij gestart",
    "queue_paused": "Downloadwachtrij gepauzeerd",
    "backup_done": "Back-up opgeslagen: {path}",
    "dj_export_hint": "DJ-export",
    "sc": {
      "palette": "Opdrachtpalet openen (ook in tekstvelden)",
      "views": "Weergave wisselen (Ontdekken … Instellingen)",
      "save": "Instellingen opslaan",
      "search": "Naar het zoekveld (Ontdekken)",
      "space": "Spatie",
      "play": "Afspelen of pauzeren in de minispeler",
      "seek": "10 s terug of vooruit",
      "close": "Dialogen en menu’s sluiten"
    }
  },
  "setup": {
    "title": "Installatie-assistent",
    "step_of": "Stap {n} van {total}",
    "step_language": "Taal",
    "step_tools": "Hulpprogramma’s",
    "step_folder": "Muziekmap",
    "step_pace": "YouTube-tempo",
    "step_interests": "Interesses",
    "step_watchlist": "Suggesties voor de volglijst",
    "step_analysis": "Analyse",
    "welcome": "Welkom bij HCLoader! Een paar vragen en je bent klaar. Je kunt altijd overslaan en alles later in Instellingen wijzigen.",
    "language_note": "De assistent wisselt meteen, de rest van de app na afloop.",
    "tools_lead": "HCLoader heeft twee hulpprogramma’s nodig. Hier wordt niets gedownload.",
    "deno_what": "Lost de JavaScript-uitdagingen van YouTube op – nodig voor YouTube-downloads.",
    "ffmpeg_what": "Zet om naar MP3 en meet luidheid, BPM en toonsoort.",
    "tool_ok": "gevonden",
    "tool_missing": "ontbreekt",
    "tools_ok": "Alles klaar.",
    "fix_portable": "Download het portable ZIP opnieuw en pak het uit over deze map – het bevat beide programma’s.",
    "fix_installed": "Voer de HCLoader-installatie opnieuw uit (herstellen) – die installeert beide programma’s.",
    "fix_venv": "Voer scripts\\fetch_binaries.ps1 uit in PowerShell en controleer opnieuw.",
    "recheck": "Opnieuw controleren",
    "folder_lead": "Waar moeten je mixen komen? HCLoader sorteert ze daar in genre- en artiestmappen.",
    "import": "Ik heb al mixen op deze computer",
    "import_help": "Na de assistent opent de import: die leest je map één keer, offline, en wijzigt niets zonder te vragen.",
    "pace_lead": "HCLoader ontziet YouTube: één verzoek tegelijk, pauzes, daglimieten en een lange pauze na een blokkade. Je kunt iets meer toestaan:",
    "pace_note": "‘Zonder rekening te houden’ bestaat alleen in Instellingen › Beperkingen – YouTube kan je IP-adres blokkeren.",
    "interests_lead": "Waar luister je naar? Dit kiest alleen de suggesties voor de volglijst.",
    "genres": "Genres",
    "festivals": "Festivals",
    "watchlist_lead": "Bronnen in de volglijst worden gecontroleerd op nieuwe sets. Er wordt nu niets gezocht – de eerste controle volgt later in het rustige tempo.",
    "watchlist_title": "Suggesties",
    "watchlist_none": "Geen suggesties – kies genres of festivals in de vorige stap, of voeg later bronnen toe in de volglijst.",
    "watchlist_note": "Nieuwe sets komen in de Inbox; er wordt niets automatisch gedownload.",
    "analysis_lead": "Na elke download kan HCLoader het bestand offline analyseren (lage prioriteit, één bestand tegelijk):",
    "an_loudness": "Luidheid en golfvorm",
    "an_loudness_help": "Gelijkmatig volume in de speler en een golfvorm als tijdlijn.",
    "an_tempo": "BPM en toonsoort",
    "an_tempo_help": "Voor filters, slimme playlists en de DJ-export.",
    "an_fingerprint": "Audiovingerafdruk",
    "an_fingerprint_help": "Herkent re-uploads van sets die je al hebt.",
    "analysis_note": "Deze doorlopen kun je later in Instellingen voor de hele bibliotheek starten.",
    "back": "Terug",
    "next": "Volgende",
    "finish": "Voltooien",
    "skip": "Assistent overslaan",
    "skipped": "Assistent overgeslagen – je vindt hem altijd onder Instellingen › Algemeen.",
    "done": "Alles klaar – veel plezier!",
    "done_sources": {
      "one": "Alles klaar – {n} bron aan de volglijst toegevoegd.",
      "other": "Alles klaar – {n} bronnen aan de volglijst toegevoegd."
    },
    "hint_title": "Nieuw: installatie-assistent",
    "hint_text": "Controleer hulpprogramma’s, map, YouTube-tempo en analyse in een paar stappen.",
    "hint_open": "Openen",
    "hint_later": "Niet nu"
  },
  "rc": {
    "title": "Tracks herkennen",
    "open": "Tracks herkennen",
    "open_title": "De tracks in deze mix vinden – offline tegen je eigen tracks, optioneel met een herkenningsdienst",
    "eta_s": "~{n} s",
    "eta_min": "~{n} min",
    "step_index": "Index van je tracks bijwerken … {done} / {total}",
    "step_scan": "Mix doorzoeken … {done} / {total}",
    "step_service": "Herkenningsdienst raadplegen … {done} / {total}",
    "queued": "Wacht – er loopt een andere analyse",
    "starting": "Starten …",
    "left": "nog {time}",
    "pause": "Pauzeren",
    "service_btn": "Dienst voor gaten (nog {n})",
    "service_title": "Korte fragmenten van de gaten naar de herkenningsdienst sturen – voor deze mix nog hoogstens {n}",
    "none": "Nog niet doorzocht. {n} eigen tracks in de index – duurt ongeveer {time}.",
    "none_empty": "Nog niet doorzocht. De index van je eigen tracks is nog leeg – die wordt eerst opgebouwd.",
    "run": "Herkennen",
    "with_service": "Met dienst",
    "with_service_title": "Offline doorzoeken, daarna de herkenningsdienst voor de gaten – ongeveer {time}",
    "paused": "Gepauzeerd bij {done} van {total} – gaat daar verder.",
    "resume": "Hervatten",
    "done": "{n} voorstellen · {open} open",
    "done_none": "Doorzocht – geen track herkend.",
    "written": "geschreven",
    "rerun": "Opnieuw doorzoeken",
    "rerun_title": "De hele mix opnieuw doorzoeken – je wijzigingen en keuzes blijven",
    "conf_tracklist": "Uit de bestaande tracklist – geen audiotreffer",
    "conf_title": "Zekerheid {n} %",
    "artist": "Artiest",
    "artist_at": "Artiest ({time})",
    "title_ph": "Titel",
    "title_at": "Titel ({time})",
    "src_own": "eigen track",
    "src_service": "dienst",
    "src_tracklist": "tracklist",
    "src_manual": "met de hand",
    "in_tracklist": "Ook in de bestaande tracklist",
    "edited": "Door jou bewerkt",
    "accept_at": "{time} overnemen",
    "reject_at": "{time} afwijzen",
    "gap": "{time} – niet herkend",
    "add": "Track toevoegen",
    "add_at": "Track toevoegen bij {time}",
    "empty_title": "Nog geen voorstellen",
    "empty_text": "Start het doorzoeken – je kunt dit venster intussen sluiten, de taak loopt op de achtergrond.",
    "nothing_title": "Niets herkend",
    "nothing_text": "Geen van je eigen tracks is in deze mix gevonden. Voeg tracks met de hand toe of vraag de herkenningsdienst naar de gaten.",
    "existing": "Bestaande tracklist: {n} tracks ({source})",
    "write_all": "Alles overnemen en schrijven ({n})",
    "write": "Tracklist schrijven ({n})",
    "write_title": "Schrijft alleen de overgenomen tracks als CUE-bestand, ID3-hoofdstukken (MP3) en als tracklist van deze mix",
    "discard": "Voorstellen verwerpen",
    "discard_q": "Alle voorstellen verwerpen?",
    "discard_text": "De voorstellen, je wijzigingen en de zoekstand van deze mix worden vergeten. Een door HCLoader geschreven CUE-bestand en hoofdstukken worden door de vorige vervangen.",
    "start": "Begin (m:ss)",
    "end": "Einde (m:ss)",
    "bad_time": "Geef tijden op als m:ss of h:mm:ss, het einde na het begin.",
    "written_toast": "Tracklist geschreven ({n} tracks).",
    "paused_toast": "Gepauzeerd – gaat verder waar het stopte.",
    "write_all_title": "Ook alle open voorstellen overnemen en alles schrijven – controleer ze eerst",
    "replace_q": "Bestaande tracklist vervangen?",
    "replace_text": "Schrijven vervangt gegevens die niet door HCLoader zijn geschreven:",
    "replace_cue": "het CUE-bestand naast de mix",
    "replace_chapters": "{n} ID3-hoofdstukken in de MP3",
    "replace_tracklist": "de tracklist met {n} tracks ({source})",
    "replace_undo": "Er blijft een kopie: «Voorstellen verwerpen» zet alles terug.",
    "replace_ok": "Vervangen",
    "restored_toast": "Het vorige CUE-bestand en de hoofdstukken zijn terug.",
    "running_title": "Doorzoeken …",
    "running_text": "De voorstellen verschijnen hier zodra het doorzoeken klaar is. Je kunt dit venster intussen sluiten.",
    "index_first": "Eerst komen {n} nieuwe tracks in de index (~{time})."
  }
});
