/* HCLoader UI texts – Latviešu.
   Guide: docs/TRANSLATING.md. Both arguments must stay strict JSON
   (double quotes, no comments, no trailing commas) – tests parse them with Python.
*/
HC.i18n.register({"code": "lv", "name": "Latviešu", "dir": "ltr", "intl": "lv-LV"}, {
  "app": {
    "title": "HCLoader",
    "tagline": "SMAGĀS MŪZIKAS ARHĪVS",
    "mock": "DEMO REŽĪMS"
  },
  "nav": {
    "discover": "Meklēšana",
    "inbox": "Ienākošie",
    "watchlist": "Vērojamie",
    "downloads": "Lejupielādes",
    "library": "Bibliotēka",
    "log": "Žurnāls",
    "settings": "Iestatījumi",
    "stats": "Statistika"
  },
  "common": {
    "ok": "Labi",
    "cancel": "Atcelt",
    "save": "Saglabāt",
    "delete": "Dzēst",
    "edit": "Rediģēt",
    "remove": "Noņemt",
    "reset": "Atiestatīt",
    "on": "ieslēgts",
    "off": "izslēgts",
    "current": "pašreizējā",
    "loading": "ielādē …",
    "add_chip": "+ pievienot",
    "empty": "„tukšs“",
    "empty_list": "„nav“",
    "undo": "Atsaukt"
  },
  "fmt": {
    "today": "šodien",
    "yesterday": "vakar",
    "never": "nekad",
    "no_date": "Datums nav zināms",
    "just_now": "tikko",
    "today_at": "šodien {t}",
    "tomorrow_at": "rīt {t}",
    "yesterday_at": "vakar {t}",
    "views": {
      "zero": "{v} skatījumu",
      "one": "{v} skatījums",
      "other": "{v} skatījumi"
    }
  },
  "unit": {
    "s": "s",
    "h": "st.",
    "minutes": "minūtes",
    "mbs": "MB/s",
    "bpm": "BPM",
    "chars": "rakstzīmes",
    "results": "rezultāti",
    "entries": "ieraksti",
    "clock": "st.",
    "req_h": "piepr./h",
    "lufs": "LUFS",
    "db": "dB",
    "pct": "%"
  },
  "range": {
    "ge_sleep": "≥ minimums",
    "ge_initial": "≥ sākuma vērtība"
  },
  "status": {
    "new": "Jauns",
    "inbox": "Ienākošajos",
    "queued": "Rindā",
    "downloading": "Lejupielādē",
    "done": "Lejupielādēts",
    "ignored": "Ignorēts",
    "failed": "Kļūda"
  },
  "period": {
    "all": "Visi",
    "7d": "Pēdējās 7 dienas",
    "30d": "Pēdējās 30 dienas",
    "1y": "Pēdējie 12 mēneši",
    "year": "Konkrēts gads",
    "custom": "Pielāgots"
  },
  "source_type": {
    "channel": "Kanāls",
    "playlist": "Atskaņošanas saraksts",
    "search": "Meklēšana"
  },
  "platform": {
    "youtube": "YouTube",
    "soundcloud": "SoundCloud",
    "label": "Platforma",
    "sc_off": "SoundCloud ir izslēgts – ieslēdziet sadaļā Iestatījumi › SoundCloud.",
    "mixcloud": "Mixcloud",
    "hearthis": "hearthis.at",
    "p_off": "{p} ir izslēgta – ieslēdziet sadaļā Iestatījumi › Citi avoti.",
    "all": "Visas",
    "local": "Lokāls fails",
    "local_short": "Lokāls"
  },
  "genre": {
    "change": "Mainīt žanru",
    "manual": "Žanrs iestatīts manuāli",
    "change_manual": "Mainīt žanru (iestatīts manuāli)"
  },
  "run_kind": {
    "watchlist": "Vērojamie avoti",
    "headless": "Uzdevumu plānotājs",
    "manual": "Manuāls"
  },
  "phase": {
    "waiting": "Gaida",
    "sleep": "Pauze līdz nākamajai lejupielādei",
    "download": "Lejupielādē",
    "convert": "Konvertē",
    "tag": "Atzīmē",
    "failed": "Neizdevās"
  },
  "po_mode": {
    "off": "Izslēgts",
    "script": "Skripts",
    "http": "HTTP"
  },
  "po_mode_long": {
    "off": "Izslēgts",
    "script": "Skripts (Deno)",
    "http": "HTTP serveris (lokāls)"
  },
  "statusbar": {
    "ok": "Labi",
    "missing": "trūkst",
    "po": "PO-Token",
    "po_active": "aktīvs ({mode})",
    "po_inactive": "neaktīvs",
    "po_error": "Kļūda",
    "backoff": "Pauze",
    "backoff_none": "nav",
    "backoff_until": "līdz {t} · atlicis {rest}",
    "queue": "Rinda",
    "queue_empty": "tukša",
    "queue_active": "aktīva",
    "queue_paused": "apturēta",
    "today": "Šodien",
    "next": "Nākamā pārbaude",
    "next_off": "izslēgta",
    "backoff_until_short": "līdz {t}",
    "sc_backoff": "Pauze līdz {t}",
    "sc_today": "{n} / {max}",
    "yt_tip": "YouTube · šodien lejupielādēts {day}/{day_max} · šajā stundā meklējumu {s}/{s_max}",
    "sc_tip": "SoundCloud · šodien lejupielādēts {day}/{day_max} · šajā stundā meklējumu {s}/{s_max}",
    "backoff_tip": "{p}: pauze līdz {t} (atlicis {rest})",
    "p_tip": "{p} · šodien lejupielādēts {day}/{day_max} · šajā stundā meklējumu {s}/{s_max}",
    "system": "Sistēma",
    "system_title": "Sistēmas stāvoklis",
    "details_tip": "{n}/{max} informācijas vaicājumi šajā stundā"
  },
  "schedule": {
    "due": "jāpārbauda",
    "kind_app": "Lietotne",
    "kind_task": "Uzdevums",
    "tip_app": "Nākamā vērojamo avotu pārbaude lietotnē: {t} (kamēr darbojas HCLoader).",
    "tip_task": "Nākamā vērojamo avotu pārbaude ar Windows uzdevumu plānotāju: {t}.",
    "tip_any": "Nākamā vērojamo avotu pārbaude: {t}.",
    "tip_off": "Automātiskas pārbaudes nav – ne lietotnē, ne ar Windows uzdevumu plānotāju.",
    "tip_backoff": "Kamēr ir spēkā pauze, pārbaužu nav."
  },
  "card": {
    "source": "Atrasts vērojamajā avotā “{name}”",
    "select": "Tikai abonentiem (Select)",
    "open": "Atvērt vietnē {p}",
    "ignore": "Ignorēt",
    "unignore": "Pārstāt ignorēt",
    "more": "Citas darbības",
    "download": "Lejupielādēt",
    "watch": "Pievienot kanālu vērojamajiem",
    "block": "Bloķēt kanālu",
    "set_genre": "Iestatīt žanru",
    "date_approx": "Aptuvens datums – YouTube meklēšana norāda tikai “pirms X gadiem”",
    "date_unknown": "Augšupielādes datums nav norādīts",
    "duplicate": "Iespējams, jau lejupielādēts ({p})",
    "duplicate_title": "Ļoti līdzīgs nosaukums un tāds pats garums kā “{title}” ({p}) – tur jau lejupielādēts vai ielikts rindā. Joprojām varat lejupielādēt.",
    "preview": "Tikai priekšskatījums (Go+) – nevar lejupielādēt",
    "preview_title": "SoundCloud šim ierakstam nodrošina tikai 30 sekunžu priekšskatījumu (Go+). To nevar lejupielādēt.",
    "select_title": "Šī Mixcloud augšupielāde ir pieejama tikai autora abonentiem (Mixcloud Select). To nevar lejupielādēt.",
    "duration_unknown": "Ilgums nav zināms",
    "duration_unknown_title": "Meklēšana neatgrieza šī video garumu. Pārbaudi to pirms lejupielādes – vērojamo saraksts nekad automātiski nelejupielādē šādu rezultātu."
  },
  "discover": {
    "placeholder": "Meklējiet miksus, dzīvos setus, DJ, pasākumus …",
    "search": "Meklēt",
    "searching_btn": "Meklē …",
    "searching": "Meklē – vienkāršs vaicājums, saudzīgs pret YouTube …",
    "sort": "Kārtot",
    "sort_rel": "Atbilstība",
    "sort_date": "Jaunākie vispirms",
    "sort_dur": "Garākie vispirms",
    "sort_views": "Visvairāk skatījumu",
    "quota": "Meklējumi šajā stundā: {n} / {max}",
    "quota_sc": "SoundCloud meklējumi šajā stundā: {n} / {max}",
    "placeholder_sc": "Meklēt SoundCloud: miksi, seti, DJ, podkāsti …",
    "platform_title": "Kur meklēt",
    "searching_sc": "Meklē – vienkāršs vaicājums, saudzīgs pret SoundCloud …",
    "ready_text_sc": "Ievadiet meklēšanas frāzi un nospiediet Enter, lai meklētu SoundCloud.",
    "previews": "{n} tikai priekšskatījums (Go+)",
    "previews_title": "Go+ priekšskatījumus nekad nevar lejupielādēt. Redzami, kad opcija “Slēpt lejupielādētos un ignorētos” ir izslēgta.",
    "filters": "Filtri",
    "toggle_filters": "Rādīt/paslēpt filtru paneli",
    "f_duration": "Garums (minūtēs)",
    "f_min": "Minimums",
    "f_max": "Maksimums (tukšs = bez ierobežojuma)",
    "f_max_ph": "maks.",
    "f_period": "Augšupielādes periods",
    "f_year": "Gads",
    "f_year_prev": "Gadu atpakaļ",
    "f_year_next": "Gadu uz priekšu",
    "f_from": "No",
    "f_to": "Līdz",
    "f_hint_year": "YouTube meklēšana norāda tikai aptuvenu datumu (“pirms 13 gadiem”). Tāpēc tiek ņemta vērā ±1 gada novirze – kā arī katrs miks ar “{year}” nosaukumā.",
    "f_hint_custom": "YouTube meklēšana norāda tikai aptuvenu datumu. Aptuveniem datumiem abos galos tiek ņemta vērā ±1 gada novirze.",
    "chip_title": "Klikšķis: rādīt/paslēpt žanru · Dubultklikšķis: tikai šis žanrs (tā termini tiek pievienoti meklēšanai)",
    "scope": "Meklēšana papildināta ar",
    "scope_title": "Nākamajā meklēšanā šie termini tiks pievienoti jūsu meklēšanas tekstam.",
    "searched": "Meklēts ar",
    "stale": "Filtri mainīti kopš",
    "re_search": "Meklēt vēlreiz",
    "re_search_title": "Rezultāti ir no pēdējās meklēšanas. Meklējiet vēlreiz, lai žanrs un gads tiktu iekļauti meklēšanas frāzē (skaitās kā viens meklējums).",
    "need_query": "Lūdzu, vispirms ievadiet meklēšanas frāzi.",
    "f_inc": "Iekļaujamie atslēgvārdi",
    "f_exc": "Izslēdzamie atslēgvārdi",
    "f_show": "Attēlošana",
    "f_hide": "Slēpt lejupielādētos un ignorētos",
    "f_blacklist": "Piemērot kanālu melno sarakstu",
    "selected": "Atlasīti: {n}",
    "select_all": "Atlasīt visu",
    "download_sel": "Lejupielādēt atlasītos",
    "ready_title": "Gatavs",
    "ready_text": "Ievadiet meklēšanas frāzi un nospiediet Enter.",
    "none_title": "Nekas nav atrasts",
    "none_text": "Atslābiniet filtrus vai izmēģiniet citas meklēšanas frāzes.",
    "none_year": "Nav rezultātu no {year}. gada. Meklējiet vēlreiz, lai gads tiktu iekļauts meklēšanas frāzē, vai nomainiet gadu.",
    "quota_p": "{p} meklējumi šajā stundā: {n} / {max}",
    "placeholder_p": "Meklēt {p}: miksi, seti, DJ, podkāsti …",
    "searching_p": "Meklē – vienkāršs vaicājums, saudzīgs pret {p} …",
    "ready_text_p": "Ievadiet meklēšanas frāzi un nospiediet Enter, lai meklētu {p}.",
    "previews_mc": "tikai abonentiem (Select): {n}",
    "previews_mc_title": "Mixcloud Select augšupielādes ir tikai maksājošiem abonentiem, un tās nekad nevar lejupielādēt. Redzamas, kad “Slēpt lejupielādētos un ignorētos” ir izslēgts.",
    "placeholder_all": "Meklēt visās platformās: mikss, dzīvais sets, DJ, pasākums …",
    "searching_all": "Meklē platformā {p} ({i} no {n}) – viena platforma pēc otras …",
    "ready_text_all": "Ievadiet meklēšanas vārdu un nospiediet Enter – visas ieslēgtās platformas tiek pārmeklētas viena pēc otras.",
    "quota_all": "Meklējumi šajā stundā: {list}",
    "platform_current": "Platforma: {p}",
    "platform_all_title": "Meklē visās ieslēgtajās platformās, vienā pēc otras. Katrai platformai paliek savas pauzes un savs “meklējumu stundā” limits.",
    "platform_backoff": "{p}: pauze līdz {t} – režīmā “Visas” tiek izlaista",
    "platform_backoff_short": "pauze",
    "skipped": "Izlaists: {list}",
    "skipped_title": "Šajās platformās šoreiz netika meklēts.",
    "skip_backoff": "pauze līdz {t}",
    "skip_error": "nav atbildes",
    "all_none": "Nevienā platformā neizdevās meklēt.",
    "kw_clear": "Noņemt visus",
    "kw_cleared_inc": "Iekļaujamie atslēgvārdi noņemti",
    "kw_cleared_exc": "Izslēdzamie atslēgvārdi noņemti",
    "kw_sugg_title": "Pievienot atkal (no saglabātajiem iestatījumiem)",
    "kw_sugg_label": "Ieteikumi no saglabātajiem iestatījumiem",
    "kw_session_hint": "Attiecas tikai uz šo sesiju – šeit nekas netiek saglabāts. Sākuma vērtības: Iestatījumi › Filtri un atslēgvārdi.",
    "kw_group": "Atslēgvārdi",
    "kw_count": "iekļ.: {inc} · izsl.: {exc}",
    "kw_sum_inc": "+ {list}",
    "kw_sum_exc": "− {list}",
    "kw_sum_more": "{list} …",
    "kw_sum_line": "{label}: {list}",
    "shown": {
      "zero": "{n} rezultātu",
      "one": "{n} rezultāts",
      "other": "{n} rezultāti"
    },
    "filtered_out": {
      "zero": "{n} izfiltrēti",
      "one": "{n} izfiltrēts",
      "other": "{n} izfiltrēti"
    },
    "filtered_show": "Rādīt paslēptos rezultātus un iemeslu",
    "filtered_title": "Izfiltrēti",
    "filtered_hint": "Paslēpti ar taviem filtriem. Atvieglo filtru kreisajā pusē, lai rezultāts atgrieztos režģī. Nav šajā sarakstā = meklēšana to neatgrieza.",
    "filtered_close": "Paslēpt sarakstu",
    "pace_more": "Temps: vairāk",
    "pace_unlimited": "Temps: bez apdomas",
    "pace_title": "YouTube temps nav “Saudzīgs” – noklikšķini, lai atvērtu Iestatījumi › Ierobežošana",
    "why": {
      "live": "Tiešraide",
      "geo": "Nav pieejams tavā reģionā",
      "select_only": "Tikai abonentiem (Mixcloud Select)",
      "preview": "Tikai priekšskatījums (Go+)",
      "too_short": "Pārāk īss (mazāk par {min} min)",
      "too_long": "Pārāk garš (vairāk par {max} min)",
      "date_unknown": "Augšupielādes datums nav zināms",
      "outside_period": "Ārpus augšupielādes perioda",
      "no_include": "Nav iekļaujamā atslēgvārda",
      "exclude_keyword": "Izslēgts atslēgvārds “{kw}”",
      "channel_blocked": "Kanāls melnajā sarakstā",
      "downloaded": "Jau lejupielādēts",
      "ignored": "Ignorēts",
      "duplicate": "Citas platformas dublikāts ({p})",
      "genre": "Žanrs nav izvēlēts ({genre})",
      "duration_unknown": "Ilgums nav zināms"
    },
    "why_short": {
      "live": "Tiešraide",
      "geo": "Reģions",
      "select_only": "Tikai abonentiem",
      "preview": "Priekšskatījums",
      "too_short": "Pārāk īss",
      "too_long": "Pārāk garš",
      "date_unknown": "Datums nav zināms",
      "outside_period": "Ārpus perioda",
      "no_include": "Nav iekļaujamā vārda",
      "exclude_keyword": "Izslēgts atslēgvārds",
      "channel_blocked": "Melnais saraksts",
      "downloaded": "Lejupielādēts",
      "ignored": "Ignorēts",
      "duplicate": "Dublikāts",
      "genre": "Žanrs nav izvēlēts"
    },
    "details_loading": "Ielādē informāciju … {i} no {n}",
    "details_title": "Rezultāti bez ilguma tiek papildināti pa vienam fonā – caur ierobežošanu, ar savu stundas kvotu. Var parādīties vēl rezultāti.",
    "details_stopped": "Informācijas ielāde apturēta: {why}. Nav ielādēti: {n} (ilgums nezināms).",
    "details_why": {
      "backoff": "backoff aktīvs",
      "limit": "sasniegts meklēšanu limits stundā",
      "rate_limited": "YouTube bloķē (429 / robotu pārbaude)",
      "busy": "notiek cita meklēšana vai atjaunināšana",
      "error": "kļūda",
      "detail_limit": "sasniegts informācijas vaicājumu stundas limits"
    },
    "details_dismiss": "Paslēpt",
    "quota_details": "Informācija šajā stundā: {n} / {max}",
    "quota_details_title": "Informācijas vaicājumiem rezultātiem bez ilguma ir sava stundas kvota (Iestatījumi › Ierobežošana); tie neskaitās kā meklēšanas."
  },
  "inbox": {
    "title": "Ienākošie",
    "sub": "Jauni vērojamo avotu atradumi, kas atbilst visiem filtriem",
    "sub_n": {
      "zero": "{n} jauns vērojamo avotu atradums, kas atbilst visiem filtriem",
      "one": "{n} jaunu vērojamo avotu atradumu, kas atbilst visiem filtriem",
      "other": "{n} jauni vērojamo avotu atradumi, kas atbilst visiem filtriem"
    },
    "ignore_all": "Ignorēt visus",
    "download_all": "Lejupielādēt visus",
    "ignore_sel": "Ignorēt atlasītos",
    "download_sel": "Lejupielādēt atlasītos",
    "select_all": "Atlasīt visu",
    "select_none": "Noņemt atlasi",
    "src_all": "Visi avoti",
    "src_none": "Bez avota",
    "src_title": "Rādīt tikai šī avota atradumus",
    "count": {
      "zero": "{n} atradumu",
      "one": "{n} atradums",
      "other": "{n} atradumi"
    },
    "count_of": "{n} no {total} atradumiem",
    "selected": "Atlasīti: {n}",
    "empty_title": "Ienākošo nav",
    "empty_text": "Vērojamie avoti nav atraduši jaunus miksus.",
    "empty_nosrc": "Vērojamo avotu vēl nav – pievienojiet kanālu, atskaņošanas sarakstu vai meklējumu, un jaunie miksi parādīsies šeit.",
    "empty_next": "Nākamā pārbaude: {t}.",
    "to_watchlist": "Doties uz vērojamajiem"
  },
  "watchlist": {
    "title": "Vērojamie avoti",
    "sub_n": {
      "zero": "{n} avotu · {active} aktīvi",
      "one": "{n} avots · {active} aktīvs",
      "other": "{n} avoti · {active} aktīvi"
    },
    "sub_next": "nākamā pārbaude {t}",
    "add": "Avots",
    "check_all": "Pārbaudīt visus tagad",
    "check": "Pārbaudīt",
    "checking": "pārbauda …",
    "queued": "gaida …",
    "running": "Pārbauda …",
    "running_n": "Pārbauda {i} / {n} …",
    "col_active": "Aktīvs",
    "col_name": "Nosaukums",
    "col_type": "Veids",
    "col_genre": "Žanrs",
    "col_auto": "Jaunie atradumi",
    "col_max": "Maks.",
    "col_last": "Pēdējā pārbaude",
    "col_new": "Jauni",
    "genre_auto": "automātiski",
    "genre_auto_long": "Automātiski (pēc atslēgvārdiem)",
    "auto_on": "lejupielādēt",
    "auto_off": "ienākošie",
    "auto_title_on": "Jaunie atradumi tiek lejupielādēti automātiski",
    "auto_title_off": "Jaunie atradumi nonāk tikai ienākošajos",
    "new_title": "Rādīt ienākošajos",
    "check_title": "Pārbaudīt šo avotu tagad",
    "why_off": "Avots nav aktīvs",
    "why_running": "Pārbaude jau notiek",
    "why_backoff": "Pauze ir aktīva – pārbaude nav iespējama",
    "why_backoff_p": "Pauze ({p}) ir aktīva – pārbaude nav iespējama",
    "why_sc_off": "SoundCloud ir izslēgts",
    "error_title": "Pēdējā pārbaude neizdevās",
    "backoff": "<b>Pauze ir aktīva līdz {t}</b> (atlicis {rest}). Vērojamos avotus pārbaudīt nevar – ieplānotās pārbaudes arī tiek apturētas.",
    "backoff_p": "<b>Pauze ({p}) ir aktīva līdz {t}</b> (atlicis {rest}). {p} avoti līdz tam tiek izlaisti – {other} darbojas tālāk.",
    "backoff_link_sc": "Atvērt SoundCloud",
    "backoff_link": "Atvērt ierobežošanu",
    "none_active": "Nav aktīva avota, ko pārbaudīt",
    "empty_title": "Nav avotu",
    "empty_text": "Pievienojiet kanālu, atskaņošanas sarakstu vai saglabātu meklējumu.",
    "add_title": "Pievienot avotu",
    "edit_title": "Rediģēt avotu",
    "f_type": "Veids",
    "f_name": "Nosaukums",
    "f_url": "URL",
    "f_query": "Meklēšanas frāze",
    "f_genre": "Noklusējuma žanrs",
    "f_max": "Maks. ierakstu",
    "f_newest_last": "Jaunākie ir beigās (lasīt sarakstu atpakaļ)",
    "hint_newest_last": "Daudzos atskaņošanas sarakstos YouTube jaunos video pievieno beigās. Tiek nolasīts viss saraksts (apmēram 1 pieprasījums uz 100 video, maks. 2000 ierakstu).",
    "rev_title": "Jaunākie ir beigās – saraksts tiek lasīts no beigām",
    "rev_short": "atpakaļ",
    "f_enabled": "Aktīvs – iekļaut sadaļā “Pārbaudīt visus” un grafikā",
    "f_hits": "Jaunie atradumi",
    "hits_inbox": "Uz ienākošajiem",
    "hits_auto": "Lejupielādēt automātiski",
    "hint_inbox": "Atradumi gaida ienākošajos, līdz tos lejupielādēsiet vai ignorēsiet.",
    "hint_auto": "Atradumi, kas atbilst visiem filtriem, uzreiz nonāk rindā.",
    "hint_channel": "YouTube kanāls (…/@vārds vai …/channel/UC…, pēc izvēles /videos vai /streams), SoundCloud profils (soundcloud.com/vārds), Mixcloud lietotājs (mixcloud.com/vārds) vai hearthis.at lietotājs (hearthis.at/vārds).",
    "hint_playlist": "YouTube atskaņošanas saraksts ar “list=…”, SoundCloud komplekts (soundcloud.com/vārds/sets/komplekts), Mixcloud atskaņošanas saraksts (mixcloud.com/vārds/playlists/saraksts) vai hearthis.at komplekts (hearthis.at/vārds/set/komplekts). Tiek pārbaudīti jaunākie ieraksti.",
    "f_platform": "Meklēt vietnē",
    "detected": "atpazīts: {p} · {type}",
    "not_detected": "URL nav atpazīts",
    "suggested": "Ieteikums",
    "suggested_title": "Ieteikts no URL. Ja nemainīts, pirmā pārbaude to aizstās ar īsto nosaukumu – vai arī vienkārši pārrakstiet.",
    "hint_name_auto": "Ieteikts no URL – varat brīvi mainīt. Ja nemainīts, pirmā pārbaude iestatīs īsto nosaukumu.",
    "hint_name_later": "Nosaukums tiek iestatīts pirmajā pārbaudē – vai ievadiet to pats.",
    "name_auto_title": "Pagaidu nosaukums – nākamā pārbaude iestatīs īsto",
    "hint_search": "Saglabāts meklējums kā sadaļā “Meklēšana” – katra pārbaude skaitās kā viens meklējums.",
    "hint_max": "vienā pārbaudē",
    "max_default": "(noklusējums)",
    "max_default_title": "Nav savas vērtības: tiek izmantots “Ieraksti uz avotu” no Iestatījumi › Grafiks",
    "max_title": "Tukšs = noklusējums no Iestatījumi › Grafiks. Ne vairāk kā 200, meklēšanas avotiem – 100.",
    "ph_name": "piem., Gabber Vault",
    "ph_name_later": "tiks iestatīts pirmajā pārbaudē",
    "ph_channel": "https://www.youtube.com/@kanals  vai  https://soundcloud.com/nosaukums",
    "ph_playlist": "https://www.youtube.com/playlist?list=…  vai  https://soundcloud.com/nosaukums/sets/…",
    "ph_search": "piem., frenchcore liveset",
    "form_error": "Avotu nevarēja saglabāt.",
    "backoff_link_p": "Atvērt {p}",
    "why_p_off": "{p} ir izslēgts"
  },
  "downloads": {
    "title": "Lejupielādes",
    "sub": "Pēc kārtas, viena lejupielāde vienlaikus",
    "pause": "Apturēt",
    "resume": "Turpināt",
    "cancel": "Atcelt",
    "retry": "Mēģināt vēlreiz",
    "remove": "Noņemt",
    "up": "Pārvietot augšup",
    "down": "Pārvietot lejup",
    "eta": "Atlikušais laiks",
    "position": "Pozīcija {n}",
    "sleep_left": "turpināsies pēc",
    "sleep_why": "Ierobežošana: nejauša {min}–{max} s pauze starp divām lejupielādēm",
    "next_up": "Nākamais",
    "sleeping": "Pauze",
    "sleep_range": "no {min}–{max} s",
    "blocked_wait": "Gaida – {why}",
    "why_backoff": "Pauze",
    "why_day": "Dienas limits",
    "why_run": "Palaides limits",
    "why_paused": "apturēts",
    "why_restart": "Nepieciešama restartēšana",
    "why_busy": "darbojas cita palaišana",
    "why_pot": "PO-Token serveris nav gatavs",
    "why_target": "Mērķa mape nav pieejama",
    "why_error": "Trūkst lejupielādes moduļa",
    "summary": "Šodien {day}/{day_max} · Palaišana {run}/{run_max}",
    "summary_sc": "SoundCloud {day}/{day_max}",
    "platform_blocked": "{reason}",
    "platform_other": "{p} turpina lejupielādi.",
    "steps": "Lejupielāde · Konvertēšana · Atzīmēšana",
    "unlimited": "neierobežots",
    "l_run": "Šī palaišana",
    "l_day": "Šodien",
    "l_rate": "Ātruma ierobežojums",
    "l_sleep": "Pauze starp lejupielādēm",
    "sec_queue": "Rinda",
    "sec_failed": "Neizdevās",
    "empty_title": "Rinda ir tukša",
    "empty_text": "Atlasiet miksus sadaļā “Meklēšana” vai “Ienākošie”.",
    "paused": "<b>Rinda apturēta.</b> Notiekošā lejupielāde ir apturēta, līdz turpināsiet.",
    "backoff": "<b>Pauze ir aktīva līdz {t}</b> (atlicis {rest}). Lejupielādes, meklēšana un vērojamie avoti ir bloķēti.",
    "backoff_rest": {
      "zero": "<b>Pauze ir aktīva līdz {t}</b> (atlicis {rest}). Lejupielādes, meklēšana un vērojamie avoti ir bloķēti – rindā paliek {n}.",
      "one": "<b>Pauze ir aktīva līdz {t}</b> (atlicis {rest}). Lejupielādes, meklēšana un vērojamie avoti ir bloķēti – rindā paliek {n}.",
      "other": "<b>Pauze ir aktīva līdz {t}</b> (atlicis {rest}). Lejupielādes, meklēšana un vērojamie avoti ir bloķēti – rindā paliek {n}."
    },
    "limit_day": "<b>Sasniegts dienas limits ({n}/{max}).</b> Atlikušie paliek rindā un turpināsies rīt.",
    "limit_day_rest": {
      "zero": "<b>Sasniegts dienas limits ({n}/{max}).</b> Rindā paliek {rest}, tie turpināsies rīt.",
      "one": "<b>Sasniegts dienas limits ({n}/{max}).</b> Rindā paliek {rest}, tie turpināsies rīt.",
      "other": "<b>Sasniegts dienas limits ({n}/{max}).</b> Rindā paliek {rest}, tie turpināsies rīt."
    },
    "limit_run": "<b>Sasniegts limits – {max}/{max} šajā palaišanā.</b> Atlikušie paliek rindā un turpināsies nākamajā palaišanā.",
    "limit_run_rest": {
      "zero": "<b>Sasniegts limits – {max}/{max} šajā palaišanā.</b> Rindā paliek {rest}, tie turpināsies nākamajā palaišanā.",
      "one": "<b>Sasniegts limits – {max}/{max} šajā palaišanā.</b> Rindā paliek {rest}, tie turpināsies nākamajā palaišanā.",
      "other": "<b>Sasniegts limits – {max}/{max} šajā palaišanā.</b> Rindā paliek {rest}, tie turpināsies nākamajā palaišanā."
    },
    "limits_link": "Mainīt limitus",
    "new_run": "Sākt jaunu palaišanu",
    "need_restart": "<b>Nepieciešama restartēšana.</b> yt-dlp tika atjaunināts – lūdzu, restartējiet HCLoader. Rinda tiek saglabāta.",
    "busy": "Darbojas cita lejupielādes palaišana (piem., ieplānotā pārbaude). Rinda gaida, līdz tā beigsies.",
    "local_pot": {
      "zero": "<b>PO-Token serveris nav gatavs.</b> Rindā paliek {rest}; turpinās, tiklīdz serveris darbosies.",
      "one": "<b>PO-Token serveris nav gatavs.</b> Rindā paliek {rest}; turpinās, tiklīdz serveris darbosies.",
      "other": "<b>PO-Token serveris nav gatavs.</b> Rindā paliek {rest}; turpinās, tiklīdz serveris darbosies."
    },
    "local_target": {
      "zero": "<b>Mērķa mape nav pieejama vai tajā nevar rakstīt.</b> Rindā paliek {rest}; turpinās, tiklīdz mape atkal būs pieejama.",
      "one": "<b>Mērķa mape nav pieejama vai tajā nevar rakstīt.</b> Rindā paliek {rest}; turpinās, tiklīdz mape atkal būs pieejama.",
      "other": "<b>Mērķa mape nav pieejama vai tajā nevar rakstīt.</b> Rindā paliek {rest}; turpinās, tiklīdz mape atkal būs pieejama."
    },
    "local_error": {
      "zero": "<b>Lejupielādes moduli (yt-dlp) nevarēja ielādēt.</b> Rindā paliek {rest}. Nākamais mēģinājums – pēc “Turpināt”, jauniem ierakstiem vai iestatījumu saglabāšanas.",
      "one": "<b>Lejupielādes moduli (yt-dlp) nevarēja ielādēt.</b> Rindā paliek {rest}. Nākamais mēģinājums – pēc “Turpināt”, jauniem ierakstiem vai iestatījumu saglabāšanas.",
      "other": "<b>Lejupielādes moduli (yt-dlp) nevarēja ielādēt.</b> Rindā paliek {rest}. Nākamais mēģinājums – pēc “Turpināt”, jauniem ierakstiem vai iestatījumu saglabāšanas."
    },
    "local_link_pot": "Tīkla iestatījumi",
    "local_link_target": "Mainīt glabāšanas vietu",
    "local_link_error": "Apkope",
    "summary_p": "{p} {day}/{day_max}"
  },
  "library": {
    "title": "Bibliotēka",
    "sub": {
      "zero": "{n} miksu",
      "one": "{n} miks",
      "other": "{n} miksi"
    },
    "sub_shown": "Parādīti {n} no {total}",
    "search": "Nosaukums, kanāls vai ceļš …",
    "all_genres": "Visi žanri",
    "all_channels": "Visi kanāli",
    "all_years": "Visi gadi",
    "f_genre": "Žanrs",
    "f_channel": "Kanāls",
    "f_year": "Gads",
    "f_sort": "Kārtošana",
    "sort_newest": "Jaunākie vispirms",
    "sort_title": "Nosaukums A–Z",
    "sort_channel": "Kanāls A–Z",
    "sort_duration": "Garākie vispirms",
    "view_list": "Saraksts",
    "view_grid": "Flīzes",
    "clear": "Atiestatīt filtrus",
    "col_title": "Nosaukums",
    "col_channel": "Kanāls",
    "col_genre": "Žanrs",
    "col_year": "Gads",
    "col_duration": "Ilgums",
    "col_size": "Izmērs",
    "col_loaded": "Lejupielādēts",
    "play": "Atskaņot",
    "pause": "Pauze",
    "play_external": "Atvērt noklusējuma atskaņotājā",
    "play_internal": "Atskaņot lietotnes atskaņotājā",
    "play_missing": "Fails nav atrasts – atskaņot nevar",
    "more": "Rādīt vēl {n}",
    "now_playing": "Tagad atskaņo",
    "retag_short": "Atzīmēt atkārtoti",
    "genre_working": "Iestata žanru …",
    "open_folder": "Atvērt mapi",
    "retag": "Atzīmēt atkārtoti (tagi, vāciņš un atrašanās vieta pēc pašreizējiem iestatījumiem)",
    "delete": "Dzēst failu",
    "remove": "Noņemt ierakstu",
    "retagging": "Atzīmē atkārtoti …",
    "cue_title": "Ierakstu saraksts kā .cue fails blakus MP3",
    "missing": "Fails nav atrasts",
    "missing_title": "Fails nav atrasts saglabātajā vietā (pārvietots vai izdzēsts?)",
    "missing_chip": {
      "zero": "trūkst {n}",
      "one": "trūkst {n}",
      "other": "trūkst {n}"
    },
    "missing_chip_title": "Rādīt tikai ierakstus, kuru faila nav",
    "stat_count": "Miksi",
    "stat_duration": "Kopējais ilgums",
    "stat_size": "Izmērs",
    "stat_genres": "Pēc žanra",
    "unit_h": "st.",
    "unit_min": "min",
    "unit_gb": "GB",
    "unit_mb": "MB",
    "unit_kb": "KB",
    "group_meta": {
      "zero": "{n} miksu · {dur}",
      "one": "{n} miks · {dur}",
      "other": "{n} miksi · {dur}"
    },
    "empty_title": "Vēl nekas nav lejupielādēts",
    "empty_text": "Katrs miks šeit parādās, tiklīdz tas ir lejupielādēts un atzīmēts – ar vāciņu, žanru un atrašanās vietu.",
    "empty_discover": "Atklāt miksus",
    "empty_watchlist": "Iestatīt vērojamos avotus",
    "target_down": "Mērķa mape nav pieejama: {path}",
    "target_down_hint": "Pārbaudiet disku vai tīkla koplietojumu. Kamēr tā nav, failu stāvoklis nav zināms: “Atzīmēt atkārtoti” un “Noņemt ierakstu” ir atspējoti.",
    "unknown_title": "Mērķa mape nav pieejama – faila stāvoklis nav zināms",
    "none_title": "Nav rezultātu",
    "none_text": "Neviens ieraksts neatbilst meklēšanai un filtriem.",
    "group_by": "Grupēt pēc",
    "group_none": "Nav",
    "group_genre": "Žanrs",
    "group_festival": "Festivāls",
    "group_artist": "Izpildītājs",
    "group_year": "Gads",
    "group_unknown": "Nezināms",
    "continue": "Turpināt klausīties",
    "continue_title": "Turpināt “{title}” no {t}",
    "continue_left": "atlikušas {t}",
    "continue_forget": "Noņemt no “Turpināt klausīties”",
    "export": "M3U",
    "export_title": "Eksportēt redzamo kā M3U8 sarakstu",
    "export_continue": "Eksportēt “Turpināt klausīties” kā sarakstu",
    "sections": "Bibliotēkas sadaļas",
    "bpm_none": "Vēl nav analizēts (BPM un tonalitāti mēra bezsaistē pēc lejupielādes)",
    "bpm_range": "{bpm} BPM (mediāna, {min}–{max} visā miksā)",
    "bpm_one": "{bpm} BPM",
    "key_title": "Tonalitāte {key} ({camelot})",
    "bpm_unsure": "Nedrošs mērījums",
    "genre_hint_title": "{bpm} BPM norāda uz {genre} – noklikšķiniet, lai iestatītu šo žanru",
    "col_bpm": "BPM",
    "col_bpm_title": "Temps (BPM mediāna) un tonalitāte (Camelot)",
    "all_keys": "Visas tonalitātes",
    "f_key": "Tonalitāte",
    "f_bpm": "BPM diapazons",
    "f_bpm_title": "Tikai miksi, kuru mediānais temps ir šajā diapazonā",
    "bpm_from": "no",
    "bpm_to": "līdz",
    "bpm_min": "Mazākais BPM",
    "bpm_max": "Lielākais BPM",
    "sort_bpm": "BPM augoši",
    "sort_bpm_desc": "BPM dilstoši"
  },
  "player": {
    "label": "Mini atskaņotājs",
    "play": "Atskaņot (atstarpe)",
    "pause": "Pauze (atstarpe)",
    "back": "30 sekundes atpakaļ",
    "fwd": "30 sekundes uz priekšu",
    "prev": "Iepriekšējais ieraksts",
    "next": "Nākamais ieraksts",
    "seek": "Pozīcija",
    "mute": "Izslēgt skaņu",
    "unmute": "Ieslēgt skaņu",
    "volume": "Skaļums",
    "close": "Aizvērt atskaņotāju",
    "tracks": "Ierakstu saraksts",
    "tracks_n": {
      "zero": "{n} ierakstu",
      "one": "{n} ieraksts",
      "other": "{n} ieraksti"
    },
    "tracks_toggle": "Rādīt/paslēpt ierakstu sarakstu",
    "no_tracks": "Šajā failā nav nodaļu",
    "total": "Kopējais ilgums {t}",
    "keys": "Atstarpe: atskaņot/pauze · ←/→: 10 s",
    "err_load": "Atskaņot nevar",
    "err_src": "Atskaņot nevar: nederīga faila adrese",
    "err_play": "Failu nevar atskaņot: {title}",
    "external": "Tiek atvērts noklusējuma atskaņotājā …",
    "norm_title": "Skaļums izlīdzināts: {lufs} LUFS → mērķis {target} LUFS ({gain})",
    "norm_capped": "tikai samazināts – pastiprināšanai vajag audio dzinēju",
    "norm_fallback": "Normalizēšana: audio dzinējs šeit klusē – atskaņo bez tā (tikai klusināt, nepastiprināt)",
    "resume_q": "Turpināt no vietas, kur apstājāties?",
    "resume_at": "pie {t}",
    "resume": "Turpināt",
    "restart": "No sākuma",
    "resumed_at": "Turpināts no {t}",
    "sleep": "Miega taimeris",
    "sleep_min": "{n} min",
    "sleep_end": "Šī seta beigas",
    "sleep_end_short": "beigas",
    "sleep_off": "Izslēgt",
    "sleep_on": "Taimeris: apstāsies pēc {t}",
    "sleep_end_on": "Taimeris: apstāsies šī seta beigās",
    "sleep_done": "Taimeris: atskaņošana apturēta",
    "queue_pos": "{i}/{n}",
    "queue_title": "Atskaņot visu · {label}: sets {i} no {n}"
  },
  "log": {
    "title": "Žurnāls",
    "sub": "Tiešraides žurnāls un palaišanu vēsture",
    "live": "Tiešraides žurnāls",
    "history": "Palaišanu vēsture",
    "lvl_debug": "Atkļūdošana",
    "lvl_info": "Info",
    "lvl_warn": "Brīdinājums",
    "lvl_error": "Kļūda",
    "lvl_title": "Rādīt/paslēpt līmeni “{lvl}”",
    "search": "Meklēt žurnālā …",
    "following": "Tiešraidē",
    "paused": "Apturēts",
    "follow_title": "Automātiski ritināt līdz jaunākajai rindai (apstājas, ritinot uz augšu)",
    "jump": "Uz beigām",
    "jump_new": {
      "zero": "{n} jaunu rindu",
      "one": "{n} jauna rinda",
      "other": "{n} jaunas rindas"
    },
    "copy": "Kopēt",
    "copy_title": "Kopēt redzamās rindas starpliktuvē",
    "open_logs": "Žurnāla mape",
    "open_logs_title": "Atvērt mapi ar pilnajiem žurnāla failiem",
    "lines": {
      "zero": "{n} rindu",
      "one": "{n} rinda",
      "other": "{n} rindas"
    },
    "lines_of": "{n} no {total} rindām",
    "empty": "Šiem līmeņiem rindu nav.",
    "empty_search": "Neviena rinda nesatur “{q}”.",
    "no_runs": "Palaišanu vēl nav.",
    "no_runs_kind": "Šāda veida palaišanu nav.",
    "found": "atrasts",
    "downloaded": "lejupielādēts",
    "errors": "kļūdas",
    "running": "darbojas …",
    "kind_all": "Visi",
    "timeline": "Laika josla",
    "table": "Tabula",
    "view_title": "Palaišanu vēstures skats",
    "col_kind": "Veids",
    "col_start": "Sākums",
    "col_duration": "Ilgums",
    "col_found": "Atrasts",
    "col_downloaded": "Lejupielādēts",
    "col_errors": "Kļūdas",
    "col_note": "Piezīme",
    "backoff": "Pauze",
    "runs_sum": {
      "zero": "{n} palaišanu · {dl} lejupielādēti · {err} kļūdas",
      "one": "{n} palaišana · {dl} lejupielādēti · {err} kļūdas",
      "other": "{n} palaišanas · {dl} lejupielādēti · {err} kļūdas"
    },
    "today": "Šodien",
    "yesterday": "Vakar"
  },
  "settings": {
    "title": "Iestatījumi",
    "sub": "Šeit var konfigurēt visu, ko lietotne dara"
  },
  "tabs": {
    "general": "Vispārīgi",
    "filters": "Filtri un atslēgvārdi",
    "genres": "Žanri",
    "download": "Lejupielāde un kvalitāte",
    "storage": "Glabātuve un tagi",
    "throttle": "Ierobežošana",
    "soundcloud": "SoundCloud",
    "network": "Tīkls un PO-Token",
    "schedule": "Grafiks",
    "appearance": "Izskats",
    "maintenance": "Apkope",
    "festivals": "Festivāli un sērijas",
    "playback": "Atskaņošana",
    "notifications": "Paziņojumi",
    "mediaserver": "Multivides serveris",
    "sources": "Citi avoti",
    "reupload": "Atkārtotas augšupielādes",
    "recognition": "Dziesmu atpazīšana"
  },
  "tab_groups": {
    "app": "Lietotne",
    "find": "Meklēšana un kārtošana",
    "download": "Lejupielāde",
    "sources": "Avoti un serveri",
    "system": "Sistēma"
  },
  "tabs_hint": {
    "general": "Lietotnes pamatuzvedība.",
    "filters": "Noklusējuma filtri meklēšanai un vērojamajiem avotiem. Īslaicīgi var pārrakstīt filtru panelī sadaļā “Meklēšana”.",
    "genres": "Secība = prioritāte. Uzvar pirmais žanrs, kura atslēgvārds ir nosaukumā. Manuāli iestatīti žanri un avota noklusējuma žanrs ir svarīgāki.",
    "download": "YouTube parasti piegādā Opus ar aptuveni 130–160 kbps. MP3 ir konvertēšana un neskan labāk par avotu – bet atskaņojas visur.",
    "storage": "Kur nonāk faili un kā tie tiek nosaukti. Struktūra paredzēta multivides serveriem, piemēram, Plex vai Jellyfin.",
    "throttle": "Ierobežo slodzi uz YouTube. Šīs vērtības attiecas uz meklēšanu, vērojamajiem avotiem un lejupielādēm kopā. SoundCloud ir savas vērtības cilnē “SoundCloud”. Mixcloud un hearthis.at vērtības ir sadaļā “Citi avoti”.",
    "soundcloud": "SoundCloud kā otrs avots meklēšanai, vērojamajiem avotiem un lejupielādēm – ar saviem limitiem, skaitītājiem un pauzi, neatkarīgi no YouTube.",
    "network": "PO-Token identificē pieprasījumus kā īstas pārlūkprogrammas pieprasījumus un samazina robotu bloķēšanas risku.",
    "schedule": "Kad vērojamie avoti tiek pārbaudīti automātiski – lietotnē un ar Windows uzdevumu plānotāju.",
    "appearance": "Izskats un sajūta. Izmaiņas ir redzamas uzreiz un kļūst pastāvīgas tikai pēc saglabāšanas.",
    "maintenance": "Versijas, atjauninājumi, datubāze.",
    "festivals": "Atpazīst festivālu vai sēriju, gadu, skatuvi un seta veidu pēc saglabātajiem nosaukumiem – bezsaistē, bez neviena papildu pieprasījuma.",
    "playback": "Iebūvētais atskaņotājs, skaļuma izlīdzināšana, atcerētas pozīcijas un jūsu failu bezsaistes analīze.",
    "notifications": "Windows paziņojumi par jauniem setiem iesūtnē un pabeigtām vai neizdevušām lejupielādēm – apvienoti vienā ziņā, nekad plūdos. Klikšķis atver lietotni pareizajā vietā.",
    "mediaserver": "Pēc lejupielādēm lūgt jūsu Plex vai Jellyfin serverim atkārtoti skenēt bibliotēku – apvienoti, tikai mājas tīklā. Pilnvara glabājas Windows akreditācijas datu pārvaldniekā, nekad config.yaml.",
    "sources": "Mixcloud un hearthis.at kā papildu avoti meklēšanai, novērošanas sarakstam un lejupielādēm – katram savi ierobežojumi, skaitītāji un pauze (backoff), neatkarīgi no YouTube un SoundCloud.",
    "reupload": "Atpazīst to pašu miksu, kas augšupielādēts vēlreiz (cits kanāls, cita platforma, jauns id), pēc kompakta audio pirkstu nospieduma – aprēķināts bezsaistē no jūsu failiem, bez tīkla.",
    "recognition": "Atrod miksā atskaņotās dziesmas: bezsaistē pēc tavām dziesmām, pēc izvēles ar atpazīšanas pakalpojumu robiem. Tu pārbaudi katru ieteikumu, pirms kaut kas tiek ierakstīts."
  },
  "set": {
    "default": "Noklusējums",
    "range": "Diapazons",
    "browse": "Pārlūkot",
    "not_set": "nav iestatīts",
    "saving": "Saglabā …",
    "discard": "Atmest",
    "tab_reset": "Atiestatīt cilni",
    "tab_reset_title": "Iestatīt visus šīs cilnes laukus uz noklusējuma vērtībām (stājas spēkā tikai pēc “Saglabāt”)",
    "state_clean": "Viss saglabāts",
    "state_dirty": {
      "zero": "{n} nesaglabātu izmaiņu",
      "one": "{n} nesaglabāta izmaiņa",
      "other": "{n} nesaglabātas izmaiņas"
    },
    "state_errors": {
      "zero": "{n} kļūdu – lūdzu, izlabojiet",
      "one": "{n} kļūda – lūdzu, izlabojiet",
      "other": "{n} kļūdas – lūdzu, izlabojiet"
    },
    "h": {
      "collector": "Festivālu vācējs",
      "search": "Meklēšana",
      "duration": "Ilgums un periods",
      "keywords": "Atslēgvārdi",
      "display": "Attēlošana",
      "cover": "Vāciņš",
      "chapters": "Nodaļas un ierakstu saraksts",
      "tags": "Tagi",
      "soundcloud": "SoundCloud",
      "playback": "Atskaņošana",
      "pauses": "Pauzes un joslas platums",
      "limits": "Limiti",
      "backoff": "Pauze pēc bloķēšanas",
      "po": "PO-Token nodrošinātājs",
      "fallback": "Apvedceļi",
      "in_app": "Lietotnē",
      "task": "Windows uzdevumu plānotājs",
      "updates": "Atjauninājumi",
      "app_update": "Lietotnes atjauninājums",
      "release_notes": "Laidiena piezīmes",
      "database": "Datubāze",
      "reset": "Atiestatīšana",
      "detection": "Atpazīšana",
      "series": "Sērijas",
      "backfill": "Ielasīt visu (vienreiz)",
      "loudness": "Skaļums",
      "memory": "Atmiņa un viļņforma",
      "analysis": "Analīze (bezsaistē, ffmpeg)",
      "playlists": "Atskaņošanas saraksti (M3U8)",
      "notify_events": "Paziņot par",
      "quiet": "Klusuma stundas",
      "ms_paths": "Ceļi un laiks",
      "more_sources": "Mixcloud & hearthis.at",
      "fingerprint": "Pirkstu nospiedums",
      "pace": "YouTube temps",
      "backup": "Rezerves kopija un atjaunošana",
      "care": "Imports un pārbaude",
      "diagnostics": "Diagnostika",
      "tempo": "BPM un tonalitāte (bezsaistē)",
      "setup": "Iestatīšanas vednis",
      "dj_export": "DJ eksports",
      "recog_index": "Tavas dziesmas",
      "recog_scan": "Pārlūkošana",
      "recog_service": "Atpazīšanas pakalpojums (neobligāti)"
    },
    "general": {
      "language": {
        "label": "Valoda",
        "help": "Saskarnes un ziņojumu valoda. “Automātiski” seko Windows attēlošanas valodai (citādi angļu). Skats tiek pārbūvēts uzreiz pēc saglabāšanas."
      },
      "start_view": {
        "label": "Sākuma skats",
        "help": "Kurš skats tiek atvērts pēc palaišanas."
      },
      "log_level": {
        "label": "Žurnāla līmenis",
        "help": "Cik detalizēts ir žurnāla fails un tiešraides žurnāls. DEBUG tikai problēmu novēršanai."
      },
      "confirm_delete": {
        "label": "Apstiprināt dzēšanu",
        "help": "Pajautāt pirms miksa dzēšanas no bibliotēkas (ieraksts + fails)."
      }
    },
    "player": {
      "mode": {
        "label": "Atskaņot ar",
        "help": "Ko izmanto ▶ bibliotēkā. Iebūvētais atskaņotājs rāda nodaļas kā lēkšanas atzīmes un turpina atskaņot, mainot skatus. Otra iespēja ir pieejama katra ieraksta izvēlnē."
      },
      "normalize": {
        "label": "Izlīdzināt skaļumu",
        "help": "Atskaņo katru setu ar vienādu uztverto skaļumu (ReplayGain no bezsaistes analīzes vai esošajām birkām). Nekad nepārsniedz: pastiprinājumu ierobežo izmērītais true peak."
      },
      "target_lufs": {
        "label": "Mērķa skaļums",
        "help": "−18 LUFS ir ReplayGain 2.0 atsauce. Augstāks (piem., −14) = skaļāk, bet vairāk setu sasniedz savu maksimuma robežu."
      },
      "resume": {
        "label": "Atcerēties pozīciju",
        "help": "Katram setam, ārpus pirmajām un pēdējām 30 sekundēm. “Jautāt” piedāvā turpināt, “Automātiski” turpina klusi. Bibliotēka rāda piecus pēdējos nepabeigtos setus."
      },
      "waveform": {
        "label": "Viļņforma kā laika josla",
        "help": "Rāda setu kā viļņformu ar treku saraksta atzīmēm. Aprēķina vienreiz katram failam ar ffmpeg (pirmajā atskaņošanā vai analīzē); citādi vienkārša josla."
      }
    },
    "search": {
      "results_count": {
        "label": "Rezultāti uz meklējumu",
        "help": "Rezultātu skaits, ko meklējums iegūst (flat). Vairāk rezultātu = lielāka slodze uz YouTube."
      },
      "append_year": {
        "label": "Pievienot gadu meklējumam",
        "help": "Ar augšupielādes periodu “Konkrēts gads” gads tiek pievienots meklēšanas frāzei (piem., “hardcore liveset 2013”). Tā YouTube atrod vairāk šī gada miksu."
      }
    },
    "filters": {
      "min_duration": {
        "label": "Minimālais ilgums",
        "help": "Īsāki video nekad netiek uzskatīti par miksu."
      },
      "max_duration": {
        "label": "Maksimālais ilgums",
        "help": "0 = neierobežots."
      },
      "upload_period": {
        "label": "Augšupielādes periods",
        "help": "Kādas augšupielādes pēc noklusējuma tiek rādītas. “Konkrēts gads” rāda tikai viena gada miksus, “Pielāgots” – no/līdz diapazonu."
      },
      "upload_year": {
        "label": "Gads",
        "help": "Miks tiek ieskaitīts, ja augšupielādes gads sakrīt vai gads ir nosaukumā. YouTube meklēšana norāda tikai aptuvenu datumu – tur tiek ņemta vērā ±1 gada novirze."
      },
      "upload_from": {
        "label": "No",
        "help": "Agrākais augšupielādes datums. Tukšs = atvērts."
      },
      "upload_to": {
        "label": "Līdz",
        "help": "Vēlākais augšupielādes datums. Tukšs = atvērts. Aptuveniem datumiem abos galos tiek ņemta vērā ±1 gada novirze."
      },
      "include_keywords": {
        "label": "Iekļaujamie atslēgvārdi",
        "help": "Vismaz vienam jābūt nosaukumā. Tukšs = atļaut visu. Enter vai komats pievieno."
      },
      "exclude_keywords": {
        "label": "Izslēdzamie atslēgvārdi",
        "help": "Ja kāds no tiem ir nosaukumā, video tiek atmests."
      },
      "match_description": {
        "label": "Meklēt aprakstā",
        "help": "Atslēgvārdi tiek pārbaudīti arī video aprakstā. Flat vaicājumi to bieži nesniedz."
      },
      "hide_done_ignored": {
        "label": "Slēpt lejupielādētos un ignorētos",
        "help": "Slēpt rezultātos jau lejupielādētos un ignorētos video."
      },
      "apply_channel_blacklist": {
        "label": "Piemērot kanālu melno sarakstu",
        "help": "Nekad nerādīt bloķēto kanālu video."
      },
      "hide_cross_platform_duplicates": {
        "label": "Slēpt platformu dublikātus",
        "help": "Slēpt atradumus, kas iespējams jau lejupielādēti vai ielikti rindā no otras platformas (YouTube vai SoundCloud) – tāds pats ilgums (±5 s) un ļoti līdzīgs nosaukums. Izslēgts: tie tiek rādīti ar piezīmi “Iespējams, jau lejupielādēts”."
      }
    },
    "blacklist": {
      "label": "Bloķētie kanāli",
      "help": "Kanālus bloķējat kartītes izvēlnē. Šeit varat tos atkal atbloķēt.",
      "none": "Nav bloķētu kanālu",
      "unblock": "Atbloķēt"
    },
    "genres": {
      "add": "Žanrs",
      "up": "Augstāka prioritāte",
      "down": "Zemāka prioritāte",
      "delete": "Dzēst žanru",
      "color": "Izvēlēties krāsu",
      "name_ph": "Nosaukums",
      "kw_ph": "+ atslēgvārds",
      "fallback": "Rezerves – tiek piemērots, ja neviens atslēgvārds neatbilst. Vienmēr ir, vienmēr pēdējais."
    },
    "download": {
      "audio_format": {
        "label": "Izvades formāts",
        "help": "MP3 vai saglabāt YouTube oriģinālu bez konvertēšanas."
      },
      "mp3_quality": {
        "label": "MP3 kvalitāte",
        "help": "320 kbps CBR ir visvairāk saderīgs, V0 VBR ietaupa nedaudz vietas."
      },
      "embed_cover": {
        "label": "Iegult vāciņu",
        "help": "Ierakstīt sīktēlu, apgrieztu kvadrātā, failā kā vāciņu."
      },
      "write_cover_jpg": {
        "label": "Saglabāt arī cover.jpg",
        "help": "Multivides serveriem, kas nolasa mapju vāciņus."
      },
      "write_cue": {
        "label": "Rakstīt .cue failu",
        "help": "Ierakstu saraksts no nodaļām vai laika atzīmēm aprakstā, blakus audio failam."
      },
      "write_id3_chapters": {
        "label": "Rakstīt ID3 nodaļas",
        "help": "Iegult nodaļu atzīmes (CHAP/CTOC) tieši MP3."
      },
      "keep_original_soundcloud": {
        "label": "Saglabāt SoundCloud oriģinālu",
        "help": "Saglabāt SoundCloud audio nemainītu (AAC 160 kbps kā .m4a, MP3 128 kbps kā .mp3) – bez otras zudumu konvertēšanas. Izslēgts: kā “Izvades formāts”."
      },
      "keep_original_mixcloud": {
        "label": "Saglabāt Mixcloud oriģinālu",
        "help": "Saglabāt Mixcloud audio nemainītu (AAC, parasti 64–128 kbps, kā .m4a) – bez otras zudumradošas konvertēšanas. Izslēgts: kā “Izvades formāts”."
      },
      "keep_original_hearthis": {
        "label": "Saglabāt hearthis.at oriģinālu",
        "help": "Saglabāt hearthis.at straumi nemainītu (MP3) – bez otras zudumradošas konvertēšanas. Izslēgts: kā “Izvades formāts”."
      }
    },
    "storage": {
      "target_dir": {
        "label": "Mērķa mape",
        "help": "Mūzikas glabātuves sakne. Pagaidu faili tiek glabāti “.tmp” zem tās. Portatīvajā versijā relatīvs ceļš, piemēram, “.\\Music”, tiek atrisināts attiecībā pret lietotnes mapi (piem., USB atmiņā)."
      },
      "path_template": {
        "label": "Ceļa veidne",
        "help": "Relatīvs pret mērķa mapi, bez faila paplašinājuma. “/” atdala mapes. Jāiekļauj {id} (SoundCloud – “sc-<id>”). {platform} kļūst par “YouTube” vai “SoundCloud” – piem., kā augšējā mape avotu nodalīšanai."
      },
      "max_title_length": {
        "label": "Maks. nosaukuma garums",
        "help": "Garāki nosaukumi faila nosaukumā tiek saīsināti."
      },
      "max_path_length": {
        "label": "Maks. ceļa garums",
        "help": "Pilns ceļš ar mērķa mapi. Bez papildu konfigurācijas Windows pieļauj 259 rakstzīmes."
      },
      "artist_from_title": {
        "label": "Nolasīt izpildītāju no nosaukuma",
        "help": "Atpazīt veidnes “IZPILDĪTĀJS @ PASĀKUMS” un “IZPILDĪTĀJS - NOSAUKUMS”, citādi izmantot kanāla nosaukumu."
      },
      "title_cleanup_patterns": {
        "label": "Tīrīt nosaukumu",
        "help": "Regulārās izteiksmes, kuru atbilstības tiek noņemtas no nosaukuma. Enter pievieno.",
        "ph": "+ regex"
      },
      "album_from_edition": {
        "label": "Albums = izdevums",
        "help": "Ieraksta izdevumu (piem., “Defqon.1 2024”) kā albuma tagu, lai Plex un Jellyfin visus festivāla setus rādītu kā vienu albumu. Izslēgts: albums = nosaukums, kā līdz šim."
      }
    },
    "path_preview": {
      "label": "Priekšskatījums",
      "help": "Noklikšķiniet uz vietturiem, lai ievietotu tos ceļa veidnē.",
      "fest": "{festival}, {event_year} un {stage} tiek aizpildīti tikai tad, ja ir piešķirts festivāls. Citādi tie izkrīt kopā ar liekajiem atdalītājiem un tukšajām mapēm."
    },
    "throttle": {
      "sleep_requests": {
        "label": "Pauze starp pieprasījumiem",
        "help": "Gaidīšanas laiks starp metadatu vaicājumiem (meklēšana, vērojamie avoti)."
      },
      "sleep_interval": {
        "label": "Lejupielādes pauze – minimums",
        "help": "Pēc katras lejupielādes seko nejauša pauze starp minimumu un maksimumu."
      },
      "max_sleep_interval": {
        "label": "Lejupielādes pauze – maksimums",
        "help": "Nejaušās pauzes augšējā robeža."
      },
      "limit_rate_mb": {
        "label": "Lejupielādes ātrums",
        "help": "Maksimālais joslas platums. 0 = neierobežots (nav ieteicams)."
      },
      "max_downloads_per_run": {
        "label": "Maks. lejupielāžu uz palaišanu",
        "help": "Atlikušie paliek rindā."
      },
      "max_downloads_per_day": {
        "label": "Maks. lejupielāžu dienā",
        "help": "Skaitītājs aptver manuālās un automātiskās lejupielādes kopā."
      },
      "max_searches_per_hour": {
        "label": "Maks. meklējumu stundā",
        "help": "Pasargā no nejaušas nepārtrauktas meklēšanas."
      },
      "backoff_initial_hours": {
        "label": "Pauze – sākuma vērtība",
        "help": "Bloķēšanas laiks pēc HTTP 429 vai “confirm you’re not a bot”."
      },
      "backoff_max_hours": {
        "label": "Pauze – maksimums",
        "help": "Bloķēšanas laiks dubultojas ar katru nākamo bloķēšanu līdz šai vērtībai."
      },
      "pace": {
        "label": "YouTube temps",
        "help": "Cik stipri HCLoader drīkst noslogot YouTube. Attiecas tikai uz YouTube; pārējās platformas saglabā savas vērtības. Pieprasījumi vienmēr notiek pa vienam, un HTTP 429 / robotu pārbaude vienmēr ieslēdz pauzi."
      },
      "resolve_missing_per_search": {
        "label": "Ielādēt trūkstošo informāciju uz meklēšanu",
        "help": "Pēc meklēšanas YouTube rezultāti bez ilguma fonā tiek ielādēti pa vienam (sava stundas kvota, skatīt zemāk). Līmenī “Saudzīgs” ne vairāk kā tik daudz uz meklēšanu; “Vairāk rezultātu un detaļu” un “Bez apdomas” ielādē visus. 0 = izslēgts."
      },
      "max_details_per_hour": {
        "label": "Informācijas vaicājumi stundā",
        "help": "Sava stundas kvota rezultātu bez ilguma papildināšanai; meklēšanām paliek savs limits. 0 = nav automātisku vaicājumu. “Vairāk rezultātu un detaļu” to paaugstina vismaz līdz 120, “Bez apdomas” to noņem."
      }
    },
    "backoff": {
      "none": "Pauze nav aktīva ({p})",
      "none_detail": "Meklēšana, vērojamie avoti un lejupielādes no {p} ir atļautas.",
      "active": "Pauze ir aktīva ({p})",
      "active_detail": "līdz {t} · atlicis {rest} · līmenis {level}",
      "blocked": "{p} signalizēja par bloķēšanu. Meklēšana, vērojamie avoti un lejupielādes no {p} ir bloķētas, līdz laiks beigsies.",
      "clear": "Atcelt manuāli",
      "sc_off": "SoundCloud ir izslēgts",
      "sc_off_detail": "Nav SoundCloud meklēšanas, vērojamo avotu pārbaužu un lejupielāžu no SoundCloud.",
      "p_off": "{p} ir izslēgts",
      "p_off_detail": "Nav {p} meklēšanas, vērojamo avotu pārbaužu un lejupielāžu no {p}."
    },
    "soundcloud": {
      "enabled": {
        "label": "Izmantot SoundCloud",
        "help": "Izslēgts: nav SoundCloud meklēšanas, SoundCloud avotu pārbaužu un SoundCloud lejupielāžu. Jau lejupielādētie ieraksti paliek bibliotēkā."
      },
      "sleep_requests": {
        "label": "Pauze starp pieprasījumiem",
        "help": "Gaidīšanas laiks starp metadatu vaicājumiem uz SoundCloud (meklēšana, vērojamie avoti)."
      },
      "sleep_interval": {
        "label": "Lejupielādes pauze – minimums",
        "help": "Pēc katras SoundCloud lejupielādes seko nejauša pauze starp minimumu un maksimumu."
      },
      "max_sleep_interval": {
        "label": "Lejupielādes pauze – maksimums",
        "help": "Nejaušās pauzes augšējā robeža."
      },
      "limit_rate_mb": {
        "label": "Lejupielādes ātrums",
        "help": "Maksimālais joslas platums. 0 = neierobežots (nav ieteicams)."
      },
      "max_downloads_per_run": {
        "label": "Maks. lejupielāžu uz palaišanu",
        "help": "Atsevišķs SoundCloud skaitītājs. Atlikušie paliek rindā."
      },
      "max_downloads_per_day": {
        "label": "Maks. lejupielāžu dienā",
        "help": "Atsevišķs SoundCloud skaitītājs, manuālās un automātiskās lejupielādes kopā."
      },
      "max_searches_per_hour": {
        "label": "Maks. meklējumu stundā",
        "help": "Atsevišķs SoundCloud skaitītājs."
      },
      "backoff_initial_hours": {
        "label": "Pauze – sākuma vērtība",
        "help": "Bloķēšanas laiks pēc tam, kad SoundCloud ziņoja par pārāk daudziem pieprasījumiem (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Pauze – maksimums",
        "help": "Bloķēšanas laiks dubultojas ar katru nākamo bloķēšanu līdz šai vērtībai."
      }
    },
    "ladder": {
      "label": "Līmeņi",
      "help": "Kā bloķēšanas laiks pieaug ar pašreizējām vērtībām.",
      "reset": "Atiestatīt pēc veiksmīgas palaišanas",
      "invalid": "Nederīgas vērtības"
    },
    "network": {
      "po_token_mode": {
        "label": "Režīms",
        "help": "bgutil spraudnis yt-dlp. Skripts palaiž Deno pēc vajadzības, HTTP uztur darbojošos lokālu serveri."
      },
      "po_token_port": {
        "label": "HTTP ports",
        "help": "Tikai HTTP režīmā. Serveris klausās 127.0.0.1."
      },
      "po_token_ttl_hours": {
        "label": "Tokena derīgums",
        "help": "Pēc šī laika tiek ģenerēts jauns tokens. Vērtība tiek noapaļota līdz pilnām stundām (vismaz 1 st.)."
      },
      "cookies_from_browser": {
        "label": "Sīkdatnes no pārlūkprogrammas",
        "help": "Pierakstās yt-dlp ar jūsu pārlūkprogrammas pieteikšanos. Ieslēdziet tikai tad, ja bez tā vairs nedarbojas."
      },
      "proxy": {
        "label": "Starpniekserveris",
        "help": "Neobligāts, piem., socks5://127.0.0.1:1080. Tukšs = tiešs savienojums.",
        "ph": "bez starpniekservera"
      }
    },
    "po": {
      "active": "PO-Token ir aktīvs",
      "inactive": "PO-Token nav aktīvs",
      "error": "PO-Token kļūda",
      "mode": "Režīms",
      "test": "Testēt",
      "testing": "Testē …",
      "test_ok": "Tests veiksmīgs.",
      "test_fail": "Tests neizdevās.",
      "unsaved": "Tests izmanto saglabātos iestatījumus. Vispirms saglabājiet izmaiņas."
    },
    "cookies": {
      "warn_off": "<b>Ieteicams: izslēgts.</b> PO-Token un pārlūkprogrammas sīkdatnes kopā var radīt problēmas.",
      "warn_on": "<b>Apvedceļš ir aktīvs.</b> PO-Token un pārlūkprogrammas sīkdatnes kopā var izraisīt kļūdas vai bloķēšanu, un pieprasījumiem tiek izmantots jūsu YouTube konts. Izslēdziet to, tiklīdz bez tā darbojas. Sīkdatnes nekad nenonāk žurnālā."
    },
    "schedule": {
      "in_app_check": {
        "label": "Pārbaudīt, kamēr lietotne darbojas",
        "help": "Vērojamie avoti tiek pārbaudīti iestatītajā intervālā, kamēr logs ir atvērts."
      },
      "watchlist_interval_hours": {
        "label": "Intervāls",
        "help": "Laiks starp divām pārbaudēm lietotnē."
      },
      "entries_per_source": {
        "label": "Ieraksti uz avotu",
        "help": "Cik jaunāko ierakstu tiek iegūti (flat) vienā pārbaudē (noklusējums jauniem avotiem)."
      },
      "task_scheduler_enabled": {
        "label": "Izmantot uzdevumu plānotāju",
        "help": "Vērojamie avoti tiek pārbaudīti arī tad, kad lietotne ir aizvērta (headless). Tiek ieslēgts ar “Izveidot uzdevumu”."
      },
      "task_time": {
        "label": "Laiks",
        "help": "Ieplānotā uzdevuma ikdienas sākuma laiks."
      }
    },
    "next": {
      "title": "Nākamā pārbaude",
      "off": "Nav automātiskas pārbaudes",
      "off_detail": "Nav aktīva ne pārbaude lietotnē, ne Windows uzdevums. Vērojamie avoti tiek pārbaudīti tikai manuāli.",
      "app_detail": "Lietotnē, ik pēc {h} st. – kamēr darbojas HCLoader.",
      "task_detail": "Ar Windows uzdevumu plānotāju, katru dienu plkst. {time} – arī tad, kad lietotne ir aizvērta.",
      "any_detail": "Agrākais no lietotnes intervāla un Windows uzdevuma.",
      "also_task": "Arī: Windows uzdevums katru dienu plkst. {time}.",
      "also_app": "Arī lietotnē ik pēc {h} st.",
      "pending": "Vēl nav ieplānots",
      "pending_detail": "Lietotne iestata nākamo datumu, tiklīdz pirmoreiz pārbauda vērojamos avotus.",
      "due": "Jāpārbauda – drīz sāksies",
      "backoff": "<b>Pauze ir aktīva.</b> Pārbaužu nav līdz {t}; pēc tam datums tiek nokavēts vai izlaists.",
      "unsaved": "Nesaglabātas grafika izmaiņas stājas spēkā tikai pēc saglabāšanas."
    },
    "task": {
      "loading": "Vaicā uzdevumu …",
      "registered": "Uzdevums reģistrēts",
      "registered_detail": "{name} · katru dienu {time} · nākamā palaišana {next}",
      "none": "Uzdevums nav reģistrēts",
      "none_detail": "Izveido ikdienas Windows uzdevumu plkst. {time} (schtasks).",
      "create": "Izveidot uzdevumu",
      "remove": "Noņemt uzdevumu",
      "moved": "Lietotne ir pārvietota – izveidojiet uzdevumu atkārtoti",
      "moved_detail": "Ieplānotais uzdevums joprojām palaiž {cmd}. Izveidojot to atkārtoti, tiks izmantota pašreizējā lietotnes mape.",
      "recreate": "Izveidot uzdevumu atkārtoti",
      "unknown": "Uzdevuma stāvoklis nav zināms",
      "unknown_detail": "Windows uzdevumu plānotājs neatbildēja. Iestatījums paliek nemainīts.",
      "recheck": "Pārbaudīt vēlreiz"
    },
    "appearance": {
      "reduce_effects": {
        "label": "Samazināt efektus",
        "help": "Izslēdz skenēšanas līnijas, traucējumus un visas animācijas."
      },
      "scanlines": {
        "label": "Skenēšanas līnijas un troksnis",
        "help": "Smalks slānis pāri visai saskarnei."
      },
      "pulse_bpm": {
        "label": "Bungu pulss",
        "help": "Ritms, ar kādu pulsē progresa josla."
      }
    },
    "pulse_preview": {
      "label": "Priekšskatījums",
      "help": "Šādi pulsē notiekoša lejupielāde.",
      "off": "Efekti samazināti"
    },
    "versions": {
      "plugin": "PO-Token spraudnis",
      "was": "iepriekš {v}"
    },
    "update": {
      "label": "yt-dlp un spraudnis",
      "help": "YouTube pastāvīgi mainās. Kļūdu gadījumā vispirms atjauniniet (pip venv vidē).",
      "button": "Atjaunināt yt-dlp un spraudni",
      "running": "Atjaunina …",
      "last_check": "Pēdējā pārbaude",
      "restart": "<b>Nepieciešama restartēšana.</b> yt-dlp tika atjaunināts. Meklēšana un lejupielādes ir bloķētas, līdz HCLoader tiks restartēts; rinda tiek saglabāta.",
      "restart_title": "Nepieciešama restartēšana",
      "restart_text": "yt-dlp tika atjaunināts. Lūdzu, aizveriet un restartējiet HCLoader – līdz tam meklēšana un lejupielādes ir bloķētas, rinda tiek saglabāta.",
      "out_live": "Izvade · darbojas {t}",
      "out_done": "Izvade · pabeigts pēc {t}",
      "out_failed": "Izvade · neizdevās",
      "out_last": "Izvade",
      "waiting": "Palaiž pip …"
    },
    "maintenance": {
      "check_updates_on_start": {
        "label": "Pārbaudīt atjauninājumus startējot",
        "help": "yt-dlp un PO-Token spraudnis, ne biežāk kā reizi dienā."
      },
      "check_app_updates_on_start": {
        "label": "Pārbaudīt HCLoader atjauninājumus startējot",
        "help": "Katrā startēšanas reizē vaicā GitHub par jaunu versiju. Nekas netiek lejupielādēts, līdz noklikšķināt."
      },
      "apply_update_on_exit": {
        "label": "Instalēt atjauninājumu izejot",
        "help": "Lejupielādētais atjauninājums tiek instalēts, aizverot HCLoader (“Vēlāk”). Izslēgts: tas tiek piedāvāts vēlreiz nākamajā startēšanas reizē."
      },
      "update_repo": {
        "label": "Atjauninājumu avots (GitHub)",
        "help": "Repozitorijs formātā “īpašnieks/repozitorijs”. Mainiet tikai forkiem."
      },
      "import_fingerprint": {
        "label": "Imports: salīdzināt pēc skaņas",
        "help": "Faili bez id tiek salīdzināti pēc audio pirkstu nospieduma (vajag ffmpeg)."
      },
      "import_move": {
        "label": "Imports: pārvietot uz mūzikas mapi",
        "help": "Noklusējums jauniem importiem. Izslēgts: faili paliek savā vietā."
      },
      "backup_folder": {
        "label": "Rezerves kopiju mape",
        "help": "Kur saglabāt rezerves kopijas. Tukšs: “backups” datu mapē.",
        "ph": "tukšs = datu mape\\backups"
      }
    },
    "db": {
      "label": "Datubāze",
      "help": "Visu video, avotu un palaišanu statuss. Dublējums nokopē failu mapē “backups”.",
      "backup": "Izveidot DB dublējumu",
      "backing_up": "Veido dublējumu …",
      "open": "Datu mape",
      "open_logs": "Žurnāla mape",
      "open_title": "Atvērt mapi ar datubāzi, konfigurāciju un dublējumiem",
      "open_logs_title": "Atvērt mapi ar žurnāla failiem",
      "info": {
        "zero": "{n} ierakstu · {mb} MB",
        "one": "{n} ieraksts · {mb} MB",
        "other": "{n} ieraksti · {mb} MB"
      },
      "last": "Pēdējais dublējums",
      "never": "vēl nav",
      "keep": "Tiek saglabāti 10 jaunākie dublējumi, vecākie tiek dzēsti nākamā dublējuma laikā.",
      "backups": "Dublējumi",
      "backups_more": "+ vēl {n} vecāku mapē “backups”",
      "fresh": "jauns"
    },
    "reset_all": {
      "label": "Visi iestatījumi",
      "help": "Atiestata visas cilnes uz noklusējuma vērtībām. Datubāze un mūzikas faili netiek skarti.",
      "button": "Atiestatīt visu"
    },
    "festivals": {
      "collector_searches_per_hour": {
        "label": "Meklējumi stundā",
        "help": "“Meklēt trūkstošos setus” meklējumus sadala vienmērīgi (10 = viens ik pēc 6 min). Papildus ir spēkā kopējais meklējumu limits stundā."
      },
      "collector_results_per_search": {
        "label": "Rezultāti vienā meklējumā",
        "help": "Cik rezultātu aplūko viens trūkstošā seta meklējums (viens pieprasījums uz meklējumu)."
      },
      "collector_auto_confirm": {
        "label": "Apstiprināt automātiski no",
        "help": "No šīs drošības rezultāts tiek ieskaitīts bez tava apstiprinājuma – tikai tad, ja nosaukumā ir DJ, festivāls un gads. Viss, kas zemāk, gaida klikšķi."
      },
      "detect": {
        "label": "Atpazīt automātiski",
        "help": "Piešķir festivālu vai sēriju, gadu, skatuvi un seta veidu jauniem rezultātiem un lejupielādēm. Manuāli iestatītās vērtības nekad netiek pārrakstītas."
      },
      "min_confidence": {
        "label": "Atpazīšanas slieksnis",
        "help": "Drošība, no kuras atbilstība tiek piešķirta. Zem tās tā parādās tikai kā ieteikums, ko varat pieņemt."
      },
      "year_from_upload_date": {
        "label": "Gads no augšupielādes datuma",
        "help": "Ja nosaukumā nav gada, tiek izmantots augšupielādes gads (uzskatāms par mazāk drošu)."
      },
      "match_description": {
        "label": "Meklēt arī aprakstā",
        "help": "Festivālu nosaukumus meklē arī saglabātajā aprakstā."
      },
      "extra_stages": {
        "label": "Papildu skatuves",
        "help": "Skatuvju nosaukumi papildus iebūvētajiem (RED, BLUE, BLACK, UV, Mainstage …).",
        "ph": "+ skatuve"
      }
    },
    "fest_types": {
      "label": "Savi setu veidu termini",
      "help": "Vārdi nosaukumā, kas norāda uz seta veidu. Tie tiek pārbaudīti pirms iebūvētajiem terminiem.",
      "ph": "Termins nosaukumā",
      "add": "Termins"
    },
    "fest_test": {
      "label": "Pārbaudīt nosaukumu",
      "help": "Parāda, ko atpazīšana atrod nosaukumā. Nekas netiek saglabāts; spēkā ir saglabātie iestatījumi.",
      "ph": "piem., Defqon.1 2024 | RED | Closing Ceremony",
      "none": "Nekas nav atpazīts",
      "assigned": "tiktu piešķirts",
      "suggested": "tikai ieteikums"
    },
    "fest_status": {
      "title": "Piešķirti {assigned} no {total} miksiem",
      "last": "Pēdējā caurskate",
      "help": "Darbojas bezsaistē ar esošo bibliotēku. Manuālās vērtības paliek; faili netiek atkārtoti atzīmēti vai pārvietoti.",
      "button": "Piešķirt festivālus tagad",
      "running": "Piešķir … {done} / {total}"
    },
    "series": {
      "hint": "Zināmie festivāli, radio šovi un podkāsti. Izmaiņas šajā sarakstā tiek saglabātas uzreiz.",
      "add": "Sērija",
      "show_hidden": "Rādīt paslēptās",
      "reset_all": "Atiestatīt iebūvētās sērijas",
      "builtin": "iebūvēta",
      "own": "sava",
      "modified": "mainīta",
      "hidden": "paslēpta",
      "no_aliases": "nav aizstājvārdu",
      "enable": "Atpazīt šo sēriju",
      "hide": "Paslēpt",
      "restore": "Atjaunot",
      "new_title": "Jauna sērija",
      "edit_title": "Rediģēt sēriju",
      "name": "Nosaukums",
      "kind": "Veids",
      "default_genre": "Noklusējuma žanrs",
      "aliases": "Aizstājvārdi",
      "aliases_help": "Citi rakstības veidi. Pietiek ar vienu atbilstību nosaukumā.",
      "weak_aliases": "Vājie aizstājvārdi",
      "weak_help": "Ikdienas vārdi, kas skaitās tikai kopā ar gadu.",
      "variants": "Varianti",
      "variants_help": "Atsevišķi izdevumi, piem., Australia vai at Home.",
      "channels": "Rīkotāja kanāli",
      "channels_help": "Kanāla nosaukums, ID vai URL. Tikai palielina drošību."
    },
    "watchlist": {
      "backfill_max_entries": {
        "label": "Maks. ieraksti vienam avotam",
        "help": "“Ielasīt visu (vienreiz)” novērošanas sarakstā ielasa ne vairāk kā tik daudz kanāla vai atskaņošanas saraksta ierakstu."
      },
      "backfill_requests_per_hour": {
        "label": "Pieprasījumi stundā",
        "help": "“Ielasīt visu” lapu pieprasījumi tiek sadalīti vienmērīgi (120 = viens ik pēc 30 s); spēkā ir arī parastais intervāls un backoff. Ieplānota palaišana (Uzdevumu plānotājs) turpina ne vairāk kā ar tik daudz pieprasījumiem."
      }
    },
    "loudness": {
      "analyse_after_download": {
        "label": "Analizēt pēc katras lejupielādes",
        "help": "Izmēra skaļumu (EBU R128) un aprēķina viļņformu tūlīt pēc lejupielādes – bezsaistē, ar zemu prioritāti, pa vienam failam."
      },
      "write_tags": {
        "label": "Rakstīt ReplayGain birkas",
        "help": "Ieraksta failā REPLAYGAIN_TRACK_GAIN/PEAK (MP3, M4A) vai R128_TRACK_GAIN (Opus), lai to varētu izmantot arī citi atskaņotāji. Audio nekad netiek pārkodēts."
      },
      "waveforms": {
        "label": "Iepriekš aprēķināt viļņformas",
        "help": "Aprēķina viļņformas arī analīzes laikā. Izslēgts: tikai tad, kad sets tiek atskaņots pirmo reizi."
      }
    },
    "analysis": {
      "title": "Analizēti {done} no {total} failiem",
      "counts": "{tagged} ar birkām · {waves} viļņformas · {failed} neizdevās",
      "help": "Darbojas bezsaistē visai bibliotēkai, pa vienam failam ar zemu prioritāti – bez tīkla, audio paliek neskarts. Var atcelt jebkurā brīdī.",
      "button": "Analizēt jaunos failus",
      "button_n": "Analizēt {n} jaunos",
      "all": "Analizēt visu vēlreiz",
      "all_title": "Izmērīt katru failu vēlreiz (piem., pēc failu aizstāšanas ārpus lietotnes)",
      "running": "Analizē … {done} / {total}",
      "no_ffmpeg_title": "Trūkst ffmpeg",
      "no_ffmpeg": "Skaļumam un viļņformām vajag ffmpeg (bin\\ffmpeg.exe, instalē setup.ps1). Iestatījumi › Apkope rāda statusu."
    },
    "playlists": {
      "folder": {
        "label": "Sarakstu mape",
        "help": "Šeit tiek saglabāti eksportētie saraksti. Tukšs = “Playlists” mērķa mapē.",
        "ph": "“Playlists” mērķa mapē"
      },
      "relative_paths": {
        "label": "Relatīvi ceļi",
        "help": "Ieraksti relatīvi pret sarakstu, lai tas darbotos arī pēc mūzikas mapes pārvietošanas (piem., uz USB zibatmiņu). Faili citā diskā vienmēr saņem pilnu ceļu."
      },
      "sync_after_download": {
        "label": "Atjaunināt saglabātos sarakstus pēc lejupielādēm",
        "help": "Ar “Atjaunināt” eksportētie saraksti tiek pārrakstīti pēc katras lejupielādes – tikai lokāli, bez tīkla."
      }
    },
    "playlists_saved": {
      "label": "Saglabātie saraksti",
      "help": "Šeit tiek iegaumēts katrs eksports. “Atjaunināt” to pārraksta pēc lejupielādēm.",
      "none": "Saraksti vēl nav eksportēti – izmanto “M3U” bibliotēkā, DJ lapā vai kontrolsarakstā.",
      "gone": "fails trūkst",
      "sync": "Atjaunināt",
      "sync_title": "Pārrakstīt šo sarakstu pēc lejupielādēm",
      "forget": "Noņemt no saraksta (fails paliek)",
      "now": "Atjaunināt tagad"
    },
    "notifications": {
      "enabled": {
        "label": "Windows paziņojumi",
        "help": "Rādīt paziņojumu Windows paziņojumu centrā – arī pēc ieplānotas pārbaudes, kad lietotne ir aizvērta."
      },
      "new_sets": {
        "label": "Jauni seti iesūtnē",
        "help": "Novērošanas saraksta pārbaude (lietotnē vai ieplānota) atrada jaunus setus."
      },
      "downloads_done": {
        "label": "Lejupielādes pabeigtas",
        "help": "Viena ziņa par lejupielāžu ciklu ar setu skaitu un nosaukumiem."
      },
      "downloads_failed": {
        "label": "Lejupielādes neizdevās",
        "help": "Viena ziņa par ciklu, ja lejupielāde neizdevās. Sīkāk – sadaļā Lejupielādes."
      },
      "quiet_hours": {
        "label": "Klusuma stundas",
        "help": "Šajā laikā paziņojumu nav. Notikušais tiek parādīts pēc tam vienā kopsavilkumā."
      },
      "quiet_from": {
        "label": "No",
        "help": "Klusuma stundu sākums (24 h)."
      },
      "quiet_to": {
        "label": "Līdz",
        "help": "Klusuma stundu beigas. Agrāk par sākumu = pāri pusnaktij (piem., 22:00–07:00)."
      }
    },
    "notify": {
      "on": "Paziņojumi ieslēgti",
      "off": "Paziņojumi izslēgti",
      "detail": "Tiek rādīti caur {backend}. Vairāki notikumi pēc kārtas kļūst par vienu paziņojumu.",
      "backend_powershell": "Windows PowerShell (iekļauts Windows)",
      "backend_winrt": "Windows paziņojumu API (pywinrt)",
      "test": "Sūtīt testu",
      "testing": "Sūta …",
      "test_sent": "Testa paziņojums nosūtīts – paskatieties ekrāna apakšējā labajā stūrī.",
      "unavailable": "Windows paziņojumi nav pieejami",
      "unavailable_detail": "Šī sistēma tos nevar rādīt (nav Windows PowerShell vai tas ir bloķēts). Notikumi tiek tikai ierakstīti žurnālā."
    },
    "media_server": {
      "type": {
        "label": "Multivides serveris",
        "help": "Kuram serverim pēc lejupielādēm atkārtoti skenēt bibliotēku. Izslēgts = HCLoader nesazinās ne ar vienu multivides serveri."
      },
      "url": {
        "label": "Servera adrese",
        "help": "Adrese mājas tīklā, piem., http://192.168.1.10:32400 (Plex) vai http://nas:8096 (Jellyfin). Tiek sazināts tikai ar šo adresi.",
        "ph": "http://192.168.1.10:32400"
      },
      "server_root": {
        "label": "Mape serverī",
        "help": "Kur serveris redz jūsu mērķa mapi (NAS, Docker), piem., /data/music/HCLoader. Tukšs = tas pats ceļš kā šeit. Vajadzīgs, lai skenētu tikai jaunās mapes.",
        "ph": "tas pats ceļš kā mērķa mapei"
      },
      "delay_seconds": {
        "label": "Gaidīt pirms skenēšanas",
        "help": "Pēc pēdējās lejupielādes gaidīt tik ilgi – vairākas lejupielādes kļūst par vienu skenēšanu."
      },
      "verify_tls": {
        "label": "Pārbaudīt sertifikātu",
        "help": "https:// adresēm. Izslēdziet tikai pašparakstītam sertifikātam mājas tīklā."
      }
    },
    "ms": {
      "off": "Nav multivides servera",
      "off_detail": "Zemāk izvēlieties Plex vai Jellyfin, lai tā bibliotēka tiktu atkārtoti skenēta pēc lejupielādēm.",
      "unsaved": "Nesaglabātas izmaiņas – skenēšana izmanto saglabātos iestatījumus.",
      "on": "{server} tiek atjaunināts pēc lejupielādēm",
      "last_ok": "Pēdējā skenēšana {t} (jauni faili: {n})",
      "last_fail": "Pēdējā skenēšana {t} neizdevās",
      "never": "Vēl nav skenēšanas",
      "all_libraries": "Visas bibliotēkas",
      "no_secret": "Pilnvara / API atslēga vēl nav saglabāta – ievadiet to zemāk un pārbaudiet savienojumu.",
      "scan_now": "Skenēt tagad",
      "scanning": "Pieprasa …",
      "scan_sent": "Skenēšana pieprasīta – serveris lasa bibliotēku fonā.",
      "secret_plex": {
        "label": "Plex pilnvara",
        "help": "Jūsu X-Plex-Token (Plex Web › jebkurš vienums › Informācija › Skatīt XML: “X-Plex-Token=” adresē). Pēc veiksmīgas pārbaudes tiek glabāta Windows akreditācijas datu pārvaldniekā – nekad config.yaml vai žurnālā."
      },
      "secret_jellyfin": {
        "label": "Jellyfin API atslēga",
        "help": "Informācijas panelis › API atslēgas › “+”. Pēc veiksmīgas pārbaudes tiek glabāta Windows akreditācijas datu pārvaldniekā – nekad config.yaml vai žurnālā."
      },
      "secret_ph": "ielīmējiet šeit",
      "secret_kept": "saglabāta – atstājiet tukšu, lai paturētu",
      "stored_short": "saglabāta",
      "stored_title": "Saglabāta Windows akreditācijas datu pārvaldniekā",
      "forget": "Noņemt",
      "forgotten": "Pilnvara noņemta no Windows akreditācijas datu pārvaldnieka",
      "connect": {
        "label": "Savienojums",
        "help": "Pārbauda adresi un pilnvaru un ielādē bibliotēku sarakstu. Divi īsi pieprasījumi jūsu serverim, nekas vairāk."
      },
      "test": "Pārbaudīt savienojumu",
      "testing": "Pārbauda …",
      "test_ok": "Savienots ar {name} (versija {v}).",
      "test_libs": "Atrastas bibliotēkas: {n}.",
      "stored": "Pilnvara saglabāta.",
      "library": {
        "label": "Bibliotēka",
        "help": "Kuru bibliotēku skenēt. “Visas bibliotēkas” skenē visu (lēnāk lielos serveros)."
      },
      "lib_paths": "Mapes serverī: {p}"
    },
    "platform": {
      "enabled": {
        "label": "Izmantot {p}",
        "help": "Izslēgts: nav {p} meklēšanas, {p} avotu pārbaužu un {p} lejupielāžu. Jau lejupielādētie ieraksti paliek bibliotēkā."
      },
      "sleep_requests": {
        "label": "Pauze starp pieprasījumiem",
        "help": "Gaidīšanas laiks starp metadatu vaicājumiem uz {p} (meklēšana, vērojamie avoti)."
      },
      "sleep_interval": {
        "label": "Lejupielādes pauze – minimums",
        "help": "Pēc katras {p} lejupielādes seko nejauša pauze starp minimumu un maksimumu."
      },
      "max_sleep_interval": {
        "label": "Lejupielādes pauze – maksimums",
        "help": "Nejaušās pauzes augšējā robeža."
      },
      "limit_rate_mb": {
        "label": "Lejupielādes ātrums",
        "help": "Maksimālais joslas platums. 0 = neierobežots (nav ieteicams)."
      },
      "max_downloads_per_run": {
        "label": "Maks. lejupielāžu uz palaišanu",
        "help": "Atsevišķs {p} skaitītājs. Atlikušie paliek rindā."
      },
      "max_downloads_per_day": {
        "label": "Maks. lejupielāžu dienā",
        "help": "Atsevišķs {p} skaitītājs, manuālās un automātiskās lejupielādes kopā."
      },
      "max_searches_per_hour": {
        "label": "Maks. meklējumu stundā",
        "help": "Atsevišķs {p} skaitītājs."
      },
      "backoff_initial_hours": {
        "label": "Pauze – sākuma vērtība",
        "help": "Bloķēšanas laiks pēc tam, kad {p} ziņoja par pārāk daudziem pieprasījumiem (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Pauze – maksimums",
        "help": "Bloķēšanas laiks dubultojas ar katru nākamo bloķēšanu līdz šai vērtībai."
      }
    },
    "reupload": {
      "enabled": {
        "label": "Atpazīt atkārtotas augšupielādes",
        "help": "Bezsaistē ar ffmpeg aprēķina kompaktu audio pirkstu nospiedumu katram setam un salīdzina jaunās lejupielādes ar jūsu bibliotēku. Atbilstība tiek atzīmēta “Iespējama atkārtota augšupielāde: …” – nekas netiek dzēsts automātiski."
      },
      "fingerprint_after_download": {
        "label": "Pirkstu nospiedums pēc katras lejupielādes",
        "help": "Pa vienam failam ar zemu prioritāti, pēc skaļuma analīzes. Izslēgts: tikai zemāk esošā bibliotēkas salīdzināšana."
      },
      "precheck": {
        "label": "Pārbaudīt pirms lejupielādes",
        "help": "Pirms lejupielādes salīdzina arī ilgumu (±5 s) un nosaukumu ar bibliotēku tajā pašā platformā – bez papildu pieprasījuma. Atbilstības nonāk iesūtnē, nevis rindā, un rāda “Iespējams, jau lejupielādēts”."
      },
      "head_minutes": {
        "label": "Minūtes no sākuma",
        "help": "Cik daudz no sākuma ietver pirkstu nospiedums. Vairāk = drošāk setiem ar garu vienādu ievadu, nedaudz lēnāk."
      },
      "windows": {
        "label": "Papildu logi",
        "help": "30 sekunžu logi fiksētos laikos: puse no sākuma (5, 10, 15 … min), puse pirms beigām (2, 6, 12 … min), lai kopija ar garāku ievadu vai nobeigumu tomēr sakristu. Ar tiem atšķir divus dažādus setus, kas sākas ar vienu un to pašu dziesmu. 0 = tikai sākums."
      },
      "min_score": {
        "label": "Atbilstības slieksnis",
        "help": "Sakrītošo pirkstu nospieduma jaucējvērtību daļa, no kuras sets tiek uzskatīts par atkārtotu augšupielādi. Zemāks = atrod vairāk, bet vairāk kļūdainu atbilstību."
      },
      "title": "Pirkstu nospiedums: {done} no {total} failiem",
      "marks": "atvērti: {open} · saistīti: {linked} · paturēti: {kept}",
      "help": "Darbojas bezsaistē pa bibliotēku, pa vienam failam ar zemu prioritāti – bez tīkla, audio paliek nemainīts. Var atcelt jebkurā brīdī.",
      "button": "Salīdzināt jaunos failus",
      "button_n": "Salīdzināt jaunos ({n})",
      "all": "Salīdzināt visu no jauna",
      "all_title": "Aprēķināt katru pirkstu nospiedumu no jauna (piem., pēc logu maiņas) – jūsu lēmumi saglabājas",
      "running": "Salīdzina … {done} / {total} · atrasti: {found}",
      "show": "Rādīt bibliotēkā ({n})",
      "no_ffmpeg": "Pirkstu nospiedumiem vajag ffmpeg (bin\\ffmpeg.exe, instalē setup.ps1). Stāvokli rāda Iestatījumi › Uzturēšana."
    },
    "pace": {
      "desc_gentle": "Noklusējums. Zemāk esošās pauzes un ierobežojumi darbojas nemainīti.",
      "desc_more": "Līdz 100 rezultātiem uz meklējumu, precīzs garums/datums rezultātiem bez tiem, ne vairāk kā 1 s starp pieprasījumiem, 10–30 s starp lejupielādēm, vismaz 60 meklējumi stundā. Aizstāj stingrākās vērtības zemāk.",
      "desc_unlimited": "Bez pauzēm starp pieprasījumiem vai lejupielādēm, bez stundas meklējumu limita, bez ātruma ierobežojuma, līdz 200 rezultātiem uz meklējumu. Lejupielāžu limiti uz palaišanu un dienu paliek.",
      "warn": "<b>YouTube var pamatoti bloķēt tavu IP adresi – uz laiku vai ilgāk.</b> Izmanto uz savu risku. Pauze pēc HTTP 429 / robotu pārbaudes paliek ieslēgta, lai bloķēšana netiktu vēl vairāk noslogota."
    },
    "backup": {
      "label": "Rezerves kopijas fails",
      "help": "Viens fails ar datubāzi, iestatījumiem (bez parolēm un žetoniem), lejupielāžu arhīvu un metadatiem – piem., lai pārceltos uz jaunu datoru.",
      "create": "Izveidot rezerves kopiju",
      "creating": "Saglabā …",
      "restore": "Atjaunot …",
      "restoring": "Atjauno …",
      "open": "Rezerves kopiju mape",
      "open_title": "Atvērt mapi ar rezerves kopijām",
      "note": "Pirms atjaunošanas pašreizējais stāvoklis tiek saglabāts kā rezerves kopija. Mūzikas faili rezerves kopijā neietilpst.",
      "too_new": "Šī kopija ir no jaunākas HCLoader versijas – vispirms atjauniniet."
    },
    "care": {
      "label": "Kolekcija",
      "help": "Importējiet jau esošos miksus vai pārbaudiet bibliotēku, vai nav trūkstošu failu un bojātu tagu.",
      "import": "Importēt kolekciju …",
      "check": "Pārbaudīt bibliotēku …"
    },
    "diag": {
      "label": "Diagnostikas pakete",
      "help": "ZIP ar žurnāliem, versijām un iestatījumiem kļūdas ziņojumam.",
      "create": "Izveidot diagnostikas paketi",
      "creating": "Vāc …",
      "note": "Paroles, žetoni un sīkdatnes tiek noņemti; jūsu lietotājvārds ceļos tiek aizstāts. Bez mūzikas un bez datubāzes."
    },
    "tempo": {
      "analyse_after_download": {
        "label": "Analizēt pēc katras lejupielādes",
        "help": "Mēra tempu un tonalitāti bezsaistē ar ffmpeg zemā prioritātē. Bez tīkla piekļuves."
      },
      "write_tags": {
        "label": "Rakstīt BPM/tonalitātes birkas",
        "help": "TBPM un TKEY failā. “Savi faili” skar tikai failus, ko HCLoader lejupielādēja pats, nekad importētos."
      },
      "genre_hint": {
        "label": "Žanra ieteikums no BPM",
        "help": "Nešķirotie miksi saņem ieteikumu (piem., 200 BPM → Uptempo). Tikai norāde, nekad netiek piemērota automātiski."
      }
    },
    "tempo_status": {
      "title": "Izmērīti {done} no {total} failiem",
      "counts": "{tagged} ar birkām · {failed} neizdevās",
      "help": "Iet cauri bibliotēkai bezsaistē, pa vienam failam zemā prioritātē. Var atcelt jebkurā brīdī, turpina no vietas, kur apstājās.",
      "button": "Izmērīt jaunos failus",
      "button_n": "Izmērīt {n} jaunus",
      "all": "Izmērīt visu no jauna",
      "all_title": "Izmērīt katru failu vēlreiz (piem., pēc failu aizstāšanas ārpus lietotnes)",
      "running": "Mēra … {done} / {total}",
      "no_numpy_title": "Trūkst numpy",
      "no_numpy": "BPM un tonalitātes noteikšanai vajag Python pakotni numpy. Palaidiet setup.ps1 vēlreiz vai atjauniniet lietotni.",
      "no_ffmpeg": "BPM un tonalitātes noteikšanai vajag ffmpeg (bin\\ffmpeg.exe, instalē setup.ps1). Iestatījumi › Apkope rāda stāvokli."
    },
    "setup": {
      "label": "Iestatīšanas vednis",
      "help": "Valoda, rīki, mūzikas mape, YouTube temps, intereses, vērojamo ieteikumi un analīze – soli pa solim.",
      "button": "Atvērt iestatīšanas vedni"
    },
    "dj_export_open": {
      "label": "Eksports DJ programmām",
      "help": "rekordbox XML, Serato crate, M3U8 vai CSV – raksta tikai jūsu izvēlētos failos.",
      "button": "Atvērt DJ eksportu"
    },
    "dj_export": {
      "folder": {
        "label": "Eksporta mape",
        "help": "Kur tiek saglabāti rekordbox XML, CSV un M3U8 eksporti. Tukšs = “DJ export” mērķa mapē.",
        "ph": "“DJ export” mērķa mapē"
      },
      "serato_folder": {
        "label": "Serato crate mape",
        "help": "Parasti Mūzika\\_Serato_\\Subcrates vai ārējā diskā _Serato_\\Subcrates. Tukšs = šī mape, ja tā eksistē, citādi “Serato” eksporta mapē.",
        "ph": "Mūzika\\_Serato_\\Subcrates"
      },
      "memory_cues": {
        "label": "Memory cue",
        "help": "rekordbox: celiņu sākumi no celiņu sarakstiem kļūst par memory cue."
      },
      "hot_cues": {
        "label": "Hot cue",
        "help": "rekordbox: pirmie astoņi celiņu sākumi kļūst arī par hot cue A–H."
      },
      "beat_grid": {
        "label": "Sitienu režģis",
        "help": "rekordbox: ierakstīt sitienu režģi no izmērītā BPM, sākot no 0:00. Izslēgts = rekordbox to analizē."
      },
      "csv_delimiter": {
        "label": "CSV atdalītājs",
        "help": "Semikols Excel ar vācu vai Šveices reģionālajiem iestatījumiem."
      }
    },
    "recognition": {
      "include_library": {
        "label": "Izmantot bibliotēkas dziesmas",
        "help": "Lejupielādētie faili līdz zemāk norādītajam garumam skaitās atsevišķas dziesmas un nonāk indeksā. Garāki faili ir miksi."
      },
      "tracks_folder": {
        "label": "Papildu dziesmu mape",
        "help": "Mape ar tavām dziesmām (MP3, FLAC, WAV …), lasīta bezsaistē kopā ar apakšmapēm. Tukšs = nav.",
        "ph": "piem. D:\\Mūzika\\Dziesmas"
      },
      "max_track_minutes": {
        "label": "Garākā atsevišķā dziesma",
        "help": "Faili līdz šim garumam skaitās dziesmas; garākus uzskata par miksiem un izlaiž."
      },
      "pitch_range": {
        "label": "Tempa pielaide",
        "help": "Cik daudz DJ varēja paātrināt vai palēnināt dziesmu (pitch ±). Vairāk atrod vairāk, bet meklē lēnāk. 0 = tikai oriģinālais temps."
      },
      "key_lock": {
        "label": "Arī ar key lock",
        "help": "Meklē arī dziesmas, kurām temps mainīts, nemainot toņkārtu (master tempo / key lock). Nedaudz lēnāk."
      },
      "service": {
        "label": "Atpazīšanas pakalpojums",
        "help": "Pēc noklusējuma izslēgts. AudD atpazīst dziesmas, kuru nav tavā indeksā – vajag tavu API atslēgu, var maksāt naudu."
      },
      "service_consent": {
        "label": "Atļaut sūtīt fragmentus",
        "help": "Īsi neatpazīto robu audio fragmenti tiek sūtīti trešās puses pakalpojumam. Bez šīs piekrišanas nekas netiek sūtīts."
      },
      "service_max_per_mix": {
        "label": "Pieprasījumi uz miksu",
        "help": "Ne vairāk fragmentu uz miksu, garākie robi vispirms."
      },
      "service_max_per_hour": {
        "label": "Pieprasījumi stundā",
        "help": "Stundas limits visiem miksiem. Ja pakalpojums atsaka (HTTP 429 vai sasniegts limits), tas ietur pauzi – bez atkārtojumiem."
      },
      "snippet_seconds": {
        "label": "Fragmenta garums",
        "help": "Katra sūtītā fragmenta garums. Parasti pietiek ar 10–12 s."
      }
    },
    "recog_status": {
      "title": "Tavas dziesmas indeksā: {n}",
      "detail": "{size} MB · no mapes: {folder} · nenolasāmi: {failed}",
      "help": "Veido bezsaistē ar ffmpeg, pa vienam failam ar zemu prioritāti. Jaunas dziesmas tiek pievienotas automātiski pirms katras pārlūkošanas.",
      "button": "Atjaunināt indeksu",
      "all": "Pārbūvēt visu",
      "all_title": "Nolasīt visas dziesmas vēlreiz (piem. pēc failu nomaiņas)",
      "running": "Indeksē … {done} / {total}",
      "done": "Indekss atjaunināts: pievienotas {n}, nenolasāmas {failed}.",
      "cancelled": "Indekss apturēts pēc {n} – turpinās nākamreiz.",
      "no_tools_title": "Atpazīšana nav pieejama",
      "no_numpy": "Dziesmu atpazīšanai vajag Python pakotni numpy. Palaid setup.ps1 vēlreiz vai atjaunini lietotni.",
      "no_ffmpeg": "Dziesmu atpazīšanai vajag ffmpeg (bin\\ffmpeg.exe, instalē setup.ps1). Iestatījumi › Apkope rāda stāvokli.",
      "ram": "{ram} MB atmiņas atpazīšanas laikā",
      "ram_high": "Indeksam miksa atpazīšanas laikā vajag apmēram {ram} MB atmiņas (pēc tam atbrīvo). Īsāka “Garākā atsevišķā dziesma” vai mazāk mapes dziesmu to samazina.",
      "stale": "Dziesmu mape nav pieejama – tās dziesmas paliek indeksā, līdz tā atkal būs pieejama."
    },
    "recog_key": {
      "label": "API atslēga",
      "help": "Tava pakalpojuma atslēga. Glabājas Windows akreditācijas datu pārvaldniekā – nekad config.yaml vai žurnālā.",
      "ph": "Ielīmē API atslēgu",
      "kept": "Saglabāta – raksti, lai aizstātu",
      "save": "Saglabāt atslēgu",
      "stored_short": "saglabāta",
      "stored_title": "Saglabāta Windows akreditācijas datu pārvaldniekā",
      "session_title": "Glabājas tikai līdz lietotnes aizvēršanai (nav akreditācijas datu pārvaldnieka)",
      "forget": "Aizmirst",
      "usage": "Šajā stundā {hour} no {max} pieprasījumiem · šomēnes {month}",
      "backoff": "Pakalpojums noraidīja pieprasījumus – apturēts līdz {time}.",
      "consent_needed": "Nekas netiek sūtīts, kamēr augstāk neatļauj sūtīt fragmentus.",
      "saved": "API atslēga saglabāta.",
      "forgotten": "API atslēga aizmirsta."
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
        "auto": "Automātiski (sistēmas valoda)"
      }
    },
    "player": {
      "mode": {
        "internal": "Iebūvētais atskaņotājs (ieteicams)",
        "external": "Windows noklusējuma atskaņotājs"
      },
      "resume": {
        "ask": "Jautāt",
        "auto": "Automātiski",
        "off": "Izslēgts"
      }
    },
    "download": {
      "audio_format": {
        "mp3": "MP3",
        "original": "Oriģināls (Opus/M4A, bez konvertēšanas)"
      },
      "mp3_quality": {
        "320": "320 kbps CBR",
        "v0": "V0 VBR"
      }
    },
    "network": {
      "cookies_from_browser": {
        "none": "Izslēgts",
        "edge": "Edge",
        "chrome": "Chrome",
        "firefox": "Firefox",
        "brave": "Brave"
      }
    },
    "media_server": {
      "type": {
        "off": "Izslēgts",
        "plex": "Plex",
        "jellyfin": "Jellyfin"
      }
    },
    "throttle": {
      "pace": {
        "gentle": "Saudzīgs",
        "more": "Vairāk rezultātu un detaļu",
        "unlimited": "Bez apdomas"
      }
    },
    "tempo": {
      "write_tags": {
        "off": "Izslēgts",
        "own": "Savi faili",
        "all": "Visi faili"
      }
    },
    "dj_export": {
      "csv_delimiter": {
        "comma": "Komats",
        "semicolon": "Semikols"
      }
    },
    "recognition": {
      "service": {
        "off": "Izslēgts",
        "audd": "AudD"
      }
    }
  },
  "dlg": {
    "block": {
      "title": "Bloķēt kanālu",
      "text": "Video no “{ch}” vairs netiks rādīti. Atcelt var sadaļā Iestatījumi › Filtri un atslēgvārdi.",
      "ok": "Bloķēt"
    },
    "ignore_all": {
      "title": "Ignorēt atradumus",
      "text": {
        "zero": "Atzīmēt {n} ienākošo atradumu kā ignorētus? Tie netiks lejupielādēti un vairs neparādīsies ienākošajos.",
        "one": "Atzīmēt {n} ienākošo atradumu kā ignorētus? Tie netiks lejupielādēti un vairs neparādīsies ienākošajos.",
        "other": "Atzīmēt {n} ienākošo atradumu kā ignorētus? Tie netiks lejupielādēti un vairs neparādīsies ienākošajos."
      },
      "ok": "Ignorēt"
    },
    "del_source": {
      "title": "Dzēst avotu",
      "text": "Noņemt “{name}” no vērojamajiem avotiem? Jau lejupielādētie miksi tiek saglabāti."
    },
    "del_mix": {
      "title": "Dzēst miksu",
      "text": "“{title}” tiek noņemts no bibliotēkas, un fails tiek dzēsts no diska:",
      "ok": "Dzēst failu",
      "warn": "<b>To nevar atsaukt.</b> Audio fails un saistītais .cue fails tiek dzēsti. Miks tiek atzīmēts kā “ignorēts” un <b>netiks lejupielādēts atkārtoti</b>.",
      "meta": "{dur} · {size}"
    },
    "outside_mix": {
      "title": "Noņemt tikai ierakstu",
      "text": "Fails “{title}” atrodas ārpus pašreizējās mērķa mapes, tāpēc netiks dzēsts:",
      "ok": "Noņemt tikai ierakstu",
      "warn": "Fails paliek neskarts savā vietā. Ieraksts pazūd no bibliotēkas, miks tiek atzīmēts kā “ignorēts” un <b>netiks lejupielādēts atkārtoti</b>."
    },
    "remove_mix": {
      "title": "Noņemt ierakstu",
      "text": "Fails “{title}” netika atrasts saglabātajā vietā:",
      "ok": "Noņemt ierakstu",
      "warn": "Ieraksts pazūd no bibliotēkas. Miks tiek atzīmēts kā “ignorēts” un <b>netiks lejupielādēts atkārtoti</b>. Ja fails atrodas citur, tas paliek neskarts."
    },
    "backoff": {
      "title": "Atcelt pauzi",
      "ok": "Tomēr atcelt",
      "text": "Bloķēšanas laiks jūs pasargā: {p} signalizēja, ka saņemts pārāk daudz pieprasījumu.",
      "warn": "<b>Atceliet tikai tad, ja esat pārliecināti, ka bloķēšana ir beigusies.</b> Ja lietotne atkal piekļūs pārāk agri, {p} var ierobežot jūsu IP ilgāk vai uz visiem laikiem."
    },
    "reset_all": {
      "title": "Atiestatīt visu",
      "text": "Visi iestatījumi visās cilnēs tiek nekavējoties iestatīti uz noklusējuma vērtībām un saglabāti.",
      "ok": "Atiestatīt"
    },
    "series_delete": {
      "title": "Dzēst sēriju?",
      "text": "“{name}” un tās izdevumi tiks dzēsti.",
      "warn": {
        "zero": "{n} miksu zaudēs piešķīrumu.",
        "one": "{n} miks zaudēs piešķīrumu.",
        "other": "{n} miksi zaudēs piešķīrumu."
      }
    },
    "series_hide": {
      "title": "Paslēpt sēriju?",
      "text": "“{name}” vairs netiks atpazīta. To var atgūt ar “Rādīt paslēptās”."
    },
    "series_reset": {
      "title": "Atiestatīt iebūvētās sērijas?",
      "text": "Visas iebūvētās sērijas atgriežas sākotnējā stāvoklī, paslēptās parādās atkal. Jūsu pašu sērijas paliek.",
      "ok": "Atiestatīt"
    },
    "reupload_del": {
      "title": "Dzēst atkārtoto augšupielādi?",
      "ok": "Dzēst failu",
      "text": "“{title}”, iespējams, ir tas pats mikss, kas “{of}”. Dzēst šo jaunāko failu?",
      "note": "Oriģināls paliek. Ieraksts tiek iestatīts kā “ignorēts” un vairs netiek lejupielādēts."
    },
    "pace": {
      "title": "Pārslēgties uz “Bez apdomas”?",
      "text": "Tad HCLoader sūtīs pieprasījumus uz YouTube bez jebkādām pauzēm un bez stundas limita.",
      "ok": "Izmantot uz savu risku"
    },
    "restore": {
      "title": "Atjaunot rezerves kopiju",
      "text": "Pašreizējā bibliotēka, iestatījumi un arhīvs tiks aizstāti ar kopijas saturu.",
      "file": "Fails",
      "created": "Izveidota",
      "version": "HCLoader",
      "library": "Saturs",
      "counts": {
        "zero": "{n} setu · avoti: {sources} · atskaņošanas saraksti: {playlists}",
        "one": "{n} sets · avoti: {sources} · atskaņošanas saraksti: {playlists}",
        "other": "{n} seti · avoti: {sources} · atskaņošanas saraksti: {playlists}"
      },
      "migrate": "Kopija ir vecāka (datubāzes versija {from}) un tiks atjaunināta uz versiju {to}.",
      "stripped": "Paroles kopijā netika saglabātas – pašreizējās paliek.",
      "warn": "Vispirms pašreizējais stāvoklis tiek saglabāts kā rezerves kopija. Pēc tam lietotne pārlādējas.",
      "ok": "Atjaunot"
    }
  },
  "toast": {
    "enqueued": {
      "zero": "Rindai pievienoti {n} miksu",
      "one": "Rindai pievienots {n} miks",
      "other": "Rindai pievienoti {n} miksi"
    },
    "enqueued_none": "Nekas nav pievienots – jau rindā vai lejupielādēts",
    "enqueued_skipped": "Izlaisti: {n}",
    "queue_cancelled": "Atcelts: {title}",
    "queue_removed": "Noņemts: {title}",
    "queue_retry": "Atkal ielikts rindā: {title}",
    "queue_paused": "Rinda apturēta",
    "queue_resumed": "Rinda atsākta",
    "new_run": "Sākta jauna palaišana",
    "ignored": "Ignorēts: {title}",
    "unignored": "Atkal redzams: {title}",
    "ignored_n": {
      "zero": "Ignorēti {n} atradumu",
      "one": "Ignorēts {n} atradums",
      "other": "Ignorēti {n} atradumi"
    },
    "opening": "Atver {p} pārlūkprogrammā …",
    "watch_added": "Pievienots vērojamajiem: {ch}",
    "blocked": "Kanāls bloķēts: {ch}",
    "genre_set": "Žanrs iestatīts: {genre}",
    "done": "Lejupielādēts: {title}",
    "failed": "Neizdevās: {title} – {error}",
    "wl_started": {
      "zero": "Pārbauda vērojamos avotus (avotu: {n}, ar ierobežošanu) …",
      "one": "Pārbauda vērojamos avotus (avotu: {n}, ar ierobežošanu) …",
      "other": "Pārbauda vērojamos avotus (avotu: {n}, ar ierobežošanu) …"
    },
    "wl_started_one": "Pārbauda “{name}” …",
    "wl_none": "Nav aktīva avota – nav ko pārbaudīt",
    "wl_done": {
      "zero": "Vērojamie avoti pārbaudīti (avotu: {n}): nekā jauna",
      "one": "Vērojamie avoti pārbaudīti (avotu: {n}): nekā jauna",
      "other": "Vērojamie avoti pārbaudīti (avotu: {n}): nekā jauna"
    },
    "wl_done_found": {
      "zero": "Vērojamie avoti pārbaudīti – jauno atradumu: {n}",
      "one": "Vērojamie avoti pārbaudīti – jauno atradumu: {n}",
      "other": "Vērojamie avoti pārbaudīti – jauno atradumu: {n}"
    },
    "wl_errors": {
      "zero": "Avotu ar kļūdām: {n}",
      "one": "Avotu ar kļūdām: {n}",
      "other": "Avotu ar kļūdām: {n}"
    },
    "source_added": "Avots pievienots: {name}",
    "source_saved": "Avots saglabāts: {name}",
    "source_deleted": "Avots dzēsts: {name}",
    "retagged": "Atkārtoti atzīmēts: {title}",
    "retagged_moved": "Atkārtoti atzīmēts un pārvietots: {title} → {path}",
    "deleted": "Dzēsts: {title}",
    "removed": "Ieraksts noņemts: {title}",
    "folder_opening": "Atver mapi …",
    "copied": {
      "zero": "Nokopētas {n} rindu",
      "one": "Nokopēta {n} rinda",
      "other": "Nokopētas {n} rindas"
    },
    "copy_failed": "Kopēšana nav iespējama",
    "copy_none": "Nav redzamu rindu",
    "settings_saved": "Iestatījumi saglabāti",
    "settings_errors": {
      "zero": "{n} ievades ir nederīgas",
      "one": "{n} ievade ir nederīga",
      "other": "{n} ievades ir nederīgas"
    },
    "backoff_cleared": "Pauze ({p}) atcelta manuāli",
    "genre_moved": "Žanrs: {genre} – pārvietots uz {path}",
    "genre_retagged": "Žanrs: {genre} – tagi atjaunināti",
    "genre_entry_only": "Žanrs: {genre} – mainīts tikai ieraksts, fails nav pieejams",
    "genre_failed": "Žanru nevarēja iestatīt: {error}",
    "task_created": "Uzdevums izveidots Windows uzdevumu plānotājā",
    "task_removed": "Uzdevums noņemts",
    "updated": "Atjaunināts līdz yt-dlp {v}",
    "up_to_date": "Jau ir jaunākā versija (yt-dlp {v})",
    "update_failed": "Atjaunināšana neizdevās",
    "restart_required": "Atjaunināts – lūdzu, restartējiet HCLoader, lai meklēšana un lejupielādes atkal darbotos",
    "backup_done": "Dublējums izveidots: {path}",
    "reset_all": "Visi iestatījumi atiestatīti",
    "festival_entry_only": "“{name}” saglabāts tikai ierakstā – fails nav pieejams",
    "series_saved": "Sērija “{name}” saglabāta",
    "series_deleted": "Sērija “{name}” dzēsta",
    "series_hidden": "Sērija “{name}” paslēpta",
    "series_reset": "Iebūvētās sērijas atjaunotas",
    "assign_done": "Festivāli piešķirti: jauni {assigned}, ieteikumi {suggested}",
    "assign_cancelled": "Piešķiršana pārtraukta: jauni {assigned}, ieteikumi {suggested}",
    "analysis_done": "Skaļums analizēts: {n} faili ({failed} neizdevās)",
    "analysis_cancelled": "Analīze atcelta pēc {n} failiem",
    "fp_done": "Bibliotēka salīdzināta: faili {n}, iespējamas atkārtotas augšupielādes {found}",
    "fp_cancelled": "Salīdzināšana atcelta, apstrādāti faili: {n}",
    "backup_file_done": "Rezerves kopija saglabāta: {path}",
    "restored": "Rezerves kopija atjaunota",
    "restored_reload": "Rezerves kopija atjaunota – pārlādē …",
    "diag_done": "Diagnostikas pakete saglabāta: {path}",
    "tempo_done": "BPM un tonalitāte izmērīta: {n} faili ({failed} neizdevās)",
    "tempo_cancelled": "BPM mērīšana atcelta pēc {n} failiem"
  },
  "upd": {
    "available": "Pieejama versija {v}",
    "available_sub": "Instalēta: {cur}",
    "download": "Lejupielādēt",
    "notes": "Izmaiņas",
    "later": "Vēlāk",
    "close": "Aizvērt",
    "cancel": "Atcelt",
    "retry": "Mēģināt vēlreiz",
    "downloading": "Lejupielādē atjauninājumu {v}",
    "phase_download": "Lejupielāde",
    "phase_verify": "Pārbaude",
    "phase_prepare": "Sagatavošana",
    "ready": "Atjauninājums {v} gatavs",
    "ready_sub": "Lai instalētu, HCLoader uz brīdi tiek aizvērts un restartēts.",
    "restart_now": "Restartēt tagad",
    "on_exit": "Izejot",
    "applying": "Instalē atjauninājumu …",
    "applying_sub": "HCLoader drīz aizvērsies un restartēsies.",
    "error": "Lietotnes atjaunināšana neizdevās",
    "blocked": "Automātiska atjaunināšana nav iespējama",
    "notes_title": "Versijas {v} izmaiņas",
    "notes_empty": "Izlaides piezīmju nav.",
    "notes_link": "Izlaide vietnē GitHub",
    "notes_all": "Rādīt visas izmaiņas",
    "notes_less": "Rādīt tikai svarīgāko",
    "confirm_title": "Restartēt tagad?",
    "confirm_ok": "Restartēt",
    "confirm_text": "HCLoader tiek aizvērts, atjauninājums instalēts un lietotne restartēta. Notiekošā lejupielāde tiek pārtraukta un paliek rindā. Mūzika, iestatījumi un datubāze paliek nemainīti.",
    "on_exit_toast": "Atjauninājums tiks instalēts, kad HCLoader aizvērsies.",
    "later_toast": "Atjauninājums paliek gatavs un tiks piedāvāts vēlreiz nākamajā startēšanas reizē.",
    "section_label": "HCLoader versija",
    "section_help": "Jaunās versijas nāk no GitHub. Atjauninājumi neskar datus, iestatījumus un mūziku; pirms datubāzes migrācijas automātiski tiek izveidots dublējums.",
    "current": "Instalēta",
    "latest": "Jaunākā",
    "checked": "Pēdējā pārbaude",
    "check_now": "Pārbaudīt tagad",
    "checking": "Pārbauda …",
    "st_idle": "Ir jaunākā versija",
    "st_available": "Pieejama jauna versija",
    "st_checking": "Pārbauda …",
    "st_downloading": "Lejupielādē …",
    "st_ready": "Gatavs instalēšanai",
    "st_applying": "Instalē …",
    "st_error": "Kļūda",
    "st_unknown": "Vēl nav pārbaudīts",
    "up_to_date": "HCLoader ir jaunākajā versijā (v{v})",
    "portable": "Portatīvā versija",
    "installed": "Instalēta (setup)",
    "git": "Git izgūšana",
    "from_repo": "no {repo} (nav oficiālais avots)",
    "unverified": "bez kontrolsummas (pārbaudīta tikai ZIP integritāte)",
    "rn_label": "Laidiena piezīmes",
    "rn_help": "Kas mainījās katrā versijā – no līdzi piegādātajām piezīmēm (darbojas arī bezsaistē).",
    "rn_older": "Vecāka",
    "rn_newer": "Jaunāka",
    "rn_pos": "{i} no {n}",
    "rn_installed": "instalēta",
    "rn_empty": "Laidiena piezīmes nav atrastas.",
    "rn_version": "Versija",
    "notes_more": "vairāk"
  },
  "err": {
    "generic": "Nezināma kļūda",
    "bridge": "Kļūda “{name}”: {msg}",
    "boot": "Startēšana neizdevās: {msg}",
    "no_backend": "Nav savienojuma ar aizmugursistēmu"
  },
  "fatal": {
    "title": "Savienojums ar aizmugursistēmu neizdevās",
    "text": "Saskarne nesaņēma atbildi no HCLoader Python daļas. Netiek rādīts vai saglabāts nekas, kas nav īsts.",
    "waiting": "Joprojām gaida aizmugursistēmu …",
    "reload": "Pārlādēt",
    "diag": "Diagnostikas pakete",
    "diag_hint": "Nav iespējams bez aizmugursistēmas. Palaidiet HCLoader ar --diagnostics vai pievienojiet failus no mapes “logs” vietā %APPDATA%\\HCLoader."
  },
  "fest": {
    "all": "Visas sērijas",
    "other": "Citi / nepiešķirti",
    "other_hint": "Bez festivāla",
    "sets": {
      "zero": "{n} setu",
      "one": "{n} sets",
      "other": "{n} seti"
    },
    "editions": {
      "zero": "{n} izdevumu",
      "one": "{n} izdevums",
      "other": "{n} izdevumi"
    },
    "suggestions": {
      "zero": "{n} ieteikumu",
      "one": "{n} ieteikums",
      "other": "{n} ieteikumi"
    },
    "all_years": "Visi",
    "no_stage": "Bez skatuves",
    "kind": {
      "festival": "Festivāls",
      "radio": "Radio šovs",
      "podcast": "Podkāsts"
    },
    "set_type": {
      "live_set": "Dzīvais sets",
      "closing_ceremony": "Noslēguma ceremonija",
      "opening": "Atklāšana",
      "endshow": "Endshow",
      "full_show": "Pilns šovs",
      "warm_up": "Iesildīšanās",
      "anthem": "Himna",
      "episode": "Epizode"
    },
    "change": "mainīt festivālu",
    "change_manual": "iestatīts manuāli, noklikšķiniet, lai mainītu",
    "add": "Iestatīt festivālu vai sēriju",
    "suggested": "Nedrošs ieteikums: {name}",
    "accept": "Pieņemt ieteikumu",
    "p_title": "Festivāls / sērija",
    "p_search": "Meklēt sēriju …",
    "p_none": "Bez festivāla",
    "p_no_match": "Sērija nav atrasta",
    "p_year": "Gads",
    "p_variant": "Variants",
    "p_stage": "Skatuve",
    "p_type": "Seta veids",
    "p_apply": "Lietot",
    "p_auto": "Atpakaļ uz automātisko"
  },
  "backfill": {
    "action": "Ielasīt visu (vienreiz)",
    "action_title": "Vienreiz ielasīt visu šī avota sarakstu lapu pa lapai – jaunie trāpījumi nonāk iesūtnē",
    "again_title": "Ielasīt visu vēlreiz – tiek pievienoti tikai vēl nezināmie ieraksti",
    "search_title": "Nav saglabātajiem meklējumiem – meklēšana atgriež ne vairāk kā 100 rezultātus",
    "why_open": "Ielasīšana jau sākta – apturiet vai atceliet to zem nosaukuma",
    "st_pending": "Gaida",
    "st_running": "Ielasa …",
    "st_paused": "Apturēts",
    "progress": "{n} / ~{total}",
    "progress_cap": "{n} / maks. {cap}",
    "added": "+{n} iesūtnē",
    "done_short": "Viss ielasīts {date}",
    "done_title": "Pilnībā ielasīts: {date} · ieraksti: {n}",
    "note_title": "Pēdējais pārtraukums",
    "pause": "Apturēt",
    "resume": "Turpināt",
    "cancel": "Atcelt",
    "keep": "Turpināt ielasīt",
    "dlg_title": "Ielasīt visu no “{name}”?",
    "dlg_text": "Vienreiz ielasa visu šī avota sarakstu lapu pa lapai – plakani un lēti, caur ierobežotāju; nekas netiek lejupielādēts. Trāpījumi, kas iztur jūsu filtrus, nonāk <b>iesūtnē</b>, arī avotiem ar automātisku lejupielādi. Jau zināmi video nekad netiek pievienoti divreiz.",
    "dlg_requests": "pieprasījumi",
    "dlg_time": "ilgums",
    "dlg_entries": "ieraksti",
    "dlg_known": "Zināms no pēdējās pārbaudes: ieraksti – <b>{n}</b>.",
    "dlg_unknown": "Izmērs nav zināms – piesardzīgs novērtējums maksimumam {cap} ierakstu.",
    "dlg_capped": "Tiek ielasīti tikai pirmie {cap} ieraksti (Iestatījumi › Grafiks).",
    "dlg_resume": "Turpina pēc {n} jau ielasītiem ierakstiem; to lapas vispirms tiek pieprasītas vēlreiz.",
    "dlg_headless": "Pārāk liels plānotai palaišanai ({n} pieprasījumi stundā): ja lietotne tiek aizvērta agrāk, tas turpinās tikai lietotnē.",
    "dlg_pace": "Ne vairāk kā {n} pieprasījumi stundā, vienmērīgi sadalīti. Backoff (HTTP 429 / botu pārbaude), lietotnes aizvēršana vai kļūda tikai pārtrauc – vēlāk tiek turpināts automātiski. Apturēt vai atcelt varat jebkurā laikā.",
    "dlg_ok": "Sākt ielasīšanu",
    "dlg_ok_resume": "Turpināt ielasīt",
    "dlg_cancel_title": "Atcelt ielasīšanu?",
    "dlg_cancel_text": "“{name}” ielasīšana apstājas, un progress tiek atmests. Iesūtnē jau esošie trāpījumi paliek.",
    "toast_started": "“{name}” tiek ielasīts pilnībā – darbojas fonā",
    "toast_done": "“{name}” ielasīts pilnībā – +{n} iesūtnē",
    "toast_paused": "“{name}” apturēts – turpiniet ar “Turpināt”",
    "toast_cancelled": "“{name}” ielasīšana atcelta"
  },
  "collector": {
    "nav": "Vācējs",
    "open_title": "Festivālu vācējs: savāc visus viena festivāla gada setus ar kontrolsarakstu",
    "title": "Festivālu vācējs",
    "sub": "Visi viena festivāla gada seti – pēc norises grafika, ar kontrolsarakstu",
    "back_library": "Atpakaļ uz bibliotēku",
    "back_list": "Visi kontrolsaraksti",
    "collect": "Vākt šo gadu",
    "collect_title": "Visu setu kontrolsaraksts: {name} – atrodi trūkstošos setus un lejupielādē tos",
    "open_checklist": "Kontrolsaraksts {n} / {total}",
    "sets": "Seti",
    "lists": "Kontrolsaraksti",
    "card_empty": "Setu vēl nav",
    "new_title": "Jauns kontrolsaraksts",
    "new_text": "Izvēlies festivālu un gadu. Seti nāk no organizatora atskaņošanas saraksta, ielīmēta grafika vai līdzi piegādāta faila.",
    "new_ok": "Atvērt kontrolsarakstu",
    "f_series": "Festivāls / sērija",
    "f_series_ph": "Izvēlēties …",
    "f_series_other": "Radio šovi un podkāsti",
    "err_series": "Izvēlies festivālu vai sēriju.",
    "err_year": "Ievadi festivāla gadu.",
    "empty_title": "Kontrolsaraksta vēl nav",
    "empty_text": "Kontrolsaraksts uzskaita katru viena festivāla gada setu un parāda, kas tev jau ir.",
    "step1": "Augšā izvēlies festivālu un gadu.",
    "step2": "Importē organizatora atskaņošanas sarakstu vai ielīmē grafiku.",
    "step3": "Noņem ķeksi tam, ko nevēlies, sameklē trūkstošos setus un lejupielādē.",
    "delete": "Dzēst kontrolsarakstu",
    "dlg_delete_title": "Vai dzēst kontrolsarakstu?",
    "dlg_delete_text": "Kontrolsaraksts “{name}” tiek noņemts ar visām rindām. Notiekoša meklēšana apstājas.",
    "dlg_delete_keep": "Lejupielādētie faili, bibliotēkas ieraksti un saglabātie rezultāti paliek.",
    "toast_deleted": "Kontrolsaraksts “{name}” izdzēsts",
    "in_library": "Bibliotēkā: {n}",
    "show_library": "Rādīt bibliotēkā ({n})",
    "more": "Vairāk",
    "st": {
      "found": "Atrasts",
      "queued": "Rindā",
      "downloaded": "Lejupielādēts",
      "missing": "Trūkst",
      "ignored": "Ignorēts"
    },
    "filter_status": "Rādīt tikai: {name}",
    "sources": "Avoti",
    "src_playlist": "Importēt organizatora sarakstu",
    "src_paste": "Ielīmēt grafiku",
    "files": "Līdzi piegādātie grafiki",
    "src_add": "Pievienot rindu",
    "all_stages": "Visas skatuves",
    "all_days": "Visas dienas",
    "no_day": "Bez dienas",
    "search": "Filtrēt pēc DJ …",
    "col_dj": "DJ / sets",
    "col_when": "Diena / laiks",
    "col_status": "Statuss",
    "col_match": "Atrastais video",
    "source": {
      "playlist": "Atskaņošanas saraksts",
      "timetable": "Grafiks",
      "file": "Grafika fails",
      "manual": "Pievienots ar roku"
    },
    "edited": "Mainīts ar roku – šīs vērtības ir spēkā arī pēc vēlākiem importiem",
    "check_title": "Vākt šo setu",
    "all_title": "Atzīmēt visus / nevienu (redzamās rindas)",
    "m_none": "Vēl nav meklēts",
    "m_searched": "Nekas nav atrasts ({date})",
    "confirm": "Apstiprināt",
    "confirm_title": "Nedrošs rezultāts – apstiprini, ka tas ir īstais sets",
    "reject_title": "Ne šis video – šai rindai to vairs nepiedāvāt",
    "reject": "Atmest rezultātu",
    "candidates": "Citi rezultāti: {n}",
    "candidates_head": "Izmantot citu rezultātu",
    "ignore": "Ignorēt šo setu",
    "unignore": "Vairs neignorēt",
    "delete_row": "Dzēst rindu",
    "f_artist": "DJ / izpildītājs",
    "f_day": "Diena",
    "f_start": "Sākums",
    "f_end": "Beigas",
    "add_ok": "Pievienot",
    "err_artist": "DJ / izpildītājs ir obligāts.",
    "none_title": "Rindu nav",
    "none_text": "Neviena rinda neatbilst pašreizējiem filtriem.",
    "rows_empty_title": "Šis kontrolsaraksts ir tukšs",
    "rows_empty_text": "Sāc ar oficiālo organizatora atskaņošanas sarakstu – viens vienkāršs pieprasījums parasti aptver lielāko daļu setu. Vai ielīmē grafiku kā tekstu.",
    "checked_of": "no {total} atzīmēti",
    "select_all": "Atzīmēt visus",
    "select_none": "Nevienu",
    "shown": "Rādītas rindas: {n} no {total}",
    "to_confirm": "Jāapstiprina: {n}",
    "to_confirm_title": "Nedrošie rezultāti gaida tavu apstiprinājumu – noklikšķini, lai rādītu tikai tos",
    "find": "Meklēt trūkstošos setus ({n})",
    "find_again": "Meklēt vēlreiz ({n})",
    "find_title": "Meklē atzīmētos setus bez rezultāta pa vienam un mierīgā tempā – vispirms parāda aplēsi",
    "find_again_title": "Visi seti jau ir meklēti – vēlreiz meklēt tos, kam nav rezultāta",
    "find_none": "Nav ko meklēt – katram atzīmētajam setam ir rezultāts",
    "find_running": "Meklēšana notiek",
    "queue": "Lejupielādēt atzīmētos ({n})",
    "queue_title": "Pievienot visus atzīmētos apstiprinātos setus lejupielādes rindai",
    "queue_none": "Nav ko lejupielādēt – nav atzīmēta seta ar apstiprinātu, vēl nelejupielādētu rezultātu",
    "job_pending": "Gaida",
    "job_running": "Meklē …",
    "job_paused": "Apturēts",
    "job_hits": "Atrasti: {n}",
    "job_cancel": "Apturēt",
    "job_resume": "Turpināt",
    "imp_running": "Lasa atskaņošanas sarakstu …",
    "imp_entries": "Ieraksti: {n}",
    "imp_hint": "vienkāršs pieprasījums, lapu pa lapai",
    "imp_busy": "Viens atskaņošanas saraksts jau tiek lasīts",
    "imp_added": "jauni: {n}",
    "imp_merged": "apvienoti: {n}",
    "imp_matched": "atrasti bibliotēkā: {n}",
    "imp_unchecked": "bez ķekša (pārāk īsi / aftermovie): {n}",
    "imp_invalid": "nederīgi: {n}",
    "pl_title": "Importēt organizatora atskaņošanas sarakstu",
    "pl_text": "Oficiālais organizatora livesetu atskaņošanas saraksts ir lētākais avots: viens vienkāršs pieprasījums, nekas netiek lejupielādēts. Katrs ieraksts kļūst par apstiprinātu rindu; DJ, skatuve un seta veids tiek ņemti no nosaukuma.",
    "pl_url": "Atskaņošanas saraksta saite",
    "pl_hint": "YouTube atskaņošanas saraksts vai SoundCloud sets. Pārāk īsi ieraksti, aftermovie un treileri tiek pievienoti bez ķekša. Grafika rindas saņem atbilstošo video.",
    "pl_ok": "Importēt",
    "pl_err_empty": "Ielīmē atskaņošanas saraksta saiti.",
    "toast_pl_started": "Lasa atskaņošanas sarakstu – darbojas fonā",
    "toast_pl_done": "Atskaņošanas saraksts nolasīts –",
    "toast_pl_cancelled": "Atskaņošanas saraksta imports apturēts –",
    "tt_title": "Ielīmēt grafiku – {name}",
    "tt_text": "Ielīmē grafiku kā tekstu vai tabulu. Priekšskatījumā redzams, kā nolasīta katra rinda: pielāgo interpretāciju vai atsevišķas rindas, līdz viss ir pareizi. Nekas netiek saglabāts līdz importam.",
    "tt_input": "Grafiks",
    "tt_preview": "Priekšskatījums",
    "tt_placeholder": "Saturday – RED\n18:00 – 19:00 Headhunterz\n19:00 – 20:00 Sub Zero Project (Live)\n\nBLUE\nRebelion | 21:00–22:00",
    "tt_empty": "Šeit parādīsies atpazītie seti.",
    "tt_nothing": "Vēl nav atpazīts neviens sets.",
    "tt_sum": "Seti: {n}",
    "tt_days": "Dienas: {n}",
    "tt_stages": "Skatuves: {n}",
    "tt_skipped": "Nesaprastas rindas: {n}",
    "tt_ok": "Importēt ({n})",
    "tt_edit_hint": "Izvēlies, kā rinda tiek nolasīta, labo šūnas tepat vai ignorē rindu. Mainot ielīmēto tekstu, tas tiek nolasīts no jauna.",
    "tt_map": "Interpretācija",
    "tt_map_empty": "Ielīmē grafiku – lasīšanas iespējas parādīsies šeit.",
    "tt_read_as": "Lasīt kā",
    "tt_mode_text": "Teksts",
    "tt_mode_table": "Tabula",
    "tt_sep": "Atdalītājs",
    "tt_sep_tab": "Tabulators",
    "tt_sep_semicolon": "Semikols ;",
    "tt_sep_comma": "Komats ,",
    "tt_sep_pipe": "Vertikāla svītra |",
    "tt_header": "Pirmā rinda ir galvene",
    "tt_columns": "Kolonnas",
    "tt_col": "Kolonna {n}",
    "tt_col_role": "Kolonnas {n} nozīme",
    "tt_role_artist": "DJ / mākslinieks",
    "tt_role_stage": "Skatuve",
    "tt_role_day": "Diena",
    "tt_role_time": "Laiks (sākums–beigas)",
    "tt_role_start": "Sākums",
    "tt_role_end": "Beigas",
    "tt_role_set_type": "Seta veids",
    "tt_role_ignore": "Ignorēt",
    "tt_stage_from": "Skatuve no",
    "tt_stage_auto": "Automātiski",
    "tt_stage_headings": "Virsrakstu rindas",
    "tt_stage_prefix": "Rindas sākums (RED: …)",
    "tt_stage_none": "Bez skatuves",
    "tt_times": "Laiki ir",
    "tt_times_auto": "Automātiski",
    "tt_times_start": "Tikai sākums",
    "tt_times_range": "Sākums–beigas (beigas no nākamā seta)",
    "tt_times_none": "Ignorēti",
    "tt_tz": "Laika joslas nobīde (stundās)",
    "tt_tz_hint": "Tiek pieskaitīta katram laikam, piem., 1 vai -6. 0 atstāj laikus kā ielīmēts.",
    "tt_join": "Apvienot pārnestās rindas",
    "tt_timed_only": "Seti ir tikai rindas ar laiku",
    "tt_credits": "Noņemt MC norādes",
    "tt_reset": "Atiestatīt",
    "tt_remembered": "Interpretācija atcerēta: {name}",
    "tt_h_read": "Lasīt kā",
    "tt_h_line": "Ielīmētā rinda",
    "tt_line_role": "Kā tiek nolasīta {n}. rinda",
    "tt_kind_auto": "Auto: {kind}",
    "tt_kind_reset": "Automātiski",
    "tt_kind_set": "Sets",
    "tt_kind_stage": "Skatuves virsraksts",
    "tt_kind_day": "Dienas virsraksts",
    "tt_kind_ignore": "Ignorēt",
    "tt_kind_skip": "Nav saprasta",
    "tt_kind_info": "Seta daļa",
    "tt_kind_header": "Galvenes rinda",
    "tt_kind_joined": "Apvienota ar rindu augstāk",
    "tt_label": "Virsraksta teksts",
    "tt_show_all": "Rādīt visas rindas ({n})",
    "tt_show_less": "Rādīt pirmās rindas ({n})",
    "tt_dup": "dublikāts – tiek importēts vienreiz",
    "toast_tt": "Grafiks importēts –",
    "files_text": "Grafiki, kas tiek uzturēti HCLoader repozitorijā un piegādāti kopā ar atjauninājumiem. Imports izveido attiecīgā gada kontrolsarakstu.",
    "files_empty_title": "Grafiki vēl netiek piegādāti",
    "files_empty": "Tiek piegādāti tikai pierādāmi pareizi grafiki – šajā versijā to vēl nav. Tā vietā ielīmē grafiku kā tekstu.",
    "files_how_title": "Iesniegt grafiku",
    "files_how": "Viens JSON fails katram gadam: seti (izpildītājs, skatuve, diena, sākums, beigas) un saite uz oficiālo grafiku kā avots. Iesniedz to kā issue vai pull request vietnē GitHub; formātu apraksta README blakus failiem.",
    "files_meta": "Seti: {n} · atjaunināts {date}",
    "files_source": "oficiālais avots",
    "files_import": "Importēt",
    "files_broken": "Nederīgs fails: {error}",
    "files_unknown": "Sērija šeit nav zināma vai ir paslēpta",
    "est_title": "Meklēt trūkstošos setus – {name}",
    "est_text": "Meklē katru atzīmēto setu bez rezultāta pa vienam: <b>DJ + festivāls + gads</b> kā vienkāršu meklēšanu caur ierobežotāju. Nekas netiek lejupielādēts.",
    "est_requests": "meklējumi",
    "est_left": "brīvi šajā stundā",
    "est_again": "Visi seti jau ir meklēti – tagad vēlreiz tiek meklēti tie, kam nav rezultāta.",
    "est_offline": "Tikko bez maksas saskaņoti ar bibliotēku: {n}.",
    "est_resume": "Turpina pārtraukto meklēšanu.",
    "est_wait": "Šīs stundas meklējumu limits ir iztērēts – pirmais meklējums sāksies {t}.",
    "est_backoff": "Backoff aktīvs līdz {t} – pirms tam meklēšanu sākt nevar.",
    "est_pace": "Ne vairāk kā {n} meklējumi stundā, vienmērīgi sadalīti (aptuveni viens ik pēc {min} min). Nedrošie rezultāti gaida tavu apstiprinājumu. Backoff, lietotnes aizvēršana vai kļūda meklēšanu tikai pārtrauc – tā turpinās automātiski.",
    "est_ok": "Sākt meklēšanu",
    "est_ok_resume": "Turpināt meklēšanu",
    "toast_find_started": "Meklē trūkstošos setus: “{name}” – darbojas fonā",
    "toast_find_done": "Meklēšana pabeigta – atrasti {n} no {total}",
    "toast_find_cancelled": "Meklēšana apturēta – “Meklēt trūkstošos setus” to turpinās",
    "toast_offline": "Saskaņoti ar bibliotēku: {n} – meklēšana nav vajadzīga",
    "toast_confirmed": "“{name}” apstiprināts",
    "toast_rejected": "Rezultāts atmests: “{name}”",
    "toast_ignored": "“{name}” tiek ignorēts",
    "toast_unignored": "“{name}” atkal tiek vākts",
    "toast_row_added": "“{name}” pievienots",
    "toast_row_added_hit": "“{name}” pievienots – atrasts bibliotēkā",
    "toast_row_saved": "“{name}” saglabāts",
    "toast_row_retag": "“{name}” saglabāts – faila tagi tiek atjaunināti",
    "toast_row_deleted": "Rinda “{name}” izdzēsta",
    "q_none": "Rindai nekas nav pievienots",
    "q_unconfirmed": "neapstiprināti: {n}",
    "q_missing": "bez rezultāta: {n}",
    "q_other": "nevar lejupielādēt: {n}",
    "q_retag": "tagi atjaunināti: {n}",
    "export": "Saraksts",
    "export_title": "Eksportēt šī kontrolsaraksta lejupielādētos setus kā M3U8 sarakstu"
  },
  "tracks": {
    "nav": "Dziesmas",
    "open_title": "Kuros setos skan dziesma? Meklēt bibliotēkas dziesmu sarakstos",
    "title": "Dziesmas",
    "sub": "Kuros setos skan šī dziesma?",
    "back": "Atpakaļ uz bibliotēku",
    "search": "Izpildītājs vai nosaukums, piem., Dragonborn",
    "n_tracks": {
      "zero": "{n} dziesmu",
      "one": "{n} dziesma",
      "other": "{n} dziesmas"
    },
    "n_sets": {
      "zero": "{n} setu",
      "one": "{n} sets",
      "other": "{n} seti"
    },
    "status": "{tracks}: {sets}",
    "status_last": "Nolasīts:",
    "scan": "Nolasīt dziesmu sarakstus",
    "scan_title": "Nolasīt visu setu dziesmu sarakstus (bezsaistē: nodaļas, apraksti, CUE faili)",
    "rescan": "Nolasīt visu vēlreiz",
    "rescan_title": "Vēlreiz nolasīt visu setu treku sarakstus",
    "scan_new": "Nolasīt jaunos",
    "scan_new_title": "Nolasīt tikai jaunos vai kopš pēdējās reizes mainītos setus",
    "running": "Nolasa dziesmu sarakstus … {done} / {total}",
    "engine_like": "Vienkārša meklēšana: šim SQLite nav pilnteksta indeksa",
    "top_title": "Biežāk atskaņotās dziesmas",
    "top_sub": "visvairāk setos",
    "top_sets": {
      "zero": "{n} setos",
      "one": "{n} setā",
      "other": "{n} setos"
    },
    "top_find": "Rādīt setus ar šo dziesmu",
    "top_empty": "Neviena dziesma vēl nav vairāk nekā vienā setā.",
    "results": {
      "zero": "{n} setu ar “{q}”",
      "one": "{n} sets ar “{q}”",
      "other": "{n} seti ar “{q}”"
    },
    "truncated": "pirmie {n} – precizējiet meklēšanu",
    "more_hits": {
      "zero": "+ vēl {n} atbilstību",
      "one": "+ vēl {n} atbilstība",
      "other": "+ vēl {n} atbilstības"
    },
    "no_results_title": "Neviens sets neatskaņo “{q}”",
    "no_results_text": "Mēģiniet daļu no izpildītāja vai nosaukuma. Atrod tikai setus ar dziesmu sarakstu (nodaļas, apraksts, CUE fails).",
    "empty_title": "Vēl nav dziesmu sarakstu",
    "empty_text": "HCLoader nolasa dziesmu sarakstus no jūsu setu nodaļām, aprakstiem un CUE failiem – bezsaistē, nejautājot YouTube.",
    "empty_none_title": "Nevienam jūsu setam nav dziesmu saraksta",
    "empty_none_text": "Dziesmu saraksti rodas no nodaļām, aprakstiem ar laika zīmēm un CUE failiem. Setos bez tiem meklēt nevar.",
    "library_empty": "Vispirms lejupielādējiet dažus setus – to dziesmu saraksti parādīsies šeit.",
    "jump": "Atskaņot no {time}",
    "jump_external": "Atvērts noklusējuma atskaņotājā – tur pārejiet uz {time}",
    "no_time": "Dziesmu sarakstā nav laika zīmes",
    "tracklist": "Dziesmu saraksts",
    "tracklist_title": "Rādīt visu šī seta dziesmu sarakstu",
    "panel_source": "Avots: {source}",
    "source_chapters": "nodaļas",
    "source_description": "apraksts",
    "source_id3": "ID3 nodaļas",
    "source_cue": "CUE fails",
    "source_none": "nav",
    "panel_empty": "Šim setam nav dziesmu saraksta",
    "panel_empty_hint": "Netika atrastas ne nodaļas, ne apraksts ar dziesmu sarakstu, ne CUE fails.",
    "close": "Aizvērt",
    "id_track": "Neizdota vai neatpazīta dziesma (ID)",
    "play_set": "Atskaņot setu no sākuma",
    "toast_done": "Dziesmu saraksti nolasīti: {sets}, {tracks}",
    "toast_cancelled": "Dziesmu sarakstu nolasīšana atcelta",
    "source_recognised": "atpazīts"
  },
  "pl": {
    "title": "Eksportēt atskaņošanas sarakstu",
    "export": "Eksportēt",
    "overwrite": "Pārrakstīt",
    "exists": "Šajā mapē jau ir saraksts ar šādu nosaukumu. “Pārrakstīt” to aizstās.",
    "nothing": "Nav ko eksportēt – šeit nav lejupielādētu setu.",
    "missing": "Trūkst failu: {n} – tie tiek izlaisti",
    "name": "Faila nosaukums",
    "folder": "Mape",
    "browse": "Pārlūkot …",
    "paths": "Ceļi sarakstā",
    "relative": "Relatīvi",
    "absolute": "Absolūti",
    "relative_help": "Relatīvi pret sarakstu – darbojas arī pēc visas mūzikas mapes pārvietošanas. Faili citā diskā tiek ierakstīti ar pilnu ceļu.",
    "absolute_help": "Pilni ceļi – sarakstu var glabāt jebkur, bet tas vairs nedarbosies, ja mūzika tiks pārvietota.",
    "sync": "Atjaunināt pēc lejupielādēm",
    "sync_help": "Pēc katras lejupielādes tiek automātiski pārrakstīts.",
    "sync_off": "Iegaumēts – darbosies, kad ieslēgts “Atjaunināt saglabātos sarakstus pēc lejupielādēm” (Iestatījumi › Glabātuve).",
    "done": "Saraksts saglabāts ({sets}): {path}",
    "skipped": "izlaisti trūkstošie: {n}",
    "fallback": "citā diskā ar pilnu ceļu: {n}",
    "synced": "Atjaunināti saraksti: {n}",
    "sync_failed": "Neatjaunināti saraksti: {n} (skatīt žurnālu)"
  },
  "djs": {
    "nav": "DJ",
    "open_title": "DJ lapas: visi tavas bibliotēkas mākslinieki ar aizstājvārdiem un b2b setiem",
    "title": "DJ",
    "sub": "Mākslinieki tavā bibliotēkā",
    "back_library": "Atpakaļ uz bibliotēku",
    "back": "Visi DJ",
    "add": "Pievienot DJ / projektu",
    "search": "Meklēt DJ vai aizstājvārdus",
    "sort": "Kārtot",
    "sort_sets": "Seti",
    "sort_recent": "Jaunākie",
    "sort_name": "Vārds",
    "hidden_chip": "Paslēpti: {n}",
    "n_festivals": "Festivāli: {n}",
    "n_b2b": "b2b: {n}",
    "aka": "arī {names}",
    "unhide": "Atkal rādīt sarakstā",
    "none_title": "DJ nav atrasts",
    "none_text": "Izmēģini citu vārdu vai aizstājvārdu.",
    "empty_title": "DJ vēl nav",
    "empty_text": "DJ tiek atpazīti bezsaistē pēc lejupielādēto setu nosaukumiem, festivālu kontrolsarakstiem un mākslinieku kanāliem.",
    "b2b_title": "Spēlēts kopā (b2b) – sets tiek ieskaitīts katram māksliniekam",
    "b2b_with": "b2b ar {names}",
    "aliases": "Aizstājvārdi",
    "no_aliases": "Nav aizstājvārdu",
    "split_title": "Atdalīt “{alias}” – skaitīt kā atsevišķu DJ",
    "play_all": "Atskaņot visu",
    "export": "Eksportēt M3U",
    "export_title": "Eksportēt sarakstu: {name}",
    "watch": "Pievienot vērojamajiem",
    "discover": "Meklēt meklēšanā",
    "stat_sets": "Seti",
    "stat_hours": "Stundas",
    "stat_festivals": "Festivāli",
    "stat_years": "Gadi",
    "stat_b2b": "b2b",
    "other_sets": "Citi seti · {year}",
    "tracks": "Visbiežāk spēlētie setos",
    "track_sets": "{n}×",
    "tracks_none": "Šiem setiem vēl nav dziesmu sarakstu – “Bibliotēka › Dziesmas” tos nolasa bezsaistē.",
    "play_all_external": "“Atskaņot visu” darbojas tikai ar iebūvēto atskaņotāju (Iestatījumi › Atskaņošana).",
    "watch_exists": "Jau vērojamajos: {name}",
    "watch_title": "Vērot {name}",
    "watch_ok": "Pievienot vērojamajiem",
    "watch_channel": "Jauni seti no {name} kanāla parādīsies ienākošajos:",
    "watch_search": "Savs kanāls nav zināms – vērošana regulāri meklēs YouTube:",
    "watch_note": "Nekas netiek lejupielādēts automātiski. Avotu vērojamajos var mainīt vai noņemt jebkurā laikā.",
    "watch_added": "Pievienots vērojamajiem: {name}",
    "split_q_title": "Atdalīt aizstājvārdu",
    "split_q": "Skaitīt setus ar “{alias}” kā atsevišķu DJ, nevis {name}?",
    "split_ok": "Atdalīt",
    "split_done": "“{alias}” atkal ir atsevišķs DJ",
    "edit": "Rediģēt vārdu un aizstājvārdus",
    "edit_title": "Rediģēt: {name}",
    "add_title": "Pievienot DJ vai projektu",
    "f_name": "Vārds",
    "f_aliases": "Aizstājvārdi",
    "f_aliases_help": "Citas rakstības un īsie vārdi (piem., “HH”). Seti ar aizstājvārdu tiek ieskaitīti šim DJ.",
    "f_act_help": "Neobligāti. Duets ar “&” nosaukumā (piem., “D-Block & S-te-Fan”) tad tiek skaitīts kā viens projekts, nevis b2b.",
    "f_alias_add": "+ aizstājvārds",
    "f_channel": "Savs kanāls (neobligāti)",
    "f_channel_help": "YouTube vai SoundCloud kanāla URL – izmanto “Pievienot vērojamajiem”.",
    "saved": "Saglabāts",
    "merge": "Apvienot ar citu DJ …",
    "merge_title": "Apvienot: {name}",
    "merge_text": "Visi {name} seti un rakstības tiks ieskaitīti izvēlētajam DJ. Vēlāk to var atkal atdalīt.",
    "merge_into": "Apvienot ar",
    "merge_ok": "Apvienot",
    "merge_none": "Nav cita DJ, ar ko apvienot.",
    "merged": "{name}: apvienots",
    "hide": "Nav DJ – paslēpt",
    "hidden_done": "Paslēpts DJ sarakstā",
    "unhidden_done": "Atkal DJ sarakstā",
    "sub_n": {
      "zero": "{n} DJ",
      "one": "{n} DJ",
      "other": "{n} DJ"
    }
  },
  "stats": {
    "title": "Statistika",
    "sub": "Jūsu bibliotēka skaitļos – bezsaistē, no datubāzes",
    "range": "Periods",
    "p_all": "Viss laiks",
    "p_12m": "12 mēneši",
    "p_30d": "30 dienas",
    "p_year": "Šis gads",
    "p_custom": "Pielāgots",
    "from": "No",
    "to": "Līdz",
    "n_sets": {
      "zero": "{n} setu",
      "one": "{n} sets",
      "other": "{n} seti"
    },
    "sets_word": {
      "zero": "setu",
      "one": "sets",
      "other": "seti"
    },
    "k_sets": "Seti",
    "k_hours": "Ilgums",
    "k_size": "Diskā",
    "k_avg": "Vidējais sets",
    "of_library": "no {n} bibliotēkā",
    "since": "kopš {d}",
    "days_nonstop": "{n} dienas bez pārtraukuma",
    "last_dl": "pēdējā lejupielāde {d}",
    "avg_size": "{s} uz setu",
    "sizes_missing": {
      "zero": "{n} failu vēl nav izmērīts",
      "one": "{n} fails vēl nav izmērīts",
      "other": "{n} faili vēl nav izmērīti"
    },
    "measuring": "Mēra failu izmērus … {done} / {total}",
    "h_months": "Lejupielādes pa mēnešiem",
    "h_years_dl": "Lejupielādes pa gadiem",
    "best_month": "Labākais: {m} ({n})",
    "h_genres": "Pēc žanra",
    "h_sources": "Avoti",
    "h_festivals": "Populārākie festivāli",
    "editions": {
      "zero": "{n} izdevumu",
      "one": "{n} izdevums",
      "other": "{n} izdevumi"
    },
    "festivals_other": "+ {n} seti no vēl {f} festivāliem",
    "no_festivals": "Šajā periodā nav festivālu setu – tos piešķir Iestatījumi › Festivāli un sērijas.",
    "h_djs": "Populārākie DJ",
    "open_dj": "Atvērt DJ {name} lapu",
    "no_djs": "Šajā periodā DJ nav atpazīti.",
    "h_years": "Pēc seta gada",
    "year_unknown": "{n} bez zināma gada",
    "h_tracks": "Visvairāk spēlētie skaņdarbi",
    "no_tracks": "Neviens skaņdarbs vēl nav divos setos – skaņdarbu saraksti nāk no nodaļām un aprakstiem (Bibliotēka › Skaņdarbi).",
    "h_watchlist": "Novērošanas saraksta aktivitāte",
    "w_checks": "Pārbaudes",
    "w_scheduled": "no tām ieplānotas",
    "w_found": "Atrasti",
    "w_inbox": "Iesūtnē",
    "w_library": "Bibliotēkā",
    "w_source": "Avots",
    "w_found_n": "atrasti: {n}",
    "w_checks_n": "pārbaudes: {n}",
    "w_last": "pēdējā pārbaude {t}",
    "w_none_range": "Šajā periodā neviens avots neko neatrada.",
    "w_no_sources": "Novērošanas sarakstā vēl nav avotu.",
    "none": "Šajā periodā nekā nav.",
    "range_empty": "Šajā periodā nekas netika lejupielādēts – izvēlieties garāku.",
    "error": "Statistika nav pieejama",
    "empty_title": "Vēl nav setu",
    "empty_text": "Tiklīdz bibliotēkā būs pirmie seti, šeit redzēsiet, ko krājat – žanrus, festivālus, DJ, stundas.",
    "empty_go": "Atklāt setus"
  },
  "reupload": {
    "tag": "Atkārtota augšupielāde?",
    "tag_title": "Iespējams, “{title}” atkārtota augšupielāde ({p}, {score} % atbilstība) – noklikšķiniet, lai izlemtu",
    "linked": "Tas pats mikss",
    "linked_title": "Saistīts kā tas pats mikss, kas “{title}” ({p})",
    "chip": "Atkārtotas augšupielādes ({n})",
    "chip_title": "Rādīt tikai setus, kas atzīmēti kā iespējama atkārtota augšupielāde",
    "menu_head": "Iespējama “{title}” atkārtota augšupielāde · {score} %",
    "menu_head_linked": "Tas pats mikss, kas “{title}”",
    "keep": "Paturēt abus",
    "link": "Saistīt kā to pašu miksu",
    "undo": "Atsaukt lēmumu",
    "show_original": "Rādīt oriģinālu",
    "delete_new": "Dzēst šo jaunāko failu",
    "toast_keep": "Abi paturēti – atzīme noņemta",
    "toast_link": "Saistīts kā tas pats mikss",
    "toast_open": "Lēmums atsaukts",
    "toast_found": "Iespējama atkārtota augšupielāde: “{title}” atbilst “{of}” – skatiet bibliotēku",
    "dl_notice": "Nesenās lejupielādes, kas, iespējams, ir jau esošu setu atkārtotas augšupielādes ({n}):",
    "review": "Pārskatīt bibliotēkā",
    "adopt": "Oriģināls trūkst – paturēt šo kopiju",
    "toast_adopt": "Šī kopija tagad aizstāj trūkstošo oriģinālu",
    "original_missing_head": "Oriģinālais fails trūkst – šī kopija ir pēdējā, un to šeit nevar dzēst",
    "original_unknown_head": "Mērķa mape nav pieejama – oriģinālu nevar pārbaudīt"
  },
  "catchup": {
    "cancel": "Apturēt fona atjaunināšanu",
    "tip": "Vecākie bibliotēkas ieraksti tiek apstrādāti bezsaistē fonā. Apturēta, tā turpinās nākamajā palaišanā.",
    "step": {
      "festivals": "Piešķir festivālus",
      "tracklists": "Nolasa celiņu sarakstus",
      "analysis": "Analizē skaļumu",
      "fingerprints": "Pirkstu nospiedumi",
      "tempo": "Mēra BPM un tonalitāti"
    }
  },
  "care": {
    "nav": "Imports un pārbaude",
    "open_title": "Importēt esošu kolekciju, pārbaudīt un salabot bibliotēku",
    "title": "Imports un pārbaude",
    "sub": "Bezsaistē – jūsu faili paliek savā vietā",
    "back": "Atpakaļ uz bibliotēku",
    "tab_import": "Imports",
    "tab_check": "Pārbaudīt bibliotēku",
    "import_h": "Importēt esošu kolekciju",
    "import_lead": "HCLoader nolasa mapi ar jau esošiem miksiem, sasaista tos ar jūsu bibliotēku un atceras, lai tos nekad vairs nelejupielādētu.",
    "folder": "Mape",
    "folder_ph": "piem., D:\\Mūzika\\Veci miksi",
    "opt_fp": "Salīdzināt failus bez id pēc skaņas",
    "opt_fp_help": "Atrod to pašu setu ar citu nosaukumu. Lēnāk: dažas sekundes uz failu.",
    "opt_fp_off": "Vajag ffmpeg – nav pieejams, faili tiek salīdzināti tikai pēc tagiem un nosaukumiem.",
    "opt_move": "Pārvietot failus uz mūzikas mapi",
    "opt_move_help": "Izslēgts: faili paliek vietā un tiek tikai sasaistīti. Ieslēgts: pārvietoti un pārdēvēti kā lejupielādes.",
    "scan": "Nolasīt mapi",
    "safe_note": "Nekas netiek sūtīts tīklā. Faili netiek mainīti.",
    "resume_text": "{path} nolasīšana tika apturēta pēc {n} no {total} failiem.",
    "resume": "Turpināt",
    "discard": "Atmest",
    "pause": "Apturēt",
    "listing": "Meklē audio failus …",
    "scanning": "Nolasa {done} no {total} failiem …",
    "scan_hint": "Varat apturēt jebkurā brīdī – nolasīšana turpināsies no vietas, kur apstājās.",
    "paused": "Nolasīšana apturēta – turpināsies nākamreiz",
    "last": "Pēdējais imports {when}: pievienoti {added}, atkārtoti sasaistīti {relinked}",
    "preview_h": "Priekšskatījums",
    "filter": "Rādīt",
    "search": "Filtrēt failus …",
    "select_all": "Atlasīt visus redzamos",
    "select_none": "Neatlasīt nevienu",
    "truncated": "Rāda pirmos {n} no {total} failiem.",
    "col_include": "Pievienot",
    "col_file": "Fails",
    "col_cat": "Rezultāts",
    "col_why": "Kāpēc",
    "col_dur": "Ilgums",
    "col_size": "Izmērs",
    "include": "Pievienot {name}",
    "cat": {
      "all": "Visi",
      "new": "Jauni",
      "match": "Atbilst bibliotēkai",
      "duplicate": "Dublikāts",
      "unknown": "Nezināmi"
    },
    "conf": {
      "strong": "droši",
      "medium": "iespējams"
    },
    "via": {
      "tag": "Atrasts pēc id tagos",
      "filename": "Atrasts pēc id faila nosaukumā",
      "url": "Atrasts pēc saites komentārā",
      "title": "Atrasts pēc nosaukuma, izpildītāja un ilguma",
      "fingerprint": "Atrasts pēc audio pirkstu nospieduma",
      "none": "Nav atbilstības",
      "local": "Lokāls fails (bez platformas)",
      "filename_weak": "Tikai iespējams id faila nosaukumā (nav apstiprināts)"
    },
    "reason": {
      "new": "Vēl nav bibliotēkā – tiks pievienots",
      "in_queue": "Gaida lejupielāžu rindā – tā vietā tiks pievienots",
      "was_removed": "Jūs iepriekš noņēmāt šo setu – pievienot vēlreiz?",
      "downloading": "Pašlaik tiek lejupielādēts",
      "same_file": "Jau bibliotēkā: {title}",
      "in_library": "Jau bibliotēkā ar savu failu: {title}",
      "file_missing": "Bibliotēkas fails trūkst – sasaistīt šo: {title}",
      "same_id_in_folder": "Tas pats sets kā {path}",
      "same_audio_in_folder": "Tā pati skaņa kā {path}",
      "no_id": "Nav id un atbilstības – nevar pievienot",
      "unreadable": "Nav nolasāms audio fails",
      "local": "Nav platformas id – tiks pievienots kā lokāls fails",
      "local_match": "Tā pati skaņa kā lokālajam failam {title} – tiks pievienots un sasaistīts ar to",
      "weak_id": "Nosaukums izskatās pēc YouTube id, bet nekas to neapstiprina – atzīmējiet, lai tomēr pievienotu (bez arhīva rindas)"
    },
    "empty_h": "Te nekā nav",
    "empty_filter": "Neviens fails neatbilst šim filtram.",
    "empty_text": "Šajā mapē netika atrasts neviens audio fails.",
    "chosen": {
      "zero": "Izvēlēti {n} faili",
      "one": "Izvēlēts {n} fails",
      "other": "Izvēlēti {n} faili"
    },
    "commit": {
      "zero": "Pievienot {n} failus",
      "one": "Pievienot {n} failu",
      "other": "Pievienot {n} failus"
    },
    "commit_title": "Pievienot bibliotēkai",
    "commit_text": {
      "zero": "{n} faili tiek pievienoti bibliotēkai un lejupielāžu arhīvam. Faili netiek mainīti.",
      "one": "{n} fails tiek pievienots bibliotēkai un lejupielāžu arhīvam. Fails netiek mainīts.",
      "other": "{n} faili tiek pievienoti bibliotēkai un lejupielāžu arhīvam. Faili netiek mainīti."
    },
    "commit_text_move": {
      "zero": "{n} faili tiek pievienoti bibliotēkai un pārvietoti uz mūzikas mapi.",
      "one": "{n} fails tiek pievienots bibliotēkai un pārvietots uz mūzikas mapi.",
      "other": "{n} faili tiek pievienoti bibliotēkai un pārvietoti uz mūzikas mapi."
    },
    "committing": "Pievieno {done} no {total} …",
    "committed": {
      "zero": "{n} seti tagad ir bibliotēkā (neizdevās: {failed})",
      "one": "{n} sets tagad ir bibliotēkā (neizdevās: {failed})",
      "other": "{n} seti tagad ir bibliotēkā (neizdevās: {failed})"
    },
    "more": "Rādīt vēl {n}",
    "check_h": "Pārbaudīt bibliotēku",
    "check_lead": "Meklē trūkstošus failus, mūzikas mapes failus, kas nav bibliotēkā, bojātus tagus un robus lejupielāžu arhīvā.",
    "opt_tags": "Pārbaudīt arī tagus (nolasa katru failu)",
    "check": "Pārbaudīt bibliotēku",
    "check_again": "Pārbaudīt vēlreiz",
    "check_safe": "Bezsaistē. Neviens fails nekad netiek dzēsts.",
    "checked": "Pārbaudīts {when}",
    "check_files": "Pārskata mūzikas mapi …",
    "check_progress": "Pārbauda {done} no {total} ierakstiem …",
    "repairing": "Labo {done} no {total} …",
    "found": {
      "zero": "{n} lietas, ko apskatīt",
      "one": "{n} lieta, ko apskatīt",
      "other": "{n} lietas, ko apskatīt"
    },
    "all_good": "Viss ir kārtībā.",
    "root_down": "Mūzikas mape {path} nav pieejama – tajā esošie faili netika pārbaudīti.",
    "fix_safe": {
      "zero": "Labot visas {n} drošās",
      "one": "Labot {n} drošo",
      "other": "Labot visas {n} drošās"
    },
    "fix_safe_title": "Labot drošās",
    "fix_safe_text": {
      "zero": "Tiek veikti {n} labojumi: sasaistīt atrastos failus, pārrakstīt tagus un pievienot arhīva rindas. Nekas netiek dzēsts.",
      "one": "Tiek veikts {n} labojums: sasaistīt atrasto failu, pārrakstīt tagus vai pievienot arhīva rindu. Nekas netiek dzēsts.",
      "other": "Tiek veikti {n} labojumi: sasaistīt atrastos failus, pārrakstīt tagus un pievienot arhīva rindas. Nekas netiek dzēsts."
    },
    "repaired": {
      "zero": "Salabotas {n} problēmas (neizdevās: {failed})",
      "one": "Salabota {n} problēma (neizdevās: {failed})",
      "other": "Salabotas {n} problēmas (neizdevās: {failed})"
    },
    "import_all": {
      "zero": "Importēt {n} failus …",
      "one": "Importēt {n} failu …",
      "other": "Importēt {n} failus …"
    },
    "capped": "Rāda {n} no {total}.",
    "found_at": "Atrasts: {path}",
    "archive_status": "Arhīvā, bet ieraksta statuss ir “{status}” – tas tiktu izlaists kā jau lejupielādēts",
    "archive_no_row": "Arhīvā, bet ne datubāzē",
    "kind": {
      "missing": "Trūkstošie faili",
      "orphans": "Faili ārpus bibliotēkas",
      "tags": "Tagu problēmas",
      "archive_only": "Arhīva rindas bez ieraksta",
      "archive_missing": "Ieraksti bez arhīva rindas"
    },
    "kind_help": {
      "missing": "Ieraksts norāda uz failu, kura vairs nav",
      "orphans": "Skaņa mūzikas mapē, ko nezina neviens ieraksts",
      "tags": "Tagi nav nolasāmi vai bez nosaukuma/id",
      "archive_only": "Šie nekad netiktu lejupielādēti",
      "archive_missing": "Šos varētu lejupielādēt vēlreiz"
    },
    "problem": {
      "unreadable": "nav nolasāms",
      "no_tags": "nav tagu",
      "no_title": "nav nosaukuma",
      "no_id": "trūkst id taga",
      "wrong_id": "tagos cits id"
    },
    "act": {
      "relink": "Sasaistīt atrasto failu",
      "forget": "Noņemt ierakstu",
      "retag": "Pārrakstīt tagus",
      "archive_add": "Pievienot arhīva rindu",
      "archive_remove": "Noņemt arhīva rindu",
      "import": "Importēt …"
    },
    "confirm": {
      "forget_title": "Noņemt ierakstu?",
      "forget": "Ieraksts tiek izņemts no bibliotēkas (neviens fails netiek dzēsts). Tas paliek arhīvā, tāpēc netiks lejupielādēts vēlreiz.",
      "archive_remove_title": "Noņemt arhīva rindu?",
      "archive_remove": "Bez šīs rindas setu var lejupielādēt vēlreiz.",
      "retag_title": "Pārmarķēt failu no citurienes?",
      "retag_intro": "“{title}” nav HCLoader id taga, tāpēc tas, visticamāk, nav no HCLoader. Pārmarķēšana mainīs šo failu:",
      "retag_tags": "Nosaukums, izpildītājs, albuma izpildītājs, albums, žanrs, datums, saite un id tiek pārrakstīti ar bibliotēkas vērtībām",
      "retag_cover": "Iegultais vāks, nodaļu atzīmes un .cue fails tiek aizstāti",
      "retag_move": "Fails tiek pārdēvēts un pārvietots uz vietu, ko nosaka jūsu mapju veidne",
      "retag_keep": "Citi tagi (BPM, tonalitāte, vērtējums, ReplayGain, dziesmas vārdi) paliek. Nekas netiek dzēsts.",
      "retag_ok": "Pārmarķēt šo failu"
    },
    "foreign": "nav no HCLoader – pārmarķēt pa vienam",
    "fix_safe_rename": "Pārmarķē tikai failus ar HCLoader id tagu; tos var pārdēvēt vai pārvietot atbilstoši mapju veidnei."
  },
  "smart": {
    "title": "Viedie atskaņošanas saraksti",
    "sub": "Noteikumi sarakstu vietā – tie atjaunojas paši",
    "sub_n": {
      "zero": "{n} viedo sarakstu",
      "one": "{n} viedais saraksts",
      "other": "{n} viedie saraksti"
    },
    "new": "Jauns viedais saraksts",
    "nav": "Saraksti",
    "open_title": "Viedie saraksti un sinhronizācija ar tālruni vai USB disku",
    "empty_title": "Vēl nav viedo sarakstu",
    "empty_text": "Apvienojiet žanru, BPM, tonalitāti, DJ, festivālu vai noklausīšanās statusu – saraksts pats paliek aktuāls.",
    "no_rules": "Visi miksi",
    "no_rules_help": "Bez noteikumiem saraksts satur visu bibliotēku.",
    "or": "vai",
    "max_n": "maks. {n}",
    "sort": {
      "newest": "Jaunākie vispirms",
      "oldest": "Vecākie vispirms",
      "title": "Nosaukums",
      "bpm": "BPM augoši",
      "bpm_desc": "BPM dilstoši",
      "duration": "Garākie vispirms",
      "played": "Nesen klausītie",
      "upload": "Augšupielādes datums"
    },
    "field": {
      "genre": "Žanrs",
      "series": "Festivāls/sērija",
      "dj": "DJ",
      "year": "Gads",
      "uploaded": "Augšupielādēts",
      "duration": "Garums",
      "bpm": "BPM",
      "key": "Tonalitāte",
      "platform": "Platforma",
      "played": "Klausīts",
      "added": "Pievienots",
      "title": "Nosaukums"
    },
    "op": {
      "in": "ir",
      "not_in": "nav",
      "between": "starp",
      "within": "pēdējo",
      "not_within": "ne pēdējo",
      "is": "jā",
      "is_not": "nē",
      "contains": "satur",
      "not_contains": "nesatur",
      "compatible": "harmoniski der kopā ar"
    },
    "days": {
      "zero": "{n} dienu laikā",
      "one": "{n} dienas laikā",
      "other": "{n} dienu laikā"
    },
    "days_label": "Dienu skaits",
    "days_unit": "dienas",
    "from": "no",
    "to": "līdz",
    "dj_hint": "DJ vārdi, atdalīti ar komatiem",
    "field_label": "Lauks",
    "op_label": "Nosacījums",
    "remove_rule": "Noņemt noteikumu",
    "name": "Nosaukums",
    "match": "Miksiem jāatbilst",
    "match_all": "visiem noteikumiem",
    "match_any": "vienam noteikumam",
    "add_rule": "Pievienot noteikumu",
    "sort_label": "Secība",
    "max": "Ierobežojums",
    "max_none": "bez ierobežojuma",
    "edit_title": "Rediģēt “{name}”",
    "new_title": "Jauns viedais saraksts",
    "saved": "“{name}” saglabāts",
    "delete": "Dzēst viedo sarakstu",
    "delete_title": "Dzēst viedo sarakstu?",
    "delete_text": "“{name}” tiks noņemts. Paši miksi paliek bibliotēkā.",
    "deleted": "“{name}” dzēsts",
    "export_title": "Eksportēt “{name}” kā M3U"
  },
  "sync": {
    "title": "Sinhronizēt ar tālruni vai USB disku",
    "button": "Sinhronizēt",
    "button_long": "Sinhronizēt ar ierīci",
    "from_library_title": "Kopēt pašreizējo skatu (vai sarakstus) uz tālruni vai USB disku",
    "src_view": "Pašreizējais bibliotēkas skats",
    "n_files": {
      "zero": "{n} failu",
      "one": "{n} fails",
      "other": "{n} faili"
    },
    "group_preset": "No bibliotēkas",
    "group_smart": "Viedie saraksti",
    "group_saved": "Saraksti",
    "group_genre": "Žanri",
    "target": "Mērķa mape vai disks",
    "target_hint": "piem., E:\\Muzika",
    "sources": "Ko kopēt",
    "limit": "Izmēra ierobežojums",
    "limit_none": "bez ierobežojuma",
    "strategy": "Ja viss neietilpst, dot priekšroku",
    "strategy_newest": "Jaunākie",
    "strategy_newest_title": "Pēdējie lejupielādētie miksi vispirms",
    "strategy_random": "Nejauši",
    "strategy_random_title": "Nejauša izlase, kas nemainās, kamēr nemainās avoti",
    "strategy_played": "Nesen klausītie",
    "strategy_played_title": "Pēdējie klausītie miksi vispirms (HCLoader nav vērtējumu)",
    "remove": "Noņemt neatlasītos failus",
    "remove_help": "Tikai failus, ko HCLoader tur nokopēja pats (saraksts mērķī). Citi jūsu faili paliek neskarti. Vispirms jautā.",
    "m3u": "Rakstīt M3U sarakstu",
    "m3u_help": "Saraksts ar relatīviem ceļiem blakus failiem mērķī.",
    "will_copy": "Kopējami",
    "already": "Jau ir",
    "will_delete": "Noņemami",
    "left_out": "Izlaisti (ierobežojums)",
    "free": "{size} brīvs",
    "limit_is": "ierobežojums {size}",
    "too_large": "{n} faili ir lielāki par 4 GB un neietilpst FAT32.",
    "kept": "{n} mērķī mainīti faili tiek saglabāti.",
    "need_target": "Izvēlieties mērķa mapi vai disku.",
    "need_source": "Izvēlieties vismaz vienu sarakstu vai žanru.",
    "close": "Aizvērt",
    "start": "Sinhronizēt",
    "start_delete": "Sinhronizēt un noņemt {n}",
    "confirm_delete": "{n} faili ({size}), ko HCLoader iepriekš nokopēja, tiks noņemti no mērķa. Noklikšķiniet vēlreiz, lai apstiprinātu.",
    "nothing": "Viss jau ir aktuāls.",
    "running": "Nokopēti {done} / {total} · {size} no {all}",
    "stop": "Atcelt",
    "done_errors": "Sinhronizācija pabeigta ar {failed} kļūdām – skatiet žurnālu.",
    "toast_done": "Sinhronizācija pabeigta: nokopēti {copied}, jau bija {skipped}, noņemti {deleted}",
    "toast_cancelled": "Sinhronizācija atcelta: nokopēti {copied}, jau bija {skipped}, noņemti {deleted}",
    "space_note": "Vieta, ko atbrīvo failu noņemšana, netiek ieskaitīta – pēc tam sinhronizējiet vēlreiz, lai to aizpildītu.",
    "checking": "Pārbauda mērķi …"
  },
  "dj": {
    "title": "Eksports DJ programmām",
    "button": "DJ eksports",
    "button_title": "Eksportēt uz rekordbox vai Serato, kā M3U8 vai CSV",
    "library": "Visa bibliotēka",
    "format": "Formāts",
    "fmt_rekordbox": "rekordbox",
    "fmt_serato": "Serato",
    "fmt_m3u8": "M3U8",
    "fmt_csv": "CSV",
    "fmt_rekordbox_help": "Viens XML fails ar visiem celiņiem un atskaņošanas sarakstiem, BPM, tonalitāti un cue punktiem no celiņu sarakstiem. To importējat rekordbox – jūsu rekordbox bibliotēka paliek neskarta.",
    "fmt_serato_help": "Viens crate katram atskaņošanas sarakstam sadaļā “HCLoader”. Izvēlieties mapi Subcrates mapē _Serato_ – pati Serato datubāze nekad netiek mainīta.",
    "fmt_m3u8_help": "Viens atskaņošanas saraksta fails katram avotam – darbojas gandrīz ar visiem atskaņotājiem un DJ programmām.",
    "fmt_csv_help": "Viena tabula ar visiem celiņiem, BPM, tonalitāti un ceļiem – izklājlapām.",
    "sources": "Ko eksportēt",
    "group_preset": "Pašreizējā izvēle",
    "group_library": "Bibliotēka",
    "group_smart": "Viedie atskaņošanas saraksti",
    "group_saved": "Saglabātie atskaņošanas saraksti",
    "group_genre": "Žanri",
    "group_festival": "Festivāli un sērijas",
    "folder": "Mape",
    "file_name": "Faila nosaukums",
    "name_ph": "Noklusējuma nosaukums",
    "memory_cues": "Memory cue no celiņu sarakstiem",
    "memory_cues_help": "Katrs celiņa sākums ar laiku kļūst par memory cue.",
    "hot_cues": "Pirmie astoņi arī kā hot cue A–H",
    "beat_grid": "Sitienu režģis no BPM",
    "beat_grid_help": "Sākas no 0:00 – noderīgi tikai setiem ar vienmērīgu tempu. Izslēgts: rekordbox režģi analizē pats.",
    "delimiter": "Atdalītājs",
    "delim_comma": "Komats",
    "delim_semicolon": "Semikols (Excel)",
    "serato_note": "Serato glabā crate katram diskam atsevišķi: seti citā diskā nekā šī mape tiek izlaisti. Lai redzētu jaunos crate, restartējiet Serato.",
    "need_source": "Izvēlieties vismaz vienu avotu.",
    "checking": "Pārbauda …",
    "sum_tracks": {
      "zero": "{n} celiņu",
      "one": "{n} celiņš",
      "other": "{n} celiņi"
    },
    "sum_playlists": {
      "zero": "{n} atskaņošanas sarakstu",
      "one": "{n} atskaņošanas saraksts",
      "other": "{n} atskaņošanas saraksti"
    },
    "sum_cues": "ar cue punktiem: {n}",
    "sum_bpm": "ar BPM: {n}",
    "sum_key": "ar tonalitāti: {n}",
    "missing": "trūkst faila: {n}",
    "unsupported": "formāts netiek atbalstīts: {n}",
    "other_drive": "citā diskā, izlaists: {n}",
    "files": "Faili: {n}",
    "exists": {
      "zero": "{n} failu jau eksistē un tiks aizstāti:",
      "one": "{n} fails jau eksistē un tiks aizstāts:",
      "other": "{n} faili jau eksistē un tiks aizstāti:"
    },
    "export": "Eksportēt",
    "overwrite": "Aizstāt",
    "close": "Aizvērt",
    "done": "Eksportēts uz {folder}: {tracks}, {playlists}.",
    "howto_rekordbox": "rekordbox: Preferences › Skats › Izkārtojums › ieslēdziet “rekordbox xml”, tad Preferences › Papildu › Datubāze › rekordbox xml › izvēlieties šo failu. Atskaņošanas saraksti parādīsies sadaļā “rekordbox xml”.",
    "howto_serato": "Restartējiet Serato DJ – crate parādīsies sadaļā “HCLoader”.",
    "howto_m3u8": "Atveriet failus savā atskaņotājā vai DJ programmā vai ievelciet tos tur.",
    "howto_csv": "Atveriet failu izklājlapu programmā.",
    "not_serato": "Šī nav Serato Subcrates mape: Serato šos crate redzēs tikai pēc to iekopēšanas _Serato_\\Subcrates."
  },
  "cp": {
    "title": "Komandu palete",
    "placeholder": "Meklēt skatus, iestatījumus, darbības, miksus …",
    "results": "Rezultāti",
    "help": "↑↓ izvēlēties · Enter izpildīt · Esc aizvērt",
    "none": "Nekas nav atrasts.",
    "count": {
      "zero": "{n} rezultātu",
      "one": "{n} rezultāts",
      "other": "{n} rezultāti"
    },
    "g": {
      "recent": "Nesenie",
      "action": "Darbības",
      "view": "Skati",
      "setting": "Iestatījumi",
      "playlist": "Atskaņošanas saraksti",
      "dj": "DJ",
      "festival": "Festivāli",
      "mix": "Miksi",
      "smart": "Viedais atskaņošanas saraksts"
    },
    "a": {
      "queue_start": "Sākt lejupielāžu rindu",
      "queue_pause": "Pauzēt lejupielāžu rindu",
      "watchlist": "Pārbaudīt vērojamos tagad",
      "loudness": "Analizēt skaļumu un viļņu formu",
      "tempo": "Analizēt BPM un tonalitāti",
      "fingerprint": "Atrast atkārtotas augšupielādes (pirkstu nospiedumi)",
      "tracklists": "Nolasīt celiņu sarakstus",
      "festivals": "Piešķirt festivālus",
      "dj_export": "Eksports DJ programmām",
      "sync": "Sinhronizēt ar tālruni vai USB disku",
      "import": "Importēt esošo kolekciju",
      "check": "Pārbaudīt bibliotēku",
      "backup": "Dublēt datubāzi",
      "update": "Meklēt lietotnes atjauninājumu",
      "setup": "Atvērt iestatīšanas vedni",
      "shortcuts": "Īsinājumtaustiņi"
    },
    "k": {
      "queue": "lejupielādes rinda sākt turpināt pauze",
      "watchlist": "vērojamie avoti pārbaudīt jauni seti",
      "analysis": "analīze piegājiens bibliotēka skenēt",
      "dj_export": "rekordbox serato crate xml m3u csv dj eksports",
      "sync": "sinhronizēt tālrunis usb zibatmiņa kopēt ierīce",
      "import": "imports kolekcija mape uzturēšana",
      "backup": "dublējums datubāze",
      "update": "atjauninājums versija",
      "setup": "iestatīšana vednis pirmā palaišana laipni lūdzam",
      "shortcuts": "taustiņi tastatūra īsinājumtaustiņi palīdzība"
    },
    "started": "Sākts: {what}",
    "already_running": "Jau darbojas: {what}",
    "queue_started": "Lejupielāžu rinda sākta",
    "queue_paused": "Lejupielāžu rinda pauzēta",
    "backup_done": "Dublējums saglabāts: {path}",
    "dj_export_hint": "DJ eksports",
    "sc": {
      "palette": "Atvērt komandu paleti (arī teksta laukos)",
      "views": "Pārslēgt skatu (Atklāt … Iestatījumi)",
      "save": "Saglabāt iestatījumus",
      "search": "Pāriet uz meklēšanas lauku (Atklāt)",
      "space": "Atstarpe",
      "play": "Atskaņot vai pauzēt mini atskaņotājā",
      "seek": "Pārlēkt 10 s atpakaļ vai uz priekšu",
      "close": "Aizvērt dialogus un izvēlnes"
    }
  },
  "setup": {
    "title": "Iestatīšanas vednis",
    "step_of": "{n}. solis no {total}",
    "step_language": "Valoda",
    "step_tools": "Rīki",
    "step_folder": "Mūzikas mape",
    "step_pace": "YouTube temps",
    "step_interests": "Intereses",
    "step_watchlist": "Vērojamo ieteikumi",
    "step_analysis": "Analīze",
    "welcome": "Laipni lūdzam HCLoader! Daži jautājumi, un viss būs gatavs. Jebkurā brīdī varat izlaist un visu vēlāk mainīt iestatījumos.",
    "language_note": "Vednis pārslēdzas uzreiz, pārējā lietotne – beigās.",
    "tools_lead": "HCLoader vajag divas palīgprogrammas. Šeit nekas netiek lejupielādēts.",
    "deno_what": "Risina YouTube JavaScript izaicinājumus – nepieciešams YouTube lejupielādēm.",
    "ffmpeg_what": "Konvertē uz MP3 un mēra skaļumu, BPM un tonalitāti.",
    "tool_ok": "atrasts",
    "tool_missing": "trūkst",
    "tools_ok": "Viss gatavs.",
    "fix_portable": "Lejupielādējiet portatīvo ZIP vēlreiz un izpakojiet to virs šīs mapes – tajā ir abas programmas.",
    "fix_installed": "Palaidiet HCLoader instalēšanu vēlreiz (labot) – tā instalē abas programmas.",
    "fix_venv": "PowerShell palaidiet scripts\\fetch_binaries.ps1 un pārbaudiet vēlreiz.",
    "recheck": "Pārbaudīt vēlreiz",
    "folder_lead": "Kur saglabāt jūsu miksus? HCLoader tos tur sakārtos mapēs pēc žanra un izpildītāja.",
    "import": "Man šajā datorā jau ir miksi",
    "import_help": "Pēc vedņa atvērsies imports: tas vienreiz, bezsaistē, nolasīs jūsu mapi un neko nemainīs bez jautāšanas.",
    "pace_lead": "HCLoader saudzē YouTube: viens pieprasījums vienlaikus, pauzes, dienas limiti un ilga pauze pēc bloķēšanas. Varat atļaut nedaudz vairāk:",
    "pace_note": "“Bez apdomas” ir tikai sadaļā Iestatījumi › Ierobežošana – YouTube var bloķēt jūsu IP adresi.",
    "interests_lead": "Ko jūs klausāties? Tas izvēlas tikai vērojamo ieteikumus.",
    "genres": "Žanri",
    "festivals": "Festivāli",
    "watchlist_lead": "Vērojamo avoti tiek pārbaudīti, meklējot jaunus setus. Tagad nekas netiek meklēts – pirmā pārbaude notiks vēlāk saudzīgā tempā.",
    "watchlist_title": "Ieteikumi",
    "watchlist_none": "Nav ieteikumu – iepriekšējā solī izvēlieties žanrus vai festivālus vai vēlāk pievienojiet avotus sadaļā Vērojamie.",
    "watchlist_note": "Jaunie seti nonāk sadaļā Ienākošie; nekas netiek lejupielādēts automātiski.",
    "analysis_lead": "Pēc katras lejupielādes HCLoader var analizēt failu bezsaistē (zema prioritāte, pa vienam failam):",
    "an_loudness": "Skaļums un viļņu forma",
    "an_loudness_help": "Vienmērīgs skaļums atskaņotājā un viļņu forma kā laika josla.",
    "an_tempo": "BPM un tonalitāte",
    "an_tempo_help": "Filtriem, viedajiem atskaņošanas sarakstiem un DJ eksportam.",
    "an_fingerprint": "Audio pirkstu nospiedums",
    "an_fingerprint_help": "Atpazīst jau esošu setu atkārtotas augšupielādes.",
    "analysis_note": "Piegājienus visai bibliotēkai varat palaist vēlāk iestatījumos.",
    "back": "Atpakaļ",
    "next": "Tālāk",
    "finish": "Pabeigt",
    "skip": "Izlaist vedni",
    "skipped": "Vednis izlaists – vienmēr to atradīsiet sadaļā Iestatījumi › Vispārīgi.",
    "done": "Viss gatavs – lai labi skan!",
    "done_sources": {
      "zero": "Viss gatavs – vērojamajiem pievienoti {n} avotu.",
      "one": "Viss gatavs – vērojamajiem pievienots {n} avots.",
      "other": "Viss gatavs – vērojamajiem pievienoti {n} avoti."
    },
    "hint_title": "Jaunums: iestatīšanas vednis",
    "hint_text": "Dažos soļos pārbaudiet rīkus, mapi, YouTube tempu un analīzi.",
    "hint_open": "Atvērt",
    "hint_later": "Ne tagad"
  },
  "rc": {
    "title": "Atpazīt dziesmas",
    "open": "Atpazīt dziesmas",
    "open_title": "Atrast šajā miksā atskaņotās dziesmas – bezsaistē pēc tavām dziesmām, pēc izvēles ar atpazīšanas pakalpojumu",
    "eta_s": "~{n} s",
    "eta_min": "~{n} min",
    "step_index": "Atjaunina tavu dziesmu indeksu … {done} / {total}",
    "step_scan": "Pārlūko miksu … {done} / {total}",
    "step_service": "Vaicā atpazīšanas pakalpojumam … {done} / {total}",
    "queued": "Gaida – notiek cita analīze",
    "starting": "Sāk …",
    "left": "atlicis {time}",
    "pause": "Pauze",
    "service_btn": "Pakalpojums robiem (atlikuši {n})",
    "service_title": "Sūtīt īsus robu fragmentus atpazīšanas pakalpojumam – šim miksam vēl ne vairāk kā {n}",
    "none": "Vēl nav pārlūkots. Indeksā ir {n} tavu dziesmu – aizņems apmēram {time}.",
    "none_empty": "Vēl nav pārlūkots. Tavu dziesmu indekss ir tukšs – vispirms to izveido.",
    "run": "Atpazīt",
    "with_service": "Ar pakalpojumu",
    "with_service_title": "Bezsaistes pārlūkošana, tad atpazīšanas pakalpojums robiem – apmēram {time}",
    "paused": "Apturēts pie {done} no {total} – turpinās no turienes.",
    "resume": "Turpināt",
    "done": "Ieteikumi: {n} · atvērti: {open}",
    "done_none": "Pārlūkots – neviena dziesma nav atpazīta.",
    "written": "ierakstīts",
    "rerun": "Pārlūkot vēlreiz",
    "rerun_title": "Pārlūkot visu miksu vēlreiz – tavas izmaiņas un lēmumi paliek",
    "conf_tracklist": "No esošā dziesmu saraksta – nav audio atbilstības",
    "conf_title": "Ticamība {n} %",
    "artist": "Izpildītājs",
    "artist_at": "Izpildītājs ({time})",
    "title_ph": "Nosaukums",
    "title_at": "Nosaukums ({time})",
    "src_own": "tava dziesma",
    "src_service": "pakalpojums",
    "src_tracklist": "dziesmu saraksts",
    "src_manual": "ar roku",
    "in_tracklist": "Arī esošajā dziesmu sarakstā",
    "edited": "Tevis labots",
    "accept_at": "Pieņemt {time}",
    "reject_at": "Noraidīt {time}",
    "gap": "{time} – nav atpazīts",
    "add": "Pievienot dziesmu",
    "add_at": "Pievienot dziesmu pie {time}",
    "empty_title": "Ieteikumu vēl nav",
    "empty_text": "Sāc pārlūkošanu – pa to laiku vari aizvērt logu, darbs notiek fonā.",
    "nothing_title": "Nekas nav atpazīts",
    "nothing_text": "Šajā miksā netika atrasta neviena tava dziesma. Pievieno dziesmas ar roku vai vaicā atpazīšanas pakalpojumam par robiem.",
    "existing": "Esošais dziesmu saraksts: {n} ({source})",
    "write_all": "Pieņemt visu un ierakstīt ({n})",
    "write": "Ierakstīt dziesmu sarakstu ({n})",
    "write_title": "Ieraksta tikai pieņemtās dziesmas kā CUE failu, ID3 nodaļas (MP3) un kā šī miksa dziesmu sarakstu",
    "discard": "Atmest ieteikumus",
    "discard_q": "Atmest visus ieteikumus?",
    "discard_text": "Šī miksa ieteikumi, tavas izmaiņas un pārlūkošanas stāvoklis tiek aizmirsti. HCLoader ierakstīts CUE fails un nodaļas tiek aizstāti ar iepriekšējiem.",
    "start": "Sākums (m:ss)",
    "end": "Beigas (m:ss)",
    "bad_time": "Ievadi laikus kā m:ss vai h:mm:ss, beigas pēc sākuma.",
    "written_toast": "Dziesmu saraksts ierakstīts ({n}).",
    "paused_toast": "Apturēts – turpinās no turienes, kur apstājās.",
    "write_all_title": "Pieņemt arī visus atvērtos ieteikumus un ierakstīt visu – vispirms tos pārbaudi",
    "replace_q": "Aizstāt esošo dziesmu sarakstu?",
    "replace_text": "Ierakstīšana aizstāj datus, ko nav ierakstījis HCLoader:",
    "replace_cue": "CUE failu blakus miksam",
    "replace_chapters": "ID3 nodaļas MP3 failā: {n}",
    "replace_tracklist": "dziesmu sarakstu ({source}), dziesmas: {n}",
    "replace_undo": "Kopija tiek saglabāta: “Atmest ieteikumus” visu atjauno.",
    "replace_ok": "Aizstāt",
    "restored_toast": "Iepriekšējais CUE fails un nodaļas ir atpakaļ.",
    "running_title": "Pārlūko …",
    "running_text": "Ieteikumi parādīsies šeit, kad pārlūkošana būs pabeigta. Pa to laiku vari aizvērt logu.",
    "index_first": "Vispirms indeksā tiek pievienotas jaunas dziesmas: {n} (~{time})."
  }
});
