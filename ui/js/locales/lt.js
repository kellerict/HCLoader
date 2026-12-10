/* HCLoader UI texts – Lietuvių.
   Guide: docs/TRANSLATING.md. Both arguments must stay strict JSON
   (double quotes, no comments, no trailing commas) – tests parse them with Python.
*/
HC.i18n.register({"code": "lt", "name": "Lietuvių", "dir": "ltr", "intl": "lt-LT"}, {
  "app": {
    "title": "HCLoader",
    "tagline": "SUNKIOSIOS MUZIKOS ARCHYVAS",
    "mock": "DEMONSTRACINIS REŽIMAS"
  },
  "nav": {
    "discover": "Paieška",
    "inbox": "Gauti",
    "watchlist": "Stebimi",
    "downloads": "Atsisiuntimai",
    "library": "Biblioteka",
    "log": "Žurnalas",
    "settings": "Nustatymai",
    "stats": "Statistika"
  },
  "common": {
    "ok": "Gerai",
    "cancel": "Atšaukti",
    "save": "Įrašyti",
    "delete": "Ištrinti",
    "edit": "Redaguoti",
    "remove": "Pašalinti",
    "reset": "Atstatyti",
    "on": "įjungta",
    "off": "išjungta",
    "current": "dabartinė",
    "loading": "įkeliama …",
    "add_chip": "+ pridėti",
    "empty": "„tuščia“",
    "empty_list": "„nėra“",
    "undo": "Atšaukti"
  },
  "fmt": {
    "today": "šiandien",
    "yesterday": "vakar",
    "never": "niekada",
    "no_date": "Data nežinoma",
    "just_now": "ką tik",
    "today_at": "šiandien {t}",
    "tomorrow_at": "rytoj {t}",
    "yesterday_at": "vakar {t}",
    "views": {
      "one": "{v} peržiūra",
      "few": "{v} peržiūros",
      "many": "{v} peržiūrų",
      "other": "{v} peržiūrų"
    }
  },
  "unit": {
    "s": "s",
    "h": "val.",
    "minutes": "min.",
    "mbs": "MB/s",
    "bpm": "BPM",
    "chars": "simbolių",
    "results": "rezultatų",
    "entries": "įrašų",
    "clock": "val.",
    "req_h": "užkl./val.",
    "lufs": "LUFS",
    "db": "dB",
    "pct": "%"
  },
  "range": {
    "ge_sleep": "≥ minimumas",
    "ge_initial": "≥ pradinė reikšmė"
  },
  "status": {
    "new": "Nauja",
    "inbox": "Gautuose",
    "queued": "Eilėje",
    "downloading": "Atsisiunčiama",
    "done": "Atsisiųsta",
    "ignored": "Ignoruojama",
    "failed": "Klaida"
  },
  "period": {
    "all": "Visi",
    "7d": "Paskutinės 7 dienos",
    "30d": "Paskutinės 30 dienų",
    "1y": "Paskutiniai 12 mėnesių",
    "year": "Konkretūs metai",
    "custom": "Pasirinktinis"
  },
  "source_type": {
    "channel": "Kanalas",
    "playlist": "Grojaraštis",
    "search": "Paieška"
  },
  "platform": {
    "youtube": "YouTube",
    "soundcloud": "SoundCloud",
    "label": "Platforma",
    "sc_off": "„SoundCloud“ išjungta – įjunkite skiltyje Nustatymai › SoundCloud.",
    "mixcloud": "Mixcloud",
    "hearthis": "hearthis.at",
    "p_off": "{p} išjungta – įjunkite skiltyje Nustatymai › Daugiau šaltinių.",
    "all": "Visos",
    "local": "Vietinis failas",
    "local_short": "Vietinis"
  },
  "genre": {
    "change": "Keisti žanrą",
    "manual": "Žanras nustatytas rankiniu būdu",
    "change_manual": "Keisti žanrą (nustatyta rankiniu būdu)"
  },
  "run_kind": {
    "watchlist": "Stebimi šaltiniai",
    "headless": "Užduočių planuoklis",
    "manual": "Rankinis"
  },
  "phase": {
    "waiting": "Laukiama",
    "sleep": "Pauzė iki kito atsisiuntimo",
    "download": "Atsisiunčiama",
    "convert": "Konvertuojama",
    "tag": "Žymima",
    "failed": "Nepavyko"
  },
  "po_mode": {
    "off": "Išjungta",
    "script": "Scenarijus",
    "http": "HTTP"
  },
  "po_mode_long": {
    "off": "Išjungta",
    "script": "Scenarijus (Deno)",
    "http": "HTTP serveris (vietinis)"
  },
  "statusbar": {
    "ok": "Gerai",
    "missing": "trūksta",
    "po": "PO-Token",
    "po_active": "aktyvus ({mode})",
    "po_inactive": "neaktyvus",
    "po_error": "Klaida",
    "backoff": "Pauzė",
    "backoff_none": "nėra",
    "backoff_until": "iki {t} · liko {rest}",
    "queue": "Eilė",
    "queue_empty": "tuščia",
    "queue_active": "aktyvi",
    "queue_paused": "pristabdyta",
    "today": "Šiandien",
    "next": "Kita patikra",
    "next_off": "išjungta",
    "backoff_until_short": "iki {t}",
    "sc_backoff": "Pauzė iki {t}",
    "sc_today": "{n} / {max}",
    "yt_tip": "YouTube · šiandien atsisiųsta {day}/{day_max} · šią valandą paieškų {s}/{s_max}",
    "sc_tip": "SoundCloud · šiandien atsisiųsta {day}/{day_max} · šią valandą paieškų {s}/{s_max}",
    "backoff_tip": "{p}: pauzė iki {t} (liko {rest})",
    "p_tip": "{p} · šiandien atsisiųsta {day}/{day_max} · šią valandą paieškų {s}/{s_max}",
    "system": "Sistema",
    "system_title": "Sistemos būsena",
    "details_tip": "{n}/{max} informacijos užklausų šią valandą"
  },
  "schedule": {
    "due": "laikas",
    "kind_app": "Programa",
    "kind_task": "Užduotis",
    "tip_app": "Kita stebimų šaltinių patikra programoje: {t} (kol veikia HCLoader).",
    "tip_task": "Kita stebimų šaltinių patikra per „Windows“ užduočių planuoklį: {t}.",
    "tip_any": "Kita stebimų šaltinių patikra: {t}.",
    "tip_off": "Automatinės patikros nėra – nei programoje, nei per „Windows“ užduočių planuoklį.",
    "tip_backoff": "Kol galioja pauzė, patikrų nėra."
  },
  "card": {
    "source": "Rasta per stebimą šaltinį „{name}“",
    "select": "Tik prenumeratoriams (Select)",
    "open": "Atidaryti platformoje {p}",
    "ignore": "Ignoruoti",
    "unignore": "Nebeignoruoti",
    "more": "Daugiau veiksmų",
    "download": "Atsisiųsti",
    "watch": "Pridėti kanalą į stebimus",
    "block": "Blokuoti kanalą",
    "set_genre": "Nustatyti žanrą",
    "date_approx": "Apytikslė data – „YouTube“ paieška pateikia tik „prieš X metų“",
    "date_unknown": "Įkėlimo data nepateikta",
    "duplicate": "Tikriausiai jau atsisiųsta ({p})",
    "duplicate_title": "Labai panašus pavadinimas ir ta pati trukmė kaip „{title}“ ({p}) – ten jau atsisiųsta arba įtraukta į eilę. Vis tiek galite atsisiųsti.",
    "preview": "Tik peržiūra (Go+) – atsisiųsti negalima",
    "preview_title": "„SoundCloud“ šiam kūriniui pateikia tik 30 sekundžių peržiūrą (Go+). Jo atsisiųsti negalima.",
    "select_title": "Šis Mixcloud įkėlimas prieinamas tik kūrėjo prenumeratoriams (Mixcloud Select). Jo atsisiųsti negalima.",
    "duration_unknown": "Trukmė nežinoma",
    "duration_unknown_title": "Paieška negrąžino šio vaizdo įrašo trukmės. Patikrinkite prieš atsisiųsdami – stebimų sąrašas niekada automatiškai neatsisiunčia tokio rezultato."
  },
  "discover": {
    "placeholder": "Ieškokite miksų, gyvų setų, DJ, renginių …",
    "search": "Ieškoti",
    "searching_btn": "Ieškoma …",
    "searching": "Ieškoma – paprastas užklausimas, švelnus „YouTube“ atžvilgiu …",
    "sort": "Rikiuoti",
    "sort_rel": "Aktualumas",
    "sort_date": "Naujausi pirmiausia",
    "sort_dur": "Ilgiausi pirmiausia",
    "sort_views": "Daugiausia peržiūrų",
    "quota": "Paieškų šią valandą: {n} / {max}",
    "quota_sc": "„SoundCloud“ paieškų šią valandą: {n} / {max}",
    "placeholder_sc": "Ieškoti „SoundCloud“: miksai, setai, DJ, podkastai …",
    "platform_title": "Kur ieškoti",
    "searching_sc": "Ieškoma – paprastas užklausimas, švelnus „SoundCloud“ atžvilgiu …",
    "ready_text_sc": "Įveskite paieškos frazę ir paspauskite Enter, kad ieškotumėte „SoundCloud“.",
    "previews": "{n} tik peržiūra (Go+)",
    "previews_title": "Go+ peržiūrų atsisiųsti negalima. Matomos, kai išjungta „Slėpti atsisiųstus ir ignoruojamus“.",
    "filters": "Filtrai",
    "toggle_filters": "Rodyti / slėpti filtrų skydelį",
    "f_duration": "Trukmė (minutėmis)",
    "f_min": "Minimumas",
    "f_max": "Maksimumas (tuščia = be ribos)",
    "f_max_ph": "maks.",
    "f_period": "Įkėlimo laikotarpis",
    "f_year": "Metai",
    "f_year_prev": "Metais atgal",
    "f_year_next": "Metais pirmyn",
    "f_from": "Nuo",
    "f_to": "Iki",
    "f_hint_year": "„YouTube“ paieška pateikia tik apytikslę datą („prieš 13 metų“). Todėl taikomas ±1 metų nuokrypis – ir kiekvienas miksas su „{year}“ pavadinime.",
    "f_hint_custom": "„YouTube“ paieška pateikia tik apytikslę datą. Apytikslėms datoms abiejuose galuose taikomas ±1 metų nuokrypis.",
    "chip_title": "Spustelėkite: rodyti / slėpti žanrą · Dukart spustelėkite: tik šis žanras (jo terminai pridedami prie paieškos)",
    "scope": "Paieška išplėsta",
    "scope_title": "Kitoje paieškoje šie terminai bus pridėti prie jūsų paieškos teksto.",
    "searched": "Ieškota su",
    "stale": "Filtrai pasikeitė nuo",
    "re_search": "Ieškoti dar kartą",
    "re_search_title": "Rezultatai gauti iš paskutinės paieškos. Ieškokite dar kartą, kad žanras ir metai būtų įtraukti į paieškos frazę (skaičiuojama kaip viena paieška).",
    "need_query": "Pirmiausia įveskite paieškos frazę.",
    "f_inc": "Įtraukti raktažodžiai",
    "f_exc": "Neįtraukti raktažodžiai",
    "f_show": "Rodymas",
    "f_hide": "Slėpti atsisiųstus ir ignoruojamus",
    "f_blacklist": "Taikyti kanalų juodąjį sąrašą",
    "selected": "Pasirinkta: {n}",
    "select_all": "Pasirinkti viską",
    "download_sel": "Atsisiųsti pasirinktus",
    "ready_title": "Pasiruošę",
    "ready_text": "Įveskite paieškos frazę ir paspauskite Enter.",
    "none_title": "Nieko nerasta",
    "none_text": "Sušvelninkite filtrus arba išbandykite kitas paieškos frazes.",
    "none_year": "Nėra rezultatų iš {year} m. Ieškokite dar kartą, kad metai būtų įtraukti į paieškos frazę, arba pakeiskite metus.",
    "quota_p": "„{p}“ paieškų šią valandą: {n} / {max}",
    "placeholder_p": "Ieškoti „{p}“: miksai, setai, DJ, podkastai …",
    "searching_p": "Ieškoma – paprastas užklausimas, švelnus „{p}“ atžvilgiu …",
    "ready_text_p": "Įveskite paieškos frazę ir paspauskite Enter, kad ieškotumėte „{p}“.",
    "previews_mc": "tik prenumeratoriams (Select): {n}",
    "previews_mc_title": "Mixcloud Select įkėlimai skirti tik mokantiems prenumeratoriams ir niekada negali būti atsisiųsti. Matomi, kai „Slėpti atsisiųstus ir ignoruojamus“ išjungta.",
    "placeholder_all": "Ieškoti visose platformose: miksas, gyvas setas, DJ, renginys …",
    "searching_all": "Ieškoma „{p}“ ({i} iš {n}) – viena platforma po kitos …",
    "ready_text_all": "Įveskite paieškos žodį ir spauskite Enter – visos įjungtos platformos peržiūrimos viena po kitos.",
    "quota_all": "Paieškos šią valandą: {list}",
    "platform_current": "Platforma: {p}",
    "platform_all_title": "Ieško visose įjungtose platformose, vienoje po kitos. Kiekviena platforma išlaiko savo pauzes ir savo „paieškų per valandą“ ribą.",
    "platform_backoff": "{p}: pauzė iki {t} – režime „Visos“ praleidžiama",
    "platform_backoff_short": "pauzė",
    "skipped": "Praleista: {list}",
    "skipped_title": "Šiose platformose šį kartą neieškota.",
    "skip_backoff": "pauzė iki {t}",
    "skip_error": "nėra atsakymo",
    "all_none": "Nepavyko ieškoti nė vienoje platformoje.",
    "kw_clear": "Pašalinti visus",
    "kw_cleared_inc": "Įtraukti raktažodžiai pašalinti",
    "kw_cleared_exc": "Neįtraukti raktažodžiai pašalinti",
    "kw_sugg_title": "Pridėti vėl (iš išsaugotų nustatymų)",
    "kw_sugg_label": "Pasiūlymai iš išsaugotų nustatymų",
    "kw_session_hint": "Galioja tik šiam seansui – čia niekas neišsaugoma. Pradinės reikšmės: Nustatymai › Filtrai ir raktažodžiai.",
    "kw_group": "Raktažodžiai",
    "kw_count": "įtr.: {inc} · neįtr.: {exc}",
    "kw_sum_inc": "+ {list}",
    "kw_sum_exc": "− {list}",
    "kw_sum_more": "{list} …",
    "kw_sum_line": "{label}: {list}",
    "shown": {
      "one": "{n} rezultatas",
      "few": "{n} rezultatai",
      "many": "{n} rezultato",
      "other": "{n} rezultatų"
    },
    "filtered_out": {
      "one": "{n} atfiltruotas",
      "few": "{n} atfiltruoti",
      "many": "{n} atfiltruota",
      "other": "{n} atfiltruota"
    },
    "filtered_show": "Rodyti paslėptus rezultatus ir priežastį",
    "filtered_title": "Atfiltruota",
    "filtered_hint": "Paslėpta jūsų filtrų. Sušvelninkite filtrą kairėje, kad rezultatas grįžtų į tinklelį. Nėra šiame sąraše = paieška jo negrąžino.",
    "filtered_close": "Slėpti sąrašą",
    "pace_more": "Tempas: daugiau",
    "pace_unlimited": "Tempas: be atodairos",
    "pace_title": "YouTube tempas nėra „Tausojantis“ – spustelėkite, kad atvertumėte Nustatymai › Spartos ribojimas",
    "why": {
      "live": "Tiesioginė transliacija",
      "geo": "Nepasiekiama jūsų regione",
      "select_only": "Tik prenumeratoriams (Mixcloud Select)",
      "preview": "Tik peržiūra (Go+)",
      "too_short": "Per trumpas (mažiau nei {min} min.)",
      "too_long": "Per ilgas (daugiau nei {max} min.)",
      "date_unknown": "Įkėlimo data nežinoma",
      "outside_period": "Už įkėlimo laikotarpio ribų",
      "no_include": "Nėra įtraukiamo raktažodžio",
      "exclude_keyword": "Neįtraukiamas raktažodis „{kw}“",
      "channel_blocked": "Kanalas juodajame sąraše",
      "downloaded": "Jau atsisiųsta",
      "ignored": "Ignoruojama",
      "duplicate": "Kitos platformos dublikatas ({p})",
      "genre": "Žanras nepasirinktas ({genre})",
      "duration_unknown": "Trukmė nežinoma"
    },
    "why_short": {
      "live": "Transliacija",
      "geo": "Regionas",
      "select_only": "Tik prenumeratoriams",
      "preview": "Peržiūra",
      "too_short": "Per trumpas",
      "too_long": "Per ilgas",
      "date_unknown": "Data nežinoma",
      "outside_period": "Už laikotarpio",
      "no_include": "Nėra įtraukiamo žodžio",
      "exclude_keyword": "Neįtraukiamas raktažodis",
      "channel_blocked": "Juodasis sąrašas",
      "downloaded": "Atsisiųsta",
      "ignored": "Ignoruojama",
      "duplicate": "Dublikatas",
      "genre": "Žanras nepasirinktas"
    },
    "details_loading": "Įkeliama informacija … {i} iš {n}",
    "details_title": "Rezultatai be trukmės papildomi po vieną fone – per spartos ribojimą, su atskira valandine kvota. Gali atsirasti daugiau rezultatų.",
    "details_stopped": "Informacijos įkėlimas sustabdytas: {why}. Neįkelta: {n} (trukmė nežinoma).",
    "details_why": {
      "backoff": "backoff aktyvus",
      "limit": "pasiekta paieškų per valandą riba",
      "rate_limited": "YouTube blokuoja (429 / botų patikra)",
      "busy": "vyksta kita paieška arba atnaujinimas",
      "error": "klaida",
      "detail_limit": "pasiekta informacijos užklausų valandinė riba"
    },
    "details_dismiss": "Slėpti",
    "quota_details": "Informacija šią valandą: {n} / {max}",
    "quota_details_title": "Informacijos užklausos rezultatams be trukmės turi savo valandinę kvotą (Nustatymai › Spartos ribojimas); jos neskaičiuojamos kaip paieškos."
  },
  "inbox": {
    "title": "Gauti",
    "sub": "Nauji stebimų šaltinių radiniai, atitinkantys visus filtrus",
    "sub_n": {
      "one": "{n} naujas stebimų šaltinių radinys, atitinkantis visus filtrus",
      "few": "{n} nauji stebimų šaltinių radiniai, atitinkantys visus filtrus",
      "many": "{n} naujų stebimų šaltinių radinių, atitinkančių visus filtrus",
      "other": "{n} naujų stebimų šaltinių radinių, atitinkančių visus filtrus"
    },
    "ignore_all": "Ignoruoti visus",
    "download_all": "Atsisiųsti visus",
    "ignore_sel": "Ignoruoti pasirinktus",
    "download_sel": "Atsisiųsti pasirinktus",
    "select_all": "Pasirinkti viską",
    "select_none": "Išvalyti pasirinkimą",
    "src_all": "Visi šaltiniai",
    "src_none": "Be šaltinio",
    "src_title": "Rodyti tik šio šaltinio radinius",
    "count": {
      "one": "{n} radinys",
      "few": "{n} radiniai",
      "many": "{n} radinių",
      "other": "{n} radinių"
    },
    "count_of": "{n} iš {total} radinių",
    "selected": "Pasirinkta: {n}",
    "empty_title": "Gautų nėra",
    "empty_text": "Stebimi šaltiniai naujų miksų nerado.",
    "empty_nosrc": "Stebimų šaltinių dar nėra – pridėkite kanalą, grojaraštį ar paiešką, ir nauji miksai atsidurs čia.",
    "empty_next": "Kita patikra: {t}.",
    "to_watchlist": "Eiti į stebimus"
  },
  "watchlist": {
    "title": "Stebimi šaltiniai",
    "sub_n": {
      "one": "{n} šaltinis · {active} aktyvūs",
      "few": "{n} šaltiniai · {active} aktyvūs",
      "many": "{n} šaltinių · {active} aktyvūs",
      "other": "{n} šaltinių · {active} aktyvūs"
    },
    "sub_next": "kita patikra {t}",
    "add": "Šaltinis",
    "check_all": "Patikrinti visus dabar",
    "check": "Tikrinti",
    "checking": "tikrinama …",
    "queued": "laukiama …",
    "running": "Tikrinama …",
    "running_n": "Tikrinama {i} / {n} …",
    "col_active": "Aktyvus",
    "col_name": "Pavadinimas",
    "col_type": "Tipas",
    "col_genre": "Žanras",
    "col_auto": "Nauji radiniai",
    "col_max": "Maks.",
    "col_last": "Paskutinė patikra",
    "col_new": "Nauji",
    "genre_auto": "automatinis",
    "genre_auto_long": "Automatinis (pagal raktažodžius)",
    "auto_on": "atsisiųsti",
    "auto_off": "gauti",
    "auto_title_on": "Nauji radiniai atsisiunčiami automatiškai",
    "auto_title_off": "Nauji radiniai patenka tik į gautus",
    "new_title": "Rodyti gautuose",
    "check_title": "Patikrinti šį šaltinį dabar",
    "why_off": "Šaltinis neaktyvus",
    "why_running": "Patikra jau vyksta",
    "why_backoff": "Pauzė aktyvi – tikrinti negalima",
    "why_backoff_p": "Pauzė ({p}) aktyvi – tikrinti negalima",
    "why_sc_off": "„SoundCloud“ išjungta",
    "error_title": "Paskutinė patikra nepavyko",
    "backoff": "<b>Pauzė aktyvi iki {t}</b> (liko {rest}). Stebimų šaltinių tikrinti negalima – suplanuotos patikros taip pat sustabdytos.",
    "backoff_p": "<b>Pauzė ({p}) aktyvi iki {t}</b> (liko {rest}). {p} šaltiniai iki tol praleidžiami – {other} veikia toliau.",
    "backoff_link_sc": "Atidaryti „SoundCloud“",
    "backoff_link": "Atidaryti spartos ribojimą",
    "none_active": "Nėra aktyvaus šaltinio tikrinti",
    "empty_title": "Šaltinių nėra",
    "empty_text": "Pridėkite kanalą, grojaraštį arba išsaugotą paiešką.",
    "add_title": "Pridėti šaltinį",
    "edit_title": "Redaguoti šaltinį",
    "f_type": "Tipas",
    "f_name": "Pavadinimas",
    "f_url": "URL",
    "f_query": "Paieškos frazė",
    "f_genre": "Numatytasis žanras",
    "f_max": "Maks. įrašų",
    "f_newest_last": "Naujausi yra gale (skaityti grojaraštį atvirkščiai)",
    "hint_newest_last": "Daugelyje grojaraščių „YouTube“ naujus vaizdo įrašus prideda gale. Perskaito visą grojaraštį (apie 1 užklausa per 100 vaizdo įrašų, maks. 2000 įrašų).",
    "rev_title": "Naujausi yra gale – grojaraštis skaitomas nuo galo",
    "rev_short": "atvirkščiai",
    "f_enabled": "Aktyvus – įtraukti į „Tikrinti visus“ ir tvarkaraštį",
    "f_hits": "Nauji radiniai",
    "hits_inbox": "Į gautus",
    "hits_auto": "Atsisiųsti automatiškai",
    "hint_inbox": "Radiniai laukia gautuose, kol juos atsisiųsite arba ignoruosite.",
    "hint_auto": "Radiniai, atitinkantys visus filtrus, iškart patenka į eilę.",
    "hint_channel": "YouTube kanalas (…/@vardas arba …/channel/UC…, pasirinktinai /videos ar /streams), SoundCloud profilis (soundcloud.com/vardas), Mixcloud naudotojas (mixcloud.com/vardas) arba hearthis.at naudotojas (hearthis.at/vardas).",
    "hint_playlist": "YouTube grojaraštis su „list=…“, SoundCloud rinkinys (soundcloud.com/vardas/sets/rinkinys), Mixcloud grojaraštis (mixcloud.com/vardas/playlists/sąrašas) arba hearthis.at rinkinys (hearthis.at/vardas/set/rinkinys). Tikrinami naujausi įrašai.",
    "f_platform": "Ieškoti",
    "detected": "atpažinta: {p} · {type}",
    "not_detected": "URL neatpažintas",
    "suggested": "Pasiūlymas",
    "suggested_title": "Pasiūlyta pagal URL. Jei nepakeista, pirmoji patikra pakeis tikru pavadinimu – arba tiesiog perrašykite.",
    "hint_name_auto": "Pasiūlyta pagal URL – galite laisvai keisti. Jei nepakeista, pirmoji patikra nustatys tikrą pavadinimą.",
    "hint_name_later": "Pavadinimas nustatomas per pirmąją patikrą – arba įveskite patys.",
    "name_auto_title": "Laikinas pavadinimas – kita patikra nustatys tikrą",
    "hint_search": "Išsaugota paieška kaip skiltyje „Paieška“ – kiekviena patikra skaičiuojama kaip viena paieška.",
    "hint_max": "per patikrą",
    "max_default": "(numatyta)",
    "max_default_title": "Savos reikšmės nėra: galioja „Įrašų per šaltinį“ iš Nustatymai › Tvarkaraštis",
    "max_title": "Tuščia = numatytoji iš Nustatymai › Tvarkaraštis. Daugiausia 200, paieškos šaltiniams – 100.",
    "ph_name": "pvz., Gabber Vault",
    "ph_name_later": "nustatoma per pirmąją patikrą",
    "ph_channel": "https://www.youtube.com/@kanalas  arba  https://soundcloud.com/vardas",
    "ph_playlist": "https://www.youtube.com/playlist?list=…  arba  https://soundcloud.com/vardas/sets/…",
    "ph_search": "pvz., frenchcore liveset",
    "form_error": "Šaltinio išsaugoti nepavyko.",
    "backoff_link_p": "Atidaryti „{p}“",
    "why_p_off": "„{p}“ išjungta"
  },
  "downloads": {
    "title": "Atsisiuntimai",
    "sub": "Paeiliui, vienas atsisiuntimas vienu metu",
    "pause": "Pristabdyti",
    "resume": "Tęsti",
    "cancel": "Atšaukti",
    "retry": "Bandyti dar kartą",
    "remove": "Pašalinti",
    "up": "Perkelti aukštyn",
    "down": "Perkelti žemyn",
    "eta": "Liko",
    "position": "Pozicija {n}",
    "sleep_left": "tęsiama po",
    "sleep_why": "Spartos ribojimas: atsitiktinė {min}–{max} s pauzė tarp dviejų atsisiuntimų",
    "next_up": "Toliau",
    "sleeping": "Pauzė",
    "sleep_range": "iš {min}–{max} s",
    "blocked_wait": "Laukiama – {why}",
    "why_backoff": "Pauzė",
    "why_day": "Dienos limitas",
    "why_run": "Paleidimo limitas",
    "why_paused": "pristabdyta",
    "why_restart": "Reikia paleisti iš naujo",
    "why_busy": "veikia kitas paleidimas",
    "why_pot": "PO-Token serveris nepasiruošęs",
    "why_target": "Paskirties aplankas nepasiekiamas",
    "why_error": "Trūksta atsisiuntimo modulio",
    "summary": "Šiandien {day}/{day_max} · Paleidimas {run}/{run_max}",
    "summary_sc": "„SoundCloud“ {day}/{day_max}",
    "platform_blocked": "{reason}",
    "platform_other": "{p} atsisiunčia toliau.",
    "steps": "Atsisiuntimas · Konvertavimas · Žymėjimas",
    "unlimited": "neribota",
    "l_run": "Šis paleidimas",
    "l_day": "Šiandien",
    "l_rate": "Spartos riba",
    "l_sleep": "Pauzė tarp atsisiuntimų",
    "sec_queue": "Eilė",
    "sec_failed": "Nepavyko",
    "empty_title": "Eilė tuščia",
    "empty_text": "Pasirinkite miksus skiltyje „Paieška“ arba „Gauti“.",
    "paused": "<b>Eilė pristabdyta.</b> Vykstantis atsisiuntimas sustabdytas, kol tęsite.",
    "backoff": "<b>Pauzė aktyvi iki {t}</b> (liko {rest}). Atsisiuntimai, paieška ir stebimi šaltiniai užblokuoti.",
    "backoff_rest": {
      "one": "<b>Pauzė aktyvi iki {t}</b> (liko {rest}). Atsisiuntimai, paieška ir stebimi šaltiniai užblokuoti – eilėje lieka {n}.",
      "few": "<b>Pauzė aktyvi iki {t}</b> (liko {rest}). Atsisiuntimai, paieška ir stebimi šaltiniai užblokuoti – eilėje lieka {n}.",
      "many": "<b>Pauzė aktyvi iki {t}</b> (liko {rest}). Atsisiuntimai, paieška ir stebimi šaltiniai užblokuoti – eilėje lieka {n}.",
      "other": "<b>Pauzė aktyvi iki {t}</b> (liko {rest}). Atsisiuntimai, paieška ir stebimi šaltiniai užblokuoti – eilėje lieka {n}."
    },
    "limit_day": "<b>Pasiektas dienos limitas ({n}/{max}).</b> Likusieji lieka eilėje ir bus tęsiami rytoj.",
    "limit_day_rest": {
      "one": "<b>Pasiektas dienos limitas ({n}/{max}).</b> Eilėje lieka {rest}, jie bus tęsiami rytoj.",
      "few": "<b>Pasiektas dienos limitas ({n}/{max}).</b> Eilėje lieka {rest}, jie bus tęsiami rytoj.",
      "many": "<b>Pasiektas dienos limitas ({n}/{max}).</b> Eilėje lieka {rest}, jie bus tęsiami rytoj.",
      "other": "<b>Pasiektas dienos limitas ({n}/{max}).</b> Eilėje lieka {rest}, jie bus tęsiami rytoj."
    },
    "limit_run": "<b>Pasiektas limitas – {max}/{max} šiame paleidime.</b> Likusieji lieka eilėje ir bus tęsiami kitame paleidime.",
    "limit_run_rest": {
      "one": "<b>Pasiektas limitas – {max}/{max} šiame paleidime.</b> Eilėje lieka {rest}, jie bus tęsiami kitame paleidime.",
      "few": "<b>Pasiektas limitas – {max}/{max} šiame paleidime.</b> Eilėje lieka {rest}, jie bus tęsiami kitame paleidime.",
      "many": "<b>Pasiektas limitas – {max}/{max} šiame paleidime.</b> Eilėje lieka {rest}, jie bus tęsiami kitame paleidime.",
      "other": "<b>Pasiektas limitas – {max}/{max} šiame paleidime.</b> Eilėje lieka {rest}, jie bus tęsiami kitame paleidime."
    },
    "limits_link": "Keisti limitus",
    "new_run": "Pradėti naują paleidimą",
    "need_restart": "<b>Reikia paleisti iš naujo.</b> yt-dlp buvo atnaujintas – paleiskite HCLoader iš naujo. Eilė išsaugoma.",
    "busy": "Veikia kitas atsisiuntimo paleidimas (pvz., suplanuota patikra). Eilė laukia, kol jis baigsis.",
    "local_pot": {
      "one": "<b>PO-Token serveris nepasiruošęs.</b> Eilėje lieka {rest}; tęsis, kai tik serveris pradės veikti.",
      "few": "<b>PO-Token serveris nepasiruošęs.</b> Eilėje lieka {rest}; tęsis, kai tik serveris pradės veikti.",
      "many": "<b>PO-Token serveris nepasiruošęs.</b> Eilėje lieka {rest}; tęsis, kai tik serveris pradės veikti.",
      "other": "<b>PO-Token serveris nepasiruošęs.</b> Eilėje lieka {rest}; tęsis, kai tik serveris pradės veikti."
    },
    "local_target": {
      "one": "<b>Paskirties aplankas nepasiekiamas arba neįrašomas.</b> Eilėje lieka {rest}; tęsis, kai tik aplankas vėl bus prieinamas.",
      "few": "<b>Paskirties aplankas nepasiekiamas arba neįrašomas.</b> Eilėje lieka {rest}; tęsis, kai tik aplankas vėl bus prieinamas.",
      "many": "<b>Paskirties aplankas nepasiekiamas arba neįrašomas.</b> Eilėje lieka {rest}; tęsis, kai tik aplankas vėl bus prieinamas.",
      "other": "<b>Paskirties aplankas nepasiekiamas arba neįrašomas.</b> Eilėje lieka {rest}; tęsis, kai tik aplankas vėl bus prieinamas."
    },
    "local_error": {
      "one": "<b>Nepavyko įkelti atsisiuntimo modulio (yt-dlp).</b> Eilėje lieka {rest}. Kitas bandymas – paspaudus „Tęsti“, pridėjus naujų įrašų arba išsaugojus nustatymus.",
      "few": "<b>Nepavyko įkelti atsisiuntimo modulio (yt-dlp).</b> Eilėje lieka {rest}. Kitas bandymas – paspaudus „Tęsti“, pridėjus naujų įrašų arba išsaugojus nustatymus.",
      "many": "<b>Nepavyko įkelti atsisiuntimo modulio (yt-dlp).</b> Eilėje lieka {rest}. Kitas bandymas – paspaudus „Tęsti“, pridėjus naujų įrašų arba išsaugojus nustatymus.",
      "other": "<b>Nepavyko įkelti atsisiuntimo modulio (yt-dlp).</b> Eilėje lieka {rest}. Kitas bandymas – paspaudus „Tęsti“, pridėjus naujų įrašų arba išsaugojus nustatymus."
    },
    "local_link_pot": "Tinklo nustatymai",
    "local_link_target": "Keisti saugojimo vietą",
    "local_link_error": "Priežiūra",
    "summary_p": "„{p}“ {day}/{day_max}"
  },
  "library": {
    "title": "Biblioteka",
    "sub": {
      "one": "{n} miksas",
      "few": "{n} miksai",
      "many": "{n} miksų",
      "other": "{n} miksų"
    },
    "sub_shown": "Rodoma {n} iš {total}",
    "search": "Pavadinimas, kanalas arba kelias …",
    "all_genres": "Visi žanrai",
    "all_channels": "Visi kanalai",
    "all_years": "Visi metai",
    "f_genre": "Žanras",
    "f_channel": "Kanalas",
    "f_year": "Metai",
    "f_sort": "Rikiavimas",
    "sort_newest": "Naujausi pirmiausia",
    "sort_title": "Pavadinimas A–Ž",
    "sort_channel": "Kanalas A–Ž",
    "sort_duration": "Ilgiausi pirmiausia",
    "view_list": "Sąrašas",
    "view_grid": "Plytelės",
    "clear": "Atstatyti filtrus",
    "col_title": "Pavadinimas",
    "col_channel": "Kanalas",
    "col_genre": "Žanras",
    "col_year": "Metai",
    "col_duration": "Trukmė",
    "col_size": "Dydis",
    "col_loaded": "Atsisiųsta",
    "play": "Groti",
    "pause": "Pauzė",
    "play_external": "Atidaryti numatytajame grotuve",
    "play_internal": "Groti programos grotuve",
    "play_missing": "Failo nėra – groti negalima",
    "more": "Rodyti dar {n}",
    "now_playing": "Dabar groja",
    "retag_short": "Pažymėti iš naujo",
    "genre_working": "Nustatomas žanras …",
    "open_folder": "Atidaryti aplanką",
    "retag": "Pažymėti iš naujo (žymos, viršelis ir vieta pagal dabartinius nustatymus)",
    "delete": "Ištrinti failą",
    "remove": "Pašalinti įrašą",
    "retagging": "Žymima iš naujo …",
    "cue_title": "Takelių sąrašas kaip .cue failas šalia MP3",
    "missing": "Failo nėra",
    "missing_title": "Failas nerastas išsaugotoje vietoje (perkeltas ar ištrintas?)",
    "missing_chip": {
      "one": "trūksta {n}",
      "few": "trūksta {n}",
      "many": "trūksta {n}",
      "other": "trūksta {n}"
    },
    "missing_chip_title": "Rodyti tik įrašus, kurių failo nėra",
    "stat_count": "Miksai",
    "stat_duration": "Bendra trukmė",
    "stat_size": "Dydis",
    "stat_genres": "Pagal žanrą",
    "unit_h": "val.",
    "unit_min": "min.",
    "unit_gb": "GB",
    "unit_mb": "MB",
    "unit_kb": "KB",
    "group_meta": {
      "one": "{n} miksas · {dur}",
      "few": "{n} miksai · {dur}",
      "many": "{n} miksų · {dur}",
      "other": "{n} miksų · {dur}"
    },
    "empty_title": "Dar nieko neatsisiųsta",
    "empty_text": "Kiekvienas miksas čia atsiranda, kai tik jis atsisiunčiamas ir pažymimas – su viršeliu, žanru ir vieta.",
    "empty_discover": "Atraskite miksus",
    "empty_watchlist": "Sukurti stebimų šaltinių sąrašą",
    "target_down": "Paskirties aplankas nepasiekiamas: {path}",
    "target_down_hint": "Patikrinkite diską arba tinklo išteklių. Kol jo nėra, failų būsena nežinoma: „Pažymėti iš naujo“ ir „Pašalinti įrašą“ išjungti.",
    "unknown_title": "Paskirties aplankas nepasiekiamas – failo būsena nežinoma",
    "none_title": "Nieko nerasta",
    "none_text": "Nė vienas įrašas neatitinka paieškos ir filtrų.",
    "group_by": "Grupuoti pagal",
    "group_none": "Nėra",
    "group_genre": "Žanras",
    "group_festival": "Festivalis",
    "group_artist": "Atlikėjas",
    "group_year": "Metai",
    "group_unknown": "Nežinoma",
    "continue": "Klausyti toliau",
    "continue_title": "Tęsti „{title}“ nuo {t}",
    "continue_left": "liko {t}",
    "continue_forget": "Pašalinti iš „Klausyti toliau“",
    "export": "M3U",
    "export_title": "Eksportuoti rodomą turinį kaip M3U8 grojaraštį",
    "export_continue": "Eksportuoti „Klausyti toliau“ kaip grojaraštį",
    "sections": "Bibliotekos skyriai",
    "bpm_none": "Dar neanalizuota (BPM ir tonacija matuojami neprisijungus po atsisiuntimo)",
    "bpm_range": "{bpm} BPM (mediana, {min}–{max} per visą miksą)",
    "bpm_one": "{bpm} BPM",
    "key_title": "Tonacija {key} ({camelot})",
    "bpm_unsure": "Nepatikimas matavimas",
    "genre_hint_title": "{bpm} BPM rodo {genre} – spustelėkite, kad nustatytumėte šį žanrą",
    "col_bpm": "BPM",
    "col_bpm_title": "Tempas (BPM mediana) ir tonacija (Camelot)",
    "all_keys": "Visos tonacijos",
    "f_key": "Tonacija",
    "f_bpm": "BPM intervalas",
    "f_bpm_title": "Tik miksai, kurių tempo mediana yra šiame intervale",
    "bpm_from": "nuo",
    "bpm_to": "iki",
    "bpm_min": "Mažiausias BPM",
    "bpm_max": "Didžiausias BPM",
    "sort_bpm": "BPM didėjančiai",
    "sort_bpm_desc": "BPM mažėjančiai"
  },
  "player": {
    "label": "Mini grotuvas",
    "play": "Groti (tarpas)",
    "pause": "Pauzė (tarpas)",
    "back": "30 sekundžių atgal",
    "fwd": "30 sekundžių pirmyn",
    "prev": "Ankstesnis takelis",
    "next": "Kitas takelis",
    "seek": "Pozicija",
    "mute": "Nutildyti",
    "unmute": "Įjungti garsą",
    "volume": "Garsumas",
    "close": "Uždaryti grotuvą",
    "tracks": "Takelių sąrašas",
    "tracks_n": {
      "one": "{n} takelis",
      "few": "{n} takeliai",
      "many": "{n} takelių",
      "other": "{n} takelių"
    },
    "tracks_toggle": "Rodyti / slėpti takelių sąrašą",
    "no_tracks": "Šiame faile skyrių nėra",
    "total": "Bendra trukmė {t}",
    "keys": "Tarpas: groti/pauzė · ←/→: 10 s",
    "err_load": "Groti nepavyksta",
    "err_src": "Groti nepavyksta: neteisingas failo adresas",
    "err_play": "Failo groti nepavyksta: {title}",
    "external": "Atidaroma numatytajame grotuve …",
    "norm_title": "Garsumas suvienodintas: {lufs} LUFS → tikslas {target} LUFS ({gain})",
    "norm_capped": "tik sumažinta – stiprinti reikia garso variklio",
    "norm_fallback": "Normalizavimas: garso variklis čia tyli – grojama be jo (tik tildoma, nestiprinama)",
    "resume_q": "Tęsti nuo ten, kur baigėte?",
    "resume_at": "ties {t}",
    "resume": "Tęsti",
    "restart": "Nuo pradžios",
    "resumed_at": "Tęsiama nuo {t}",
    "sleep": "Miego laikmatis",
    "sleep_min": "{n} min.",
    "sleep_end": "Šio seto pabaiga",
    "sleep_end_short": "pabaiga",
    "sleep_off": "Išjungti",
    "sleep_on": "Laikmatis: sustos po {t}",
    "sleep_end_on": "Laikmatis: sustos šio seto pabaigoje",
    "sleep_done": "Laikmatis: atkūrimas sustabdytas",
    "queue_pos": "{i}/{n}",
    "queue_title": "Groti viską · {label}: setas {i} iš {n}"
  },
  "log": {
    "title": "Žurnalas",
    "sub": "Tiesioginis žurnalas ir paleidimų istorija",
    "live": "Tiesioginis žurnalas",
    "history": "Paleidimų istorija",
    "lvl_debug": "Derinimas",
    "lvl_info": "Info",
    "lvl_warn": "Įspėjimas",
    "lvl_error": "Klaida",
    "lvl_title": "Rodyti / slėpti lygį „{lvl}“",
    "search": "Ieškoti žurnale …",
    "following": "Tiesiogiai",
    "paused": "Pristabdyta",
    "follow_title": "Automatiškai slinkti iki naujausios eilutės (pristabdoma slenkant aukštyn)",
    "jump": "Į pabaigą",
    "jump_new": {
      "one": "{n} nauja eilutė",
      "few": "{n} naujos eilutės",
      "many": "{n} naujų eilučių",
      "other": "{n} naujų eilučių"
    },
    "copy": "Kopijuoti",
    "copy_title": "Kopijuoti matomas eilutes į iškarpinę",
    "open_logs": "Žurnalo aplankas",
    "open_logs_title": "Atidaryti aplanką su pilnais žurnalo failais",
    "lines": {
      "one": "{n} eilutė",
      "few": "{n} eilutės",
      "many": "{n} eilučių",
      "other": "{n} eilučių"
    },
    "lines_of": "{n} iš {total} eilučių",
    "empty": "Šiems lygiams eilučių nėra.",
    "empty_search": "Nė viena eilutė neturi „{q}“.",
    "no_runs": "Paleidimų dar nėra.",
    "no_runs_kind": "Tokio tipo paleidimų nėra.",
    "found": "rasta",
    "downloaded": "atsisiųsta",
    "errors": "klaidų",
    "running": "vykdoma …",
    "kind_all": "Visi",
    "timeline": "Laiko juosta",
    "table": "Lentelė",
    "view_title": "Paleidimų istorijos rodinys",
    "col_kind": "Tipas",
    "col_start": "Pradžia",
    "col_duration": "Trukmė",
    "col_found": "Rasta",
    "col_downloaded": "Atsisiųsta",
    "col_errors": "Klaidos",
    "col_note": "Pastaba",
    "backoff": "Pauzė",
    "runs_sum": {
      "one": "{n} paleidimas · {dl} atsisiųsta · {err} klaidų",
      "few": "{n} paleidimai · {dl} atsisiųsta · {err} klaidų",
      "many": "{n} paleidimų · {dl} atsisiųsta · {err} klaidų",
      "other": "{n} paleidimų · {dl} atsisiųsta · {err} klaidų"
    },
    "today": "Šiandien",
    "yesterday": "Vakar"
  },
  "settings": {
    "title": "Nustatymai",
    "sub": "Čia galima sukonfigūruoti viską, ką programa daro"
  },
  "tabs": {
    "general": "Bendra",
    "filters": "Filtrai ir raktažodžiai",
    "genres": "Žanrai",
    "download": "Atsisiuntimas ir kokybė",
    "storage": "Saugykla ir žymos",
    "throttle": "Spartos ribojimas",
    "soundcloud": "SoundCloud",
    "network": "Tinklas ir PO-Token",
    "schedule": "Tvarkaraštis",
    "appearance": "Išvaizda",
    "maintenance": "Priežiūra",
    "festivals": "Festivaliai ir serijos",
    "playback": "Atkūrimas",
    "notifications": "Pranešimai",
    "mediaserver": "Medijos serveris",
    "sources": "Daugiau šaltinių",
    "reupload": "Pakartotiniai įkėlimai",
    "recognition": "Kūrinių atpažinimas"
  },
  "tab_groups": {
    "app": "Programa",
    "find": "Paieška ir rikiavimas",
    "download": "Atsisiuntimas",
    "sources": "Šaltiniai ir serveriai",
    "system": "Sistema"
  },
  "tabs_hint": {
    "general": "Pagrindinis programos elgesys.",
    "filters": "Numatytieji paieškos ir stebimų šaltinių filtrai. Laikinai galima pakeisti filtrų skydelyje skiltyje „Paieška“.",
    "genres": "Tvarka = prioritetas. Laimi pirmasis žanras, kurio raktažodis yra pavadinime. Rankiniu būdu nustatyti žanrai ir šaltinio numatytasis žanras turi pirmenybę.",
    "download": "„YouTube“ paprastai pateikia „Opus“ apie 130–160 kbps greičiu. MP3 yra konvertavimas ir skamba ne geriau už šaltinį – bet groja visur.",
    "storage": "Kur patenka failai ir kaip jie pavadinami. Struktūra skirta medijų serveriams, pvz., Plex ar Jellyfin.",
    "throttle": "Riboja apkrovą „YouTube“. Šios reikšmės galioja paieškai, stebimiems šaltiniams ir atsisiuntimams kartu. „SoundCloud“ turi savas reikšmes skirtuke „SoundCloud“. Mixcloud ir hearthis.at turi savo vertes skiltyje „Daugiau šaltinių“.",
    "soundcloud": "„SoundCloud“ kaip antrasis paieškos, stebimų šaltinių ir atsisiuntimų šaltinis – su savais limitais, skaitikliais ir pauze, nepriklausomai nuo „YouTube“.",
    "network": "PO-Token identifikuoja užklausas kaip tikro naršyklės ir sumažina botų blokavimo riziką.",
    "schedule": "Kada stebimi šaltiniai tikrinami automatiškai – programoje ir per „Windows“ užduočių planuoklį.",
    "appearance": "Išvaizda ir pojūtis. Pakeitimai matomi iškart ir tampa nuolatiniai tik po išsaugojimo.",
    "maintenance": "Versijos, naujinimai, duomenų bazė.",
    "festivals": "Atpažįsta festivalį ar seriją, metus, sceną ir seto tipą iš išsaugotų pavadinimų – neprisijungus, be nė vienos papildomos užklausos.",
    "playback": "Integruotas grotuvas, garsumo suvienodinimas, įsimintos pozicijos ir jūsų failų analizė neprisijungus.",
    "notifications": "Windows pranešimai apie naujus setus gautuosiuose ir baigtus ar nepavykusius atsisiuntimus – sujungti į vieną žinutę, niekada ne srautas. Spustelėjus atsidaro tinkama programos vieta.",
    "mediaserver": "Po atsisiuntimų paprašyti jūsų Plex ar Jellyfin serverio iš naujo nuskaityti biblioteką – sujungtai, tik namų tinkle. Prieigos raktas saugomas Windows kredencialų tvarkytuve, niekada config.yaml.",
    "sources": "Mixcloud ir hearthis.at kaip papildomi šaltiniai paieškai, stebimų sąrašui ir atsisiuntimams – kiekvienas su savo ribomis, skaitikliais ir pauze (backoff), nepriklausomai nuo YouTube ir SoundCloud.",
    "reupload": "Atpažįsta tą patį miksą, įkeltą iš naujo (kitas kanalas, kita platforma, naujas id), pagal kompaktišką garso piršto atspaudą – skaičiuojama neprisijungus iš jūsų failų, be tinklo.",
    "recognition": "Randa mikse grojamus kūrinius: neprisijungus pagal jūsų kūrinius, pasirinktinai su atpažinimo paslauga spragoms. Kiekvieną pasiūlymą peržiūrite prieš ką nors įrašant."
  },
  "set": {
    "default": "Numatyta",
    "range": "Intervalas",
    "browse": "Naršyti",
    "not_set": "nenustatyta",
    "saving": "Įrašoma …",
    "discard": "Atmesti",
    "tab_reset": "Atstatyti skirtuką",
    "tab_reset_title": "Nustatyti visus šio skirtuko laukus į numatytuosius (įsigalioja tik po „Įrašyti“)",
    "state_clean": "Viskas įrašyta",
    "state_dirty": {
      "one": "{n} neįrašytas pakeitimas",
      "few": "{n} neįrašyti pakeitimai",
      "many": "{n} neįrašytų pakeitimų",
      "other": "{n} neįrašytų pakeitimų"
    },
    "state_errors": {
      "one": "{n} klaida – pataisykite",
      "few": "{n} klaidos – pataisykite",
      "many": "{n} klaidų – pataisykite",
      "other": "{n} klaidų – pataisykite"
    },
    "h": {
      "collector": "Festivalių rinkėjas",
      "search": "Paieška",
      "duration": "Trukmė ir laikotarpis",
      "keywords": "Raktažodžiai",
      "display": "Rodymas",
      "cover": "Viršelis",
      "chapters": "Skyriai ir takelių sąrašas",
      "tags": "Žymos",
      "soundcloud": "SoundCloud",
      "playback": "Grojimas",
      "pauses": "Pauzės ir pralaidumas",
      "limits": "Limitai",
      "backoff": "Pauzė po blokavimo",
      "po": "PO-Token tiekėjas",
      "fallback": "Apeinamieji sprendimai",
      "in_app": "Programoje",
      "task": "„Windows“ užduočių planuoklis",
      "updates": "Naujinimai",
      "app_update": "Programos naujinimas",
      "release_notes": "Leidimo pastabos",
      "database": "Duomenų bazė",
      "reset": "Atstatymas",
      "detection": "Atpažinimas",
      "series": "Serijos",
      "backfill": "Nuskaityti viską (vieną kartą)",
      "loudness": "Garsumas",
      "memory": "Atmintis ir bangos forma",
      "analysis": "Analizė (neprisijungus, ffmpeg)",
      "playlists": "Grojaraščiai (M3U8)",
      "notify_events": "Pranešti apie",
      "quiet": "Tylos valandos",
      "ms_paths": "Keliai ir laikas",
      "more_sources": "Mixcloud & hearthis.at",
      "fingerprint": "Piršto atspaudas",
      "pace": "YouTube tempas",
      "backup": "Atsarginė kopija ir atkūrimas",
      "care": "Importas ir patikra",
      "diagnostics": "Diagnostika",
      "tempo": "BPM ir tonacija (neprisijungus)",
      "setup": "Sąrankos vedlys",
      "dj_export": "DJ eksportas",
      "recog_index": "Jūsų kūriniai",
      "recog_scan": "Peržiūra",
      "recog_service": "Atpažinimo paslauga (nebūtina)"
    },
    "general": {
      "language": {
        "label": "Kalba",
        "help": "Sąsajos ir pranešimų kalba. „Automatinė“ seka „Windows“ rodymo kalbą (kitaip – anglų). Rodinys perkuriamas iškart po įrašymo."
      },
      "start_view": {
        "label": "Pradžios rodinys",
        "help": "Kuris rodinys atidaromas paleidus."
      },
      "log_level": {
        "label": "Žurnalo lygis",
        "help": "Kiek išsamus žurnalo failas ir tiesioginis žurnalas. DEBUG tik trikčių šalinimui."
      },
      "confirm_delete": {
        "label": "Patvirtinti ištrynimą",
        "help": "Paklausti prieš ištrinant miksą iš bibliotekos (įrašas + failas)."
      }
    },
    "player": {
      "mode": {
        "label": "Groti naudojant",
        "help": "Ką naudoja ▶ bibliotekoje. Integruotas grotuvas rodo skyrius kaip šuolio žymes ir toliau groja keičiant rodinius. Kita parinktis pasiekiama kiekvieno įrašo meniu."
      },
      "normalize": {
        "label": "Suvienodinti garsumą",
        "help": "Kiekvieną setą groja vienodu suvokiamu garsumu (ReplayGain iš analizės neprisijungus arba esamų žymų). Niekada neiškraipo: stiprinimą riboja išmatuotas true peak."
      },
      "target_lufs": {
        "label": "Tikslinis garsumas",
        "help": "−18 LUFS – ReplayGain 2.0 etalonas. Didesnis (pvz., −14) = garsiau, bet daugiau setų pasiekia savo piko ribą."
      },
      "resume": {
        "label": "Įsiminti poziciją",
        "help": "Kiekvienam setui, už pirmų ir paskutinių 30 sekundžių ribų. „Klausti“ siūlo tęsti, „Automatiškai“ tęsia tyliai. Biblioteka rodo penkis paskutinius nebaigtus setus."
      },
      "waveform": {
        "label": "Bangos forma kaip laiko juosta",
        "help": "Rodo setą kaip bangos formą su grojaraščio žymomis. Apskaičiuojama vieną kartą kiekvienam failui su ffmpeg (pirmą kartą grojant arba analizės metu); kitaip – paprasta juosta."
      }
    },
    "search": {
      "results_count": {
        "label": "Rezultatų per paiešką",
        "help": "Rezultatų skaičius, kurį paieška gauna (flat). Daugiau rezultatų = didesnė apkrova „YouTube“."
      },
      "append_year": {
        "label": "Pridėti metus prie paieškos",
        "help": "Su įkėlimo laikotarpiu „Konkretūs metai“ metai pridedami prie paieškos frazės (pvz., „hardcore liveset 2013“). Taip „YouTube“ randa daugiau tų metų miksų."
      }
    },
    "filters": {
      "min_duration": {
        "label": "Minimali trukmė",
        "help": "Trumpesni vaizdo įrašai niekada nelaikomi miksu."
      },
      "max_duration": {
        "label": "Maksimali trukmė",
        "help": "0 = neribota."
      },
      "upload_period": {
        "label": "Įkėlimo laikotarpis",
        "help": "Kokie įkėlimai rodomi pagal nutylėjimą. „Konkretūs metai“ rodo tik vienų metų miksus, „Pasirinktinis“ – nuo/iki intervalą."
      },
      "upload_year": {
        "label": "Metai",
        "help": "Miksas skaičiuojamas, jei įkėlimo metai sutampa arba metai yra pavadinime. „YouTube“ paieška pateikia tik apytikslę datą – ten taikomas ±1 metų nuokrypis."
      },
      "upload_from": {
        "label": "Nuo",
        "help": "Ankstyviausia įkėlimo data. Tuščia = atvira."
      },
      "upload_to": {
        "label": "Iki",
        "help": "Vėliausia įkėlimo data. Tuščia = atvira. Apytikslėms datoms abiejuose galuose taikomas ±1 metų nuokrypis."
      },
      "include_keywords": {
        "label": "Įtraukti raktažodžiai",
        "help": "Bent vienas turi būti pavadinime. Tuščia = leisti viską. Enter arba kablelis prideda."
      },
      "exclude_keywords": {
        "label": "Neįtraukti raktažodžiai",
        "help": "Jei vienas iš jų yra pavadinime, vaizdo įrašas atmetamas."
      },
      "match_description": {
        "label": "Ieškoti aprašyme",
        "help": "Raktažodžiai tikrinami ir vaizdo įrašo aprašyme. Flat užklausos jo dažnai nepateikia."
      },
      "hide_done_ignored": {
        "label": "Slėpti atsisiųstus ir ignoruojamus",
        "help": "Slėpti jau atsisiųstus ir ignoruojamus vaizdo įrašus rezultatuose."
      },
      "apply_channel_blacklist": {
        "label": "Taikyti kanalų juodąjį sąrašą",
        "help": "Niekada nerodyti užblokuotų kanalų vaizdo įrašų."
      },
      "hide_cross_platform_duplicates": {
        "label": "Slėpti platformų dublikatus",
        "help": "Slėpti radinius, kurie tikriausiai jau atsisiųsti arba įtraukti į eilę iš kitos platformos („YouTube“ ar „SoundCloud“) – ta pati trukmė (±5 s) ir labai panašus pavadinimas. Išjungta: jie rodomi su pastaba „Tikriausiai jau atsisiųsta“."
      }
    },
    "blacklist": {
      "label": "Užblokuoti kanalai",
      "help": "Kanalus blokuojate per kortelės meniu. Čia galite juos vėl atblokuoti.",
      "none": "Užblokuotų kanalų nėra",
      "unblock": "Atblokuoti"
    },
    "genres": {
      "add": "Žanras",
      "up": "Didesnis prioritetas",
      "down": "Mažesnis prioritetas",
      "delete": "Ištrinti žanrą",
      "color": "Pasirinkti spalvą",
      "name_ph": "Pavadinimas",
      "kw_ph": "+ raktažodis",
      "fallback": "Atsarginis – taikomas, kai joks raktažodis netinka. Visada yra, visada paskutinis."
    },
    "download": {
      "audio_format": {
        "label": "Išvesties formatas",
        "help": "MP3 arba palikti originalų „YouTube“ formatą be konvertavimo."
      },
      "mp3_quality": {
        "label": "MP3 kokybė",
        "help": "320 kbps CBR yra suderinamiausias, V0 VBR sutaupo šiek tiek vietos."
      },
      "embed_cover": {
        "label": "Įterpti viršelį",
        "help": "Įrašyti miniatiūrą, apkarpytą į kvadratą, į failą kaip viršelį."
      },
      "write_cover_jpg": {
        "label": "Taip pat įrašyti cover.jpg",
        "help": "Medijų serveriams, kurie skaito aplankų viršelius."
      },
      "write_cue": {
        "label": "Įrašyti .cue failą",
        "help": "Takelių sąrašas iš skyrių arba laiko žymų aprašyme, šalia garso failo."
      },
      "write_id3_chapters": {
        "label": "Įrašyti ID3 skyrius",
        "help": "Įterpti skyrių žymes (CHAP/CTOC) tiesiai į MP3."
      },
      "keep_original_soundcloud": {
        "label": "Palikti „SoundCloud“ originalą",
        "help": "Įrašyti „SoundCloud“ garsą nepakeistą (AAC 160 kbps kaip .m4a, MP3 128 kbps kaip .mp3) – be antro nuostolingo konvertavimo. Išjungta: kaip „Išvesties formatas“."
      },
      "keep_original_mixcloud": {
        "label": "Palikti Mixcloud originalą",
        "help": "Išsaugoti Mixcloud garsą nepakeistą (AAC, dažniausiai 64–128 kbps, kaip .m4a) – be antro nuostolingo konvertavimo. Išjungta: kaip „Išvesties formatas“."
      },
      "keep_original_hearthis": {
        "label": "Palikti hearthis.at originalą",
        "help": "Išsaugoti hearthis.at srautą nepakeistą (MP3) – be antro nuostolingo konvertavimo. Išjungta: kaip „Išvesties formatas“."
      }
    },
    "storage": {
      "target_dir": {
        "label": "Paskirties aplankas",
        "help": "Muzikos saugyklos šaknis. Laikini failai laikomi „.tmp“ po ja. Nešiojamoje versijoje santykinis kelias, pvz., „.\\Music“, aiškinamas pagal programos aplanką (pvz., USB atmintinėje)."
      },
      "path_template": {
        "label": "Kelio šablonas",
        "help": "Santykinis paskirties aplanko atžvilgiu, be failo plėtinio. „/“ skiria aplankus. Privalo būti {id} („SoundCloud“ – „sc-<id>“). {platform} tampa „YouTube“ arba „SoundCloud“ – pvz., kaip viršutinis aplankas šaltiniams atskirti."
      },
      "max_title_length": {
        "label": "Maks. pavadinimo ilgis",
        "help": "Ilgesni pavadinimai failo varde sutrumpinami."
      },
      "max_path_length": {
        "label": "Maks. kelio ilgis",
        "help": "Pilnas kelias su paskirties aplanku. Be papildomos konfigūracijos „Windows“ leidžia 259 simbolius."
      },
      "artist_from_title": {
        "label": "Nuskaityti atlikėją iš pavadinimo",
        "help": "Atpažinti šablonus „ATLIKĖJAS @ RENGINYS“ ir „ATLIKĖJAS - PAVADINIMAS“, kitaip naudoti kanalo pavadinimą."
      },
      "title_cleanup_patterns": {
        "label": "Išvalyti pavadinimą",
        "help": "Reguliarieji reiškiniai, kurių atitikmenys pašalinami iš pavadinimo. Enter prideda.",
        "ph": "+ regex"
      },
      "album_from_edition": {
        "label": "Albumas = laida",
        "help": "Įrašo laidą (pvz., „Defqon.1 2024“) kaip albumo žymą, kad Plex ir Jellyfin visus festivalio setus rodytų kaip vieną albumą. Išjungta: albumas = pavadinimas, kaip anksčiau."
      }
    },
    "path_preview": {
      "label": "Peržiūra",
      "help": "Spustelėkite vietos žymes, kad įterptumėte jas į kelio šabloną.",
      "fest": "{festival}, {event_year} ir {stage} užpildomi tik tada, kai priskirtas festivalis. Kitu atveju jie išnyksta kartu su likusiais skyrikliais ir tuščiais aplankais."
    },
    "throttle": {
      "sleep_requests": {
        "label": "Pauzė tarp užklausų",
        "help": "Laukimo laikas tarp metaduomenų užklausų (paieška, stebimi šaltiniai)."
      },
      "sleep_interval": {
        "label": "Atsisiuntimo pauzė – minimumas",
        "help": "Po kiekvieno atsisiuntimo seka atsitiktinė pauzė tarp minimumo ir maksimumo."
      },
      "max_sleep_interval": {
        "label": "Atsisiuntimo pauzė – maksimumas",
        "help": "Atsitiktinės pauzės viršutinė riba."
      },
      "limit_rate_mb": {
        "label": "Atsisiuntimo sparta",
        "help": "Maksimalus pralaidumas. 0 = neribota (nerekomenduojama)."
      },
      "max_downloads_per_run": {
        "label": "Maks. atsisiuntimų per paleidimą",
        "help": "Likusieji lieka eilėje."
      },
      "max_downloads_per_day": {
        "label": "Maks. atsisiuntimų per dieną",
        "help": "Skaitiklis apima rankinius ir automatinius atsisiuntimus kartu."
      },
      "max_searches_per_hour": {
        "label": "Maks. paieškų per valandą",
        "help": "Apsaugo nuo atsitiktinės nesibaigiančios paieškos."
      },
      "backoff_initial_hours": {
        "label": "Pauzė – pradinė reikšmė",
        "help": "Blokavimo laikas po HTTP 429 arba „confirm you’re not a bot“."
      },
      "backoff_max_hours": {
        "label": "Pauzė – maksimumas",
        "help": "Blokavimo laikas padvigubėja po kiekvieno kito blokavimo iki šios reikšmės."
      },
      "pace": {
        "label": "YouTube tempas",
        "help": "Kiek stipriai HCLoader gali apkrauti YouTube. Taikoma tik YouTube; kitos platformos išlaiko savo reikšmes. Užklausos visada vyksta po vieną, o HTTP 429 / botų patikra visada įjungia pauzę."
      },
      "resolve_missing_per_search": {
        "label": "Trūkstamos informacijos įkėlimas per paiešką",
        "help": "Po paieškos YouTube rezultatai be trukmės fone įkeliami po vieną (atskira valandinė kvota, žr. žemiau). Lygiu „Tausojantis“ ne daugiau kaip tiek per paiešką; „Daugiau rezultatų ir detalių“ ir „Be atodairos“ įkelia visus. 0 = išjungta."
      },
      "max_details_per_hour": {
        "label": "Informacijos užklausų per valandą",
        "help": "Atskira valandinė kvota rezultatams be trukmės papildyti; paieškos turi savo ribą. 0 = jokių automatinių užklausų. „Daugiau rezultatų ir detalių“ ją padidina bent iki 120, „Be atodairos“ panaikina."
      }
    },
    "backoff": {
      "none": "Pauzė neaktyvi ({p})",
      "none_detail": "Paieška, stebimi šaltiniai ir atsisiuntimai iš {p} leidžiami.",
      "active": "Pauzė aktyvi ({p})",
      "active_detail": "iki {t} · liko {rest} · lygis {level}",
      "blocked": "{p} signalizavo apie blokavimą. Paieška, stebimi šaltiniai ir atsisiuntimai iš {p} užblokuoti, kol baigsis laikas.",
      "clear": "Panaikinti rankiniu būdu",
      "sc_off": "„SoundCloud“ išjungta",
      "sc_off_detail": "Jokios „SoundCloud“ paieškos, stebimų šaltinių patikrų ir atsisiuntimų iš „SoundCloud“.",
      "p_off": "„{p}“ išjungta",
      "p_off_detail": "Jokios „{p}“ paieškos, stebimų šaltinių patikrų ir atsisiuntimų iš „{p}“."
    },
    "soundcloud": {
      "enabled": {
        "label": "Naudoti „SoundCloud“",
        "help": "Išjungta: jokios „SoundCloud“ paieškos, „SoundCloud“ šaltinių patikrų ir „SoundCloud“ atsisiuntimų. Jau atsisiųsti įrašai lieka bibliotekoje."
      },
      "sleep_requests": {
        "label": "Pauzė tarp užklausų",
        "help": "Laukimo laikas tarp metaduomenų užklausų „SoundCloud“ (paieška, stebimi šaltiniai)."
      },
      "sleep_interval": {
        "label": "Atsisiuntimo pauzė – minimumas",
        "help": "Po kiekvieno „SoundCloud“ atsisiuntimo seka atsitiktinė pauzė tarp minimumo ir maksimumo."
      },
      "max_sleep_interval": {
        "label": "Atsisiuntimo pauzė – maksimumas",
        "help": "Atsitiktinės pauzės viršutinė riba."
      },
      "limit_rate_mb": {
        "label": "Atsisiuntimo sparta",
        "help": "Maksimalus pralaidumas. 0 = neribota (nerekomenduojama)."
      },
      "max_downloads_per_run": {
        "label": "Maks. atsisiuntimų per paleidimą",
        "help": "Atskiras „SoundCloud“ skaitiklis. Likusieji lieka eilėje."
      },
      "max_downloads_per_day": {
        "label": "Maks. atsisiuntimų per dieną",
        "help": "Atskiras „SoundCloud“ skaitiklis, rankiniai ir automatiniai atsisiuntimai kartu."
      },
      "max_searches_per_hour": {
        "label": "Maks. paieškų per valandą",
        "help": "Atskiras „SoundCloud“ skaitiklis."
      },
      "backoff_initial_hours": {
        "label": "Pauzė – pradinė reikšmė",
        "help": "Blokavimo laikas, kai „SoundCloud“ pranešė apie per daug užklausų (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Pauzė – maksimumas",
        "help": "Blokavimo laikas padvigubėja po kiekvieno kito blokavimo iki šios reikšmės."
      }
    },
    "ladder": {
      "label": "Lygiai",
      "help": "Kaip blokavimo laikas auga su dabartinėmis reikšmėmis.",
      "reset": "Atstatyti po sėkmingo paleidimo",
      "invalid": "Neteisingos reikšmės"
    },
    "network": {
      "po_token_mode": {
        "label": "Režimas",
        "help": "bgutil įskiepis yt-dlp. Scenarijus paleidžia Deno prireikus, HTTP palaiko veikiantį vietinį serverį."
      },
      "po_token_port": {
        "label": "HTTP prievadas",
        "help": "Tik HTTP režimu. Serveris klauso 127.0.0.1."
      },
      "po_token_ttl_hours": {
        "label": "Tokeno galiojimas",
        "help": "Praėjus šiam laikui generuojamas naujas tokenas. Reikšmė suapvalinama iki sveikų valandų (mažiausiai 1 val.)."
      },
      "cookies_from_browser": {
        "label": "Slapukai iš naršyklės",
        "help": "Prisijungia yt-dlp naudodamas jūsų naršyklės prisijungimą. Įjunkite tik jei be to nebeveikia."
      },
      "proxy": {
        "label": "Tarpinis serveris",
        "help": "Neprivaloma, pvz., socks5://127.0.0.1:1080. Tuščia = tiesioginis ryšys.",
        "ph": "be tarpinio serverio"
      }
    },
    "po": {
      "active": "PO-Token aktyvus",
      "inactive": "PO-Token neaktyvus",
      "error": "PO-Token klaida",
      "mode": "Režimas",
      "test": "Išbandyti",
      "testing": "Bandoma …",
      "test_ok": "Bandymas sėkmingas.",
      "test_fail": "Bandymas nepavyko.",
      "unsaved": "Bandymas naudoja įrašytus nustatymus. Pirmiausia įrašykite pakeitimus."
    },
    "cookies": {
      "warn_off": "<b>Rekomenduojama: išjungta.</b> PO-Token ir naršyklės slapukai kartu gali sukelti problemų.",
      "warn_on": "<b>Apeinamasis sprendimas aktyvus.</b> PO-Token ir naršyklės slapukai kartu gali sukelti klaidų ar blokavimų, o užklausoms naudojama jūsų „YouTube“ paskyra. Išjunkite iškart, kai be to veiks. Slapukai niekada nepatenka į žurnalą."
    },
    "schedule": {
      "in_app_check": {
        "label": "Tikrinti, kol programa veikia",
        "help": "Stebimi šaltiniai tikrinami nustatytu intervalu, kol langas atidarytas."
      },
      "watchlist_interval_hours": {
        "label": "Intervalas",
        "help": "Laikas tarp dviejų patikrų programoje."
      },
      "entries_per_source": {
        "label": "Įrašų per šaltinį",
        "help": "Kiek naujausių įrašų gaunama (flat) per patikrą (numatytoji naujiems šaltiniams)."
      },
      "task_scheduler_enabled": {
        "label": "Naudoti užduočių planuoklį",
        "help": "Stebimi šaltiniai tikrinami ir uždarius programą (headless). Įjungiama paspaudus „Sukurti užduotį“."
      },
      "task_time": {
        "label": "Laikas",
        "help": "Kasdieninis suplanuotos užduoties paleidimo laikas."
      }
    },
    "next": {
      "title": "Kita patikra",
      "off": "Automatinės patikros nėra",
      "off_detail": "Nei patikra programoje, nei „Windows“ užduotis neaktyvios. Stebimi šaltiniai tikrinami tik rankiniu būdu.",
      "app_detail": "Programoje, kas {h} val. – kol veikia HCLoader.",
      "task_detail": "Per „Windows“ užduočių planuoklį, kasdien {time} – net kai programa uždaryta.",
      "any_detail": "Ankstesnis iš programos intervalo ir „Windows“ užduoties.",
      "also_task": "Taip pat: „Windows“ užduotis kasdien {time}.",
      "also_app": "Taip pat programoje kas {h} val.",
      "pending": "Dar nesuplanuota",
      "pending_detail": "Programa nustato kitą datą, kai tik pirmą kartą patikrina stebimus šaltinius.",
      "due": "Laikas – netrukus prasidės",
      "backoff": "<b>Pauzė aktyvi.</b> Patikrų nebus iki {t}; po to data pavėluotai įvykdoma arba praleidžiama.",
      "unsaved": "Neįrašyti tvarkaraščio pakeitimai įsigalioja tik po įrašymo."
    },
    "task": {
      "loading": "Užklausiama užduotis …",
      "registered": "Užduotis užregistruota",
      "registered_detail": "{name} · kasdien {time} · kitas paleidimas {next}",
      "none": "Užduotis neužregistruota",
      "none_detail": "Sukuria kasdienę „Windows“ užduotį {time} (schtasks).",
      "create": "Sukurti užduotį",
      "remove": "Pašalinti užduotį",
      "moved": "Programa perkelta – sukurkite užduotį iš naujo",
      "moved_detail": "Suplanuota užduotis vis dar paleidžia {cmd}. Sukūrus iš naujo bus naudojamas dabartinis programos aplankas.",
      "recreate": "Sukurti užduotį iš naujo",
      "unknown": "Užduoties būsena nežinoma",
      "unknown_detail": "„Windows“ užduočių planuoklis neatsakė. Nustatymas lieka nepakeistas.",
      "recheck": "Patikrinti dar kartą"
    },
    "appearance": {
      "reduce_effects": {
        "label": "Sumažinti efektus",
        "help": "Išjungia skenavimo linijas, trikdžius ir visas animacijas."
      },
      "scanlines": {
        "label": "Skenavimo linijos ir triukšmas",
        "help": "Smulkus sluoksnis per visą sąsają."
      },
      "pulse_bpm": {
        "label": "Būgno pulsas",
        "help": "Ritmas, kuriuo pulsuoja eigos juosta."
      }
    },
    "pulse_preview": {
      "label": "Peržiūra",
      "help": "Taip pulsuoja vykstantis atsisiuntimas.",
      "off": "Efektai sumažinti"
    },
    "versions": {
      "plugin": "PO-Token įskiepis",
      "was": "anksčiau {v}"
    },
    "update": {
      "label": "yt-dlp ir įskiepis",
      "help": "„YouTube“ nuolat keičiasi. Atsiradus klaidoms pirmiausia atnaujinkite (pip venv aplinkoje).",
      "button": "Atnaujinti yt-dlp ir įskiepį",
      "running": "Atnaujinama …",
      "last_check": "Paskutinė patikra",
      "restart": "<b>Reikia paleisti iš naujo.</b> yt-dlp buvo atnaujintas. Paieška ir atsisiuntimai užblokuoti, kol HCLoader bus paleistas iš naujo; eilė išsaugoma.",
      "restart_title": "Reikia paleisti iš naujo",
      "restart_text": "yt-dlp buvo atnaujintas. Uždarykite ir iš naujo paleiskite HCLoader – iki tol paieška ir atsisiuntimai užblokuoti, eilė išsaugoma.",
      "out_live": "Išvestis · vykdoma {t}",
      "out_done": "Išvestis · baigta po {t}",
      "out_failed": "Išvestis · nepavyko",
      "out_last": "Išvestis",
      "waiting": "Paleidžiamas pip …"
    },
    "maintenance": {
      "check_updates_on_start": {
        "label": "Tikrinti naujinimus paleidžiant",
        "help": "yt-dlp ir PO-Token įskiepis, ne dažniau kaip kartą per dieną."
      },
      "check_app_updates_on_start": {
        "label": "Tikrinti HCLoader naujinimus paleidžiant",
        "help": "Kiekvieną kartą paleidus kreipiasi į GitHub dėl naujos versijos. Nieko neatsisiunčiama, kol nepaspausite."
      },
      "apply_update_on_exit": {
        "label": "Įdiegti naujinimą išeinant",
        "help": "Atsisiųstas naujinimas įdiegiamas uždarant HCLoader („Vėliau“). Išjungta: jis siūlomas dar kartą kitą kartą paleidus."
      },
      "update_repo": {
        "label": "Naujinimų šaltinis (GitHub)",
        "help": "Saugykla formatu „savininkas/saugykla“. Keiskite tik šakoms (fork)."
      },
      "import_fingerprint": {
        "label": "Importas: lyginti pagal garsą",
        "help": "Failai be id lyginami pagal garso piršto atspaudą (reikia ffmpeg)."
      },
      "import_move": {
        "label": "Importas: perkelti į muzikos aplanką",
        "help": "Numatytoji reikšmė naujiems importams. Išjungta: failai lieka savo vietoje."
      },
      "backup_folder": {
        "label": "Atsarginių kopijų aplankas",
        "help": "Kur saugomos atsarginės kopijos. Tuščia: „backups“ duomenų aplanke.",
        "ph": "tuščia = duomenų aplankas\\backups"
      }
    },
    "db": {
      "label": "Duomenų bazė",
      "help": "Visų vaizdo įrašų, šaltinių ir paleidimų būsena. Atsarginė kopija nukopijuoja failą į aplanką „backups“.",
      "backup": "Sukurti DB atsarginę kopiją",
      "backing_up": "Kuriama kopija …",
      "open": "Duomenų aplankas",
      "open_logs": "Žurnalo aplankas",
      "open_title": "Atidaryti aplanką su duomenų baze, konfigūracija ir atsarginėmis kopijomis",
      "open_logs_title": "Atidaryti aplanką su žurnalo failais",
      "info": {
        "one": "{n} įrašas · {mb} MB",
        "few": "{n} įrašai · {mb} MB",
        "many": "{n} įrašų · {mb} MB",
        "other": "{n} įrašų · {mb} MB"
      },
      "last": "Paskutinė kopija",
      "never": "dar nėra",
      "keep": "Išsaugomos 10 naujausių kopijų, senesnės ištrinamos kitos kopijos metu.",
      "backups": "Atsarginės kopijos",
      "backups_more": "+ {n} senesnių aplanke „backups“",
      "fresh": "nauja"
    },
    "reset_all": {
      "label": "Visi nustatymai",
      "help": "Atstato visus skirtukus į numatytuosius. Duomenų bazė ir muzikos failai nepaliečiami.",
      "button": "Atstatyti viską"
    },
    "festivals": {
      "collector_searches_per_hour": {
        "label": "Paieškų per valandą",
        "help": "„Ieškoti trūkstamų setų“ paieškas paskirsto tolygiai (10 = viena kas 6 min.). Papildomai galioja bendras paieškų per valandą limitas."
      },
      "collector_results_per_search": {
        "label": "Rezultatų vienai paieškai",
        "help": "Kiek rezultatų peržiūri viena trūkstamo seto paieška (viena užklausa vienai paieškai)."
      },
      "collector_auto_confirm": {
        "label": "Tvirtinti automatiškai nuo",
        "help": "Nuo šio patikimumo atitikmuo įskaitomas be tavo patvirtinimo – tik jei pavadinime yra DJ, festivalis ir metai. Viskas, kas žemiau, laukia spustelėjimo."
      },
      "detect": {
        "label": "Atpažinti automatiškai",
        "help": "Naujiems rezultatams ir atsisiuntimams priskiria festivalį ar seriją, metus, sceną ir seto tipą. Rankiniu būdu nustatytos reikšmės niekada neperrašomos."
      },
      "min_confidence": {
        "label": "Atpažinimo slenkstis",
        "help": "Tikrumas, nuo kurio atitikmuo priskiriamas. Žemiau jis rodomas tik kaip pasiūlymas, kurį galite priimti."
      },
      "year_from_upload_date": {
        "label": "Metai iš įkėlimo datos",
        "help": "Jei pavadinime nėra metų, imami įkėlimo metai (laikoma mažiau patikima)."
      },
      "match_description": {
        "label": "Ieškoti ir aprašyme",
        "help": "Festivalių pavadinimų ieško ir išsaugotame aprašyme."
      },
      "extra_stages": {
        "label": "Papildomos scenos",
        "help": "Scenų pavadinimai be integruotų (RED, BLUE, BLACK, UV, Mainstage …).",
        "ph": "+ scena"
      }
    },
    "fest_types": {
      "label": "Savi setų tipų terminai",
      "help": "Žodžiai pavadinime, nurodantys seto tipą. Jie tikrinami prieš integruotus terminus.",
      "ph": "Terminas pavadinime",
      "add": "Terminas"
    },
    "fest_test": {
      "label": "Išbandyti pavadinimą",
      "help": "Parodo, ką atpažinimas randa pavadinime. Niekas neišsaugoma; galioja išsaugoti nustatymai.",
      "ph": "pvz., Defqon.1 2024 | RED | Closing Ceremony",
      "none": "Nieko neatpažinta",
      "assigned": "būtų priskirta",
      "suggested": "tik pasiūlymas"
    },
    "fest_status": {
      "title": "Priskirta {assigned} iš {total} miksų",
      "last": "Paskutinis perėjimas",
      "help": "Veikia neprisijungus su esama biblioteka. Rankinės reikšmės lieka; failai nežymimi iš naujo ir neperkeliami.",
      "button": "Priskirti festivalius dabar",
      "running": "Priskiriama … {done} / {total}"
    },
    "series": {
      "hint": "Žinomi festivaliai, radijo laidos ir tinklalaidės. Šio sąrašo pakeitimai išsaugomi iškart.",
      "add": "Serija",
      "show_hidden": "Rodyti paslėptas",
      "reset_all": "Atstatyti integruotas serijas",
      "builtin": "integruota",
      "own": "sava",
      "modified": "pakeista",
      "hidden": "paslėpta",
      "no_aliases": "nėra pseudonimų",
      "enable": "Atpažinti šią seriją",
      "hide": "Slėpti",
      "restore": "Atkurti",
      "new_title": "Nauja serija",
      "edit_title": "Redaguoti seriją",
      "name": "Pavadinimas",
      "kind": "Rūšis",
      "default_genre": "Numatytasis žanras",
      "aliases": "Pseudonimai",
      "aliases_help": "Kitos rašybos. Pakanka vieno atitikmens pavadinime.",
      "weak_aliases": "Silpni pseudonimai",
      "weak_help": "Kasdieniai žodžiai, kurie skaičiuojami tik kartu su metais.",
      "variants": "Variantai",
      "variants_help": "Atskiros laidos, pvz., Australia arba at Home.",
      "channels": "Organizatoriaus kanalai",
      "channels_help": "Kanalo pavadinimas, ID arba URL. Tik padidina tikrumą."
    },
    "watchlist": {
      "backfill_max_entries": {
        "label": "Daugiausia įrašų vienam šaltiniui",
        "help": "„Nuskaityti viską (vieną kartą)“ stebimų sąraše nuskaito daugiausia tiek kanalo ar grojaraščio įrašų."
      },
      "backfill_requests_per_hour": {
        "label": "Užklausų per valandą",
        "help": "„Nuskaityti viską“ puslapių užklausos paskirstomos tolygiai (120 = viena kas 30 s); taip pat galioja įprastas intervalas ir backoff. Suplanuotas paleidimas (Užduočių planuoklis) tęsia daugiausia tiek užklausų."
      }
    },
    "loudness": {
      "analyse_after_download": {
        "label": "Analizuoti po kiekvieno atsisiuntimo",
        "help": "Išmatuoja garsumą (EBU R128) ir apskaičiuoja bangos formą iškart po atsisiuntimo – neprisijungus, žemu prioritetu, po vieną failą."
      },
      "write_tags": {
        "label": "Rašyti ReplayGain žymas",
        "help": "Įrašo REPLAYGAIN_TRACK_GAIN/PEAK (MP3, M4A) arba R128_TRACK_GAIN (Opus) į failą, kad ir kiti grotuvai galėtų jas naudoti. Garsas niekada neperkoduojamas."
      },
      "waveforms": {
        "label": "Iš anksto skaičiuoti bangos formas",
        "help": "Bangos formas skaičiuoja ir analizės metu. Išjungta: tik kai setas grojamas pirmą kartą."
      }
    },
    "analysis": {
      "title": "Išanalizuota failų: {done} iš {total}",
      "counts": "su žymomis {tagged} · bangos formų {waves} · nepavyko {failed}",
      "help": "Veikia neprisijungus visai bibliotekai, po vieną failą žemu prioritetu – be tinklo, garsas lieka nepakitęs. Galima bet kada atšaukti.",
      "button": "Analizuoti naujus failus",
      "button_n": "Analizuoti naujų: {n}",
      "all": "Analizuoti viską iš naujo",
      "all_title": "Iš naujo išmatuoti kiekvieną failą (pvz., pakeitus failus ne programoje)",
      "running": "Analizuojama … {done} / {total}",
      "no_ffmpeg_title": "Trūksta ffmpeg",
      "no_ffmpeg": "Garsumui ir bangos formoms reikia ffmpeg (bin\\ffmpeg.exe, įdiegia setup.ps1). Nustatymai › Priežiūra rodo būseną."
    },
    "playlists": {
      "folder": {
        "label": "Grojaraščių aplankas",
        "help": "Čia saugomi eksportuoti grojaraščiai. Tuščia = „Playlists“ tiksliniame aplanke.",
        "ph": "„Playlists“ tiksliniame aplanke"
      },
      "relative_paths": {
        "label": "Santykiniai keliai",
        "help": "Įrašai santykiniai grojaraščio atžvilgiu, kad jis veiktų ir perkėlus muzikos aplanką (pvz., į USB atmintuką). Failai kitame diske visada gauna pilną kelią."
      },
      "sync_after_download": {
        "label": "Atnaujinti išsaugotus grojaraščius po atsisiuntimų",
        "help": "Su „Atnaujinti“ eksportuoti grojaraščiai perrašomi po kiekvieno atsisiuntimo – tik vietoje, be tinklo."
      }
    },
    "playlists_saved": {
      "label": "Išsaugoti grojaraščiai",
      "help": "Kiekvienas eksportas įsimenamas čia. „Atnaujinti“ jį perrašo po atsisiuntimų.",
      "none": "Grojaraščių dar neeksportuota – naudokite „M3U“ bibliotekoje, DJ puslapyje ar kontroliniame sąraše.",
      "gone": "failo nėra",
      "sync": "Atnaujinti",
      "sync_title": "Perrašyti šį grojaraštį po atsisiuntimų",
      "forget": "Pašalinti iš sąrašo (failas lieka)",
      "now": "Atnaujinti dabar"
    },
    "notifications": {
      "enabled": {
        "label": "Windows pranešimai",
        "help": "Rodyti pranešimą Windows pranešimų centre – taip pat po suplanuotos patikros, kai programa uždaryta."
      },
      "new_sets": {
        "label": "Nauji setai gautuosiuose",
        "help": "Stebimų sąrašo patikra (programoje ar suplanuota) rado naujų setų."
      },
      "downloads_done": {
        "label": "Atsisiuntimai baigti",
        "help": "Viena žinutė per atsisiuntimų ciklą su setų skaičiumi ir pavadinimais."
      },
      "downloads_failed": {
        "label": "Atsisiuntimai nepavyko",
        "help": "Viena žinutė per ciklą, jei atsisiuntimas nepavyko. Išsamiau – skiltyje Atsisiuntimai."
      },
      "quiet_hours": {
        "label": "Tylos valandos",
        "help": "Šiuo metu pranešimų nėra. Kas įvyko, parodoma vėliau viena santrauka."
      },
      "quiet_from": {
        "label": "Nuo",
        "help": "Tylos valandų pradžia (24 val.)."
      },
      "quiet_to": {
        "label": "Iki",
        "help": "Tylos valandų pabaiga. Anksčiau nei pradžia = per vidurnaktį (pvz., 22:00–07:00)."
      }
    },
    "notify": {
      "on": "Pranešimai įjungti",
      "off": "Pranešimai išjungti",
      "detail": "Rodoma per {backend}. Keli įvykiai iš eilės sujungiami į vieną pranešimą.",
      "backend_powershell": "Windows PowerShell (įtrauktas į Windows)",
      "backend_winrt": "Windows pranešimų API (pywinrt)",
      "test": "Siųsti bandymą",
      "testing": "Siunčiama …",
      "test_sent": "Bandomasis pranešimas išsiųstas – pažiūrėkite į dešinį apatinį ekrano kampą.",
      "unavailable": "Windows pranešimai nepasiekiami",
      "unavailable_detail": "Ši sistema negali jų rodyti (nėra Windows PowerShell arba jis užblokuotas). Įvykiai tik įrašomi į žurnalą."
    },
    "media_server": {
      "type": {
        "label": "Medijos serveris",
        "help": "Kuris serveris po atsisiuntimų iš naujo nuskaito savo biblioteką. Išjungta = HCLoader nesikreipia į jokį medijos serverį."
      },
      "url": {
        "label": "Serverio adresas",
        "help": "Adresas namų tinkle, pvz., http://192.168.1.10:32400 (Plex) arba http://nas:8096 (Jellyfin). Kreipiamasi tik šiuo adresu.",
        "ph": "http://192.168.1.10:32400"
      },
      "server_root": {
        "label": "Aplankas serveryje",
        "help": "Kur serveris mato jūsų tikslinį aplanką (NAS, Docker), pvz., /data/music/HCLoader. Tuščia = tas pats kelias kaip čia. Reikia, kad būtų nuskaitomi tik nauji aplankai.",
        "ph": "tas pats kelias kaip tikslinio aplanko"
      },
      "delay_seconds": {
        "label": "Laukti prieš nuskaitymą",
        "help": "Po paskutinio atsisiuntimo laukti tiek – keli atsisiuntimai virs vienu nuskaitymu."
      },
      "verify_tls": {
        "label": "Tikrinti sertifikatą",
        "help": "https:// adresams. Išjunkite tik savarankiškai pasirašytam sertifikatui namų tinkle."
      }
    },
    "ms": {
      "off": "Medijos serverio nėra",
      "off_detail": "Žemiau pasirinkite Plex arba Jellyfin, kad jo biblioteka būtų nuskaityta po atsisiuntimų.",
      "unsaved": "Neišsaugoti pakeitimai – nuskaitymas naudoja išsaugotus nustatymus.",
      "on": "{server} atnaujinamas po atsisiuntimų",
      "last_ok": "Paskutinis nuskaitymas {t} (naujų failų: {n})",
      "last_fail": "Paskutinis nuskaitymas {t} nepavyko",
      "never": "Nuskaitymų dar nebuvo",
      "all_libraries": "Visos bibliotekos",
      "no_secret": "Prieigos raktas / API raktas dar neišsaugotas – įveskite jį žemiau ir patikrinkite ryšį.",
      "scan_now": "Nuskaityti dabar",
      "scanning": "Prašoma …",
      "scan_sent": "Nuskaitymas užsakytas – serveris skaito biblioteką fone.",
      "secret_plex": {
        "label": "Plex prieigos raktas",
        "help": "Jūsų X-Plex-Token (Plex Web › bet kuris elementas › Informacija › Rodyti XML: „X-Plex-Token=“ adrese). Po sėkmingo bandymo saugomas Windows kredencialų tvarkytuve – niekada config.yaml ar žurnale."
      },
      "secret_jellyfin": {
        "label": "Jellyfin API raktas",
        "help": "Valdymo skydas › API raktai › „+“. Po sėkmingo bandymo saugomas Windows kredencialų tvarkytuve – niekada config.yaml ar žurnale."
      },
      "secret_ph": "įklijuokite čia",
      "secret_kept": "išsaugotas – palikite tuščią, kad liktų",
      "stored_short": "išsaugotas",
      "stored_title": "Išsaugotas Windows kredencialų tvarkytuve",
      "forget": "Pašalinti",
      "forgotten": "Prieigos raktas pašalintas iš Windows kredencialų tvarkytuvo",
      "connect": {
        "label": "Ryšys",
        "help": "Patikrina adresą ir prieigos raktą bei įkelia bibliotekų sąrašą. Dvi trumpos užklausos jūsų serveriui, nieko daugiau."
      },
      "test": "Tikrinti ryšį",
      "testing": "Tikrinama …",
      "test_ok": "Prisijungta prie {name} (versija {v}).",
      "test_libs": "Rasta bibliotekų: {n}.",
      "stored": "Prieigos raktas išsaugotas.",
      "library": {
        "label": "Biblioteka",
        "help": "Kurią biblioteką nuskaityti. „Visos bibliotekos“ nuskaito viską (lėčiau dideliuose serveriuose)."
      },
      "lib_paths": "Aplankai serveryje: {p}"
    },
    "platform": {
      "enabled": {
        "label": "Naudoti „{p}“",
        "help": "Išjungta: jokios „{p}“ paieškos, „{p}“ šaltinių patikrų ir „{p}“ atsisiuntimų. Jau atsisiųsti įrašai lieka bibliotekoje."
      },
      "sleep_requests": {
        "label": "Pauzė tarp užklausų",
        "help": "Laukimo laikas tarp metaduomenų užklausų „{p}“ (paieška, stebimi šaltiniai)."
      },
      "sleep_interval": {
        "label": "Atsisiuntimo pauzė – minimumas",
        "help": "Po kiekvieno „{p}“ atsisiuntimo seka atsitiktinė pauzė tarp minimumo ir maksimumo."
      },
      "max_sleep_interval": {
        "label": "Atsisiuntimo pauzė – maksimumas",
        "help": "Atsitiktinės pauzės viršutinė riba."
      },
      "limit_rate_mb": {
        "label": "Atsisiuntimo sparta",
        "help": "Maksimalus pralaidumas. 0 = neribota (nerekomenduojama)."
      },
      "max_downloads_per_run": {
        "label": "Maks. atsisiuntimų per paleidimą",
        "help": "Atskiras „{p}“ skaitiklis. Likusieji lieka eilėje."
      },
      "max_downloads_per_day": {
        "label": "Maks. atsisiuntimų per dieną",
        "help": "Atskiras „{p}“ skaitiklis, rankiniai ir automatiniai atsisiuntimai kartu."
      },
      "max_searches_per_hour": {
        "label": "Maks. paieškų per valandą",
        "help": "Atskiras „{p}“ skaitiklis."
      },
      "backoff_initial_hours": {
        "label": "Pauzė – pradinė reikšmė",
        "help": "Blokavimo laikas, kai „{p}“ pranešė apie per daug užklausų (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Pauzė – maksimumas",
        "help": "Blokavimo laikas padvigubėja po kiekvieno kito blokavimo iki šios reikšmės."
      }
    },
    "reupload": {
      "enabled": {
        "label": "Atpažinti pakartotinius įkėlimus",
        "help": "Neprisijungus su ffmpeg apskaičiuoja kompaktišką kiekvieno seto garso piršto atspaudą ir palygina naujus atsisiuntimus su jūsų biblioteka. Atitikmuo pažymimas „Tikėtinas pakartotinis įkėlimas: …“ – niekas automatiškai netrinama."
      },
      "fingerprint_after_download": {
        "label": "Piršto atspaudas po kiekvieno atsisiuntimo",
        "help": "Po vieną failą žemu prioritetu, po garsumo analizės. Išjungta: tik žemiau esantis bibliotekos palyginimas."
      },
      "precheck": {
        "label": "Tikrinti prieš atsisiunčiant",
        "help": "Prieš atsisiuntimą taip pat palygina trukmę (±5 s) ir pavadinimą su biblioteka toje pačioje platformoje – be papildomos užklausos. Atitikmenys patenka į gautuosius, o ne į eilę, ir rodo „Tikriausiai jau atsisiųsta“."
      },
      "head_minutes": {
        "label": "Minutės nuo pradžios",
        "help": "Kiek pradžios patenka į piršto atspaudą. Daugiau = patikimiau setams su ilgu vienodu įžanga, šiek tiek lėčiau."
      },
      "windows": {
        "label": "Papildomi langai",
        "help": "30 sekundžių langai fiksuotu laiku: pusė nuo pradžios (5, 10, 15 … min), pusė prieš pabaigą (2, 6, 12 … min), kad kopija su ilgesniu įžanga ar pabaiga vis tiek sutaptų. Jais atskiriami du skirtingi setai, prasidedantys tuo pačiu kūriniu. 0 = tik pradžia."
      },
      "min_score": {
        "label": "Atitikimo slenkstis",
        "help": "Sutampančių piršto atspaudo maišų dalis, nuo kurios setas laikomas pakartotiniu įkėlimu. Mažiau = randa daugiau, bet daugiau klaidingų atitikmenų."
      },
      "title": "Piršto atspaudas: {done} iš {total} failų",
      "marks": "atvira: {open} · susieta: {linked} · palikta: {kept}",
      "help": "Vykdoma neprisijungus per biblioteką, po vieną failą žemu prioritetu – be tinklo, garsas nekeičiamas. Galima bet kada atšaukti.",
      "button": "Palyginti naujus failus",
      "button_n": "Palyginti naujus ({n})",
      "all": "Palyginti viską iš naujo",
      "all_title": "Iš naujo apskaičiuoti visus piršto atspaudus (pvz., pakeitus langus) – jūsų sprendimai išlieka",
      "running": "Lyginama … {done} / {total} · rasta: {found}",
      "show": "Rodyti bibliotekoje ({n})",
      "no_ffmpeg": "Piršto atspaudams reikia ffmpeg (bin\\ffmpeg.exe, įdiegia setup.ps1). Būseną rodo Nustatymai › Priežiūra."
    },
    "pace": {
      "desc_gentle": "Numatytasis. Toliau nurodytos pauzės ir ribos galioja nepakeistos.",
      "desc_more": "Iki 100 rezultatų per paiešką, tiksli trukmė/data rezultatams be jų, ne daugiau kaip 1 s tarp užklausų, 10–30 s tarp atsisiuntimų, bent 60 paieškų per valandą. Pakeičia griežtesnes reikšmes žemiau.",
      "desc_unlimited": "Jokių pauzių tarp užklausų ar atsisiuntimų, jokios valandinės paieškų ribos, jokio greičio ribojimo, iki 200 rezultatų per paiešką. Atsisiuntimų ribos per paleidimą ir per dieną lieka.",
      "warn": "<b>YouTube gali pagrįstai užblokuoti jūsų IP adresą – laikinai ar ilgiau.</b> Naudokite savo rizika. Pauzė po HTTP 429 / botų patikros lieka įjungta, kad blokavimas nebūtų dar labiau apkraunamas."
    },
    "backup": {
      "label": "Atsarginės kopijos failas",
      "help": "Vienas failas su duomenų baze, nustatymais (be slaptažodžių ir žetonų), atsisiuntimų archyvu ir metaduomenimis – pvz., persikelti į naują kompiuterį.",
      "create": "Kurti atsarginę kopiją",
      "creating": "Įrašoma …",
      "restore": "Atkurti …",
      "restoring": "Atkuriama …",
      "open": "Atsarginių kopijų aplankas",
      "open_title": "Atidaryti aplanką su atsarginėmis kopijomis",
      "note": "Prieš atkuriant dabartinė būsena įrašoma kaip atsarginė kopija. Muzikos failai į kopiją neįtraukiami.",
      "too_new": "Ši kopija sukurta naujesne HCLoader versija – pirmiausia atnaujinkite."
    },
    "care": {
      "label": "Kolekcija",
      "help": "Importuokite jau turimus miksus arba patikrinkite biblioteką, ar nėra trūkstamų failų ir sugadintų žymų.",
      "import": "Importuoti kolekciją …",
      "check": "Tikrinti biblioteką …"
    },
    "diag": {
      "label": "Diagnostikos paketas",
      "help": "ZIP su žurnalais, versijomis ir nustatymais klaidos pranešimui.",
      "create": "Kurti diagnostikos paketą",
      "creating": "Renkama …",
      "note": "Slaptažodžiai, žetonai ir slapukai pašalinami; jūsų naudotojo vardas keliuose pakeičiamas. Be muzikos ir be duomenų bazės."
    },
    "tempo": {
      "analyse_after_download": {
        "label": "Analizuoti po kiekvieno atsisiuntimo",
        "help": "Matuoja tempą ir tonaciją neprisijungus su ffmpeg, žemu prioritetu. Be prieigos prie tinklo."
      },
      "write_tags": {
        "label": "Rašyti BPM / tonacijos žymes",
        "help": "TBPM ir TKEY faile. „Savi failai“ liečia tik HCLoader atsisiųstus failus, niekada importuotų."
      },
      "genre_hint": {
        "label": "Žanro pasiūlymas pagal BPM",
        "help": "Nerūšiuoti miksai gauna pasiūlymą (pvz., 200 BPM → Uptempo). Tik užuomina, niekada netaikoma automatiškai."
      }
    },
    "tempo_status": {
      "title": "Išmatuota {done} iš {total} failų",
      "counts": "{tagged} su žymėmis · {failed} nepavyko",
      "help": "Peržiūri biblioteką neprisijungus, po vieną failą žemu prioritetu. Galima bet kada atšaukti, tęsia nuo ten, kur sustojo.",
      "button": "Matuoti naujus failus",
      "button_n": "Matuoti {n} naujus",
      "all": "Matuoti viską iš naujo",
      "all_title": "Iš naujo išmatuoti kiekvieną failą (pvz., pakeitus failus už programos ribų)",
      "running": "Matuojama … {done} / {total}",
      "no_numpy_title": "Trūksta numpy",
      "no_numpy": "BPM ir tonacijos atpažinimui reikia Python paketo numpy. Paleiskite setup.ps1 dar kartą arba atnaujinkite programą.",
      "no_ffmpeg": "BPM ir tonacijos atpažinimui reikia ffmpeg (bin\\ffmpeg.exe, įdiegia setup.ps1). Nustatymai › Priežiūra rodo būseną."
    },
    "setup": {
      "label": "Sąrankos vedlys",
      "help": "Kalba, įrankiai, muzikos aplankas, YouTube tempas, pomėgiai, stebimų pasiūlymai ir analizė – žingsnis po žingsnio.",
      "button": "Atidaryti sąrankos vedlį"
    },
    "dj_export_open": {
      "label": "Eksportas į DJ programas",
      "help": "rekordbox XML, Serato crate, M3U8 ar CSV – rašoma tik į jūsų pasirinktus failus.",
      "button": "Atidaryti DJ eksportą"
    },
    "dj_export": {
      "folder": {
        "label": "Eksporto aplankas",
        "help": "Kur saugomi rekordbox XML, CSV ir M3U8 eksportai. Tuščia = „DJ export“ tiksliniame aplanke.",
        "ph": "„DJ export“ tiksliniame aplanke"
      },
      "serato_folder": {
        "label": "Serato crate aplankas",
        "help": "Dažniausiai Muzika\\_Serato_\\Subcrates arba išoriniame diske _Serato_\\Subcrates. Tuščia = tas aplankas, jei jis yra, kitaip „Serato“ eksporto aplanke.",
        "ph": "Muzika\\_Serato_\\Subcrates"
      },
      "memory_cues": {
        "label": "Memory cue",
        "help": "rekordbox: takelių pradžios iš takelių sąrašų tampa memory cue."
      },
      "hot_cues": {
        "label": "Hot cue",
        "help": "rekordbox: pirmosios aštuonios takelių pradžios tampa ir hot cue A–H."
      },
      "beat_grid": {
        "label": "Ritmo tinklelis",
        "help": "rekordbox: įrašyti ritmo tinklelį iš išmatuoto BPM nuo 0:00. Išjungta = rekordbox jį analizuoja."
      },
      "csv_delimiter": {
        "label": "CSV skyriklis",
        "help": "Kabliataškis Excel su vokiškais ar šveicariškais regiono nustatymais."
      }
    },
    "recognition": {
      "include_library": {
        "label": "Naudoti bibliotekos kūrinius",
        "help": "Atsisiųsti failai iki toliau nurodytos trukmės laikomi atskirais kūriniais ir patenka į indeksą. Ilgesni failai yra miksai."
      },
      "tracks_folder": {
        "label": "Papildomas kūrinių aplankas",
        "help": "Aplankas su jūsų kūriniais (MP3, FLAC, WAV …), skaitomas neprisijungus kartu su poaplankiais. Tuščia = nėra.",
        "ph": "pvz. D:\\Muzika\\Kūriniai"
      },
      "max_track_minutes": {
        "label": "Ilgiausias atskiras kūrinys",
        "help": "Failai iki šios trukmės laikomi kūriniais; ilgesni laikomi miksais ir praleidžiami."
      },
      "pitch_range": {
        "label": "Tempo tolerancija",
        "help": "Kiek DJ galėjo pagreitinti ar sulėtinti kūrinį (pitch ±). Daugiau randa daugiau, bet ieško lėčiau. 0 = tik originalus tempas."
      },
      "key_lock": {
        "label": "Taip pat su key lock",
        "help": "Ieško ir kūrinių, kurių tempas pakeistas nekeičiant tono aukščio (master tempo / key lock). Šiek tiek lėčiau."
      },
      "service": {
        "label": "Atpažinimo paslauga",
        "help": "Pagal numatymą išjungta. AudD atpažįsta kūrinius, kurių nėra jūsų indekse – reikia jūsų API rakto, gali kainuoti."
      },
      "service_consent": {
        "label": "Leisti siųsti ištraukas",
        "help": "Trumpos neatpažintų spragų garso ištraukos siunčiamos trečiosios šalies paslaugai. Be šio sutikimo niekas nesiunčiama."
      },
      "service_max_per_mix": {
        "label": "Užklausų miksui",
        "help": "Daugiausia tiek ištraukų vienam miksui, ilgiausios spragos pirmiausia."
      },
      "service_max_per_hour": {
        "label": "Užklausų per valandą",
        "help": "Valandos riba visiems miksams. Jei paslauga atsisako (HTTP 429 arba pasiekta riba), daroma pertrauka – be pakartojimų."
      },
      "snippet_seconds": {
        "label": "Ištraukos trukmė",
        "help": "Kiekvienos siunčiamos ištraukos trukmė. Paprastai užtenka 10–12 s."
      }
    },
    "recog_status": {
      "title": "Indekse jūsų kūrinių: {n}",
      "detail": "{size} MB · iš aplanko: {folder} · neperskaitomų: {failed}",
      "help": "Kuriamas neprisijungus su ffmpeg, po vieną failą žemu prioritetu. Nauji kūriniai pridedami automatiškai prieš kiekvieną peržiūrą.",
      "button": "Atnaujinti indeksą",
      "all": "Perkurti viską",
      "all_title": "Perskaityti visus kūrinius iš naujo (pvz. pakeitus failus)",
      "running": "Indeksuojama … {done} / {total}",
      "done": "Indeksas atnaujintas: pridėta {n}, neperskaitomų {failed}.",
      "cancelled": "Indeksas pristabdytas po {n} – tęs kitą kartą.",
      "no_tools_title": "Atpažinimas nepasiekiamas",
      "no_numpy": "Kūrinių atpažinimui reikia Python paketo numpy. Paleiskite setup.ps1 dar kartą arba atnaujinkite programą.",
      "no_ffmpeg": "Kūrinių atpažinimui reikia ffmpeg (bin\\ffmpeg.exe, įdiegia setup.ps1). Nustatymai › Priežiūra rodo būseną.",
      "ram": "{ram} MB atminties atpažinimo metu",
      "ram_high": "Atpažįstant miksą indeksui reikia apie {ram} MB atminties (paskui atlaisvinama). Trumpesnis „Ilgiausias atskiras kūrinys“ arba mažiau aplanko kūrinių ją sumažina.",
      "stale": "Kūrinių aplankas nepasiekiamas – jo kūriniai lieka indekse, kol jis vėl bus pasiekiamas."
    },
    "recog_key": {
      "label": "API raktas",
      "help": "Jūsų paslaugos raktas. Saugomas Windows kredencialų tvarkytuvėje – niekada config.yaml ar žurnale.",
      "ph": "Įklijuokite API raktą",
      "kept": "Išsaugotas – rašykite, kad pakeistumėte",
      "save": "Išsaugoti raktą",
      "stored_short": "išsaugotas",
      "stored_title": "Išsaugotas Windows kredencialų tvarkytuvėje",
      "session_title": "Laikomas tik iki programos uždarymo (kredencialų tvarkytuvės nėra)",
      "forget": "Pamiršti",
      "usage": "Šią valandą {hour} iš {max} užklausų · šį mėnesį {month}",
      "backoff": "Paslauga atmetė užklausas – pristabdyta iki {time}.",
      "consent_needed": "Niekas nesiunčiama, kol aukščiau neleisite siųsti ištraukų.",
      "saved": "API raktas išsaugotas.",
      "forgotten": "API raktas pamirštas."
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
        "auto": "Automatinė (sistemos kalba)"
      }
    },
    "player": {
      "mode": {
        "internal": "Integruotas grotuvas (rekomenduojama)",
        "external": "Numatytasis „Windows“ grotuvas"
      },
      "resume": {
        "ask": "Klausti",
        "auto": "Automatiškai",
        "off": "Išjungta"
      }
    },
    "download": {
      "audio_format": {
        "mp3": "MP3",
        "original": "Originalas (Opus/M4A, be konvertavimo)"
      },
      "mp3_quality": {
        "320": "320 kbps CBR",
        "v0": "V0 VBR"
      }
    },
    "network": {
      "cookies_from_browser": {
        "none": "Išjungta",
        "edge": "Edge",
        "chrome": "Chrome",
        "firefox": "Firefox",
        "brave": "Brave"
      }
    },
    "media_server": {
      "type": {
        "off": "Išjungta",
        "plex": "Plex",
        "jellyfin": "Jellyfin"
      }
    },
    "throttle": {
      "pace": {
        "gentle": "Tausojantis",
        "more": "Daugiau rezultatų ir detalių",
        "unlimited": "Be atodairos"
      }
    },
    "tempo": {
      "write_tags": {
        "off": "Išjungta",
        "own": "Savi failai",
        "all": "Visi failai"
      }
    },
    "dj_export": {
      "csv_delimiter": {
        "comma": "Kablelis",
        "semicolon": "Kabliataškis"
      }
    },
    "recognition": {
      "service": {
        "off": "Išjungta",
        "audd": "AudD"
      }
    }
  },
  "dlg": {
    "block": {
      "title": "Blokuoti kanalą",
      "text": "Vaizdo įrašai iš „{ch}“ nebebus rodomi. Atšaukti galima skiltyje Nustatymai › Filtrai ir raktažodžiai.",
      "ok": "Blokuoti"
    },
    "ignore_all": {
      "title": "Ignoruoti radinius",
      "text": {
        "one": "Pažymėti {n} gautų radinių kaip ignoruojamus? Jie nebus atsisiunčiami ir nebebus rodomi gautuose.",
        "few": "Pažymėti {n} gautų radinių kaip ignoruojamus? Jie nebus atsisiunčiami ir nebebus rodomi gautuose.",
        "many": "Pažymėti {n} gautų radinių kaip ignoruojamus? Jie nebus atsisiunčiami ir nebebus rodomi gautuose.",
        "other": "Pažymėti {n} gautų radinių kaip ignoruojamus? Jie nebus atsisiunčiami ir nebebus rodomi gautuose."
      },
      "ok": "Ignoruoti"
    },
    "del_source": {
      "title": "Ištrinti šaltinį",
      "text": "Pašalinti „{name}“ iš stebimų šaltinių? Jau atsisiųsti miksai išsaugomi."
    },
    "del_mix": {
      "title": "Ištrinti miksą",
      "text": "„{title}“ pašalinamas iš bibliotekos, o failas ištrinamas iš disko:",
      "ok": "Ištrinti failą",
      "warn": "<b>To atšaukti negalima.</b> Garso failas ir susijęs .cue failas ištrinami. Miksas pažymimas kaip „ignoruojamas“ ir <b>nebus atsisiunčiamas dar kartą</b>.",
      "meta": "{dur} · {size}"
    },
    "outside_mix": {
      "title": "Pašalinti tik įrašą",
      "text": "Failas „{title}“ yra už dabartinio paskirties aplanko ribų, todėl nebus ištrintas:",
      "ok": "Pašalinti tik įrašą",
      "warn": "Failas lieka nepaliestas ten, kur yra. Įrašas dingsta iš bibliotekos, miksas pažymimas kaip „ignoruojamas“ ir <b>nebus atsisiunčiamas dar kartą</b>."
    },
    "remove_mix": {
      "title": "Pašalinti įrašą",
      "text": "Failas „{title}“ nerastas išsaugotoje vietoje:",
      "ok": "Pašalinti įrašą",
      "warn": "Įrašas dingsta iš bibliotekos. Miksas pažymimas kaip „ignoruojamas“ ir <b>nebus atsisiunčiamas dar kartą</b>. Jei failas yra kitur, jis lieka nepaliestas."
    },
    "backoff": {
      "title": "Panaikinti pauzę",
      "ok": "Vis tiek panaikinti",
      "text": "Blokavimo laikas jus saugo: {p} signalizavo, kad gauta per daug užklausų.",
      "warn": "<b>Panaikinkite tik jei tikrai žinote, kad blokavimas baigėsi.</b> Jei programa vėl kreipsis per anksti, {p} gali apriboti jūsų IP ilgesniam laikui arba visam laikui."
    },
    "reset_all": {
      "title": "Atstatyti viską",
      "text": "Visi nustatymai visuose skirtukuose nedelsiant nustatomi į numatytuosius ir įrašomi.",
      "ok": "Atstatyti"
    },
    "series_delete": {
      "title": "Ištrinti seriją?",
      "text": "„{name}“ ir jos laidos bus ištrintos.",
      "warn": {
        "one": "{n} miksas praras priskyrimą.",
        "few": "{n} miksai praras priskyrimą.",
        "many": "{n} mikso praras priskyrimą.",
        "other": "{n} miksų praras priskyrimą."
      }
    },
    "series_hide": {
      "title": "Slėpti seriją?",
      "text": "„{name}“ nebebus atpažįstama. Ją grąžinsite pasirinkę „Rodyti paslėptas“."
    },
    "series_reset": {
      "title": "Atstatyti integruotas serijas?",
      "text": "Visos integruotos serijos grįš į pradinę būseną, paslėptos vėl atsiras. Jūsų serijos liks.",
      "ok": "Atstatyti"
    },
    "reupload_del": {
      "title": "Ištrinti pakartotinį įkėlimą?",
      "ok": "Ištrinti failą",
      "text": "„{title}“ tikriausiai yra tas pats miksas kaip „{of}“. Ištrinti šį naujesnį failą?",
      "note": "Originalas lieka. Įrašas pažymimas „ignoruojamas“ ir daugiau nesiunčiamas."
    },
    "pace": {
      "title": "Perjungti į „Be atodairos“?",
      "text": "Tada HCLoader siųs užklausas į YouTube be jokių pauzių ir be valandinės ribos.",
      "ok": "Naudoti savo rizika"
    },
    "restore": {
      "title": "Atkurti atsarginę kopiją",
      "text": "Dabartinė biblioteka, nustatymai ir archyvas bus pakeisti kopijos turiniu.",
      "file": "Failas",
      "created": "Sukurta",
      "version": "HCLoader",
      "library": "Turinys",
      "counts": {
        "one": "{n} setas · šaltinių: {sources} · grojaraščių: {playlists}",
        "few": "{n} setai · šaltinių: {sources} · grojaraščių: {playlists}",
        "many": "{n} seto · šaltinių: {sources} · grojaraščių: {playlists}",
        "other": "{n} setų · šaltinių: {sources} · grojaraščių: {playlists}"
      },
      "migrate": "Kopija senesnė (duomenų bazės versija {from}) ir bus atnaujinta iki versijos {to}.",
      "stripped": "Slaptažodžiai kopijoje nebuvo išsaugoti – dabartiniai lieka.",
      "warn": "Pirmiausia dabartinė būsena įrašoma kaip atsarginė kopija. Po to programa persikrauna.",
      "ok": "Atkurti"
    }
  },
  "toast": {
    "enqueued": {
      "one": "Į eilę pridėtas {n} miksas",
      "few": "Į eilę pridėti {n} miksai",
      "many": "Į eilę pridėta {n} miksų",
      "other": "Į eilę pridėta {n} miksų"
    },
    "enqueued_none": "Nieko nepridėta – jau eilėje arba atsisiųsta",
    "enqueued_skipped": "Praleista: {n}",
    "queue_cancelled": "Atšaukta: {title}",
    "queue_removed": "Pašalinta: {title}",
    "queue_retry": "Vėl įtraukta į eilę: {title}",
    "queue_paused": "Eilė pristabdyta",
    "queue_resumed": "Eilė tęsiama",
    "new_run": "Pradėtas naujas paleidimas",
    "ignored": "Ignoruojama: {title}",
    "unignored": "Vėl matoma: {title}",
    "ignored_n": {
      "one": "Ignoruotas {n} radinys",
      "few": "Ignoruoti {n} radiniai",
      "many": "Ignoruota {n} radinių",
      "other": "Ignoruota {n} radinių"
    },
    "opening": "Atidaroma {p} naršyklėje …",
    "watch_added": "Pridėta prie stebimų: {ch}",
    "blocked": "Kanalas užblokuotas: {ch}",
    "genre_set": "Žanras nustatytas: {genre}",
    "done": "Atsisiųsta: {title}",
    "failed": "Nepavyko: {title} – {error}",
    "wl_started": {
      "one": "Tikrinami stebimi šaltiniai (šaltinių: {n}, ribojant spartą) …",
      "few": "Tikrinami stebimi šaltiniai (šaltinių: {n}, ribojant spartą) …",
      "many": "Tikrinami stebimi šaltiniai (šaltinių: {n}, ribojant spartą) …",
      "other": "Tikrinami stebimi šaltiniai (šaltinių: {n}, ribojant spartą) …"
    },
    "wl_started_one": "Tikrinama „{name}“ …",
    "wl_none": "Nėra aktyvaus šaltinio – nėra ką tikrinti",
    "wl_done": {
      "one": "Stebimi šaltiniai patikrinti (šaltinių: {n}): nieko naujo",
      "few": "Stebimi šaltiniai patikrinti (šaltinių: {n}): nieko naujo",
      "many": "Stebimi šaltiniai patikrinti (šaltinių: {n}): nieko naujo",
      "other": "Stebimi šaltiniai patikrinti (šaltinių: {n}): nieko naujo"
    },
    "wl_done_found": {
      "one": "Stebimi šaltiniai patikrinti – naujų radinių: {n}",
      "few": "Stebimi šaltiniai patikrinti – naujų radinių: {n}",
      "many": "Stebimi šaltiniai patikrinti – naujų radinių: {n}",
      "other": "Stebimi šaltiniai patikrinti – naujų radinių: {n}"
    },
    "wl_errors": {
      "one": "Šaltinių su klaidomis: {n}",
      "few": "Šaltinių su klaidomis: {n}",
      "many": "Šaltinių su klaidomis: {n}",
      "other": "Šaltinių su klaidomis: {n}"
    },
    "source_added": "Šaltinis pridėtas: {name}",
    "source_saved": "Šaltinis įrašytas: {name}",
    "source_deleted": "Šaltinis ištrintas: {name}",
    "retagged": "Pažymėta iš naujo: {title}",
    "retagged_moved": "Pažymėta iš naujo ir perkelta: {title} → {path}",
    "deleted": "Ištrinta: {title}",
    "removed": "Įrašas pašalintas: {title}",
    "folder_opening": "Atidaromas aplankas …",
    "copied": {
      "one": "Nukopijuota {n} eilutė",
      "few": "Nukopijuotos {n} eilutės",
      "many": "Nukopijuota {n} eilučių",
      "other": "Nukopijuota {n} eilučių"
    },
    "copy_failed": "Nukopijuoti nepavyko",
    "copy_none": "Nėra matomų eilučių",
    "settings_saved": "Nustatymai įrašyti",
    "settings_errors": {
      "one": "{n} įvestis neteisinga",
      "few": "{n} įvestys neteisingos",
      "many": "{n} įvesčių neteisingos",
      "other": "{n} įvesčių neteisingos"
    },
    "backoff_cleared": "Pauzė ({p}) panaikinta rankiniu būdu",
    "genre_moved": "Žanras: {genre} – perkelta į {path}",
    "genre_retagged": "Žanras: {genre} – žymos atnaujintos",
    "genre_entry_only": "Žanras: {genre} – pakeistas tik įrašas, failas nepasiekiamas",
    "genre_failed": "Žanro nustatyti nepavyko: {error}",
    "task_created": "Užduotis sukurta „Windows“ užduočių planuoklyje",
    "task_removed": "Užduotis pašalinta",
    "updated": "Atnaujinta iki yt-dlp {v}",
    "up_to_date": "Jau naujausia versija (yt-dlp {v})",
    "update_failed": "Atnaujinti nepavyko",
    "restart_required": "Atnaujinta – paleiskite HCLoader iš naujo, kad paieška ir atsisiuntimai vėl veiktų",
    "backup_done": "Atsarginė kopija sukurta: {path}",
    "reset_all": "Visi nustatymai atstatyti",
    "festival_entry_only": "„{name}“ išsaugota tik įraše – failas nepasiekiamas",
    "series_saved": "Serija „{name}“ išsaugota",
    "series_deleted": "Serija „{name}“ ištrinta",
    "series_hidden": "Serija „{name}“ paslėpta",
    "series_reset": "Integruotos serijos atkurtos",
    "assign_done": "Festivaliai priskirti: naujų {assigned}, pasiūlymų {suggested}",
    "assign_cancelled": "Priskyrimas nutrauktas: naujų {assigned}, pasiūlymų {suggested}",
    "analysis_done": "Garsumas išanalizuotas: failų {n} (nepavyko {failed})",
    "analysis_cancelled": "Analizė atšaukta po {n} failų",
    "fp_done": "Biblioteka palyginta: failų {n}, tikėtinų pakartotinių įkėlimų {found}",
    "fp_cancelled": "Palyginimas atšauktas, apdorota failų: {n}",
    "backup_file_done": "Atsarginė kopija įrašyta: {path}",
    "restored": "Atsarginė kopija atkurta",
    "restored_reload": "Atsarginė kopija atkurta – perkraunama …",
    "diag_done": "Diagnostikos paketas įrašytas: {path}",
    "tempo_done": "BPM ir tonacija išmatuoti: {n} failai ({failed} nepavyko)",
    "tempo_cancelled": "BPM matavimas atšauktas po {n} failų"
  },
  "upd": {
    "available": "Yra versija {v}",
    "available_sub": "Įdiegta: {cur}",
    "download": "Atsisiųsti",
    "notes": "Pakeitimai",
    "later": "Vėliau",
    "close": "Uždaryti",
    "cancel": "Atšaukti",
    "retry": "Bandyti dar kartą",
    "downloading": "Atsisiunčiamas naujinimas {v}",
    "phase_download": "Atsisiuntimas",
    "phase_verify": "Patikra",
    "phase_prepare": "Paruošimas",
    "ready": "Naujinimas {v} paruoštas",
    "ready_sub": "Norint įdiegti, HCLoader trumpam uždaromas ir paleidžiamas iš naujo.",
    "restart_now": "Paleisti iš naujo dabar",
    "on_exit": "Išeinant",
    "applying": "Diegiamas naujinimas …",
    "applying_sub": "HCLoader tuoj užsidarys ir bus paleistas iš naujo.",
    "error": "Programos naujinimas nepavyko",
    "blocked": "Automatinis naujinimas neįmanomas",
    "notes_title": "Versijos {v} pakeitimai",
    "notes_empty": "Laidimo pastabų nėra.",
    "notes_link": "Laida GitHub",
    "notes_all": "Rodyti visus pakeitimus",
    "notes_less": "Rodyti tik svarbiausius",
    "confirm_title": "Paleisti iš naujo dabar?",
    "confirm_ok": "Paleisti iš naujo",
    "confirm_text": "HCLoader uždaromas, naujinimas įdiegiamas ir programa paleidžiama iš naujo. Vykstantis atsisiuntimas nutraukiamas ir lieka eilėje. Muzika, nustatymai ir duomenų bazė nesikeičia.",
    "on_exit_toast": "Naujinimas bus įdiegtas HCLoader užsidarant.",
    "later_toast": "Naujinimas lieka paruoštas ir bus pasiūlytas dar kartą kitą kartą paleidus.",
    "section_label": "HCLoader versija",
    "section_help": "Naujos versijos gaunamos iš GitHub. Naujinimai nepaliečia duomenų, nustatymų ir muzikos; prieš duomenų bazės migraciją automatiškai sukuriama atsarginė kopija.",
    "current": "Įdiegta",
    "latest": "Naujausia",
    "checked": "Paskutinė patikra",
    "check_now": "Patikrinti dabar",
    "checking": "Tikrinama …",
    "st_idle": "Naujausia versija",
    "st_available": "Yra nauja versija",
    "st_checking": "Tikrinama …",
    "st_downloading": "Atsisiunčiama …",
    "st_ready": "Paruošta diegti",
    "st_applying": "Diegiama …",
    "st_error": "Klaida",
    "st_unknown": "Dar netikrinta",
    "up_to_date": "HCLoader naujausios versijos (v{v})",
    "portable": "Nešiojamoji versija",
    "installed": "Įdiegta (setup)",
    "git": "Git kopija",
    "from_repo": "iš {repo} (ne oficialus šaltinis)",
    "unverified": "be kontrolinės sumos (patikrintas tik ZIP vientisumas)",
    "rn_label": "Leidimo pastabos",
    "rn_help": "Kas pasikeitė kiekvienoje versijoje – iš kartu pateiktų pastabų (veikia ir be ryšio).",
    "rn_older": "Senesnė",
    "rn_newer": "Naujesnė",
    "rn_pos": "{i} iš {n}",
    "rn_installed": "įdiegta",
    "rn_empty": "Leidimo pastabų nerasta.",
    "rn_version": "Versija",
    "notes_more": "daugiau"
  },
  "err": {
    "generic": "Nežinoma klaida",
    "bridge": "Klaida „{name}“: {msg}",
    "boot": "Paleisti nepavyko: {msg}",
    "no_backend": "Nėra ryšio su serverio dalimi"
  },
  "fatal": {
    "title": "Ryšys su serverio dalimi nutrūko",
    "text": "Sąsaja negavo atsakymo iš Python HCLoader dalies. Nerodoma ir neišsaugoma nieko, kas nėra tikra.",
    "waiting": "Vis dar laukiama serverio dalies …",
    "reload": "Įkelti iš naujo",
    "diag": "Diagnostikos paketas",
    "diag_hint": "Neįmanoma be serverinės dalies. Paleiskite HCLoader su --diagnostics arba pridėkite failus iš aplanko „logs“ vietoje %APPDATA%\\HCLoader."
  },
  "fest": {
    "all": "Visos serijos",
    "other": "Kita / nepriskirta",
    "other_hint": "Be festivalio",
    "sets": {
      "one": "{n} setas",
      "few": "{n} setai",
      "many": "{n} seto",
      "other": "{n} setų"
    },
    "editions": {
      "one": "{n} laida",
      "few": "{n} laidos",
      "many": "{n} laidos",
      "other": "{n} laidų"
    },
    "suggestions": {
      "one": "{n} pasiūlymas",
      "few": "{n} pasiūlymai",
      "many": "{n} pasiūlymo",
      "other": "{n} pasiūlymų"
    },
    "all_years": "Visi",
    "no_stage": "Be scenos",
    "kind": {
      "festival": "Festivalis",
      "radio": "Radijo laida",
      "podcast": "Tinklalaidė"
    },
    "set_type": {
      "live_set": "Gyvas setas",
      "closing_ceremony": "Uždarymo ceremonija",
      "opening": "Atidarymas",
      "endshow": "Endshow",
      "full_show": "Visas šou",
      "warm_up": "Apšilimas",
      "anthem": "Himnas",
      "episode": "Epizodas"
    },
    "change": "keisti festivalį",
    "change_manual": "nustatyta rankiniu būdu, spustelėkite, kad pakeistumėte",
    "add": "Nustatyti festivalį ar seriją",
    "suggested": "Neužtikrintas pasiūlymas: {name}",
    "accept": "Priimti pasiūlymą",
    "p_title": "Festivalis / serija",
    "p_search": "Ieškoti serijos …",
    "p_none": "Be festivalio",
    "p_no_match": "Serijų nerasta",
    "p_year": "Metai",
    "p_variant": "Variantas",
    "p_stage": "Scena",
    "p_type": "Seto tipas",
    "p_apply": "Taikyti",
    "p_auto": "Grąžinti automatinį"
  },
  "backfill": {
    "action": "Nuskaityti viską (vieną kartą)",
    "action_title": "Vieną kartą nuskaityti visą šio šaltinio sąrašą puslapis po puslapio – nauji radiniai keliauja į gautuosius",
    "again_title": "Nuskaityti viską dar kartą – pridedami tik dar nežinomi įrašai",
    "search_title": "Ne išsaugotoms paieškoms – paieška grąžina daugiausia 100 rezultatų",
    "why_open": "Nuskaitymas jau pradėtas – pristabdykite arba atšaukite jį po pavadinimu",
    "st_pending": "Laukia",
    "st_running": "Nuskaitoma …",
    "st_paused": "Pristabdyta",
    "progress": "{n} / ~{total}",
    "progress_cap": "{n} / daug. {cap}",
    "added": "+{n} gautuosiuose",
    "done_short": "Viskas nuskaityta {date}",
    "done_title": "Visiškai nuskaityta: {date} · įrašų: {n}",
    "note_title": "Paskutinis pertraukimas",
    "pause": "Pristabdyti",
    "resume": "Tęsti",
    "cancel": "Atšaukti",
    "keep": "Toliau skaityti",
    "dlg_title": "Nuskaityti viską iš „{name}“?",
    "dlg_text": "Vieną kartą nuskaito visą šio šaltinio sąrašą puslapis po puslapio – plokščiai ir pigiai, per ribotuvą; nieko neatsisiunčiama. Radiniai, praeinantys jūsų filtrus, keliauja į <b>gautuosius</b>, net šaltiniuose su automatiniu atsisiuntimu. Jau žinomi vaizdo įrašai niekada nepridedami du kartus.",
    "dlg_requests": "užklausų",
    "dlg_time": "trukmė",
    "dlg_entries": "įrašų",
    "dlg_known": "Žinoma iš paskutinio patikrinimo: įrašų – <b>{n}</b>.",
    "dlg_unknown": "Dydis nežinomas – atsargiai įvertinta maksimaliam {cap} įrašų skaičiui.",
    "dlg_capped": "Nuskaitomi tik pirmieji {cap} įrašų (Nustatymai › Tvarkaraštis).",
    "dlg_resume": "Tęsia po {n} jau nuskaitytų įrašų; jų puslapiai pirmiausia užklausiami iš naujo.",
    "dlg_headless": "Per didelis suplanuotam paleidimui ({n} užklausų per valandą): jei programa uždaroma anksčiau, tęsiama tik programoje.",
    "dlg_pace": "Daugiausia {n} užklausų per valandą, tolygiai paskirstytų. Backoff (HTTP 429 / botų patikra), programos uždarymas ar klaida tik pertraukia – vėliau tęsiama automatiškai. Pristabdyti ar atšaukti galite bet kada.",
    "dlg_ok": "Pradėti nuskaitymą",
    "dlg_ok_resume": "Toliau skaityti",
    "dlg_cancel_title": "Atšaukti nuskaitymą?",
    "dlg_cancel_text": "„{name}“ nuskaitymas sustoja, o pažanga atmetama. Gautuosiuose jau esantys radiniai lieka.",
    "toast_started": "„{name}“ nuskaitoma visa – vyksta fone",
    "toast_done": "„{name}“ nuskaityta visa – +{n} gautuosiuose",
    "toast_paused": "„{name}“ pristabdyta – tęskite mygtuku „Tęsti“",
    "toast_cancelled": "„{name}“ nuskaitymas atšauktas"
  },
  "collector": {
    "nav": "Rinkėjas",
    "open_title": "Festivalių rinkėjas: surink visus vienų festivalio metų setus pagal kontrolinį sąrašą",
    "title": "Festivalių rinkėjas",
    "sub": "Visi vienų festivalio metų setai – pagal tvarkaraštį, su kontroliniu sąrašu",
    "back_library": "Atgal į biblioteką",
    "back_list": "Visi kontroliniai sąrašai",
    "collect": "Rinkti šiuos metus",
    "collect_title": "Visų setų kontrolinis sąrašas: {name} – rask trūkstamus setus ir atsisiųsk juos",
    "open_checklist": "Sąrašas {n} / {total}",
    "sets": "Setai",
    "lists": "Kontroliniai sąrašai",
    "card_empty": "Setų dar nėra",
    "new_title": "Naujas kontrolinis sąrašas",
    "new_text": "Pasirink festivalį ir metus. Setai imami iš organizatoriaus grojaraščio, įklijuoto tvarkaraščio arba pridėto failo.",
    "new_ok": "Atverti sąrašą",
    "f_series": "Festivalis / serija",
    "f_series_ph": "Pasirinkti …",
    "f_series_other": "Radijo laidos ir tinklalaidės",
    "err_series": "Pasirink festivalį arba seriją.",
    "err_year": "Įvesk festivalio metus.",
    "empty_title": "Kontrolinio sąrašo dar nėra",
    "empty_text": "Kontrolinis sąrašas išvardija kiekvieną vienų festivalio metų setą ir parodo, ką jau turi.",
    "step1": "Viršuje pasirink festivalį ir metus.",
    "step2": "Importuok organizatoriaus grojaraštį arba įklijuok tvarkaraštį.",
    "step3": "Nuimk varneles nuo to, ko nenori, surask trūkstamus setus ir atsisiųsk.",
    "delete": "Ištrinti sąrašą",
    "dlg_delete_title": "Ištrinti kontrolinį sąrašą?",
    "dlg_delete_text": "Kontrolinis sąrašas „{name}“ pašalinamas su visomis eilutėmis. Vykstanti paieška sustoja.",
    "dlg_delete_keep": "Atsisiųsti failai, bibliotekos įrašai ir išsaugoti atitikmenys lieka.",
    "toast_deleted": "Kontrolinis sąrašas „{name}“ ištrintas",
    "in_library": "Bibliotekoje: {n}",
    "show_library": "Rodyti bibliotekoje ({n})",
    "more": "Daugiau",
    "st": {
      "found": "Rasta",
      "queued": "Eilėje",
      "downloaded": "Atsisiųsta",
      "missing": "Trūksta",
      "ignored": "Ignoruojama"
    },
    "filter_status": "Rodyti tik: {name}",
    "sources": "Šaltiniai",
    "src_playlist": "Importuoti organizatoriaus grojaraštį",
    "src_paste": "Įklijuoti tvarkaraštį",
    "files": "Pridėti tvarkaraščiai",
    "src_add": "Pridėti eilutę",
    "all_stages": "Visos scenos",
    "all_days": "Visos dienos",
    "no_day": "Be dienos",
    "search": "Filtruoti pagal DJ …",
    "col_dj": "DJ / setas",
    "col_when": "Diena / laikas",
    "col_status": "Būsena",
    "col_match": "Rastas vaizdo įrašas",
    "source": {
      "playlist": "Grojaraštis",
      "timetable": "Tvarkaraštis",
      "file": "Tvarkaraščio failas",
      "manual": "Pridėta ranka"
    },
    "edited": "Pakeista ranka – šios reikšmės galioja ir po vėlesnių importų",
    "check_title": "Rinkti šį setą",
    "all_title": "Žymėti visus / nė vieno (rodomos eilutės)",
    "m_none": "Dar neieškota",
    "m_searched": "Nieko nerasta ({date})",
    "confirm": "Patvirtinti",
    "confirm_title": "Neaiškus atitikmuo – patvirtink, kad tai tinkamas setas",
    "reject_title": "Ne šis vaizdo įrašas – šiai eilutei jo daugiau nesiūlyti",
    "reject": "Atmesti atitikmenį",
    "candidates": "Kiti atitikmenys: {n}",
    "candidates_head": "Naudoti kitą atitikmenį",
    "ignore": "Ignoruoti šį setą",
    "unignore": "Nebeignoruoti",
    "delete_row": "Ištrinti eilutę",
    "f_artist": "DJ / atlikėjas",
    "f_day": "Diena",
    "f_start": "Pradžia",
    "f_end": "Pabaiga",
    "add_ok": "Pridėti",
    "err_artist": "DJ / atlikėjas privalomas.",
    "none_title": "Eilučių nėra",
    "none_text": "Nė viena eilutė neatitinka dabartinių filtrų.",
    "rows_empty_title": "Šis kontrolinis sąrašas tuščias",
    "rows_empty_text": "Pradėk nuo oficialaus organizatoriaus grojaraščio – viena paprasta užklausa dažniausiai apima daugumą setų. Arba įklijuok tvarkaraštį kaip tekstą.",
    "checked_of": "iš {total} pažymėta",
    "select_all": "Žymėti visus",
    "select_none": "Nė vieno",
    "shown": "Rodoma eilučių: {n} iš {total}",
    "to_confirm": "Patvirtinti: {n}",
    "to_confirm_title": "Neaiškūs atitikmenys laukia tavo patvirtinimo – spustelėk, kad matytum tik juos",
    "find": "Ieškoti trūkstamų setų ({n})",
    "find_again": "Ieškoti iš naujo ({n})",
    "find_title": "Ieško pažymėtų setų be atitikmens po vieną ir ramiu tempu – pirmiausia parodo įvertinimą",
    "find_again_title": "Visų setų jau ieškota – iš naujo ieškoti tų, kurie be atitikmens",
    "find_none": "Nėra ko ieškoti – kiekvienas pažymėtas setas turi atitikmenį",
    "find_running": "Paieška vyksta",
    "queue": "Atsisiųsti pažymėtus ({n})",
    "queue_title": "Įtraukti visus pažymėtus patvirtintus setus į atsisiuntimų eilę",
    "queue_none": "Nėra ko atsisiųsti – nėra pažymėto seto su patvirtintu, dar neatsisiųstu atitikmeniu",
    "job_pending": "Laukiama",
    "job_running": "Ieškoma …",
    "job_paused": "Pristabdyta",
    "job_hits": "Rasta: {n}",
    "job_cancel": "Stabdyti",
    "job_resume": "Tęsti",
    "imp_running": "Skaitomas grojaraštis …",
    "imp_entries": "Įrašų: {n}",
    "imp_hint": "paprasta užklausa, puslapis po puslapio",
    "imp_busy": "Vienas grojaraštis jau skaitomas",
    "imp_added": "naujų: {n}",
    "imp_merged": "sujungta: {n}",
    "imp_matched": "rasta bibliotekoje: {n}",
    "imp_unchecked": "be varnelės (per trumpi / aftermovie): {n}",
    "imp_invalid": "netinkamų: {n}",
    "pl_title": "Importuoti organizatoriaus grojaraštį",
    "pl_text": "Oficialus organizatoriaus livesetų grojaraštis yra pigiausias šaltinis: viena paprasta užklausa, niekas neatsisiunčiama. Kiekvienas įrašas tampa patvirtinta eilute; DJ, scena ir seto tipas imami iš pavadinimo.",
    "pl_url": "Grojaraščio nuoroda",
    "pl_hint": "„YouTube“ grojaraštis arba „SoundCloud“ setas. Per trumpi įrašai, aftermovie ir anonsai pridedami be varnelės. Tvarkaraščio eilutės gauna atitinkamą vaizdo įrašą.",
    "pl_ok": "Importuoti",
    "pl_err_empty": "Įklijuok grojaraščio nuorodą.",
    "toast_pl_started": "Skaitomas grojaraštis – vyksta fone",
    "toast_pl_done": "Grojaraštis perskaitytas –",
    "toast_pl_cancelled": "Grojaraščio importas sustabdytas –",
    "tt_title": "Įklijuoti tvarkaraštį – {name}",
    "tt_text": "Įklijuokite tvarkaraštį kaip tekstą arba lentelę. Peržiūroje matyti, kaip perskaityta kiekviena eilutė: koreguokite interpretaciją ar atskiras eilutes, kol viskas bus teisinga. Niekas neišsaugoma, kol neimportuosite.",
    "tt_input": "Tvarkaraštis",
    "tt_preview": "Peržiūra",
    "tt_placeholder": "Saturday – RED\n18:00 – 19:00 Headhunterz\n19:00 – 20:00 Sub Zero Project (Live)\n\nBLUE\nRebelion | 21:00–22:00",
    "tt_empty": "Čia atsiras atpažinti setai.",
    "tt_nothing": "Dar neatpažintas nė vienas setas.",
    "tt_sum": "Setų: {n}",
    "tt_days": "Dienų: {n}",
    "tt_stages": "Scenų: {n}",
    "tt_skipped": "Nesuprastų eilučių: {n}",
    "tt_ok": "Importuoti ({n})",
    "tt_edit_hint": "Pasirinkite, kaip skaitoma eilutė, taisykite langelius čia pat arba praleiskite eilutę. Pakeitus įklijuotą tekstą, jis nuskaitomas iš naujo.",
    "tt_map": "Interpretacija",
    "tt_map_empty": "Įklijuokite tvarkaraštį – skaitymo parinktys atsiras čia.",
    "tt_read_as": "Skaityti kaip",
    "tt_mode_text": "Tekstas",
    "tt_mode_table": "Lentelė",
    "tt_sep": "Skirtukas",
    "tt_sep_tab": "Tabuliacija",
    "tt_sep_semicolon": "Kabliataškis ;",
    "tt_sep_comma": "Kablelis ,",
    "tt_sep_pipe": "Vertikali juosta |",
    "tt_header": "Pirma eilutė yra antraštė",
    "tt_columns": "Stulpeliai",
    "tt_col": "Stulpelis {n}",
    "tt_col_role": "Stulpelio {n} reikšmė",
    "tt_role_artist": "DJ / atlikėjas",
    "tt_role_stage": "Scena",
    "tt_role_day": "Diena",
    "tt_role_time": "Laikas (pradžia–pabaiga)",
    "tt_role_start": "Pradžia",
    "tt_role_end": "Pabaiga",
    "tt_role_set_type": "Seto tipas",
    "tt_role_ignore": "Praleisti",
    "tt_stage_from": "Scena iš",
    "tt_stage_auto": "Automatiškai",
    "tt_stage_headings": "Antraščių eilutės",
    "tt_stage_prefix": "Eilutės pradžia (RED: …)",
    "tt_stage_none": "Be scenos",
    "tt_times": "Laikai yra",
    "tt_times_auto": "Automatiškai",
    "tt_times_start": "Tik pradžia",
    "tt_times_range": "Pradžia–pabaiga (pabaiga iš kito seto)",
    "tt_times_none": "Ignoruojami",
    "tt_tz": "Laiko juostos poslinkis (valandomis)",
    "tt_tz_hint": "Pridedama prie kiekvieno laiko, pvz., 1 arba -6. 0 palieka laikus kaip įklijuota.",
    "tt_join": "Sujungti perkeltas eilutes",
    "tt_timed_only": "Setai yra tik eilutės su laiku",
    "tt_credits": "Pašalinti MC nuorodas",
    "tt_reset": "Atstatyti",
    "tt_remembered": "Interpretacija įsiminta: {name}",
    "tt_h_read": "Skaityti kaip",
    "tt_h_line": "Įklijuota eilutė",
    "tt_line_role": "Kaip skaitoma {n} eilutė",
    "tt_kind_auto": "Auto: {kind}",
    "tt_kind_reset": "Automatiškai",
    "tt_kind_set": "Setas",
    "tt_kind_stage": "Scenos antraštė",
    "tt_kind_day": "Dienos antraštė",
    "tt_kind_ignore": "Praleisti",
    "tt_kind_skip": "Nesuprasta",
    "tt_kind_info": "Seto dalis",
    "tt_kind_header": "Antraštės eilutė",
    "tt_kind_joined": "Sujungta su eilute aukščiau",
    "tt_label": "Antraštės tekstas",
    "tt_show_all": "Rodyti visas eilutes ({n})",
    "tt_show_less": "Rodyti pirmas eilutes ({n})",
    "tt_dup": "dublikatas – importuojamas vieną kartą",
    "toast_tt": "Tvarkaraštis importuotas –",
    "files_text": "Tvarkaraščiai, prižiūrimi „HCLoader“ saugykloje ir pateikiami su atnaujinimais. Importas sukuria atitinkamų metų kontrolinį sąrašą.",
    "files_empty_title": "Tvarkaraščių dar nepridėta",
    "files_empty": "Pridedami tik įrodomai teisingi tvarkaraščiai – šioje versijoje jų dar nėra. Verčiau įklijuok tvarkaraštį kaip tekstą.",
    "files_how_title": "Prisidėk tvarkaraščiu",
    "files_how": "Vienas JSON failas vieniems metams: setai (atlikėjas, scena, diena, pradžia, pabaiga) ir nuoroda į oficialų tvarkaraštį kaip šaltinis. Pateik jį kaip „issue“ arba „pull request“ svetainėje „GitHub“; formatą aprašo README šalia failų.",
    "files_meta": "Setų: {n} · atnaujinta {date}",
    "files_source": "oficialus šaltinis",
    "files_import": "Importuoti",
    "files_broken": "Netinkamas failas: {error}",
    "files_unknown": "Serija čia nežinoma arba paslėpta",
    "est_title": "Ieškoti trūkstamų setų – {name}",
    "est_text": "Ieško kiekvieno pažymėto seto be atitikmens po vieną: <b>DJ + festivalis + metai</b> paprasta paieška per ribotuvą. Niekas neatsisiunčiama.",
    "est_requests": "paieškų",
    "est_left": "laisva šią valandą",
    "est_again": "Visų setų jau ieškota – dabar iš naujo ieškoma tų, kurie be atitikmens.",
    "est_offline": "Ką tik nemokamai sugretinta su biblioteka: {n}.",
    "est_resume": "Tęsia nutrauktą paiešką.",
    "est_wait": "Šios valandos paieškų limitas išnaudotas – pirmoji paieška prasidės {t}.",
    "est_backoff": "„Backoff“ galioja iki {t} – anksčiau paieškos pradėti negalima.",
    "est_pace": "Ne daugiau kaip {n} paieškų per valandą, tolygiai paskirstytų (maždaug viena kas {min} min.). Neaiškūs atitikmenys laukia tavo patvirtinimo. „Backoff“, programos uždarymas ar klaida paiešką tik pertraukia – ji tęsiasi automatiškai.",
    "est_ok": "Pradėti paiešką",
    "est_ok_resume": "Tęsti paiešką",
    "toast_find_started": "Ieškoma trūkstamų setų: „{name}“ – vyksta fone",
    "toast_find_done": "Paieška baigta – rasta {n} iš {total}",
    "toast_find_cancelled": "Paieška sustabdyta – „Ieškoti trūkstamų setų“ ją pratęs",
    "toast_offline": "Sugretinta su biblioteka: {n} – paieškos nereikia",
    "toast_confirmed": "„{name}“ patvirtinta",
    "toast_rejected": "Atitikmuo atmestas: „{name}“",
    "toast_ignored": "„{name}“ ignoruojama",
    "toast_unignored": "„{name}“ vėl renkama",
    "toast_row_added": "„{name}“ pridėta",
    "toast_row_added_hit": "„{name}“ pridėta – rasta bibliotekoje",
    "toast_row_saved": "„{name}“ išsaugota",
    "toast_row_retag": "„{name}“ išsaugota – failo žymės atnaujinamos",
    "toast_row_deleted": "Eilutė „{name}“ ištrinta",
    "q_none": "Į eilę nieko nepridėta",
    "q_unconfirmed": "nepatvirtinta: {n}",
    "q_missing": "be atitikmens: {n}",
    "q_other": "negalima atsisiųsti: {n}",
    "q_retag": "žymės atnaujintos: {n}",
    "export": "Grojaraštis",
    "export_title": "Eksportuoti šio kontrolinio sąrašo atsisiųstus setus kaip M3U8 grojaraštį"
  },
  "tracks": {
    "nav": "Takeliai",
    "open_title": "Kuriuose setuose skamba takelis? Ieškoti bibliotekos takelių sąrašuose",
    "title": "Takeliai",
    "sub": "Kuriuose setuose skamba šis takelis?",
    "back": "Atgal į biblioteką",
    "search": "Atlikėjas arba pavadinimas, pvz., Dragonborn",
    "n_tracks": {
      "one": "{n} takelis",
      "few": "{n} takeliai",
      "many": "{n} takelio",
      "other": "{n} takelių"
    },
    "n_sets": {
      "one": "{n} setas",
      "few": "{n} setai",
      "many": "{n} seto",
      "other": "{n} setų"
    },
    "status": "{tracks}: {sets}",
    "status_last": "Nuskaityta:",
    "scan": "Nuskaityti takelių sąrašus",
    "scan_title": "Nuskaityti visų setų takelių sąrašus (neprisijungus: skyriai, aprašymai, CUE failai)",
    "rescan": "Nuskaityti viską iš naujo",
    "rescan_title": "Iš naujo nuskaityti visų setų takelių sąrašus",
    "scan_new": "Nuskaityti naujus",
    "scan_new_title": "Nuskaityti tik naujus arba po paskutinio nuskaitymo pakeistus setus",
    "running": "Nuskaitomi takelių sąrašai … {done} / {total}",
    "engine_like": "Paprasta paieška: šiame SQLite nėra viso teksto indekso",
    "top_title": "Dažniausiai grojami takeliai",
    "top_sub": "daugiausia setų",
    "top_sets": {
      "one": "{n} sete",
      "few": "{n} setuose",
      "many": "{n} seto",
      "other": "{n} setų"
    },
    "top_find": "Rodyti setus su šiuo takeliu",
    "top_empty": "Dar nė vienas takelis nepasitaiko daugiau nei viename sete.",
    "results": {
      "one": "{n} setas su „{q}“",
      "few": "{n} setai su „{q}“",
      "many": "{n} seto su „{q}“",
      "other": "{n} setų su „{q}“"
    },
    "truncated": "pirmieji {n} – patikslinkite paiešką",
    "more_hits": {
      "one": "+ dar {n} atitikmuo",
      "few": "+ dar {n} atitikmenys",
      "many": "+ dar {n} atitikmens",
      "other": "+ dar {n} atitikmenų"
    },
    "no_results_title": "Joks setas negroja „{q}“",
    "no_results_text": "Pabandykite dalį atlikėjo ar pavadinimo. Randami tik setai su takelių sąrašu (skyriai, aprašymas, CUE failas).",
    "empty_title": "Takelių sąrašų dar nėra",
    "empty_text": "HCLoader skaito takelių sąrašus iš jūsų setų skyrių, aprašymų ir CUE failų – neprisijungus, neklausdamas YouTube.",
    "empty_none_title": "Nė vienas jūsų setas neturi takelių sąrašo",
    "empty_none_text": "Takelių sąrašai gaunami iš skyrių, aprašymų su laiko žymomis ir CUE failų. Setų be jų ieškoti negalima.",
    "library_empty": "Pirmiausia atsisiųskite kelis setus – jų takelių sąrašai atsiras čia.",
    "jump": "Groti nuo {time}",
    "jump_external": "Atidaryta numatytajame grotuve – ten pereikite prie {time}",
    "no_time": "Takelių sąraše nėra laiko žymos",
    "tracklist": "Takelių sąrašas",
    "tracklist_title": "Rodyti visą šio seto takelių sąrašą",
    "panel_source": "Šaltinis: {source}",
    "source_chapters": "skyriai",
    "source_description": "aprašymas",
    "source_id3": "ID3 skyriai",
    "source_cue": "CUE failas",
    "source_none": "nėra",
    "panel_empty": "Šis setas neturi takelių sąrašo",
    "panel_empty_hint": "Nerasta nei skyrių, nei aprašymo su takelių sąrašu, nei CUE failo.",
    "close": "Uždaryti",
    "id_track": "Neišleistas arba neatpažintas takelis (ID)",
    "play_set": "Groti setą nuo pradžios",
    "toast_done": "Takelių sąrašai nuskaityti: {sets}, {tracks}",
    "toast_cancelled": "Takelių sąrašų nuskaitymas nutrauktas",
    "source_recognised": "atpažinta"
  },
  "pl": {
    "title": "Eksportuoti grojaraštį",
    "export": "Eksportuoti",
    "overwrite": "Perrašyti",
    "exists": "Šiame aplanke jau yra tokio pavadinimo grojaraštis. „Perrašyti“ jį pakeis.",
    "nothing": "Nėra ką eksportuoti – čia nėra atsisiųstų setų.",
    "missing": "Trūksta failų: {n} – jie praleidžiami",
    "name": "Failo pavadinimas",
    "folder": "Aplankas",
    "browse": "Naršyti …",
    "paths": "Keliai grojaraštyje",
    "relative": "Santykiniai",
    "absolute": "Absoliutūs",
    "relative_help": "Santykiniai grojaraščio atžvilgiu – veikia ir perkėlus visą muzikos aplanką. Failai kitame diske įrašomi su pilnu keliu.",
    "absolute_help": "Pilni keliai – grojaraštį galima laikyti bet kur, bet jis nebeveiks perkėlus muziką.",
    "sync": "Atnaujinti po atsisiuntimų",
    "sync_help": "Po kiekvieno atsisiuntimo perrašomas automatiškai.",
    "sync_off": "Įsiminta – veiks, kai bus įjungta „Atnaujinti išsaugotus grojaraščius po atsisiuntimų“ (Nustatymai › Saugykla).",
    "done": "Grojaraštis išsaugotas ({sets}): {path}",
    "skipped": "praleista trūkstamų: {n}",
    "fallback": "kitame diske su pilnu keliu: {n}",
    "synced": "Atnaujinta grojaraščių: {n}",
    "sync_failed": "Neatnaujinta grojaraščių: {n} (žr. žurnalą)"
  },
  "djs": {
    "nav": "DJ",
    "open_title": "DJ puslapiai: visi jūsų bibliotekos atlikėjai su slapyvardžiais ir b2b setais",
    "title": "DJ",
    "sub": "Atlikėjai jūsų bibliotekoje",
    "back_library": "Atgal į biblioteką",
    "back": "Visi DJ",
    "add": "Pridėti DJ / projektą",
    "search": "Ieškoti DJ ar slapyvardžių",
    "sort": "Rikiuoti",
    "sort_sets": "Setai",
    "sort_recent": "Naujausi",
    "sort_name": "Vardas",
    "hidden_chip": "Paslėpta: {n}",
    "n_festivals": "Festivaliai: {n}",
    "n_b2b": "b2b: {n}",
    "aka": "dar žinomas kaip {names}",
    "unhide": "Vėl rodyti sąraše",
    "none_title": "DJ nerastas",
    "none_text": "Pabandykite kitą vardą ar slapyvardį.",
    "empty_title": "DJ dar nėra",
    "empty_text": "DJ atpažįstami neprisijungus pagal atsisiųstų setų pavadinimus, festivalių kontrolinius sąrašus ir atlikėjų kanalus.",
    "b2b_title": "Grota kartu (b2b) – setas įskaitomas kiekvienam atlikėjui",
    "b2b_with": "b2b su {names}",
    "aliases": "Slapyvardžiai",
    "no_aliases": "Slapyvardžių nėra",
    "split_title": "Atskirti „{alias}“ – laikyti atskiru DJ",
    "play_all": "Groti viską",
    "export": "Eksportuoti M3U",
    "export_title": "Eksportuoti grojaraštį: {name}",
    "watch": "Į stebimus",
    "discover": "Ieškoti paieškoje",
    "stat_sets": "Setai",
    "stat_hours": "Valandos",
    "stat_festivals": "Festivaliai",
    "stat_years": "Metai",
    "stat_b2b": "b2b",
    "other_sets": "Kiti setai · {year}",
    "tracks": "Dažniausiai grojama setuose",
    "track_sets": "{n}×",
    "tracks_none": "Šiems setams dar nėra takelių sąrašų – „Biblioteka › Takeliai“ juos nuskaito neprisijungus.",
    "play_all_external": "„Groti viską“ veikia tik su integruotu grotuvu (Nustatymai › Atkūrimas).",
    "watch_exists": "Jau stebimas: {name}",
    "watch_title": "Stebėti {name}",
    "watch_ok": "Pridėti prie stebimų",
    "watch_channel": "Nauji setai iš {name} kanalo pasirodys gautuosiuose:",
    "watch_search": "Nuosavas kanalas nežinomas – stebėjimas reguliariai ieškos „YouTube“:",
    "watch_note": "Niekas nesiunčiama automatiškai. Šaltinį stebimuose galite bet kada pakeisti ar pašalinti.",
    "watch_added": "Pridėta prie stebimų: {name}",
    "split_q_title": "Atskirti slapyvardį",
    "split_q": "Setus su „{alias}“ laikyti atskiru DJ, o ne {name}?",
    "split_ok": "Atskirti",
    "split_done": "„{alias}“ vėl atskiras DJ",
    "edit": "Redaguoti vardą ir slapyvardžius",
    "edit_title": "Redaguoti: {name}",
    "add_title": "Pridėti DJ ar projektą",
    "f_name": "Vardas",
    "f_aliases": "Slapyvardžiai",
    "f_aliases_help": "Kiti rašymo variantai ir trumpi vardai (pvz., „HH“). Setai su slapyvardžiu įskaitomi šiam DJ.",
    "f_act_help": "Neprivaloma. Duetas su „&“ pavadinime (pvz., „D-Block & S-te-Fan“) tada laikomas vienu projektu, o ne b2b.",
    "f_alias_add": "+ slapyvardis",
    "f_channel": "Nuosavas kanalas (neprivaloma)",
    "f_channel_help": "„YouTube“ ar „SoundCloud“ kanalo URL – naudoja „Į stebimus“.",
    "saved": "Išsaugota",
    "merge": "Sujungti su kitu DJ …",
    "merge_title": "Sujungti: {name}",
    "merge_text": "Visi {name} setai ir rašymo variantai bus įskaitomi pasirinktam DJ. Vėliau galėsite atskirti.",
    "merge_into": "Sujungti su",
    "merge_ok": "Sujungti",
    "merge_none": "Nėra kito DJ sujungimui.",
    "merged": "{name}: sujungta",
    "hide": "Ne DJ – paslėpti",
    "hidden_done": "Paslėpta DJ sąraše",
    "unhidden_done": "Vėl DJ sąraše",
    "sub_n": {
      "one": "{n} DJ",
      "few": "{n} DJ",
      "many": "{n} DJ",
      "other": "{n} DJ"
    }
  },
  "stats": {
    "title": "Statistika",
    "sub": "Jūsų biblioteka skaičiais – neprisijungus, iš duomenų bazės",
    "range": "Laikotarpis",
    "p_all": "Visas laikas",
    "p_12m": "12 mėn.",
    "p_30d": "30 d.",
    "p_year": "Šie metai",
    "p_custom": "Pasirinktas",
    "from": "Nuo",
    "to": "Iki",
    "n_sets": {
      "one": "{n} setas",
      "few": "{n} setai",
      "many": "{n} seto",
      "other": "{n} setų"
    },
    "sets_word": {
      "one": "setas",
      "few": "setai",
      "many": "seto",
      "other": "setų"
    },
    "k_sets": "Setai",
    "k_hours": "Trukmė",
    "k_size": "Diske",
    "k_avg": "Vidutinis setas",
    "of_library": "iš {n} bibliotekoje",
    "since": "nuo {d}",
    "days_nonstop": "{n} d. be pertraukos",
    "last_dl": "paskutinis atsisiuntimas {d}",
    "avg_size": "{s} vienam setui",
    "sizes_missing": {
      "one": "{n} failas dar neišmatuotas",
      "few": "{n} failai dar neišmatuoti",
      "many": "{n} failo dar neišmatuota",
      "other": "{n} failų dar neišmatuota"
    },
    "measuring": "Matuojami failų dydžiai … {done} / {total}",
    "h_months": "Atsisiuntimai per mėnesį",
    "h_years_dl": "Atsisiuntimai per metus",
    "best_month": "Geriausias: {m} ({n})",
    "h_genres": "Pagal žanrą",
    "h_sources": "Šaltiniai",
    "h_festivals": "Populiariausi festivaliai",
    "editions": {
      "one": "{n} leidimas",
      "few": "{n} leidimai",
      "many": "{n} leidimo",
      "other": "{n} leidimų"
    },
    "festivals_other": "+ {n} setų iš dar {f} festivalių",
    "no_festivals": "Šiuo laikotarpiu festivalių setų nėra – juos priskiria Nustatymai › Festivaliai ir serijos.",
    "h_djs": "Populiariausi DJ",
    "open_dj": "Atidaryti DJ {name} puslapį",
    "no_djs": "Šiuo laikotarpiu DJ neatpažinta.",
    "h_years": "Pagal seto metus",
    "year_unknown": "{n} be žinomų metų",
    "h_tracks": "Dažniausiai grojami kūriniai",
    "no_tracks": "Dar joks kūrinys nepasitaiko dviejuose setuose – kūrinių sąrašai gaunami iš skyrių ir aprašymų (Biblioteka › Kūriniai).",
    "h_watchlist": "Stebimų sąrašo veikla",
    "w_checks": "Patikros",
    "w_scheduled": "iš jų suplanuotos",
    "w_found": "Rasta",
    "w_inbox": "Gautuosiuose",
    "w_library": "Bibliotekoje",
    "w_source": "Šaltinis",
    "w_found_n": "rasta: {n}",
    "w_checks_n": "patikrų: {n}",
    "w_last": "paskutinė patikra {t}",
    "w_none_range": "Šiuo laikotarpiu joks šaltinis nieko nerado.",
    "w_no_sources": "Stebimų sąraše dar nėra šaltinių.",
    "none": "Šiuo laikotarpiu nieko nėra.",
    "range_empty": "Šiuo laikotarpiu nieko neatsisiųsta – pasirinkite ilgesnį.",
    "error": "Statistika nepasiekiama",
    "empty_title": "Setų dar nėra",
    "empty_text": "Kai bibliotekoje atsiras pirmieji setai, čia matysite, ką kolekcionuojate – žanrus, festivalius, DJ, valandas.",
    "empty_go": "Atrasti setus"
  },
  "reupload": {
    "tag": "Pakartotinis įkėlimas?",
    "tag_title": "Tikriausiai pakartotinis „{title}“ įkėlimas ({p}, {score} % atitikimas) – spustelėkite ir nuspręskite",
    "linked": "Tas pats miksas",
    "linked_title": "Susieta kaip tas pats miksas kaip „{title}“ ({p})",
    "chip": "Pakartotiniai įkėlimai ({n})",
    "chip_title": "Rodyti tik setus, pažymėtus kaip tikėtinas pakartotinis įkėlimas",
    "menu_head": "Tikėtinas pakartotinis „{title}“ įkėlimas · {score} %",
    "menu_head_linked": "Tas pats miksas kaip „{title}“",
    "keep": "Palikti abu",
    "link": "Susieti kaip tą patį miksą",
    "undo": "Atšaukti sprendimą",
    "show_original": "Rodyti originalą",
    "delete_new": "Ištrinti šį naujesnį failą",
    "toast_keep": "Palikti abu – žyma pašalinta",
    "toast_link": "Susieta kaip tas pats miksas",
    "toast_open": "Sprendimas atšauktas",
    "toast_found": "Tikėtinas pakartotinis įkėlimas: „{title}“ atitinka „{of}“ – žr. biblioteką",
    "dl_notice": "Naujausi atsisiuntimai, kurie tikriausiai yra jau turimų setų pakartotiniai įkėlimai ({n}):",
    "review": "Peržiūrėti bibliotekoje",
    "adopt": "Originalo nėra – palikti šią kopiją",
    "toast_adopt": "Ši kopija dabar pakeičia trūkstamą originalą",
    "original_missing_head": "Originalaus failo nėra – ši kopija yra paskutinė ir jos čia ištrinti negalima",
    "original_unknown_head": "Paskirties aplankas nepasiekiamas – originalo patikrinti negalima"
  },
  "catchup": {
    "cancel": "Sustabdyti foninį atnaujinimą",
    "tip": "Senesni bibliotekos įrašai apdorojami neprisijungus fone. Sustabdžius tęsiama kito paleidimo metu.",
    "step": {
      "festivals": "Priskiriami festivaliai",
      "tracklists": "Skaitomi takelių sąrašai",
      "analysis": "Analizuojamas garsumas",
      "fingerprints": "Piršto atspaudai",
      "tempo": "Matuojami BPM ir tonacija"
    }
  },
  "care": {
    "nav": "Importas ir patikra",
    "open_title": "Importuoti esamą kolekciją, patikrinti ir pataisyti biblioteką",
    "title": "Importas ir patikra",
    "sub": "Neprisijungus – jūsų failai lieka savo vietoje",
    "back": "Atgal į biblioteką",
    "tab_import": "Importas",
    "tab_check": "Tikrinti biblioteką",
    "import_h": "Importuoti esamą kolekciją",
    "import_lead": "HCLoader nuskaito aplanką su jau turimais miksais, susieja juos su jūsų biblioteka ir įsimena, kad jie niekada nebūtų atsisiųsti iš naujo.",
    "folder": "Aplankas",
    "folder_ph": "pvz., D:\\Muzika\\Seni miksai",
    "opt_fp": "Failus be id lyginti pagal garsą",
    "opt_fp_help": "Randa tą patį setą kitu pavadinimu. Lėčiau: kelios sekundės failui.",
    "opt_fp_off": "Reikia ffmpeg – nepasiekiama, failai lyginami tik pagal žymas ir pavadinimus.",
    "opt_move": "Perkelti failus į muzikos aplanką",
    "opt_move_help": "Išjungta: failai lieka vietoje ir tik susiejami. Įjungta: perkeliami ir pervadinami kaip atsisiuntimai.",
    "scan": "Nuskaityti aplanką",
    "safe_note": "Niekas nesiunčiama per tinklą. Failai nekeičiami.",
    "resume_text": "{path} nuskaitymas pristabdytas po {n} iš {total} failų.",
    "resume": "Tęsti",
    "discard": "Atmesti",
    "pause": "Pristabdyti",
    "listing": "Ieškoma garso failų …",
    "scanning": "Nuskaitoma {done} iš {total} failų …",
    "scan_hint": "Galite pristabdyti bet kada – nuskaitymas tęsis nuo ten, kur sustojo.",
    "paused": "Nuskaitymas pristabdytas – bus tęsiamas kitą kartą",
    "last": "Paskutinis importas {when}: pridėta {added}, iš naujo susieta {relinked}",
    "preview_h": "Peržiūra",
    "filter": "Rodyti",
    "search": "Filtruoti failus …",
    "select_all": "Pažymėti visus rodomus",
    "select_none": "Nieko nežymėti",
    "truncated": "Rodomi pirmieji {n} iš {total} failų.",
    "col_include": "Pridėti",
    "col_file": "Failas",
    "col_cat": "Rezultatas",
    "col_why": "Kodėl",
    "col_dur": "Trukmė",
    "col_size": "Dydis",
    "include": "Pridėti {name}",
    "cat": {
      "all": "Visi",
      "new": "Nauji",
      "match": "Yra bibliotekoje",
      "duplicate": "Dublikatas",
      "unknown": "Nežinomi"
    },
    "conf": {
      "strong": "tikra",
      "medium": "tikėtina"
    },
    "via": {
      "tag": "Rasta pagal id žymose",
      "filename": "Rasta pagal id failo pavadinime",
      "url": "Rasta pagal nuorodą komentare",
      "title": "Rasta pagal pavadinimą, atlikėją ir trukmę",
      "fingerprint": "Rasta pagal garso piršto atspaudą",
      "none": "Atitikmens nėra",
      "local": "Vietinis failas (be platformos)",
      "filename_weak": "Tik galimas id failo pavadinime (nepatvirtintas)"
    },
    "reason": {
      "new": "Dar nėra bibliotekoje – bus pridėtas",
      "in_queue": "Laukia atsisiuntimų eilėje – bus pridėtas vietoj to",
      "was_removed": "Anksčiau pašalinote šį setą – pridėti vėl?",
      "downloading": "Šiuo metu atsisiunčiamas",
      "same_file": "Jau bibliotekoje: {title}",
      "in_library": "Jau bibliotekoje su savo failu: {title}",
      "file_missing": "Bibliotekos failo trūksta – susieti šį: {title}",
      "same_id_in_folder": "Tas pats setas kaip {path}",
      "same_audio_in_folder": "Tas pats garsas kaip {path}",
      "no_id": "Nėra id ir atitikmens – pridėti negalima",
      "unreadable": "Neperskaitomas garso failas",
      "local": "Nėra platformos id – bus pridėtas kaip vietinis failas",
      "local_match": "Tas pats garsas kaip vietinio failo {title} – bus pridėtas ir susietas su juo",
      "weak_id": "Pavadinimas panašus į YouTube id, bet niekas to nepatvirtina – pažymėkite, jei vis tiek norite pridėti (be archyvo eilutės)"
    },
    "empty_h": "Čia nieko nėra",
    "empty_filter": "Joks failas neatitinka šio filtro.",
    "empty_text": "Šiame aplanke garso failų nerasta.",
    "chosen": {
      "one": "Pasirinktas {n} failas",
      "few": "Pasirinkti {n} failai",
      "many": "Pasirinkta {n} failo",
      "other": "Pasirinkta {n} failų"
    },
    "commit": {
      "one": "Pridėti {n} failą",
      "few": "Pridėti {n} failus",
      "many": "Pridėti {n} failo",
      "other": "Pridėti {n} failų"
    },
    "commit_title": "Pridėti į biblioteką",
    "commit_text": {
      "one": "{n} failas pridedamas į biblioteką ir atsisiuntimų archyvą. Failas nekeičiamas.",
      "few": "{n} failai pridedami į biblioteką ir atsisiuntimų archyvą. Failai nekeičiami.",
      "many": "{n} failo pridedama į biblioteką ir atsisiuntimų archyvą. Failai nekeičiami.",
      "other": "{n} failų pridedama į biblioteką ir atsisiuntimų archyvą. Failai nekeičiami."
    },
    "commit_text_move": {
      "one": "{n} failas pridedamas į biblioteką ir perkeliamas į muzikos aplanką.",
      "few": "{n} failai pridedami į biblioteką ir perkeliami į muzikos aplanką.",
      "many": "{n} failo pridedama į biblioteką ir perkeliama į muzikos aplanką.",
      "other": "{n} failų pridedama į biblioteką ir perkeliama į muzikos aplanką."
    },
    "committing": "Pridedama {done} iš {total} …",
    "committed": {
      "one": "{n} setas dabar bibliotekoje (nepavyko: {failed})",
      "few": "{n} setai dabar bibliotekoje (nepavyko: {failed})",
      "many": "{n} seto dabar bibliotekoje (nepavyko: {failed})",
      "other": "{n} setų dabar bibliotekoje (nepavyko: {failed})"
    },
    "more": "Rodyti dar {n}",
    "check_h": "Tikrinti biblioteką",
    "check_lead": "Ieško trūkstamų failų, muzikos aplanko failų, kurių nėra bibliotekoje, sugadintų žymų ir spragų atsisiuntimų archyve.",
    "opt_tags": "Tikrinti ir žymas (skaito kiekvieną failą)",
    "check": "Tikrinti biblioteką",
    "check_again": "Tikrinti dar kartą",
    "check_safe": "Neprisijungus. Joks failas niekada netrinamas.",
    "checked": "Patikrinta {when}",
    "check_files": "Peržiūrimas muzikos aplankas …",
    "check_progress": "Tikrinama {done} iš {total} įrašų …",
    "repairing": "Taisoma {done} iš {total} …",
    "found": {
      "one": "{n} dalykas peržiūrėti",
      "few": "{n} dalykai peržiūrėti",
      "many": "{n} dalyko peržiūrėti",
      "other": "{n} dalykų peržiūrėti"
    },
    "all_good": "Viskas tvarkoje.",
    "root_down": "Muzikos aplankas {path} nepasiekiamas – jame esantys failai nepatikrinti.",
    "fix_safe": {
      "one": "Pataisyti {n} saugų",
      "few": "Pataisyti {n} saugius",
      "many": "Pataisyti {n} saugaus",
      "other": "Pataisyti visus {n} saugių"
    },
    "fix_safe_title": "Pataisyti saugius",
    "fix_safe_text": {
      "one": "Atliekamas {n} taisymas: susieti rastą failą, perrašyti žymas arba pridėti archyvo eilutę. Niekas netrinama.",
      "few": "Atliekami {n} taisymai: susieti rastus failus, perrašyti žymas ir pridėti archyvo eilutes. Niekas netrinama.",
      "many": "Atliekama {n} taisymo: susieti rastus failus, perrašyti žymas ir pridėti archyvo eilutes. Niekas netrinama.",
      "other": "Atliekama {n} taisymų: susieti rastus failus, perrašyti žymas ir pridėti archyvo eilutes. Niekas netrinama."
    },
    "repaired": {
      "one": "Pataisyta {n} problema (nepavyko: {failed})",
      "few": "Pataisytos {n} problemos (nepavyko: {failed})",
      "many": "Pataisyta {n} problemos (nepavyko: {failed})",
      "other": "Pataisyta {n} problemų (nepavyko: {failed})"
    },
    "import_all": {
      "one": "Importuoti {n} failą …",
      "few": "Importuoti {n} failus …",
      "many": "Importuoti {n} failo …",
      "other": "Importuoti {n} failų …"
    },
    "capped": "Rodoma {n} iš {total}.",
    "found_at": "Rasta: {path}",
    "archive_status": "Archyve, bet įrašo būsena „{status}“ – jis būtų praleistas kaip jau atsisiųstas",
    "archive_no_row": "Archyve, bet ne duomenų bazėje",
    "kind": {
      "missing": "Trūkstami failai",
      "orphans": "Failai ne bibliotekoje",
      "tags": "Žymų problemos",
      "archive_only": "Archyvo eilutės be įrašo",
      "archive_missing": "Įrašai be archyvo eilutės"
    },
    "kind_help": {
      "missing": "Įrašas rodo į failą, kurio nebėra",
      "orphans": "Garsas muzikos aplanke, kurio nežino joks įrašas",
      "tags": "Žymos neperskaitomos arba be pavadinimo/id",
      "archive_only": "Šie niekada nebūtų atsisiųsti",
      "archive_missing": "Šiuos galima atsisiųsti iš naujo"
    },
    "problem": {
      "unreadable": "neperskaitoma",
      "no_tags": "nėra žymų",
      "no_title": "nėra pavadinimo",
      "no_id": "trūksta id žymos",
      "wrong_id": "žymose kitas id"
    },
    "act": {
      "relink": "Susieti rastą failą",
      "forget": "Pašalinti įrašą",
      "retag": "Perrašyti žymas",
      "archive_add": "Pridėti archyvo eilutę",
      "archive_remove": "Pašalinti archyvo eilutę",
      "import": "Importuoti …"
    },
    "confirm": {
      "forget_title": "Pašalinti įrašą?",
      "forget": "Įrašas pašalinamas iš bibliotekos (failas netrinamas). Jis lieka archyve, todėl nebus atsisiųstas iš naujo.",
      "archive_remove_title": "Pašalinti archyvo eilutę?",
      "archive_remove": "Be šios eilutės setas gali būti atsisiųstas iš naujo.",
      "retag_title": "Iš naujo žymėti kitur gautą failą?",
      "retag_intro": "„{title}“ neturi HCLoader id žymės, todėl tikriausiai ne iš HCLoader. Žymėjimas iš naujo pakeis šį failą:",
      "retag_tags": "Pavadinimas, atlikėjas, albumo atlikėjas, albumas, žanras, data, nuoroda ir id perrašomi bibliotekos reikšmėmis",
      "retag_cover": "Įterptas viršelis, skyrių žymės ir .cue failas pakeičiami",
      "retag_move": "Failas pervadinamas ir perkeliamas ten, kur nurodo jūsų aplankų šablonas",
      "retag_keep": "Kitos žymės (BPM, tonacija, įvertinimas, ReplayGain, žodžiai) lieka. Niekas netrinama.",
      "retag_ok": "Žymėti šį failą iš naujo"
    },
    "foreign": "ne iš HCLoader – žymėkite iš naujo po vieną",
    "fix_safe_rename": "Iš naujo žymimi tik failai su HCLoader id žyme; jie gali būti pervadinti ar perkelti pagal aplankų šabloną."
  },
  "smart": {
    "title": "Išmanieji grojaraščiai",
    "sub": "Taisyklės vietoj sąrašų – atsinaujina patys",
    "sub_n": {
      "one": "{n} išmanusis grojaraštis",
      "few": "{n} išmanieji grojaraščiai",
      "many": "{n} išmaniojo grojaraščio",
      "other": "{n} išmaniųjų grojaraščių"
    },
    "new": "Naujas išmanusis grojaraštis",
    "nav": "Grojaraščiai",
    "open_title": "Išmanieji grojaraščiai ir sinchronizavimas su telefonu ar USB disku",
    "empty_title": "Išmaniųjų grojaraščių dar nėra",
    "empty_text": "Derinkite žanrą, BPM, tonaciją, DJ, festivalį ar klausymo būseną – sąrašas pats išlieka aktualus.",
    "no_rules": "Visi miksai",
    "no_rules_help": "Be taisyklių sąraše yra visa biblioteka.",
    "or": "arba",
    "max_n": "daugiausia {n}",
    "sort": {
      "newest": "Naujausi pirmiau",
      "oldest": "Seniausi pirmiau",
      "title": "Pavadinimas",
      "bpm": "BPM didėjančiai",
      "bpm_desc": "BPM mažėjančiai",
      "duration": "Ilgiausi pirmiau",
      "played": "Neseniai klausyti",
      "upload": "Įkėlimo data"
    },
    "field": {
      "genre": "Žanras",
      "series": "Festivalis / serija",
      "dj": "DJ",
      "year": "Metai",
      "uploaded": "Įkelta",
      "duration": "Trukmė",
      "bpm": "BPM",
      "key": "Tonacija",
      "platform": "Platforma",
      "played": "Klausyta",
      "added": "Pridėta",
      "title": "Pavadinimas"
    },
    "op": {
      "in": "yra",
      "not_in": "nėra",
      "between": "tarp",
      "within": "per paskutines",
      "not_within": "ne per paskutines",
      "is": "taip",
      "is_not": "ne",
      "contains": "turi",
      "not_contains": "neturi",
      "compatible": "harmoningai dera su"
    },
    "days": {
      "one": "{n} dieną",
      "few": "{n} dienas",
      "many": "{n} dienos",
      "other": "{n} dienų"
    },
    "days_label": "Dienų skaičius",
    "days_unit": "d.",
    "from": "nuo",
    "to": "iki",
    "dj_hint": "DJ vardai, atskirti kableliais",
    "field_label": "Laukas",
    "op_label": "Sąlyga",
    "remove_rule": "Pašalinti taisyklę",
    "name": "Pavadinimas",
    "match": "Miksai turi atitikti",
    "match_all": "visas taisykles",
    "match_any": "bet kurią taisyklę",
    "add_rule": "Pridėti taisyklę",
    "sort_label": "Tvarka",
    "max": "Riba",
    "max_none": "be ribos",
    "edit_title": "Redaguoti „{name}“",
    "new_title": "Naujas išmanusis grojaraštis",
    "saved": "„{name}“ išsaugotas",
    "delete": "Ištrinti išmanųjį grojaraštį",
    "delete_title": "Ištrinti išmanųjį grojaraštį?",
    "delete_text": "„{name}“ bus pašalintas. Patys miksai lieka bibliotekoje.",
    "deleted": "„{name}“ ištrintas",
    "export_title": "Eksportuoti „{name}“ kaip M3U"
  },
  "sync": {
    "title": "Sinchronizuoti su telefonu ar USB disku",
    "button": "Sinchronizuoti",
    "button_long": "Sinchronizuoti su įrenginiu",
    "from_library_title": "Kopijuoti dabartinį rodinį (ar grojaraščius) į telefoną ar USB diską",
    "src_view": "Dabartinis bibliotekos rodinys",
    "n_files": {
      "one": "{n} failas",
      "few": "{n} failai",
      "many": "{n} failo",
      "other": "{n} failų"
    },
    "group_preset": "Iš bibliotekos",
    "group_smart": "Išmanieji grojaraščiai",
    "group_saved": "Grojaraščiai",
    "group_genre": "Žanrai",
    "target": "Paskirties aplankas ar diskas",
    "target_hint": "pvz., E:\\Muzika",
    "sources": "Ką kopijuoti",
    "limit": "Dydžio riba",
    "limit_none": "be ribos",
    "strategy": "Jei viskas netelpa, pirmenybė",
    "strategy_newest": "Naujausi",
    "strategy_newest_title": "Pirmiau naujausiai atsisiųsti miksai",
    "strategy_random": "Atsitiktinai",
    "strategy_random_title": "Atsitiktinė atranka, kuri nesikeičia, kol nesikeičia šaltiniai",
    "strategy_played": "Neseniai klausyti",
    "strategy_played_title": "Pirmiau neseniai klausyti miksai (HCLoader neturi įvertinimų)",
    "remove": "Pašalinti nebepasirinktus failus",
    "remove_help": "Tik failus, kuriuos ten nukopijavo pati HCLoader (sąrašas paskirtyje). Kiti jūsų failai lieka nepaliesti. Pirmiau paklausia.",
    "m3u": "Rašyti M3U grojaraštį",
    "m3u_help": "Grojaraštis su santykiniais keliais šalia failų paskirtyje.",
    "will_copy": "Bus nukopijuota",
    "already": "Jau yra",
    "will_delete": "Bus pašalinta",
    "left_out": "Praleista (riba)",
    "free": "{size} laisva",
    "limit_is": "riba {size}",
    "too_large": "Failų, didesnių nei 4 GB ir netelpančių į FAT32: {n}.",
    "kept": "Paskirtyje pakeistų failų paliekama: {n}.",
    "need_target": "Pasirinkite paskirties aplanką ar diską.",
    "need_source": "Pasirinkite bent vieną grojaraštį ar žanrą.",
    "close": "Uždaryti",
    "start": "Sinchronizuoti",
    "start_delete": "Sinchronizuoti ir pašalinti {n}",
    "confirm_delete": "Iš paskirties bus pašalinta failų, kuriuos anksčiau nukopijavo HCLoader: {n} ({size}). Spustelėkite dar kartą, kad patvirtintumėte.",
    "nothing": "Viskas jau atnaujinta.",
    "running": "Nukopijuota {done} / {total} · {size} iš {all}",
    "stop": "Atšaukti",
    "done_errors": "Sinchronizavimas baigtas su klaidomis ({failed}) – žr. žurnalą.",
    "toast_done": "Sinchronizavimas baigtas: nukopijuota {copied}, jau buvo {skipped}, pašalinta {deleted}",
    "toast_cancelled": "Sinchronizavimas atšauktas: nukopijuota {copied}, jau buvo {skipped}, pašalinta {deleted}",
    "space_note": "Šalinant atlaisvinta vieta neskaičiuojama – po to sinchronizuokite dar kartą, kad ją užpildytumėte.",
    "checking": "Tikrinama paskirtis …"
  },
  "dj": {
    "title": "Eksportas į DJ programas",
    "button": "DJ eksportas",
    "button_title": "Eksportuoti į rekordbox ar Serato, kaip M3U8 ar CSV",
    "library": "Visa biblioteka",
    "format": "Formatas",
    "fmt_rekordbox": "rekordbox",
    "fmt_serato": "Serato",
    "fmt_m3u8": "M3U8",
    "fmt_csv": "CSV",
    "fmt_rekordbox_help": "Vienas XML failas su visais takeliais ir grojaraščiais, BPM, tonacija ir cue taškais iš takelių sąrašų. Jį importuojate į rekordbox – jūsų rekordbox biblioteka lieka nepaliesta.",
    "fmt_serato_help": "Vienas crate kiekvienam grojaraščiui skiltyje „HCLoader“. Pasirinkite aplanką Subcrates, esantį _Serato_ – pati Serato duomenų bazė niekada nekeičiama.",
    "fmt_m3u8_help": "Vienas grojaraščio failas kiekvienam šaltiniui – veikia beveik su visais grotuvais ir DJ programomis.",
    "fmt_csv_help": "Viena lentelė su visais takeliais, BPM, tonacija ir keliais – skaičiuoklėms.",
    "sources": "Ką eksportuoti",
    "group_preset": "Dabartinis pasirinkimas",
    "group_library": "Biblioteka",
    "group_smart": "Išmanieji grojaraščiai",
    "group_saved": "Išsaugoti grojaraščiai",
    "group_genre": "Žanrai",
    "group_festival": "Festivaliai ir serijos",
    "folder": "Aplankas",
    "file_name": "Failo pavadinimas",
    "name_ph": "Numatytasis pavadinimas",
    "memory_cues": "Memory cue iš takelių sąrašų",
    "memory_cues_help": "Kiekviena takelio pradžia su laiku tampa memory cue.",
    "hot_cues": "Pirmieji aštuoni ir kaip hot cue A–H",
    "beat_grid": "Ritmo tinklelis iš BPM",
    "beat_grid_help": "Prasideda nuo 0:00 – naudinga tik setams su pastoviu tempu. Išjungta: rekordbox tinklelį analizuoja pats.",
    "delimiter": "Skyriklis",
    "delim_comma": "Kablelis",
    "delim_semicolon": "Kabliataškis (Excel)",
    "serato_note": "Serato crate laiko pagal diską: setai kitame diske nei šis aplankas praleidžiami. Kad pamatytumėte naujus crate, paleiskite Serato iš naujo.",
    "need_source": "Pasirinkite bent vieną šaltinį.",
    "checking": "Tikrinama …",
    "sum_tracks": {
      "one": "{n} takelis",
      "few": "{n} takeliai",
      "many": "{n} takelio",
      "other": "{n} takelių"
    },
    "sum_playlists": {
      "one": "{n} grojaraštis",
      "few": "{n} grojaraščiai",
      "many": "{n} grojaraščio",
      "other": "{n} grojaraščių"
    },
    "sum_cues": "su cue taškais: {n}",
    "sum_bpm": "su BPM: {n}",
    "sum_key": "su tonacija: {n}",
    "missing": "trūksta failo: {n}",
    "unsupported": "formatas nepalaikomas: {n}",
    "other_drive": "kitame diske, praleista: {n}",
    "files": "Failai: {n}",
    "exists": {
      "one": "{n} failas jau yra ir bus pakeistas:",
      "few": "{n} failai jau yra ir bus pakeisti:",
      "many": "{n} failo jau yra ir bus pakeista:",
      "other": "{n} failų jau yra ir bus pakeisti:"
    },
    "export": "Eksportuoti",
    "overwrite": "Pakeisti",
    "close": "Uždaryti",
    "done": "Eksportuota į {folder}: {tracks}, {playlists}.",
    "howto_rekordbox": "rekordbox: Nuostatos › Rodinys › Išdėstymas › įjunkite „rekordbox xml“, tada Nuostatos › Išplėstinės › Duomenų bazė › rekordbox xml › pasirinkite šį failą. Grojaraščiai atsiras skiltyje „rekordbox xml“.",
    "howto_serato": "Paleiskite Serato DJ iš naujo – crate atsiras skiltyje „HCLoader“.",
    "howto_m3u8": "Atidarykite failus savo grotuve ar DJ programoje arba nutempkite juos ten.",
    "howto_csv": "Atidarykite failą skaičiuoklės programoje.",
    "not_serato": "Tai ne Serato Subcrates aplankas: Serato šiuos crate pamatys tik nukopijavus juos į _Serato_\\Subcrates."
  },
  "cp": {
    "title": "Komandų paletė",
    "placeholder": "Ieškoti rodinių, nustatymų, veiksmų, miksų …",
    "results": "Rezultatai",
    "help": "↑↓ pasirinkti · Enter vykdyti · Esc uždaryti",
    "none": "Nieko nerasta.",
    "count": {
      "one": "{n} rezultatas",
      "few": "{n} rezultatai",
      "many": "{n} rezultato",
      "other": "{n} rezultatų"
    },
    "g": {
      "recent": "Naujausi",
      "action": "Veiksmai",
      "view": "Rodiniai",
      "setting": "Nustatymai",
      "playlist": "Grojaraščiai",
      "dj": "DJ",
      "festival": "Festivaliai",
      "mix": "Miksai",
      "smart": "Išmanusis grojaraštis"
    },
    "a": {
      "queue_start": "Paleisti atsisiuntimų eilę",
      "queue_pause": "Pristabdyti atsisiuntimų eilę",
      "watchlist": "Patikrinti stebimus dabar",
      "loudness": "Analizuoti garsumą ir bangos formą",
      "tempo": "Analizuoti BPM ir tonaciją",
      "fingerprint": "Rasti pakartotinius įkėlimus (pirštų atspaudai)",
      "tracklists": "Nuskaityti takelių sąrašus",
      "festivals": "Priskirti festivalius",
      "dj_export": "Eksportas į DJ programas",
      "sync": "Sinchronizuoti su telefonu ar USB disku",
      "import": "Importuoti esamą kolekciją",
      "check": "Patikrinti biblioteką",
      "backup": "Sukurti duomenų bazės atsarginę kopiją",
      "update": "Ieškoti programos naujinio",
      "setup": "Atidaryti sąrankos vedlį",
      "shortcuts": "Spartieji klavišai"
    },
    "k": {
      "queue": "atsisiuntimai eilė paleisti tęsti pristabdyti",
      "watchlist": "stebimi šaltiniai tikrinti nauji setai",
      "analysis": "analizė perėjimas biblioteka skenuoti",
      "dj_export": "rekordbox serato crate xml m3u csv dj eksportas",
      "sync": "sinchronizuoti telefonas usb atmintukas kopijuoti įrenginys",
      "import": "importas kolekcija aplankas priežiūra",
      "backup": "atsarginė kopija duomenų bazė",
      "update": "naujinys versija",
      "setup": "sąranka vedlys pirmas paleidimas sveiki",
      "shortcuts": "klavišai klaviatūra spartieji pagalba"
    },
    "started": "Paleista: {what}",
    "already_running": "Jau vykdoma: {what}",
    "queue_started": "Atsisiuntimų eilė paleista",
    "queue_paused": "Atsisiuntimų eilė pristabdyta",
    "backup_done": "Atsarginė kopija išsaugota: {path}",
    "dj_export_hint": "DJ eksportas",
    "sc": {
      "palette": "Atidaryti komandų paletę (ir teksto laukuose)",
      "views": "Perjungti rodinį (Atrasti … Nustatymai)",
      "save": "Išsaugoti nustatymus",
      "search": "Eiti į paieškos lauką (Atrasti)",
      "space": "Tarpas",
      "play": "Groti ar pristabdyti mini grotuve",
      "seek": "Peršokti 10 s atgal ar pirmyn",
      "close": "Uždaryti dialogus ir meniu"
    }
  },
  "setup": {
    "title": "Sąrankos vedlys",
    "step_of": "{n} žingsnis iš {total}",
    "step_language": "Kalba",
    "step_tools": "Įrankiai",
    "step_folder": "Muzikos aplankas",
    "step_pace": "YouTube tempas",
    "step_interests": "Pomėgiai",
    "step_watchlist": "Stebimų pasiūlymai",
    "step_analysis": "Analizė",
    "welcome": "Sveiki atvykę į HCLoader! Keli klausimai ir viskas paruošta. Galite bet kada praleisti ir viską vėliau pakeisti nustatymuose.",
    "language_note": "Vedlys persijungia iš karto, likusi programa – pabaigoje.",
    "tools_lead": "HCLoader reikia dviejų pagalbinių programų. Čia nieko neatsisiunčiama.",
    "deno_what": "Sprendžia YouTube JavaScript užduotis – reikia YouTube atsisiuntimams.",
    "ffmpeg_what": "Konvertuoja į MP3 ir matuoja garsumą, BPM ir tonaciją.",
    "tool_ok": "rasta",
    "tool_missing": "trūksta",
    "tools_ok": "Viskas paruošta.",
    "fix_portable": "Iš naujo atsisiųskite nešiojamąjį ZIP ir išskleiskite jį ant šio aplanko – jame yra abi programos.",
    "fix_installed": "Iš naujo paleiskite HCLoader diegimą (taisyti) – jis įdiegs abi programas.",
    "fix_venv": "PowerShell paleiskite scripts\\fetch_binaries.ps1 ir patikrinkite dar kartą.",
    "recheck": "Tikrinti dar kartą",
    "folder_lead": "Kur saugoti jūsų miksus? HCLoader ten juos surūšiuos į aplankus pagal žanrą ir atlikėją.",
    "import": "Šiame kompiuteryje jau turiu miksų",
    "import_help": "Po vedlio atsidarys importas: jis vieną kartą, neprisijungęs, perskaitys jūsų aplanką ir nieko nekeis neklausęs.",
    "pace_lead": "HCLoader tausoja YouTube: viena užklausa vienu metu, pertraukos, dienos limitai ir ilga pertrauka po blokavimo. Galite leisti šiek tiek daugiau:",
    "pace_note": "„Be atodairos“ yra tik skiltyje Nustatymai › Spartos ribojimas – YouTube gali užblokuoti jūsų IP adresą.",
    "interests_lead": "Ko klausotės? Tai parenka tik stebimų pasiūlymus.",
    "genres": "Žanrai",
    "festivals": "Festivaliai",
    "watchlist_lead": "Stebimų šaltiniai tikrinami ieškant naujų setų. Dabar nieko neieškoma – pirmas patikrinimas vyks vėliau tausojančiu tempu.",
    "watchlist_title": "Pasiūlymai",
    "watchlist_none": "Pasiūlymų nėra – ankstesniame žingsnyje pasirinkite žanrus ar festivalius arba vėliau pridėkite šaltinių skiltyje Stebimi.",
    "watchlist_note": "Nauji setai patenka į skiltį Gauti; niekas neatsisiunčiama automatiškai.",
    "analysis_lead": "Po kiekvieno atsisiuntimo HCLoader gali išanalizuoti failą neprisijungęs (žemas prioritetas, po vieną failą):",
    "an_loudness": "Garsumas ir bangos forma",
    "an_loudness_help": "Vienodas garsumas grotuve ir bangos forma kaip laiko juosta.",
    "an_tempo": "BPM ir tonacija",
    "an_tempo_help": "Filtrams, išmaniesiems grojaraščiams ir DJ eksportui.",
    "an_fingerprint": "Garso pirštų atspaudas",
    "an_fingerprint_help": "Atpažįsta jau turimų setų pakartotinius įkėlimus.",
    "analysis_note": "Perėjimus visai bibliotekai galėsite paleisti vėliau nustatymuose.",
    "back": "Atgal",
    "next": "Toliau",
    "finish": "Baigti",
    "skip": "Praleisti vedlį",
    "skipped": "Vedlys praleistas – visada rasite jį skiltyje Nustatymai › Bendra.",
    "done": "Viskas paruošta – smagaus klausymo!",
    "done_sources": {
      "one": "Viskas paruošta – į stebimus pridėtas {n} šaltinis.",
      "few": "Viskas paruošta – į stebimus pridėti {n} šaltiniai.",
      "many": "Viskas paruošta – į stebimus pridėta {n} šaltinio.",
      "other": "Viskas paruošta – į stebimus pridėta {n} šaltinių."
    },
    "hint_title": "Nauja: sąrankos vedlys",
    "hint_text": "Keliais žingsniais patikrinkite įrankius, aplanką, YouTube tempą ir analizę.",
    "hint_open": "Atidaryti",
    "hint_later": "Ne dabar"
  },
  "rc": {
    "title": "Atpažinti kūrinius",
    "open": "Atpažinti kūrinius",
    "open_title": "Rasti šiame mikse grojamus kūrinius – neprisijungus pagal jūsų kūrinius, pasirinktinai su atpažinimo paslauga",
    "eta_s": "~{n} s",
    "eta_min": "~{n} min",
    "step_index": "Atnaujinamas jūsų kūrinių indeksas … {done} / {total}",
    "step_scan": "Peržiūrimas miksas … {done} / {total}",
    "step_service": "Klausiama atpažinimo paslaugos … {done} / {total}",
    "queued": "Laukiama – vyksta kita analizė",
    "starting": "Pradedama …",
    "left": "liko {time}",
    "pause": "Pristabdyti",
    "service_btn": "Paslauga spragoms (liko {n})",
    "service_title": "Siųsti trumpas spragų ištraukas atpažinimo paslaugai – šiam miksui daugiausia dar {n}",
    "none": "Dar neperžiūrėta. Indekse yra {n} jūsų kūrinių – užtruks apie {time}.",
    "none_empty": "Dar neperžiūrėta. Jūsų kūrinių indeksas tuščias – pirmiausia jis sukuriamas.",
    "run": "Atpažinti",
    "with_service": "Su paslauga",
    "with_service_title": "Peržiūra neprisijungus, paskui atpažinimo paslauga spragoms – apie {time}",
    "paused": "Pristabdyta ties {done} iš {total} – tęs nuo ten, kur sustojo.",
    "resume": "Tęsti",
    "done": "Pasiūlymų: {n} · atvirų: {open}",
    "done_none": "Peržiūrėta – neatpažintas nė vienas kūrinys.",
    "written": "įrašyta",
    "rerun": "Peržiūrėti iš naujo",
    "rerun_title": "Peržiūrėti visą miksą iš naujo – jūsų pakeitimai ir sprendimai išlieka",
    "conf_tracklist": "Iš esamo kūrinių sąrašo – garso atitikmens nėra",
    "conf_title": "Patikimumas {n} %",
    "artist": "Atlikėjas",
    "artist_at": "Atlikėjas ({time})",
    "title_ph": "Pavadinimas",
    "title_at": "Pavadinimas ({time})",
    "src_own": "jūsų kūrinys",
    "src_service": "paslauga",
    "src_tracklist": "kūrinių sąrašas",
    "src_manual": "rankiniu būdu",
    "in_tracklist": "Taip pat esamame kūrinių sąraše",
    "edited": "Pakeista jūsų",
    "accept_at": "Priimti {time}",
    "reject_at": "Atmesti {time}",
    "gap": "{time} – neatpažinta",
    "add": "Pridėti kūrinį",
    "add_at": "Pridėti kūrinį ties {time}",
    "empty_title": "Pasiūlymų dar nėra",
    "empty_text": "Pradėkite peržiūrą – tuo metu galite uždaryti šį langą, užduotis vyksta fone.",
    "nothing_title": "Nieko neatpažinta",
    "nothing_text": "Šiame mikse nerasta nė vieno jūsų kūrinio. Pridėkite kūrinius rankiniu būdu arba paklauskite atpažinimo paslaugos apie spragas.",
    "existing": "Esamas kūrinių sąrašas: {n} ({source})",
    "write_all": "Priimti visus ir įrašyti ({n})",
    "write": "Įrašyti kūrinių sąrašą ({n})",
    "write_title": "Įrašo tik priimtus kūrinius kaip CUE failą, ID3 skyrius (MP3) ir kaip šio mikso kūrinių sąrašą",
    "discard": "Atmesti pasiūlymus",
    "discard_q": "Atmesti visus pasiūlymus?",
    "discard_text": "Šio mikso pasiūlymai, jūsų pakeitimai ir peržiūros būsena pamirštami. HCLoader įrašytas CUE failas ir skyriai pakeičiami ankstesniais.",
    "start": "Pradžia (m:ss)",
    "end": "Pabaiga (m:ss)",
    "bad_time": "Įveskite laiką kaip m:ss arba h:mm:ss, pabaiga po pradžios.",
    "written_toast": "Kūrinių sąrašas įrašytas ({n}).",
    "paused_toast": "Pristabdyta – tęs nuo ten, kur sustojo.",
    "write_all_title": "Taip pat priimti visus atvirus pasiūlymus ir viską įrašyti – pirmiausia juos patikrinkite",
    "replace_q": "Pakeisti esamą kūrinių sąrašą?",
    "replace_text": "Įrašymas pakeičia duomenis, kurių neįrašė HCLoader:",
    "replace_cue": "CUE failą šalia mikso",
    "replace_chapters": "ID3 skyrių MP3 faile: {n}",
    "replace_tracklist": "kūrinių sąrašą ({source}), kūrinių: {n}",
    "replace_undo": "Kopija išsaugoma: „Atmesti pasiūlymus“ viską atkuria.",
    "replace_ok": "Pakeisti",
    "restored_toast": "Ankstesnis CUE failas ir skyriai grąžinti.",
    "running_title": "Peržiūrima …",
    "running_text": "Pasiūlymai atsiras čia, kai peržiūra baigsis. Tuo metu galite uždaryti šį langą.",
    "index_first": "Pirmiausia į indeksą pridedami nauji kūriniai: {n} (~{time})."
  }
});
