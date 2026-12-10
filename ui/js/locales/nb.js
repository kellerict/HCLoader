/* HCLoader UI texts – Norsk bokmål.
   Guide: docs/TRANSLATING.md. Both arguments must stay strict JSON
   (double quotes, no comments, no trailing commas) – tests parse them with Python.
*/
HC.i18n.register({"code": "nb", "name": "Norsk bokmål", "dir": "ltr", "intl": "nb-NO"}, {
  "app": {
    "title": "HCLoader",
    "tagline": "ARKIV FOR HARD MUSIKK",
    "mock": "DEMOMODUS"
  },
  "nav": {
    "discover": "Oppdag",
    "inbox": "Innboks",
    "watchlist": "Overvåking",
    "downloads": "Nedlastinger",
    "library": "Bibliotek",
    "log": "Logg",
    "settings": "Innstillinger",
    "stats": "Statistikk"
  },
  "common": {
    "ok": "OK",
    "cancel": "Avbryt",
    "save": "Lagre",
    "delete": "Slett",
    "edit": "Rediger",
    "remove": "Fjern",
    "reset": "Tilbakestill",
    "on": "på",
    "off": "av",
    "current": "gjeldende",
    "loading": "laster …",
    "add_chip": "+ legg til",
    "empty": "«tom»",
    "empty_list": "«ingen»",
    "undo": "Angre"
  },
  "fmt": {
    "today": "i dag",
    "yesterday": "i går",
    "never": "aldri",
    "no_date": "Ukjent dato",
    "just_now": "nå nettopp",
    "today_at": "i dag {t}",
    "tomorrow_at": "i morgen {t}",
    "yesterday_at": "i går {t}",
    "views": {
      "one": "{v} visning",
      "other": "{v} visninger"
    }
  },
  "unit": {
    "s": "s",
    "h": "h",
    "minutes": "minutter",
    "mbs": "MB/s",
    "bpm": "BPM",
    "chars": "tegn",
    "results": "resultater",
    "entries": "oppføringer",
    "clock": "24 t",
    "req_h": "foresp./t",
    "lufs": "LUFS",
    "db": "dB",
    "pct": "%"
  },
  "range": {
    "ge_sleep": "≥ minimum",
    "ge_initial": "≥ startverdi"
  },
  "status": {
    "new": "Ny",
    "inbox": "I innboksen",
    "queued": "I kø",
    "downloading": "Laster ned",
    "done": "Lastet ned",
    "ignored": "Ignorert",
    "failed": "Feil"
  },
  "period": {
    "all": "Alle",
    "7d": "Siste 7 dager",
    "30d": "Siste 30 dager",
    "1y": "Siste 12 måneder",
    "year": "Bestemt år",
    "custom": "Egendefinert"
  },
  "source_type": {
    "channel": "Kanal",
    "playlist": "Spilleliste",
    "search": "Søk"
  },
  "platform": {
    "youtube": "YouTube",
    "soundcloud": "SoundCloud",
    "label": "Plattform",
    "sc_off": "SoundCloud er slått av – slå det på under Innstillinger › SoundCloud.",
    "mixcloud": "Mixcloud",
    "hearthis": "hearthis.at",
    "p_off": "{p} er slått av – slå på under Innstillinger › Flere kilder.",
    "all": "Alle",
    "local": "Lokal fil",
    "local_short": "Lokal"
  },
  "genre": {
    "change": "Endre sjanger",
    "manual": "Sjanger satt manuelt",
    "change_manual": "Endre sjanger (satt manuelt)"
  },
  "run_kind": {
    "watchlist": "Overvåking",
    "headless": "Oppgaveplanlegger",
    "manual": "Manuell"
  },
  "phase": {
    "waiting": "Venter",
    "sleep": "Pause til neste nedlasting",
    "download": "Laster ned",
    "convert": "Konverterer",
    "tag": "Merker",
    "failed": "Mislyktes"
  },
  "po_mode": {
    "off": "Av",
    "script": "Skript",
    "http": "HTTP"
  },
  "po_mode_long": {
    "off": "Av",
    "script": "Skript (Deno)",
    "http": "HTTP-server (lokal)"
  },
  "statusbar": {
    "ok": "OK",
    "missing": "mangler",
    "po": "PO token",
    "po_active": "aktiv ({mode})",
    "po_inactive": "inaktiv",
    "po_error": "Feil",
    "backoff": "Backoff",
    "backoff_none": "ingen",
    "backoff_until": "til {t} · {rest} igjen",
    "queue": "Kø",
    "queue_empty": "tom",
    "queue_active": "aktiv",
    "queue_paused": "satt på pause",
    "today": "I dag",
    "next": "Neste sjekk",
    "next_off": "av",
    "backoff_until_short": "til {t}",
    "sc_backoff": "Backoff til {t}",
    "sc_today": "{n} / {max}",
    "yt_tip": "YouTube · lastet ned i dag {day}/{day_max} · {s}/{s_max} søk denne timen",
    "sc_tip": "SoundCloud · lastet ned i dag {day}/{day_max} · {s}/{s_max} søk denne timen",
    "backoff_tip": "{p}: backoff til {t} ({rest} igjen)",
    "p_tip": "{p} · lastet ned i dag {day}/{day_max} · {s}/{s_max} søk denne timen",
    "system": "System",
    "system_title": "Systemstatus",
    "details_tip": "{n}/{max} detaljoppslag denne timen"
  },
  "schedule": {
    "due": "forfalt",
    "kind_app": "App",
    "kind_task": "Oppgave",
    "tip_app": "Neste sjekk av overvåkingen i appen: {t} (mens HCLoader kjører).",
    "tip_task": "Neste sjekk av overvåkingen via Windows Oppgaveplanlegger: {t}.",
    "tip_any": "Neste sjekk av overvåkingen: {t}.",
    "tip_off": "Ingen automatisk sjekk – verken i appen eller via Windows Oppgaveplanlegger.",
    "tip_backoff": "Ingen sjekker mens backoff er aktiv."
  },
  "card": {
    "source": "Funnet via overvåkingskilden «{name}»",
    "select": "Bare abonnenter (Select)",
    "open": "Åpne på {p}",
    "ignore": "Ignorer",
    "unignore": "Slutt å ignorere",
    "more": "Flere handlinger",
    "download": "Last ned",
    "watch": "Legg kanalen til i overvåkingen",
    "block": "Blokker kanal",
    "set_genre": "Angi sjanger",
    "date_approx": "Omtrentlig dato – YouTube-søket gir bare «for X år siden»",
    "date_unknown": "Ingen opplastingsdato oppgitt",
    "duplicate": "Trolig allerede lastet ned ({p})",
    "duplicate_title": "Svært lik tittel og samme varighet som «{title}» fra {p} – allerede lastet ned eller i kø der. Du kan likevel laste den ned.",
    "preview": "Bare forhåndsvisning (Go+) – kan ikke lastes ned",
    "preview_title": "SoundCloud gir bare en forhåndsvisning på 30 sekunder (Go+) for dette sporet. Det kan ikke lastes ned.",
    "select_title": "Denne Mixcloud-opplastingen er bare tilgjengelig for skaperens abonnenter (Mixcloud Select). Den kan ikke lastes ned.",
    "duration_unknown": "Ukjent varighet",
    "duration_unknown_title": "Søket ga ingen lengde for denne videoen. Sjekk den før nedlasting – overvåkingen laster aldri ned et slikt treff automatisk."
  },
  "discover": {
    "placeholder": "Søk etter mix, live-sett, DJ, event …",
    "search": "Søk",
    "searching_btn": "Søker …",
    "searching": "Søker – enkel spørring, skånsom mot YouTube …",
    "sort": "Sorter",
    "sort_rel": "Relevans",
    "sort_date": "Nyeste først",
    "sort_dur": "Lengst først",
    "sort_views": "Flest visninger",
    "quota": "Søk denne timen: {n} / {max}",
    "quota_sc": "SoundCloud-søk denne timen: {n} / {max}",
    "placeholder_sc": "Søk på SoundCloud: mix, sett, DJ, podcast …",
    "platform_title": "Hvor skal det søkes",
    "searching_sc": "Søker – enkel spørring, skånsom mot SoundCloud …",
    "ready_text_sc": "Skriv inn et søkeord og trykk Enter for å søke på SoundCloud.",
    "previews": "{n} bare forhåndsvisning (Go+)",
    "previews_title": "Forhåndsvisninger (Go+) kan aldri lastes ned. Synlige når «Skjul nedlastede og ignorerte» er av.",
    "filters": "Filtre",
    "toggle_filters": "Vis/skjul filterpanelet",
    "f_duration": "Varighet (minutter)",
    "f_min": "Minimum",
    "f_max": "Maksimum (tomt = ingen grense)",
    "f_max_ph": "maks",
    "f_period": "Opplastingsperiode",
    "f_year": "År",
    "f_year_prev": "Ett år tilbake",
    "f_year_next": "Ett år frem",
    "f_from": "Fra",
    "f_to": "Til",
    "f_hint_year": "YouTube-søket gir bare en omtrentlig dato («for 13 år siden»). Derfor gjelder ±1 år – og det gjør også hver mix med «{year}» i tittelen.",
    "f_hint_custom": "YouTube-søket gir bare en omtrentlig dato. For omtrentlige datoer gjelder ±1 års toleranse i begge ender.",
    "chip_title": "Klikk: vis/skjul sjanger · Dobbeltklikk: bare denne sjangeren (begrepene legges til i søket)",
    "scope": "Søket utvides med",
    "scope_title": "Neste søk legger til disse begrepene i søketeksten din.",
    "searched": "Søkt med",
    "stale": "Filtre endret siden",
    "re_search": "Søk på nytt",
    "re_search_title": "Resultatene stammer fra forrige søk. Søk på nytt slik at sjanger og år tas med i søkeordet (teller som ett søk).",
    "need_query": "Skriv inn et søkeord først.",
    "f_inc": "Inkluder nøkkelord",
    "f_exc": "Ekskluder nøkkelord",
    "f_show": "Visning",
    "f_hide": "Skjul nedlastede og ignorerte",
    "f_blacklist": "Bruk kanalsvartelisten",
    "selected": "{n} valgt",
    "select_all": "Velg alle",
    "download_sel": "Last ned utvalg",
    "ready_title": "Klar",
    "ready_text": "Skriv inn et søkeord og trykk Enter.",
    "none_title": "Ingenting funnet",
    "none_text": "Lemp på filtrene eller prøv andre søkeord.",
    "none_year": "Ingen resultater fra {year}. Søk på nytt slik at året tas med i søkeordet – eller endre året.",
    "quota_p": "{p}-søk denne timen: {n} / {max}",
    "placeholder_p": "Søk på {p}: mix, sett, DJ, podcast …",
    "searching_p": "Søker – enkel spørring, skånsom mot {p} …",
    "ready_text_p": "Skriv inn et søkeord og trykk Enter for å søke på {p}.",
    "previews_mc": "{n} bare for abonnenter (Select)",
    "previews_mc_title": "Mixcloud Select-opplastinger er bare for betalende abonnenter og kan aldri lastes ned. Synlige når «Skjul nedlastede og ignorerte» er av.",
    "placeholder_all": "Søk på alle plattformer: miks, liveset, DJ, event …",
    "searching_all": "Søker på {p} ({i} av {n}) – én plattform om gangen …",
    "ready_text_all": "Skriv et søkeord og trykk Enter – alle aktiverte plattformer gjennomsøkes én om gangen.",
    "quota_all": "Søk denne timen: {list}",
    "platform_current": "Plattform: {p}",
    "platform_all_title": "Søker på alle aktiverte plattformer, én om gangen. Hver plattform beholder sine egne pauser og sin egen grense for «søk per time».",
    "platform_backoff": "{p}: backoff til {t} – hoppes over av «Alle»",
    "platform_backoff_short": "backoff",
    "skipped": "Hoppet over: {list}",
    "skipped_title": "Disse plattformene ble ikke gjennomsøkt denne gangen.",
    "skip_backoff": "backoff til {t}",
    "skip_error": "ikke noe svar",
    "all_none": "Ingen plattform kunne gjennomsøkes.",
    "kw_clear": "Fjern alle",
    "kw_cleared_inc": "Påkrevde nøkkelord fjernet",
    "kw_cleared_exc": "Utelukkede nøkkelord fjernet",
    "kw_sugg_title": "Legg til igjen (fra de lagrede innstillingene)",
    "kw_sugg_label": "Forslag fra de lagrede innstillingene",
    "kw_session_hint": "Gjelder bare denne økten – ingenting lagres her. Startverdier: Innstillinger › Filtre og nøkkelord.",
    "kw_group": "Nøkkelord",
    "kw_count": "{inc} inkl. · {exc} ekskl.",
    "kw_sum_inc": "+ {list}",
    "kw_sum_exc": "− {list}",
    "kw_sum_more": "{list} …",
    "kw_sum_line": "{label}: {list}",
    "shown": {
      "one": "{n} treff",
      "other": "{n} treff"
    },
    "filtered_out": {
      "one": "{n} filtrert bort",
      "other": "{n} filtrert bort"
    },
    "filtered_show": "Vis skjulte treff og hvorfor de er skjult",
    "filtered_title": "Filtrert bort",
    "filtered_hint": "Skjult av filtrene dine. Løsne på et filter til venstre for å få et treff tilbake i rutenettet. Ikke i denne listen = søket returnerte det ikke.",
    "filtered_close": "Skjul listen",
    "pace_more": "Tempo: mer",
    "pace_unlimited": "Tempo: uten hensyn",
    "pace_title": "YouTube-tempoet er ikke «Skånsomt» – klikk for å åpne Innstillinger › Struping",
    "why": {
      "live": "Direktesending",
      "geo": "Ikke tilgjengelig i din region",
      "select_only": "Kun abonnenter (Mixcloud Select)",
      "preview": "Kun forhåndsvisning (Go+)",
      "too_short": "For kort (under {min} min)",
      "too_long": "For lang (over {max} min)",
      "date_unknown": "Opplastingsdato ukjent",
      "outside_period": "Utenfor opplastingsperioden",
      "no_include": "Ingen inkluderingsord",
      "exclude_keyword": "Ekskludert nøkkelord «{kw}»",
      "channel_blocked": "Kanalen er svartelistet",
      "downloaded": "Allerede lastet ned",
      "ignored": "Ignorert",
      "duplicate": "Duplikat fra en annen plattform ({p})",
      "genre": "Sjangeren er ikke valgt ({genre})",
      "duration_unknown": "Ukjent varighet"
    },
    "why_short": {
      "live": "Direkte",
      "geo": "Region",
      "select_only": "Kun abonnenter",
      "preview": "Forhåndsvisning",
      "too_short": "For kort",
      "too_long": "For lang",
      "date_unknown": "Dato ukjent",
      "outside_period": "Utenfor perioden",
      "no_include": "Ingen inkluderingsord",
      "exclude_keyword": "Ekskludert nøkkelord",
      "channel_blocked": "Svartelistet kanal",
      "downloaded": "Lastet ned",
      "ignored": "Ignorert",
      "duplicate": "Duplikat",
      "genre": "Sjanger ikke valgt"
    },
    "details_loading": "Henter detaljer … {i} av {n}",
    "details_title": "Treff uten lengde fylles ut ett om gangen i bakgrunnen – via strupingen, med egen timekvote. Flere treff kan dukke opp.",
    "details_stopped": "Henting av detaljer stoppet: {why}. Ikke hentet: {n} (ukjent lengde).",
    "details_why": {
      "backoff": "backoff aktiv",
      "limit": "grensen for søk per time er nådd",
      "rate_limited": "YouTube blokkerer (429 / bot-sjekk)",
      "busy": "et annet søk eller en oppdatering pågår",
      "error": "feil",
      "detail_limit": "timegrensen for detaljoppslag er nådd"
    },
    "details_dismiss": "Skjul",
    "quota_details": "Detaljer denne timen: {n} / {max}",
    "quota_details_title": "Detaljoppslag for treff uten lengde har en egen timekvote (Innstillinger › Struping); de teller ikke som søk."
  },
  "inbox": {
    "title": "Innboks",
    "sub": "Nye treff fra overvåkingen som består alle filtre",
    "sub_n": {
      "one": "{n} nytt treff fra overvåkingen som består alle filtre",
      "other": "{n} nye treff fra overvåkingen som består alle filtre"
    },
    "ignore_all": "Ignorer alle",
    "download_all": "Last ned alle",
    "ignore_sel": "Ignorer utvalg",
    "download_sel": "Last ned utvalg",
    "select_all": "Velg alle",
    "select_none": "Fjern utvalg",
    "src_all": "Alle kilder",
    "src_none": "Ingen kilde",
    "src_title": "Vis bare treff fra denne kilden",
    "count": {
      "one": "{n} treff",
      "other": "{n} treff"
    },
    "count_of": "{n} av {total} treff",
    "selected": "{n} valgt",
    "empty_title": "Innboksen er tom",
    "empty_text": "Overvåkingen har ikke funnet noen nye mixer.",
    "empty_nosrc": "Ingen kilder i overvåkingen ennå – legg til en kanal, spilleliste eller et søk, så havner nye mixer her.",
    "empty_next": "Neste sjekk: {t}.",
    "to_watchlist": "Til overvåkingen"
  },
  "watchlist": {
    "title": "Overvåking",
    "sub_n": {
      "one": "{n} kilde · {active} aktiv",
      "other": "{n} kilder · {active} aktive"
    },
    "sub_next": "neste sjekk {t}",
    "add": "Kilde",
    "check_all": "Sjekk alle nå",
    "check": "Sjekk",
    "checking": "sjekker …",
    "queued": "venter …",
    "running": "Sjekker …",
    "running_n": "Sjekker {i} / {n} …",
    "col_active": "Aktiv",
    "col_name": "Navn",
    "col_type": "Type",
    "col_genre": "Sjanger",
    "col_auto": "Nye treff",
    "col_max": "Maks.",
    "col_last": "Sist sjekket",
    "col_new": "Nye",
    "genre_auto": "automatisk",
    "genre_auto_long": "Automatisk (fra nøkkelord)",
    "auto_on": "last ned",
    "auto_off": "innboks",
    "auto_title_on": "Nye treff lastes ned automatisk",
    "auto_title_off": "Nye treff går bare til innboksen",
    "new_title": "Vis i innboksen",
    "check_title": "Sjekk denne kilden nå",
    "why_off": "Kilden er ikke aktiv",
    "why_running": "En sjekk pågår allerede",
    "why_backoff": "Backoff er aktiv – sjekking er blokkert",
    "why_backoff_p": "Backoff ({p}) er aktiv – sjekking er blokkert",
    "why_sc_off": "SoundCloud er slått av",
    "error_title": "Siste sjekk mislyktes",
    "backoff": "<b>Backoff aktiv til {t}</b> ({rest} igjen). Overvåkingen kan ikke sjekkes – planlagte sjekker settes også på pause.",
    "backoff_p": "<b>Backoff ({p}) aktiv til {t}</b> ({rest} igjen). Kilder fra {p} hoppes over til da – {other} fortsetter.",
    "backoff_link_sc": "Åpne SoundCloud",
    "backoff_link": "Åpne Struping",
    "none_active": "Ingen aktiv kilde å sjekke",
    "empty_title": "Ingen kilder",
    "empty_text": "Legg til en kanal, spilleliste eller et lagret søk.",
    "add_title": "Legg til kilde",
    "edit_title": "Rediger kilde",
    "f_type": "Type",
    "f_name": "Navn",
    "f_url": "URL",
    "f_query": "Søkeord",
    "f_genre": "Standardsjanger",
    "f_max": "Maks. antall oppføringer",
    "f_newest_last": "De nyeste ligger sist (les spillelisten baklengs)",
    "hint_newest_last": "I mange spillelister legger YouTube nye videoer til sist. Leser hele spillelisten (ca. 1 forespørsel per 100 videoer, maks. 2000 oppføringer).",
    "rev_title": "De nyeste ligger sist – spillelisten leses fra slutten",
    "rev_short": "baklengs",
    "f_enabled": "Aktiv – tas med i «Sjekk alle» og i planen",
    "f_hits": "Nye treff",
    "hits_inbox": "Til innboksen",
    "hits_auto": "Last ned automatisk",
    "hint_inbox": "Treff venter i innboksen til du laster dem ned eller ignorerer dem.",
    "hint_auto": "Treff som består alle filtre går rett til køen.",
    "hint_channel": "YouTube-kanal (…/@navn eller …/channel/UC…, eventuelt /videos eller /streams), SoundCloud-profil (soundcloud.com/navn), Mixcloud-bruker (mixcloud.com/navn) eller hearthis.at-bruker (hearthis.at/navn).",
    "hint_playlist": "YouTube-spilleliste med «list=…», SoundCloud-sett (soundcloud.com/navn/sets/sett), Mixcloud-spilleliste (mixcloud.com/navn/playlists/liste) eller hearthis.at-sett (hearthis.at/navn/set/sett). De nyeste oppføringene sjekkes.",
    "f_platform": "Søk på",
    "detected": "gjenkjent: {p} · {type}",
    "not_detected": "URL-en ble ikke gjenkjent",
    "suggested": "Forslag",
    "suggested_title": "Foreslått ut fra URL-en. Hvis det står uendret, erstattes det av det riktige navnet ved første sjekk – eller skriv over det selv.",
    "hint_name_auto": "Foreslått ut fra URL-en – endre gjerne. Hvis det står uendret, setter første sjekk det riktige navnet.",
    "hint_name_later": "Navnet settes ved første sjekk – eller skriv det inn her selv.",
    "name_auto_title": "Midlertidig navn – neste sjekk setter det riktige",
    "hint_search": "Lagret søk, som under «Oppdag» – teller som ett søk per sjekk.",
    "hint_max": "per sjekk",
    "max_default": "(standard)",
    "max_default_title": "Ingen egen verdi: «Oppføringer per kilde» fra Innstillinger › Plan gjelder",
    "max_title": "Tomt = standard fra Innstillinger › Plan. Høyst 200, 100 for søkekilder.",
    "ph_name": "f.eks. Gabber Vault",
    "ph_name_later": "settes ved første sjekk",
    "ph_channel": "https://www.youtube.com/@kanal  eller  https://soundcloud.com/navn",
    "ph_playlist": "https://www.youtube.com/playlist?list=…  eller  https://soundcloud.com/navn/sets/…",
    "ph_search": "f.eks. frenchcore liveset",
    "form_error": "Kilden kunne ikke lagres.",
    "backoff_link_p": "Åpne {p}",
    "why_p_off": "{p} er slått av"
  },
  "downloads": {
    "title": "Nedlastinger",
    "sub": "Etter hverandre, én nedlasting om gangen",
    "pause": "Sett på pause",
    "resume": "Fortsett",
    "cancel": "Avbryt",
    "retry": "Prøv igjen",
    "remove": "Fjern",
    "up": "Flytt opp",
    "down": "Flytt ned",
    "eta": "Gjenstår",
    "position": "Plass {n}",
    "sleep_left": "fortsetter om",
    "sleep_why": "Struping: tilfeldig pause på {min}–{max} s mellom to nedlastinger",
    "next_up": "Neste",
    "sleeping": "Pauser",
    "sleep_range": "av {min}–{max} s",
    "blocked_wait": "Venter – {why}",
    "why_backoff": "Backoff",
    "why_day": "Dagsgrense",
    "why_run": "Kjøringsgrense",
    "why_paused": "satt på pause",
    "why_restart": "Omstart kreves",
    "why_busy": "en annen kjøring pågår",
    "why_pot": "PO-Token-serveren er ikke klar",
    "why_target": "Målmappen er ikke tilgjengelig",
    "why_error": "Nedlastingsmodul mangler",
    "summary": "I dag {day}/{day_max} · Kjøring {run}/{run_max}",
    "summary_sc": "SoundCloud {day}/{day_max}",
    "platform_blocked": "{reason}",
    "platform_other": "{p} laster fortsatt ned.",
    "steps": "Last ned · Konverter · Merk",
    "unlimited": "ubegrenset",
    "l_run": "Denne kjøringen",
    "l_day": "I dag",
    "l_rate": "Hastighetsgrense",
    "l_sleep": "Pause mellom nedlastinger",
    "sec_queue": "Kø",
    "sec_failed": "Mislyktes",
    "empty_title": "Køen er tom",
    "empty_text": "Velg mixer under «Oppdag» eller i «Innboks».",
    "paused": "<b>Køen er satt på pause.</b> Den pågående nedlastingen står stille til du fortsetter.",
    "backoff": "<b>Backoff aktiv til {t}</b> ({rest} igjen). Nedlastinger, søk og overvåking er blokkert.",
    "backoff_rest": {
      "one": "<b>Backoff aktiv til {t}</b> ({rest} igjen). Nedlastinger, søk og overvåking er blokkert – {n} blir liggende i køen.",
      "other": "<b>Backoff aktiv til {t}</b> ({rest} igjen). Nedlastinger, søk og overvåking er blokkert – {n} blir liggende i køen."
    },
    "limit_day": "<b>Dagsgrensen er nådd ({n}/{max}).</b> Resten blir liggende i køen og fortsetter i morgen.",
    "limit_day_rest": {
      "one": "<b>Dagsgrensen er nådd ({n}/{max}).</b> {rest} blir liggende i køen og fortsetter i morgen.",
      "other": "<b>Dagsgrensen er nådd ({n}/{max}).</b> {rest} blir liggende i køen og fortsetter i morgen."
    },
    "limit_run": "<b>Grensen er nådd – {max}/{max} i denne kjøringen.</b> Resten blir liggende i køen og fortsetter i neste kjøring.",
    "limit_run_rest": {
      "one": "<b>Grensen er nådd – {max}/{max} i denne kjøringen.</b> {rest} blir liggende i køen og fortsetter i neste kjøring.",
      "other": "<b>Grensen er nådd – {max}/{max} i denne kjøringen.</b> {rest} blir liggende i køen og fortsetter i neste kjøring."
    },
    "limits_link": "Endre grenser",
    "new_run": "Start ny kjøring",
    "need_restart": "<b>Omstart kreves.</b> yt-dlp er oppdatert – start HCLoader på nytt. Køen beholdes.",
    "busy": "En annen nedlastingskjøring pågår (f.eks. den planlagte sjekken). Køen venter til den er ferdig.",
    "local_pot": {
      "one": "<b>PO-Token-serveren er ikke klar.</b> {rest} blir liggende i køen og fortsetter så snart den kjører.",
      "other": "<b>PO-Token-serveren er ikke klar.</b> {rest} blir liggende i køen og fortsetter så snart den kjører."
    },
    "local_target": {
      "one": "<b>Målmappen er utilgjengelig eller skrivebeskyttet.</b> {rest} blir liggende i køen og fortsetter så snart den er tilgjengelig igjen.",
      "other": "<b>Målmappen er utilgjengelig eller skrivebeskyttet.</b> {rest} blir liggende i køen og fortsetter så snart den er tilgjengelig igjen."
    },
    "local_error": {
      "one": "<b>Nedlastingsmodulen (yt-dlp) kunne ikke lastes.</b> {rest} blir liggende i køen. Neste forsøk etter «Fortsett», nye oppføringer eller når innstillingene lagres.",
      "other": "<b>Nedlastingsmodulen (yt-dlp) kunne ikke lastes.</b> {rest} blir liggende i køen. Neste forsøk etter «Fortsett», nye oppføringer eller når innstillingene lagres."
    },
    "local_link_pot": "Nettverksinnstillinger",
    "local_link_target": "Endre lagringssted",
    "local_link_error": "Vedlikehold",
    "summary_p": "{p} {day}/{day_max}"
  },
  "library": {
    "title": "Bibliotek",
    "sub": {
      "one": "{n} mix",
      "other": "{n} mixer"
    },
    "sub_shown": "{n} av {total} vises",
    "search": "Tittel, kanal eller sti …",
    "all_genres": "Alle sjangre",
    "all_channels": "Alle kanaler",
    "all_years": "Alle år",
    "f_genre": "Sjanger",
    "f_channel": "Kanal",
    "f_year": "År",
    "f_sort": "Sorter",
    "sort_newest": "Nyeste først",
    "sort_title": "Tittel A–Å",
    "sort_channel": "Kanal A–Å",
    "sort_duration": "Lengst først",
    "view_list": "Liste",
    "view_grid": "Fliser",
    "clear": "Tilbakestill filtre",
    "col_title": "Tittel",
    "col_channel": "Kanal",
    "col_genre": "Sjanger",
    "col_year": "År",
    "col_duration": "Varighet",
    "col_size": "Størrelse",
    "col_loaded": "Lastet ned",
    "play": "Spill av",
    "pause": "Pause",
    "play_external": "Åpne i standardspilleren",
    "play_internal": "Spill av i appens spiller",
    "play_missing": "Filen mangler – kan ikke spilles av",
    "more": "Vis {n} til",
    "now_playing": "Spilles nå",
    "retag_short": "Merk på nytt",
    "genre_working": "Setter sjanger …",
    "open_folder": "Åpne mappe",
    "retag": "Merk på nytt (tagger, omslag og plassering etter gjeldende innstillinger)",
    "delete": "Slett fil",
    "remove": "Fjern oppføring",
    "retagging": "Merker på nytt …",
    "cue_title": "Sporliste som .cue-fil ved siden av MP3-filen",
    "missing": "Filen mangler",
    "missing_title": "Filen ble ikke funnet på det lagrede stedet (flyttet eller slettet?)",
    "missing_chip": {
      "one": "{n} mangler",
      "other": "{n} mangler"
    },
    "missing_chip_title": "Vis bare oppføringer der filen mangler",
    "stat_count": "Mixer",
    "stat_duration": "Total varighet",
    "stat_size": "Størrelse",
    "stat_genres": "Etter sjanger",
    "unit_h": "h",
    "unit_min": "min",
    "unit_gb": "GB",
    "unit_mb": "MB",
    "unit_kb": "KB",
    "group_meta": {
      "one": "{n} mix · {dur}",
      "other": "{n} mixer · {dur}"
    },
    "empty_title": "Ingenting lastet ned ennå",
    "empty_text": "Hver mix havner her så snart den er lastet ned og merket – med omslag, sjanger og plassering.",
    "empty_discover": "Oppdag mixer",
    "empty_watchlist": "Sett opp overvåking",
    "target_down": "Målmappen er ikke tilgjengelig: {path}",
    "target_down_hint": "Sjekk stasjonen eller nettverksressursen. Så lenge den mangler, er filenes tilstand ukjent: «Merk på nytt» og «Fjern oppføring» er deaktivert.",
    "unknown_title": "Målmappen er ikke tilgjengelig – filens tilstand er ukjent",
    "none_title": "Ingen resultater",
    "none_text": "Ingen oppføring samsvarer med søket og filtrene.",
    "group_by": "Grupper etter",
    "group_none": "Ingen",
    "group_genre": "Sjanger",
    "group_festival": "Festival",
    "group_artist": "Artist",
    "group_year": "År",
    "group_unknown": "Ukjent",
    "continue": "Fortsett å lytte",
    "continue_title": "Fortsett «{title}» ved {t}",
    "continue_left": "{t} igjen",
    "continue_forget": "Fjern fra «Fortsett å lytte»",
    "export": "M3U",
    "export_title": "Eksporter det som vises som M3U8-spilleliste",
    "export_continue": "Eksporter «Fortsett å lytte» som spilleliste",
    "sections": "Deler av biblioteket",
    "bpm_none": "Ikke analysert ennå (BPM og toneart måles offline etter nedlastingen)",
    "bpm_range": "{bpm} BPM (median, {min}–{max} over miksen)",
    "bpm_one": "{bpm} BPM",
    "key_title": "Toneart {key} ({camelot})",
    "bpm_unsure": "Usikker måling",
    "genre_hint_title": "{bpm} BPM tyder på {genre} – klikk for å sette sjangeren",
    "col_bpm": "BPM",
    "col_bpm_title": "Tempo (median-BPM) og toneart (Camelot)",
    "all_keys": "Alle tonearter",
    "f_key": "Toneart",
    "f_bpm": "BPM-område",
    "f_bpm_title": "Bare mikser der mediantempoet ligger i området",
    "bpm_from": "fra",
    "bpm_to": "til",
    "bpm_min": "Laveste BPM",
    "bpm_max": "Høyeste BPM",
    "sort_bpm": "BPM stigende",
    "sort_bpm_desc": "BPM synkende"
  },
  "player": {
    "label": "Minispiller",
    "play": "Spill av (mellomrom)",
    "pause": "Pause (mellomrom)",
    "back": "30 sekunder tilbake",
    "fwd": "30 sekunder frem",
    "prev": "Forrige spor",
    "next": "Neste spor",
    "seek": "Posisjon",
    "mute": "Slå av lyden",
    "unmute": "Slå på lyden",
    "volume": "Volum",
    "close": "Lukk spilleren",
    "tracks": "Sporliste",
    "tracks_n": {
      "one": "{n} spor",
      "other": "{n} spor"
    },
    "tracks_toggle": "Vis/skjul sporlisten",
    "no_tracks": "Ingen kapitler i denne filen",
    "total": "Total varighet {t}",
    "keys": "Mellomrom: spill av/pause · ←/→: 10 s",
    "err_load": "Kan ikke spilles av",
    "err_src": "Kan ikke spilles av: ugyldig filadresse",
    "err_play": "Filen kan ikke spilles av: {title}",
    "external": "Åpner i standardspilleren …",
    "norm_title": "Lydstyrke utjevnet: {lufs} LUFS → mål {target} LUFS ({gain})",
    "norm_capped": "bare senket – forsterkning krever lydmotoren",
    "norm_fallback": "Normalisering: lydmotoren er stille her – spiller uten den (bare senke, ingen forsterkning)",
    "resume_q": "Fortsette der du slapp?",
    "resume_at": "ved {t}",
    "resume": "Fortsett",
    "restart": "Fra start",
    "resumed_at": "Fortsatte ved {t}",
    "sleep": "Sovetimer",
    "sleep_min": "{n} min",
    "sleep_end": "Slutten av dette settet",
    "sleep_end_short": "slutt",
    "sleep_off": "Slå av",
    "sleep_on": "Sovetimer: stopper om {t}",
    "sleep_end_on": "Sovetimer: stopper på slutten av dette settet",
    "sleep_done": "Sovetimer: avspillingen stoppet",
    "queue_pos": "{i}/{n}",
    "queue_title": "Spill alle · {label}: sett {i} av {n}"
  },
  "log": {
    "title": "Logg",
    "sub": "Direktelogg og kjørehistorikk",
    "live": "Direktelogg",
    "history": "Kjørehistorikk",
    "lvl_debug": "Debug",
    "lvl_info": "Info",
    "lvl_warn": "Advarsel",
    "lvl_error": "Feil",
    "lvl_title": "Vis/skjul nivået «{lvl}»",
    "search": "Søk i loggen …",
    "following": "Live",
    "paused": "På pause",
    "follow_title": "Rull automatisk til nyeste linje (settes på pause når du ruller opp)",
    "jump": "Hopp til slutten",
    "jump_new": {
      "one": "{n} ny linje",
      "other": "{n} nye linjer"
    },
    "copy": "Kopier",
    "copy_title": "Kopier synlige linjer til utklippstavlen",
    "open_logs": "Loggmappe",
    "open_logs_title": "Åpne mappen med de fullstendige loggfilene",
    "lines": {
      "one": "{n} linje",
      "other": "{n} linjer"
    },
    "lines_of": "{n} av {total} linjer",
    "empty": "Ingen linjer for disse nivåene.",
    "empty_search": "Ingen linje inneholder «{q}».",
    "no_runs": "Ingen kjøringer ennå.",
    "no_runs_kind": "Ingen kjøringer av denne typen.",
    "found": "funnet",
    "downloaded": "lastet ned",
    "errors": "feil",
    "running": "pågår …",
    "kind_all": "Alle",
    "timeline": "Tidslinje",
    "table": "Tabell",
    "view_title": "Visning av kjørehistorikk",
    "col_kind": "Type",
    "col_start": "Start",
    "col_duration": "Varighet",
    "col_found": "Funnet",
    "col_downloaded": "Lastet ned",
    "col_errors": "Feil",
    "col_note": "Merknad",
    "backoff": "Backoff",
    "runs_sum": {
      "one": "{n} kjøring · {dl} lastet ned · {err} feil",
      "other": "{n} kjøringer · {dl} lastet ned · {err} feil"
    },
    "today": "I dag",
    "yesterday": "I går"
  },
  "settings": {
    "title": "Innstillinger",
    "sub": "Alt appen gjør kan konfigureres her"
  },
  "tabs": {
    "general": "Generelt",
    "filters": "Filtre og nøkkelord",
    "genres": "Sjangre",
    "download": "Nedlasting og kvalitet",
    "storage": "Lagring og tagger",
    "throttle": "Struping",
    "soundcloud": "SoundCloud",
    "network": "Nettverk og PO-Token",
    "schedule": "Plan",
    "appearance": "Utseende",
    "maintenance": "Vedlikehold",
    "festivals": "Festivaler og serier",
    "playback": "Avspilling",
    "notifications": "Varsler",
    "mediaserver": "Medieserver",
    "sources": "Flere kilder",
    "reupload": "Omopplastinger",
    "recognition": "Låtgjenkjenning"
  },
  "tab_groups": {
    "app": "App",
    "find": "Finn og sorter",
    "download": "Nedlasting",
    "sources": "Kilder og servere",
    "system": "System"
  },
  "tabs_hint": {
    "general": "Appens grunnleggende oppførsel.",
    "filters": "Standardfiltre for søk og overvåking. Kan overstyres midlertidig i filterpanelet under «Oppdag».",
    "genres": "Rekkefølge = prioritet. Den første sjangeren hvis nøkkelord finnes i tittelen, vinner. Manuelt satte sjangre og en kildes standardsjanger går foran.",
    "download": "YouTube leverer vanligvis Opus med omtrent 130–160 kbit/s. MP3 er en konvertering og høres ikke bedre ut enn kilden – men fungerer overalt.",
    "storage": "Hvor filene havner og hvordan de får navn. Strukturen er laget for mediaservere som Plex eller Jellyfin.",
    "throttle": "Begrenser belastningen på YouTube. Verdiene gjelder for søk, overvåking og nedlastinger samlet. SoundCloud har egne verdier i fanen «SoundCloud». Mixcloud og hearthis.at har egne verdier under «Flere kilder».",
    "soundcloud": "SoundCloud som andre kilde for søk, overvåking og nedlastinger – med egne grenser, tellere og backoff, uavhengig av YouTube.",
    "network": "PO-Token identifiserer forespørsler som en ekte nettleser og reduserer risikoen for bot-blokkeringer.",
    "schedule": "Når overvåkingen sjekkes automatisk – i appen og via Windows Oppgaveplanlegger.",
    "appearance": "Utseende og følelse. Endringer forhåndsvises umiddelbart og blir permanente først etter lagring.",
    "maintenance": "Versjoner, oppdateringer, database.",
    "festivals": "Gjenkjenner festival eller serie, år, scene og sett-type ut fra de lagrede titlene – frakoblet, uten en eneste ekstra forespørsel.",
    "playback": "Innebygd spiller, lydstyrkeutjevning, lagrede posisjoner og offline-analysen av filene dine.",
    "notifications": "Windows-varsler for nye sett i innboksen og ferdige eller mislykkede nedlastinger – samlet i én melding, aldri en flom. Et klikk åpner appen på riktig sted.",
    "mediaserver": "La Plex- eller Jellyfin-serveren din skanne biblioteket på nytt etter nedlastinger – samlet, bare i hjemmenettet. Tokenet lagres i Windows Legitimasjonsbehandling, aldri i config.yaml.",
    "sources": "Mixcloud og hearthis.at som ekstra kilder for søk, overvåkingsliste og nedlastinger – hver med egne grenser, tellere og backoff, uavhengig av YouTube og SoundCloud.",
    "reupload": "Kjenner igjen samme miks lastet opp på nytt (annen kanal, annen plattform, ny id) med et kompakt lydfingeravtrykk – beregnet frakoblet fra filene dine, uten nettverk.",
    "recognition": "Finner låtene i en miks: offline mot dine egne låter, eventuelt med en gjenkjenningstjeneste for hullene. Du går gjennom hvert forslag før noe skrives."
  },
  "set": {
    "default": "Standard",
    "range": "Område",
    "browse": "Bla gjennom",
    "not_set": "ikke satt",
    "saving": "Lagrer …",
    "discard": "Forkast",
    "tab_reset": "Tilbakestill fane",
    "tab_reset_title": "Sett alle felt i denne fanen til standardverdier (gjelder først etter «Lagre»)",
    "state_clean": "Alt er lagret",
    "state_dirty": {
      "one": "{n} ulagret endring",
      "other": "{n} ulagrede endringer"
    },
    "state_errors": {
      "one": "{n} feil – rett opp",
      "other": "{n} feil – rett opp"
    },
    "h": {
      "collector": "Festivalsamler",
      "search": "Søk",
      "duration": "Varighet og periode",
      "keywords": "Nøkkelord",
      "display": "Visning",
      "cover": "Omslag",
      "chapters": "Kapitler og sporliste",
      "tags": "Tagger",
      "soundcloud": "SoundCloud",
      "playback": "Avspilling",
      "pauses": "Pauser og båndbredde",
      "limits": "Grenser",
      "backoff": "Backoff ved blokkering",
      "po": "PO-Token-leverandør",
      "fallback": "Løsninger",
      "in_app": "I appen",
      "task": "Windows Oppgaveplanlegger",
      "updates": "Oppdateringer",
      "app_update": "Appoppdatering",
      "release_notes": "Versjonsnotater",
      "database": "Database",
      "reset": "Tilbakestilling",
      "detection": "Gjenkjenning",
      "series": "Serier",
      "backfill": "Les inn alt (én gang)",
      "loudness": "Lydstyrke",
      "memory": "Minne og bølgeform",
      "analysis": "Analyse (frakoblet, ffmpeg)",
      "playlists": "Spillelister (M3U8)",
      "notify_events": "Varsle om",
      "quiet": "Stille timer",
      "ms_paths": "Stier og tidspunkt",
      "more_sources": "Mixcloud & hearthis.at",
      "fingerprint": "Fingeravtrykk",
      "pace": "YouTube-tempo",
      "backup": "Sikkerhetskopi og gjenoppretting",
      "care": "Importer og kontroller",
      "diagnostics": "Diagnostikk",
      "tempo": "BPM og toneart (offline)",
      "setup": "Oppsettsveiviser",
      "dj_export": "DJ-eksport",
      "recog_index": "Låtene dine",
      "recog_scan": "Søk",
      "recog_service": "Gjenkjenningstjeneste (valgfri)"
    },
    "general": {
      "language": {
        "label": "Språk",
        "help": "Språk for grensesnittet og meldinger. «Automatisk» følger Windows’ visningsspråk (ellers engelsk). Visningen bygges på nytt rett etter lagring."
      },
      "start_view": {
        "label": "Startvisning",
        "help": "Hvilken visning som åpnes ved start."
      },
      "log_level": {
        "label": "Loggnivå",
        "help": "Hvor detaljert loggfilen og direkteloggen er. DEBUG bare ved feilsøking."
      },
      "confirm_delete": {
        "label": "Bekreft sletting",
        "help": "Spør før en mix slettes fra biblioteket (oppføring + fil)."
      }
    },
    "player": {
      "mode": {
        "label": "Spill av med",
        "help": "Hva ▶ i biblioteket bruker. Den innebygde spilleren viser kapitler som hoppmerker og fortsetter å spille når du bytter visning. Det andre alternativet finnes per oppføring i menyen."
      },
      "normalize": {
        "label": "Utjevn lydstyrke",
        "help": "Spiller hvert sett med samme opplevde lydstyrke (ReplayGain fra offline-analysen eller eksisterende tagger). Klipper aldri: forsterkningen begrenses av målt true peak."
      },
      "target_lufs": {
        "label": "Mållydstyrke",
        "help": "−18 LUFS er referansen for ReplayGain 2.0. Høyere (f.eks. −14) = sterkere, men flere sett når toppgrensen."
      },
      "resume": {
        "label": "Husk posisjon",
        "help": "Per sett, utenfor de første og siste 30 sekundene. «Spør» tilbyr å fortsette, «Automatisk» fortsetter stille. Biblioteket viser de fem siste uferdige settene."
      },
      "waveform": {
        "label": "Bølgeform som tidslinje",
        "help": "Viser settet som bølgeform med tracklistemerkene. Beregnes én gang per fil med ffmpeg (ved første avspilling eller i analysen); ellers den enkle linjen."
      }
    },
    "search": {
      "results_count": {
        "label": "Resultater per søk",
        "help": "Antall resultater et søk henter (enkel spørring). Flere resultater = mer belastning på YouTube."
      },
      "append_year": {
        "label": "Legg år til i søket",
        "help": "Med opplastingsperioden «Bestemt år» legges året til søkeordet (f.eks. «hardcore liveset 2013»). Da finner YouTube flere mixer fra det året."
      }
    },
    "filters": {
      "min_duration": {
        "label": "Minimumslengde",
        "help": "Kortere videoer regnes aldri som en mix."
      },
      "max_duration": {
        "label": "Maksimumslengde",
        "help": "0 = ubegrenset."
      },
      "upload_period": {
        "label": "Opplastingsperiode",
        "help": "Hvilke opplastinger som vises som standard. «Bestemt år» viser bare mixer fra ett år, «Egendefinert» et fra–til-område."
      },
      "upload_year": {
        "label": "År",
        "help": "En mix teller hvis opplastingsåret stemmer eller året står i tittelen. YouTube-søket gir bare en omtrentlig dato – der gjelder ±1 år."
      },
      "upload_from": {
        "label": "Fra",
        "help": "Tidligste opplastingsdato. Tomt = åpent."
      },
      "upload_to": {
        "label": "Til",
        "help": "Seneste opplastingsdato. Tomt = åpent. For omtrentlige datoer gjelder ±1 års toleranse i begge ender."
      },
      "include_keywords": {
        "label": "Inkluder nøkkelord",
        "help": "Minst ett må finnes i tittelen. Tomt = tillat alt. Enter eller komma legger til."
      },
      "exclude_keywords": {
        "label": "Ekskluder nøkkelord",
        "help": "Hvis ett av dem finnes i tittelen, forkastes videoen."
      },
      "match_description": {
        "label": "Søk i beskrivelsen",
        "help": "Sjekk også nøkkelord i videobeskrivelsen. Enkle spørringer leverer den ofte ikke."
      },
      "hide_done_ignored": {
        "label": "Skjul nedlastede og ignorerte",
        "help": "Skjul allerede nedlastede og ignorerte videoer i resultatene."
      },
      "apply_channel_blacklist": {
        "label": "Bruk kanalsvartelisten",
        "help": "Vis aldri videoer fra blokkerte kanaler."
      },
      "hide_cross_platform_duplicates": {
        "label": "Skjul duplikater mellom plattformer",
        "help": "Skjul treff som trolig allerede er lastet ned eller satt i kø fra den andre plattformen (YouTube eller SoundCloud) – samme varighet (±5 s) og svært lik tittel. Av: de vises med merknaden «Trolig allerede lastet ned»."
      }
    },
    "blacklist": {
      "label": "Blokkerte kanaler",
      "help": "Du blokkerer kanaler via menyen på et kort. Her kan du oppheve blokkeringen igjen.",
      "none": "Ingen kanaler blokkert",
      "unblock": "Opphev blokkering"
    },
    "genres": {
      "add": "Sjanger",
      "up": "Høyere prioritet",
      "down": "Lavere prioritet",
      "delete": "Slett sjanger",
      "color": "Velg farge",
      "name_ph": "Navn",
      "kw_ph": "+ nøkkelord",
      "fallback": "Reserve – gjelder når ingen nøkkelord passer. Finnes alltid, alltid sist."
    },
    "download": {
      "audio_format": {
        "label": "Utdataformat",
        "help": "MP3, eller behold YouTubes original uten konvertering."
      },
      "mp3_quality": {
        "label": "MP3-kvalitet",
        "help": "320 kbit/s CBR er mest kompatibelt, V0 VBR sparer litt plass."
      },
      "embed_cover": {
        "label": "Bygg inn omslag",
        "help": "Skriv miniatyrbildet, beskåret kvadratisk, inn i filen som omslag."
      },
      "write_cover_jpg": {
        "label": "Lagre også cover.jpg",
        "help": "For mediaservere som leser mappeomslag."
      },
      "write_cue": {
        "label": "Skriv .cue-fil",
        "help": "Sporliste fra kapitler eller tidsstempler i beskrivelsen, ved siden av lydfilen."
      },
      "write_id3_chapters": {
        "label": "Skriv ID3-kapitler",
        "help": "Bygg kapittelmerker (CHAP/CTOC) rett inn i MP3-filen."
      },
      "keep_original_soundcloud": {
        "label": "Behold SoundCloud-original",
        "help": "Lagre SoundCloud-lyd uendret (AAC 160 kbit/s som .m4a, MP3 128 kbit/s som .mp3) – ingen ny tapsbringende konvertering. Av: som «Utdataformat»."
      },
      "keep_original_mixcloud": {
        "label": "Behold Mixcloud-original",
        "help": "Lagre Mixcloud-lyd uendret (AAC, vanligvis 64–128 kbps, som .m4a) – ingen ny tapsbringende konvertering. Av: som «Utdataformat»."
      },
      "keep_original_hearthis": {
        "label": "Behold hearthis.at-original",
        "help": "Lagre hearthis.at-strømmen uendret (MP3) – ingen ny tapsbringende konvertering. Av: som «Utdataformat»."
      }
    },
    "storage": {
      "target_dir": {
        "label": "Målmappe",
        "help": "Rot for musikklagringen. Midlertidige filer ligger i «.tmp» under den. I den bærbare versjonen tolkes en relativ sti som «.\\Music» i forhold til appmappen (f.eks. på en USB-pinne)."
      },
      "path_template": {
        "label": "Stimønster",
        "help": "Relativt til målmappen, uten filendelse. «/» skiller mapper. {id} må være med (for SoundCloud «sc-<id>»). {platform} blir «YouTube» eller «SoundCloud» – f.eks. som toppmappe for å holde kildene adskilt."
      },
      "max_title_length": {
        "label": "Maks. tittellengde",
        "help": "Lengre titler forkortes i filnavnet."
      },
      "max_path_length": {
        "label": "Maks. stilengde",
        "help": "Hele stien inkludert målmappen. Uten ekstra konfigurasjon tillater Windows 259 tegn."
      },
      "artist_from_title": {
        "label": "Les artist fra tittelen",
        "help": "Gjenkjenn mønstrene «ARTIST @ EVENT» og «ARTIST - TITTEL», ellers brukes kanalnavnet."
      },
      "title_cleanup_patterns": {
        "label": "Rydd opp i tittelen",
        "help": "Regulære uttrykk der treffene fjernes fra tittelen. Enter legger til.",
        "ph": "+ regex"
      },
      "album_from_edition": {
        "label": "Album = utgave",
        "help": "Skriver utgaven (f.eks. «Defqon.1 2024») som albumtagg, slik at Plex og Jellyfin viser alle sett fra en festival som ett album. Av: album = tittel, som før."
      }
    },
    "path_preview": {
      "label": "Forhåndsvisning",
      "help": "Klikk på plassholdere for å sette dem inn i stimønsteret.",
      "fest": "{festival}, {event_year} og {stage} fylles bare ut når en festival er tilordnet. Ellers faller de bort, sammen med overflødige skilletegn og tomme mapper."
    },
    "throttle": {
      "sleep_requests": {
        "label": "Pause mellom forespørsler",
        "help": "Ventetid mellom metadataspørringer (søk, overvåking)."
      },
      "sleep_interval": {
        "label": "Nedlastingspause – minimum",
        "help": "Etter hver nedlasting følger en tilfeldig pause mellom minimum og maksimum."
      },
      "max_sleep_interval": {
        "label": "Nedlastingspause – maksimum",
        "help": "Øvre grense for den tilfeldige pausen."
      },
      "limit_rate_mb": {
        "label": "Nedlastingshastighet",
        "help": "Maksimal båndbredde. 0 = ubegrenset (anbefales ikke)."
      },
      "max_downloads_per_run": {
        "label": "Maks. nedlastinger per kjøring",
        "help": "Resten blir liggende i køen."
      },
      "max_downloads_per_day": {
        "label": "Maks. nedlastinger per dag",
        "help": "Telleren omfatter manuelle og automatiske nedlastinger samlet."
      },
      "max_searches_per_hour": {
        "label": "Maks. søk per time",
        "help": "Beskytter mot utilsiktet søking uten stopp."
      },
      "backoff_initial_hours": {
        "label": "Backoff – startverdi",
        "help": "Sperretid etter HTTP 429 eller «bekreft at du ikke er en robot»."
      },
      "backoff_max_hours": {
        "label": "Backoff – maksimum",
        "help": "Sperretiden dobles ved hver ny blokkering opp til denne verdien."
      },
      "pace": {
        "label": "YouTube-tempo",
        "help": "Hvor hardt HCLoader kan belaste YouTube. Gjelder bare YouTube; de andre plattformene beholder sine egne verdier. Forespørsler går alltid én etter én, og HTTP 429 / en botsjekk starter alltid backoff."
      },
      "resolve_missing_per_search": {
        "label": "Hent manglende detaljer per søk",
        "help": "Etter et søk hentes YouTube-treff uten lengde ett om gangen i bakgrunnen (egen timekvote, se nedenfor). Med «Skånsomt» høyst så mange per søk; «Flere treff og detaljer» og «Uten hensyn» henter alle. 0 = av."
      },
      "max_details_per_hour": {
        "label": "Detaljoppslag per time",
        "help": "Egen timekvote for å fylle ut treff uten lengde; søk beholder sin egen grense. 0 = ingen automatiske oppslag. «Flere treff og detaljer» hever den til minst 120, «Uten hensyn» fjerner den."
      }
    },
    "backoff": {
      "none": "Ingen backoff aktiv ({p})",
      "none_detail": "Søk, overvåking og nedlastinger fra {p} er tillatt.",
      "active": "Backoff aktiv ({p})",
      "active_detail": "til {t} · {rest} igjen · nivå {level}",
      "blocked": "{p} signaliserte en blokkering. Søk, overvåking og nedlastinger fra {p} er blokkert til tiden er ute.",
      "clear": "Opphev manuelt",
      "sc_off": "SoundCloud er slått av",
      "sc_off_detail": "Ingen SoundCloud-søk, ingen sjekker av overvåkingen og ingen nedlastinger fra SoundCloud.",
      "p_off": "{p} er slått av",
      "p_off_detail": "Ingen {p}-søk, ingen sjekker av overvåkingen og ingen nedlastinger fra {p}."
    },
    "soundcloud": {
      "enabled": {
        "label": "Bruk SoundCloud",
        "help": "Av: ingen SoundCloud-søk, ingen sjekker av SoundCloud-kilder og ingen SoundCloud-nedlastinger. Allerede nedlastede oppføringer blir i biblioteket."
      },
      "sleep_requests": {
        "label": "Pause mellom forespørsler",
        "help": "Ventetid mellom metadataspørringer til SoundCloud (søk, overvåking)."
      },
      "sleep_interval": {
        "label": "Nedlastingspause – minimum",
        "help": "Etter hver SoundCloud-nedlasting følger en tilfeldig pause mellom minimum og maksimum."
      },
      "max_sleep_interval": {
        "label": "Nedlastingspause – maksimum",
        "help": "Øvre grense for den tilfeldige pausen."
      },
      "limit_rate_mb": {
        "label": "Nedlastingshastighet",
        "help": "Maksimal båndbredde. 0 = ubegrenset (anbefales ikke)."
      },
      "max_downloads_per_run": {
        "label": "Maks. nedlastinger per kjøring",
        "help": "Egen teller for SoundCloud. Resten blir liggende i køen."
      },
      "max_downloads_per_day": {
        "label": "Maks. nedlastinger per dag",
        "help": "Egen teller for SoundCloud, manuelle og automatiske nedlastinger samlet."
      },
      "max_searches_per_hour": {
        "label": "Maks. søk per time",
        "help": "Egen teller for SoundCloud."
      },
      "backoff_initial_hours": {
        "label": "Backoff – startverdi",
        "help": "Sperretid etter at SoundCloud meldte om for mange forespørsler (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Backoff – maksimum",
        "help": "Sperretiden dobles ved hver ny blokkering opp til denne verdien."
      }
    },
    "ladder": {
      "label": "Nivåer",
      "help": "Hvordan sperretiden vokser med de gjeldende verdiene.",
      "reset": "Tilbakestilles etter en vellykket kjøring",
      "invalid": "Ugyldige verdier"
    },
    "network": {
      "po_token_mode": {
        "label": "Modus",
        "help": "bgutil-plugin for yt-dlp. Skript starter Deno ved behov, HTTP holder en lokal server i gang."
      },
      "po_token_port": {
        "label": "HTTP-port",
        "help": "Bare HTTP-modus. Serveren lytter på 127.0.0.1."
      },
      "po_token_ttl_hours": {
        "label": "Tokenets gyldighet",
        "help": "Etter denne tiden lages et nytt token. Verdien rundes til hele timer (minst 1 t)."
      },
      "cookies_from_browser": {
        "label": "Informasjonskapsler fra nettleser",
        "help": "Logger yt-dlp inn med nettleserens innlogging. Slå bare på hvis det ikke lenger fungerer uten."
      },
      "proxy": {
        "label": "Proxy",
        "help": "Valgfritt, f.eks. socks5://127.0.0.1:1080. Tomt = direkte tilkobling.",
        "ph": "ingen proxy"
      }
    },
    "po": {
      "active": "PO-Token aktiv",
      "inactive": "PO-Token inaktiv",
      "error": "PO-Token-feil",
      "mode": "Modus",
      "test": "Test",
      "testing": "Tester …",
      "test_ok": "Testen var vellykket.",
      "test_fail": "Testen mislyktes.",
      "unsaved": "Testen bruker de lagrede innstillingene. Lagre endringene dine først."
    },
    "cookies": {
      "warn_off": "<b>Anbefalt: av.</b> PO-Token og nettleserens informasjonskapsler samtidig kan gi problemer.",
      "warn_on": "<b>Løsning aktiv.</b> PO-Token og nettleserens informasjonskapsler samtidig kan føre til feil eller blokkeringer, og YouTube-kontoen din brukes til forespørslene. Slå det av igjen så snart det fungerer uten. Informasjonskapsler havner aldri i loggen."
    },
    "schedule": {
      "in_app_check": {
        "label": "Sjekk mens appen kjører",
        "help": "Overvåkingen sjekkes med det innstilte intervallet mens vinduet er åpent."
      },
      "watchlist_interval_hours": {
        "label": "Intervall",
        "help": "Tid mellom to sjekker i appen."
      },
      "entries_per_source": {
        "label": "Oppføringer per kilde",
        "help": "Hvor mange av de nyeste oppføringene som hentes (enkel spørring) per sjekk (standard for nye kilder)."
      },
      "task_scheduler_enabled": {
        "label": "Bruk Oppgaveplanlegger",
        "help": "Sjekker overvåkingen også når appen er lukket (headless). Slås på av «Opprett oppgave»."
      },
      "task_time": {
        "label": "Tidspunkt",
        "help": "Daglig starttidspunkt for den planlagte oppgaven."
      }
    },
    "next": {
      "title": "Neste sjekk",
      "off": "Ingen automatisk sjekk",
      "off_detail": "Verken sjekken i appen eller Windows-oppgaven er aktiv. Overvåkingen sjekkes bare manuelt.",
      "app_detail": "I appen, hver {h}. time – mens HCLoader kjører.",
      "task_detail": "Via Windows Oppgaveplanlegger, daglig kl. {time} – også når appen er lukket.",
      "any_detail": "Den tidligste av appintervallet og Windows-oppgaven.",
      "also_task": "I tillegg: Windows-oppgave daglig kl. {time}.",
      "also_app": "I tillegg i appen hver {h}. time.",
      "pending": "Ikke planlagt ennå",
      "pending_detail": "Appen setter neste dato så snart den har sjekket overvåkingen for første gang.",
      "due": "Forfalt – starter snart",
      "backoff": "<b>Backoff aktiv.</b> Ingen sjekker før {t}; datoen tas igjen eller hoppes over etterpå.",
      "unsaved": "Ulagrede planendringer gjelder først etter lagring."
    },
    "task": {
      "loading": "Spør etter oppgave …",
      "registered": "Oppgave registrert",
      "registered_detail": "{name} · daglig {time} · neste kjøring {next}",
      "none": "Ingen oppgave registrert",
      "none_detail": "Oppretter en daglig Windows-oppgave kl. {time} (schtasks).",
      "create": "Opprett oppgave",
      "remove": "Fjern oppgave",
      "moved": "Appen er flyttet – opprett oppgaven på nytt",
      "moved_detail": "Den planlagte oppgaven starter fortsatt {cmd}. Ved ny oppretting brukes gjeldende appmappe.",
      "recreate": "Opprett oppgave på nytt",
      "unknown": "Oppgavens status er ukjent",
      "unknown_detail": "Windows Oppgaveplanlegger svarte ikke. Innstillingen forblir uendret.",
      "recheck": "Sjekk igjen"
    },
    "appearance": {
      "reduce_effects": {
        "label": "Reduser effekter",
        "help": "Slår av skannelinjer, glitch og alle animasjoner."
      },
      "scanlines": {
        "label": "Skannelinjer og støy",
        "help": "Fint overlegg over hele grensesnittet."
      },
      "pulse_bpm": {
        "label": "Kickpuls",
        "help": "Takten fremdriftslinjen pulserer i."
      }
    },
    "pulse_preview": {
      "label": "Forhåndsvisning",
      "help": "Slik pulserer en pågående nedlasting.",
      "off": "Effekter redusert"
    },
    "versions": {
      "plugin": "PO-Token-plugin",
      "was": "tidligere {v}"
    },
    "update": {
      "label": "yt-dlp og plugin",
      "help": "YouTube endrer seg hele tiden. Oppdater først hvis det oppstår feil (pip i venv).",
      "button": "Oppdater yt-dlp og plugin",
      "running": "Oppdaterer …",
      "last_check": "Siste sjekk",
      "restart": "<b>Omstart kreves.</b> yt-dlp er oppdatert. Søk og nedlastinger er blokkert til HCLoader er startet på nytt; køen beholdes.",
      "restart_title": "Omstart kreves",
      "restart_text": "yt-dlp er oppdatert. Lukk og start HCLoader på nytt – inntil da er søk og nedlastinger blokkert, køen beholdes.",
      "out_live": "Utdata · pågår i {t}",
      "out_done": "Utdata · ferdig etter {t}",
      "out_failed": "Utdata · mislyktes",
      "out_last": "Utdata",
      "waiting": "Starter pip …"
    },
    "maintenance": {
      "check_updates_on_start": {
        "label": "Se etter oppdateringer ved start",
        "help": "yt-dlp og PO-Token-plugin, høyst én gang per dag."
      },
      "check_app_updates_on_start": {
        "label": "Se etter HCLoader-oppdateringer ved start",
        "help": "Spør GitHub én gang per start etter en ny versjon. Ingenting lastes ned før du klikker."
      },
      "apply_update_on_exit": {
        "label": "Installer oppdatering ved avslutning",
        "help": "En nedlastet oppdatering installeres når HCLoader lukkes («Senere»). Av: den tilbys igjen ved neste start."
      },
      "update_repo": {
        "label": "Oppdateringskilde (GitHub)",
        "help": "Repo i formatet «eier/repo». Endres bare for forker."
      },
      "import_fingerprint": {
        "label": "Import: sammenlign via lyd",
        "help": "Filer uten id sammenlignes via lydfingeravtrykket (krever ffmpeg)."
      },
      "import_move": {
        "label": "Import: flytt til musikkmappen",
        "help": "Standard for nye importer. Av: filene blir der de er."
      },
      "backup_folder": {
        "label": "Mappe for sikkerhetskopier",
        "help": "Hvor sikkerhetskopiene lagres. Tomt: «backups» i datamappen.",
        "ph": "tomt = datamappe\\backups"
      }
    },
    "db": {
      "label": "Database",
      "help": "Status for alle videoer, kilder og kjøringer. En sikkerhetskopi kopierer filen til mappen «backups».",
      "backup": "Lag DB-sikkerhetskopi",
      "backing_up": "Sikkerhetskopierer …",
      "open": "Datamappe",
      "open_logs": "Loggmappe",
      "open_title": "Åpne mappen med database, konfigurasjon og sikkerhetskopier",
      "open_logs_title": "Åpne mappen med loggfilene",
      "info": {
        "one": "{n} oppføring · {mb} MB",
        "other": "{n} oppføringer · {mb} MB"
      },
      "last": "Siste sikkerhetskopi",
      "never": "ingen ennå",
      "keep": "De 10 nyeste sikkerhetskopiene beholdes, eldre slettes ved neste sikkerhetskopi.",
      "backups": "Sikkerhetskopier",
      "backups_more": "+ {n} eldre i mappen «backups»",
      "fresh": "ny"
    },
    "reset_all": {
      "label": "Alle innstillinger",
      "help": "Tilbakestiller alle faner til standardverdier. Database og musikkfiler berøres ikke.",
      "button": "Tilbakestill alt"
    },
    "festivals": {
      "collector_searches_per_hour": {
        "label": "Søk per time",
        "help": "«Søk etter manglende sett» fordeler søkene jevnt (10 = ett hvert 6. min). I tillegg gjelder den globale grensen for søk per time."
      },
      "collector_results_per_search": {
        "label": "Resultater per søk",
        "help": "Hvor mange resultater ett søk etter et manglende sett ser på (én forespørsel per søk)."
      },
      "collector_auto_confirm": {
        "label": "Bekreft automatisk fra",
        "help": "Fra denne sikkerheten teller et treff uten bekreftelsen din – bare med DJ, festival og år i tittelen. Alt under venter på et klikk."
      },
      "detect": {
        "label": "Gjenkjenn automatisk",
        "help": "Tilordner festival eller serie, år, scene og sett-type til nye treff og nedlastinger. Manuelt satte verdier overskrives aldri."
      },
      "min_confidence": {
        "label": "Terskel for gjenkjenning",
        "help": "Sikkerhet et treff må ha for å bli tilordnet. Under den vises det bare som et forslag du kan godta."
      },
      "year_from_upload_date": {
        "label": "År fra opplastingsdato",
        "help": "Hvis tittelen mangler årstall, brukes opplastingsåret (regnes som mindre sikkert)."
      },
      "match_description": {
        "label": "Søk også i beskrivelsen",
        "help": "Leter etter festivalnavn også i den lagrede beskrivelsen."
      },
      "extra_stages": {
        "label": "Ekstra scener",
        "help": "Scenenavn i tillegg til de innebygde (RED, BLUE, BLACK, UV, Mainstage …).",
        "ph": "+ scene"
      }
    },
    "fest_types": {
      "label": "Egne begreper for sett-typer",
      "help": "Ord i tittelen som tyder på en sett-type. De sjekkes før de innebygde begrepene.",
      "ph": "Begrep i tittelen",
      "add": "Begrep"
    },
    "fest_test": {
      "label": "Test en tittel",
      "help": "Viser hva gjenkjenningen finner i en tittel. Ingenting lagres; de lagrede innstillingene gjelder.",
      "ph": "f.eks. Defqon.1 2024 | RED | Closing Ceremony",
      "none": "Ingenting gjenkjent",
      "assigned": "ville blitt tilordnet",
      "suggested": "bare forslag"
    },
    "fest_status": {
      "title": "{assigned} av {total} mixer tilordnet",
      "last": "Siste gjennomgang",
      "help": "Kjører frakoblet over det eksisterende biblioteket. Manuelle verdier beholdes; filer merkes ikke på nytt og flyttes ikke.",
      "button": "Tilordne festivaler nå",
      "running": "Tilordner … {done} / {total}"
    },
    "series": {
      "hint": "Kjente festivaler, radioprogrammer og podkaster. Endringer i listen lagres med en gang.",
      "add": "Serie",
      "show_hidden": "Vis skjulte",
      "reset_all": "Tilbakestill innebygde serier",
      "builtin": "innebygd",
      "own": "egen",
      "modified": "endret",
      "hidden": "skjult",
      "no_aliases": "ingen aliaser",
      "enable": "Gjenkjenn denne serien",
      "hide": "Skjul",
      "restore": "Gjenopprett",
      "new_title": "Ny serie",
      "edit_title": "Rediger serie",
      "name": "Navn",
      "kind": "Type",
      "default_genre": "Standardsjanger",
      "aliases": "Aliaser",
      "aliases_help": "Andre skrivemåter. Ett treff i tittelen er nok.",
      "weak_aliases": "Svake aliaser",
      "weak_help": "Hverdagsord som bare teller sammen med et årstall.",
      "variants": "Varianter",
      "variants_help": "Egne utgaver, f.eks. Australia eller at Home.",
      "channels": "Arrangørens kanaler",
      "channels_help": "Kanalnavn, ID eller URL. Øker bare sikkerheten."
    },
    "watchlist": {
      "backfill_max_entries": {
        "label": "Maks. oppføringer per kilde",
        "help": "«Les inn alt (én gang)» i overvåkingslisten leser maks. så mange oppføringer fra en kanal eller spilleliste."
      },
      "backfill_requests_per_hour": {
        "label": "Forespørsler per time",
        "help": "Sideforespørsler fra «Les inn alt» fordeles jevnt (120 = én hvert 30. s); vanlig avstand og backoff gjelder også. En planlagt kjøring (Oppgaveplanlegging) fortsetter med maks. så mange forespørsler."
      }
    },
    "loudness": {
      "analyse_after_download": {
        "label": "Analyser etter hver nedlasting",
        "help": "Måler lydstyrken (EBU R128) og beregner bølgeformen rett etter en nedlasting – frakoblet, med lav prioritet, én fil om gangen."
      },
      "write_tags": {
        "label": "Skriv ReplayGain-tagger",
        "help": "Skriver REPLAYGAIN_TRACK_GAIN/PEAK (MP3, M4A) eller R128_TRACK_GAIN (Opus) i filen slik at andre spillere også kan bruke det. Lyden kodes aldri om."
      },
      "waveforms": {
        "label": "Forhåndsberegn bølgeformer",
        "help": "Beregner bølgeformer også under analysen. Av: først når et sett spilles for første gang."
      }
    },
    "analysis": {
      "title": "{done} av {total} filer analysert",
      "counts": "{tagged} tagget · {waves} bølgeformer · {failed} mislyktes",
      "help": "Kjører frakoblet over biblioteket, én fil om gangen med lav prioritet – uten nettverk, lyden forblir urørt. Kan avbrytes når som helst.",
      "button": "Analyser nye filer",
      "button_n": "Analyser {n} nye",
      "all": "Analyser alt på nytt",
      "all_title": "Mål hver fil på nytt (f.eks. etter at filer er byttet ut utenfor appen)",
      "running": "Analyserer … {done} / {total}",
      "no_ffmpeg_title": "ffmpeg mangler",
      "no_ffmpeg": "Lydstyrke og bølgeformer trenger ffmpeg (bin\\ffmpeg.exe, installert av setup.ps1). Innstillinger › Vedlikehold viser status."
    },
    "playlists": {
      "folder": {
        "label": "Mappe for spillelister",
        "help": "Her lagres eksporterte spillelister. Tomt = «Playlists» i målmappen.",
        "ph": "«Playlists» i målmappen"
      },
      "relative_paths": {
        "label": "Relative stier",
        "help": "Oppføringer relativt til spillelisten, så den virker selv om musikkmappen flyttes (f.eks. til en minnepinne). Filer på en annen stasjon får alltid full sti."
      },
      "sync_after_download": {
        "label": "Oppdater lagrede spillelister etter nedlastinger",
        "help": "Spillelister eksportert med «Hold oppdatert» skrives på nytt etter hver nedlasting – bare lokalt, uten nettverk."
      }
    },
    "playlists_saved": {
      "label": "Lagrede spillelister",
      "help": "Hver eksport huskes her. «Hold oppdatert» skriver den på nytt etter nedlastinger.",
      "none": "Ingen spillelister eksportert ennå – bruk «M3U» i biblioteket, på en DJ-side eller i en sjekkliste.",
      "gone": "filen mangler",
      "sync": "Hold oppdatert",
      "sync_title": "Skriv denne spillelisten på nytt etter nedlastinger",
      "forget": "Fjern fra listen (filen blir liggende)",
      "now": "Oppdater nå"
    },
    "notifications": {
      "enabled": {
        "label": "Windows-varsler",
        "help": "Vis et varsel i Windows' varslingssenter – også etter en planlagt kontroll mens appen er lukket."
      },
      "new_sets": {
        "label": "Nye sett i innboksen",
        "help": "En kontroll av overvåkingslisten (i appen eller planlagt) fant nye sett."
      },
      "downloads_done": {
        "label": "Nedlastinger ferdige",
        "help": "Én melding per nedlastingsrunde med antall sett og titler."
      },
      "downloads_failed": {
        "label": "Nedlastinger mislyktes",
        "help": "Én melding per runde hvis en nedlasting mislyktes. Detaljer ligger under Nedlastinger."
      },
      "quiet_hours": {
        "label": "Stille timer",
        "help": "Ingen varsler i denne tiden. Det som skjedde, vises etterpå som én oppsummering."
      },
      "quiet_from": {
        "label": "Fra",
        "help": "Start på de stille timene (24 t)."
      },
      "quiet_to": {
        "label": "Til",
        "help": "Slutt på de stille timene. Tidligere enn starten = over midnatt (f.eks. 22:00–07:00)."
      }
    },
    "notify": {
      "on": "Varsler på",
      "off": "Varsler av",
      "detail": "Vises via {backend}. Flere hendelser tett etter hverandre blir ett varsel.",
      "backend_powershell": "Windows PowerShell (inkludert i Windows)",
      "backend_winrt": "Windows' varslings-API (pywinrt)",
      "test": "Send test",
      "testing": "Sender …",
      "test_sent": "Testvarsel sendt – se nederst til høyre på skjermen.",
      "unavailable": "Windows-varsler ikke tilgjengelige",
      "unavailable_detail": "Systemet kan ikke vise dem (Windows PowerShell mangler eller er blokkert). Hendelser skrives bare til loggen."
    },
    "media_server": {
      "type": {
        "label": "Medieserver",
        "help": "Hvilken server som skal skanne biblioteket sitt på nytt etter nedlastinger. Av = HCLoader kontakter ingen medieserver."
      },
      "url": {
        "label": "Serveradresse",
        "help": "Adresse i hjemmenettet, f.eks. http://192.168.1.10:32400 (Plex) eller http://nas:8096 (Jellyfin). Bare denne adressen kontaktes.",
        "ph": "http://192.168.1.10:32400"
      },
      "server_root": {
        "label": "Mappe på serveren",
        "help": "Hvor serveren ser målmappen din (NAS, Docker), f.eks. /data/music/HCLoader. Tom = samme sti som her. Trengs for å skanne bare de nye mappene.",
        "ph": "samme sti som målmappen"
      },
      "delay_seconds": {
        "label": "Vent før skanning",
        "help": "Vent så lenge etter siste nedlasting – flere nedlastinger blir da én skanning."
      },
      "verify_tls": {
        "label": "Kontroller sertifikat",
        "help": "For https://-adresser. Slå av bare for et selvsignert sertifikat i hjemmenettet."
      }
    },
    "ms": {
      "off": "Ingen medieserver",
      "off_detail": "Velg Plex eller Jellyfin nedenfor for at biblioteket skal skannes på nytt etter nedlastinger.",
      "unsaved": "Ulagrede endringer – skanningen bruker de lagrede innstillingene.",
      "on": "{server} oppdateres etter nedlastinger",
      "last_ok": "Siste skanning {t} ({n} nye filer)",
      "last_fail": "Siste skanning {t} mislyktes",
      "never": "Ingen skanning ennå",
      "all_libraries": "Alle bibliotek",
      "no_secret": "Ingen token / API-nøkkel lagret ennå – skriv den inn nedenfor og test tilkoblingen.",
      "scan_now": "Skann nå",
      "scanning": "Ber om …",
      "scan_sent": "Skanning bedt om – serveren leser biblioteket i bakgrunnen.",
      "secret_plex": {
        "label": "Plex-token",
        "help": "Din X-Plex-Token (Plex Web › et element › Hent info › Vis XML: «X-Plex-Token=» i adressen). Lagres i Windows Legitimasjonsbehandling etter en vellykket test – aldri i config.yaml eller loggen."
      },
      "secret_jellyfin": {
        "label": "Jellyfin-API-nøkkel",
        "help": "Kontrollpanel › API-nøkler › «+». Lagres i Windows Legitimasjonsbehandling etter en vellykket test – aldri i config.yaml eller loggen."
      },
      "secret_ph": "lim inn her",
      "secret_kept": "lagret – la stå tomt for å beholde",
      "stored_short": "lagret",
      "stored_title": "Lagret i Windows Legitimasjonsbehandling",
      "forget": "Fjern",
      "forgotten": "Token fjernet fra Windows Legitimasjonsbehandling",
      "connect": {
        "label": "Tilkobling",
        "help": "Sjekker adresse og token og henter listen over bibliotek. To korte forespørsler til serveren din, ingenting annet."
      },
      "test": "Test tilkobling",
      "testing": "Tester …",
      "test_ok": "Koblet til {name} (versjon {v}).",
      "test_libs": "{n} bibliotek funnet.",
      "stored": "Token lagret.",
      "library": {
        "label": "Bibliotek",
        "help": "Hvilket bibliotek som skannes. «Alle bibliotek» skanner alt (tregere på store servere)."
      },
      "lib_paths": "Mapper på serveren: {p}"
    },
    "platform": {
      "enabled": {
        "label": "Bruk {p}",
        "help": "Av: ingen {p}-søk, ingen sjekker av {p}-kilder og ingen {p}-nedlastinger. Allerede nedlastede oppføringer blir i biblioteket."
      },
      "sleep_requests": {
        "label": "Pause mellom forespørsler",
        "help": "Ventetid mellom metadataspørringer til {p} (søk, overvåking)."
      },
      "sleep_interval": {
        "label": "Nedlastingspause – minimum",
        "help": "Etter hver {p}-nedlasting følger en tilfeldig pause mellom minimum og maksimum."
      },
      "max_sleep_interval": {
        "label": "Nedlastingspause – maksimum",
        "help": "Øvre grense for den tilfeldige pausen."
      },
      "limit_rate_mb": {
        "label": "Nedlastingshastighet",
        "help": "Maksimal båndbredde. 0 = ubegrenset (anbefales ikke)."
      },
      "max_downloads_per_run": {
        "label": "Maks. nedlastinger per kjøring",
        "help": "Egen teller for {p}. Resten blir liggende i køen."
      },
      "max_downloads_per_day": {
        "label": "Maks. nedlastinger per dag",
        "help": "Egen teller for {p}, manuelle og automatiske nedlastinger samlet."
      },
      "max_searches_per_hour": {
        "label": "Maks. søk per time",
        "help": "Egen teller for {p}."
      },
      "backoff_initial_hours": {
        "label": "Backoff – startverdi",
        "help": "Sperretid etter at {p} meldte om for mange forespørsler (HTTP 429)."
      },
      "backoff_max_hours": {
        "label": "Backoff – maksimum",
        "help": "Sperretiden dobles ved hver ny blokkering opp til denne verdien."
      }
    },
    "reupload": {
      "enabled": {
        "label": "Gjenkjenn omopplastinger",
        "help": "Beregner frakoblet med ffmpeg et kompakt lydfingeravtrykk per sett og sammenligner nye nedlastinger med biblioteket ditt. Et treff merkes «Trolig omopplasting av …» – ingenting slettes automatisk."
      },
      "fingerprint_after_download": {
        "label": "Fingeravtrykk etter hver nedlasting",
        "help": "Én fil om gangen med lav prioritet, etter lydstyrkeanalysen. Av: bare biblioteksammenligningen nedenfor."
      },
      "precheck": {
        "label": "Sjekk før nedlasting",
        "help": "Sammenligner før en nedlasting også varighet (±5 s) og tittel med biblioteket på samme plattform – uten ekstra forespørsel. Treff havner i innboksen i stedet for køen og viser «Trolig allerede lastet ned»."
      },
      "head_minutes": {
        "label": "Minutter fra start",
        "help": "Hvor mye av begynnelsen som går inn i fingeravtrykket. Mer = sikrere for sett med lang identisk intro, litt tregere."
      },
      "windows": {
        "label": "Ekstra vinduer",
        "help": "30-sekunders vinduer på faste tider: halvparten fra starten (5, 10, 15 … min), halvparten før slutten (2, 6, 12 … min), slik at en kopi med lengre intro eller outro likevel stemmer. De skiller to ulike sett som starter med samme låt. 0 = bare starten."
      },
      "min_score": {
        "label": "Terskel for treff",
        "help": "Andel like fingeravtrykk-hasher fra der et sett regnes som omopplasting. Lavere = finner flere, men flere feiltreff."
      },
      "title": "{done} av {total} filer har fingeravtrykk",
      "marks": "{open} åpne · {linked} koblet · {kept} beholdt",
      "help": "Kjører frakoblet over biblioteket, én fil om gangen med lav prioritet – uten nettverk, lyden forblir uendret. Kan avbrytes når som helst.",
      "button": "Sammenlign nye filer",
      "button_n": "Sammenlign {n} nye",
      "all": "Sammenlign alt på nytt",
      "all_title": "Beregn hvert fingeravtrykk på nytt (f.eks. etter endrede vinduer) – beslutningene dine blir",
      "running": "Sammenligner … {done} / {total} · {found} funnet",
      "show": "Vis {n} i biblioteket",
      "no_ffmpeg": "Fingeravtrykk krever ffmpeg (bin\\ffmpeg.exe, installert av setup.ps1). Innstillinger › Vedlikehold viser statusen."
    },
    "pace": {
      "desc_gentle": "Standard. Pausene og grensene nedenfor gjelder uendret.",
      "desc_more": "Opptil 100 treff per søk, nøyaktig lengde/dato for treff uten, høyst 1 s mellom forespørsler, 10–30 s mellom nedlastinger, minst 60 søk per time. Overstyrer strengere verdier nedenfor.",
      "desc_unlimited": "Ingen pauser mellom forespørsler eller nedlastinger, ingen timegrense for søk, ingen hastighetsgrense, opptil 200 treff per søk. Nedlastingsgrensene per kjøring og dag blir værende.",
      "warn": "<b>YouTube kan med rette blokkere IP-adressen din – midlertidig eller lenger.</b> Bruk på egen risiko. Backoff etter HTTP 429 / botsjekk er fortsatt aktiv, så en blokkering ikke belastes ytterligere."
    },
    "backup": {
      "label": "Sikkerhetskopi",
      "help": "Én fil med database, innstillinger (uten passord og tokens), nedlastingsarkiv og metadata – f.eks. for å flytte til en ny PC.",
      "create": "Lag sikkerhetskopi",
      "creating": "Lagrer …",
      "restore": "Gjenopprett …",
      "restoring": "Gjenoppretter …",
      "open": "Mappe for sikkerhetskopier",
      "open_title": "Åpne mappen med sikkerhetskopiene",
      "note": "Ved gjenoppretting lagres nåværende tilstand først som sikkerhetskopi. Musikkfiler er ikke med i en sikkerhetskopi.",
      "too_new": "Denne sikkerhetskopien kommer fra en nyere HCLoader – oppdater først."
    },
    "care": {
      "label": "Samling",
      "help": "Importer mikser du allerede har, eller kontroller biblioteket for manglende filer og ødelagte tagger.",
      "import": "Importer samling …",
      "check": "Kontroller biblioteket …"
    },
    "diag": {
      "label": "Diagnosepakke",
      "help": "En ZIP med logger, versjoner og innstillinger for en feilrapport.",
      "create": "Lag diagnosepakke",
      "creating": "Samler inn …",
      "note": "Passord, tokens og informasjonskapsler fjernes; brukernavnet ditt i stier erstattes. Ingen musikk og ingen database."
    },
    "tempo": {
      "analyse_after_download": {
        "label": "Analyser etter hver nedlasting",
        "help": "Måler tempo og toneart offline med ffmpeg på lav prioritet. Ingen nettverkstilgang."
      },
      "write_tags": {
        "label": "Skriv BPM-/tonearttagger",
        "help": "TBPM og TKEY i filen. «Egne filer» rører bare filer HCLoader har lastet ned selv, aldri importerte."
      },
      "genre_hint": {
        "label": "Sjangerforslag fra BPM",
        "help": "Usorterte mikser får et forslag (f.eks. 200 BPM → Uptempo). Bare et hint, brukes aldri automatisk."
      }
    },
    "tempo_status": {
      "title": "{done} av {total} filer målt",
      "counts": "{tagged} tagget · {failed} mislyktes",
      "help": "Går offline gjennom biblioteket, én fil om gangen på lav prioritet. Kan avbrytes når som helst og fortsetter der den stoppet.",
      "button": "Mål nye filer",
      "button_n": "Mål {n} nye",
      "all": "Mål alle på nytt",
      "all_title": "Mål hver fil på nytt (f.eks. etter at filer er byttet ut utenfor appen)",
      "running": "Måler … {done} / {total}",
      "no_numpy_title": "numpy mangler",
      "no_numpy": "BPM- og toneartgjenkjenning trenger Python-pakken numpy. Kjør setup.ps1 på nytt eller oppdater appen.",
      "no_ffmpeg": "BPM- og toneartgjenkjenning trenger ffmpeg (bin\\ffmpeg.exe, installert av setup.ps1). Innstillinger › Vedlikehold viser status."
    },
    "setup": {
      "label": "Oppsettsveiviser",
      "help": "Språk, verktøy, musikkmappe, YouTube-tempo, interesser, forslag til overvåking og analyse – trinn for trinn.",
      "button": "Åpne oppsettsveiviseren"
    },
    "dj_export_open": {
      "label": "Eksport for DJ-programvare",
      "help": "rekordbox-XML, Serato-crates, M3U8 eller CSV – skrives bare til filer du velger.",
      "button": "Åpne DJ-eksport"
    },
    "dj_export": {
      "folder": {
        "label": "Eksportmappe",
        "help": "Hvor rekordbox-XML-, CSV- og M3U8-eksporter havner. Tomt = «DJ export» i målmappen.",
        "ph": "«DJ export» i målmappen"
      },
      "serato_folder": {
        "label": "Mappe for Serato-crates",
        "help": "Vanligvis Musikk\\_Serato_\\Subcrates, eller _Serato_\\Subcrates på en ekstern stasjon. Tomt = den mappen hvis den finnes, ellers «Serato» i eksportmappen.",
        "ph": "Musikk\\_Serato_\\Subcrates"
      },
      "memory_cues": {
        "label": "Memory cues",
        "help": "rekordbox: sporstarter fra sporlister blir memory cues."
      },
      "hot_cues": {
        "label": "Hot cues",
        "help": "rekordbox: de åtte første sporstartene blir også hot cues A–H."
      },
      "beat_grid": {
        "label": "Beatgrid",
        "help": "rekordbox: skriv et beatgrid fra målt BPM, fra 0:00. Av = rekordbox analyserer det."
      },
      "csv_delimiter": {
        "label": "CSV-skilletegn",
        "help": "Semikolon for Excel med tyske eller sveitsiske regionale innstillinger."
      }
    },
    "recognition": {
      "include_library": {
        "label": "Bruk låter fra biblioteket",
        "help": "Nedlastede filer opp til lengden nedenfor regnes som enkeltlåter og havner i indeksen. Lengre filer er mikser."
      },
      "tracks_folder": {
        "label": "Ekstra låtmappe",
        "help": "En mappe med dine egne låter (MP3, FLAC, WAV …), leses offline med undermapper. Tom = ingen.",
        "ph": "f.eks. D:\\Musikk\\Låter"
      },
      "max_track_minutes": {
        "label": "Lengste enkeltlåt",
        "help": "Filer opp til denne lengden regnes som låter; lengre behandles som mikser og hoppes over."
      },
      "pitch_range": {
        "label": "Tempotoleranse",
        "help": "Hvor mye en DJ kan ha økt eller senket tempoet på en låt (pitch ±). Mer finner mer, men søker saktere. 0 = bare originaltempo."
      },
      "key_lock": {
        "label": "Også med key lock",
        "help": "Søker også etter låter der tempoet er endret uten å endre tonehøyden (master tempo / key lock). Litt saktere."
      },
      "service": {
        "label": "Gjenkjenningstjeneste",
        "help": "Av som standard. AudD gjenkjenner låter som ikke er i indeksen din – krever din egen API-nøkkel og kan koste penger."
      },
      "service_consent": {
        "label": "Tillat sending av utdrag",
        "help": "Korte lydutdrag av hull som ikke er gjenkjent, sendes til tredjepartstjenesten. Uten dette samtykket sendes ingenting."
      },
      "service_max_per_mix": {
        "label": "Forespørsler per miks",
        "help": "Maks så mange utdrag per miks, de lengste hullene først."
      },
      "service_max_per_hour": {
        "label": "Forespørsler per time",
        "help": "Timegrense for alle mikser. Avviser tjenesten (HTTP 429 eller grense nådd), tar den en pause – ingen nye forsøk."
      },
      "snippet_seconds": {
        "label": "Lengde på utdrag",
        "help": "Lengden på hvert utdrag som sendes. 10–12 s holder som regel."
      }
    },
    "recog_status": {
      "title": "{n} egne låter i indeksen",
      "detail": "{size} MB · {folder} fra mappen · {failed} uleselige",
      "help": "Bygges offline med ffmpeg, én fil om gangen med lav prioritet. Nye låter legges til automatisk før hvert søk.",
      "button": "Oppdater indeks",
      "all": "Bygg alt på nytt",
      "all_title": "Les alle låter på nytt (f.eks. etter at filer er byttet ut)",
      "running": "Indekserer … {done} / {total}",
      "done": "Indeks oppdatert: {n} låter lagt til, {failed} uleselige.",
      "cancelled": "Indeksen pauset etter {n} låter – fortsetter neste gang.",
      "no_tools_title": "Gjenkjenning utilgjengelig",
      "no_numpy": "Låtgjenkjenning trenger Python-pakken numpy. Kjør setup.ps1 på nytt eller oppdater appen.",
      "no_ffmpeg": "Låtgjenkjenning trenger ffmpeg (bin\\ffmpeg.exe, installert av setup.ps1). Innstillinger › Vedlikehold viser status.",
      "ram": "{ram} MB minne under gjenkjenning",
      "ram_high": "Indeksen trenger omtrent {ram} MB minne mens en miks gjenkjennes (frigis etterpå). En kortere «Lengste enkeltlåt» eller færre mappelåter holder det lavere.",
      "stale": "Låtmappen er ikke tilgjengelig – låtene blir i indeksen til den er tilbake."
    },
    "recog_key": {
      "label": "API-nøkkel",
      "help": "Din egen nøkkel fra tjenesten. Lagres i Windows Legitimasjonsbehandling – aldri i config.yaml eller loggen.",
      "ph": "Lim inn API-nøkkel",
      "kept": "Lagret – skriv for å erstatte",
      "save": "Lagre nøkkel",
      "stored_short": "lagret",
      "stored_title": "Lagret i Windows Legitimasjonsbehandling",
      "session_title": "Beholdes bare til appen lukkes (ingen Legitimasjonsbehandling tilgjengelig)",
      "forget": "Glem",
      "usage": "{hour} av {max} forespørsler denne timen · {month} denne måneden",
      "backoff": "Tjenesten avviste forespørsler – pauset til {time}.",
      "consent_needed": "Ingenting sendes før du tillater sending av utdrag ovenfor.",
      "saved": "API-nøkkel lagret.",
      "forgotten": "API-nøkkel glemt."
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
        "auto": "Automatisk (systemspråk)"
      }
    },
    "player": {
      "mode": {
        "internal": "Innebygd spiller (anbefalt)",
        "external": "Windows’ standardspiller"
      },
      "resume": {
        "ask": "Spør",
        "auto": "Automatisk",
        "off": "Av"
      }
    },
    "download": {
      "audio_format": {
        "mp3": "MP3",
        "original": "Original (Opus/M4A, ingen konvertering)"
      },
      "mp3_quality": {
        "320": "320 kbit/s CBR",
        "v0": "V0 VBR"
      }
    },
    "network": {
      "cookies_from_browser": {
        "none": "Av",
        "edge": "Edge",
        "chrome": "Chrome",
        "firefox": "Firefox",
        "brave": "Brave"
      }
    },
    "media_server": {
      "type": {
        "off": "Av",
        "plex": "Plex",
        "jellyfin": "Jellyfin"
      }
    },
    "throttle": {
      "pace": {
        "gentle": "Skånsomt",
        "more": "Flere treff og detaljer",
        "unlimited": "Uten hensyn"
      }
    },
    "tempo": {
      "write_tags": {
        "off": "Av",
        "own": "Egne filer",
        "all": "Alle filer"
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
        "off": "Av",
        "audd": "AudD"
      }
    }
  },
  "dlg": {
    "block": {
      "title": "Blokker kanal",
      "text": "Videoer fra «{ch}» vises ikke lenger. Angre under Innstillinger › Filtre og nøkkelord.",
      "ok": "Blokker"
    },
    "ignore_all": {
      "title": "Ignorer treff",
      "text": {
        "one": "Merke {n} treff i innboksen som ignorert? Det lastes ikke ned og vises ikke lenger i innboksen.",
        "other": "Merke {n} treff i innboksen som ignorert? De lastes ikke ned og vises ikke lenger i innboksen."
      },
      "ok": "Ignorer"
    },
    "del_source": {
      "title": "Slett kilde",
      "text": "Fjerne «{name}» fra overvåkingen? Allerede nedlastede mixer beholdes."
    },
    "del_mix": {
      "title": "Slett mix",
      "text": "«{title}» fjernes fra biblioteket, og filen slettes fra disken:",
      "ok": "Slett fil",
      "warn": "<b>Dette kan ikke angres.</b> Lydfilen og en tilhørende .cue-fil slettes. Mixen merkes som «ignorert» og <b>lastes ikke ned igjen</b>.",
      "meta": "{dur} · {size}"
    },
    "outside_mix": {
      "title": "Fjern bare oppføringen",
      "text": "Filen for «{title}» ligger utenfor gjeldende målmappe og slettes derfor ikke:",
      "ok": "Fjern bare oppføringen",
      "warn": "Filen blir urørt der den ligger. Oppføringen forsvinner fra biblioteket, mixen merkes som «ignorert» og <b>lastes ikke ned igjen</b>."
    },
    "remove_mix": {
      "title": "Fjern oppføring",
      "text": "Filen for «{title}» ble ikke funnet på det lagrede stedet:",
      "ok": "Fjern oppføring",
      "warn": "Oppføringen forsvinner fra biblioteket. Mixen merkes som «ignorert» og <b>lastes ikke ned igjen</b>. Hvis filen ligger et annet sted, blir den urørt."
    },
    "backoff": {
      "title": "Opphev backoff",
      "ok": "Opphev likevel",
      "text": "Sperretiden beskytter deg: {p} signaliserte at det kom for mange forespørsler.",
      "warn": "<b>Opphev den bare hvis du er sikker på at blokkeringen er over.</b> Hvis appen går inn igjen for tidlig, kan {p} begrense IP-adressen din lenger eller permanent."
    },
    "reset_all": {
      "title": "Tilbakestill alt",
      "text": "Alle innstillinger i alle faner settes umiddelbart til standardverdier og lagres.",
      "ok": "Tilbakestill"
    },
    "series_delete": {
      "title": "Slette serien?",
      "text": "«{name}» og utgavene slettes.",
      "warn": {
        "one": "{n} mix mister tilordningen.",
        "other": "{n} mixer mister tilordningen."
      }
    },
    "series_hide": {
      "title": "Skjule serien?",
      "text": "«{name}» gjenkjennes ikke lenger. Du henter den tilbake med «Vis skjulte»."
    },
    "series_reset": {
      "title": "Tilbakestille innebygde serier?",
      "text": "Alle innebygde serier går tilbake til utgangspunktet, og skjulte kommer tilbake. Dine egne serier beholdes.",
      "ok": "Tilbakestill"
    },
    "reupload_del": {
      "title": "Slette omopplasting?",
      "ok": "Slett fil",
      "text": "«{title}» er trolig samme miks som «{of}». Slette denne nyere filen?",
      "note": "Originalen blir. Oppføringen settes til «ignorert» og lastes ikke ned igjen."
    },
    "pace": {
      "title": "Bytte til «Uten hensyn»?",
      "text": "HCLoader sender da forespørslene til YouTube uten noen pause og uten timegrense.",
      "ok": "Bruk på egen risiko"
    },
    "restore": {
      "title": "Gjenopprett sikkerhetskopi",
      "text": "Dette erstatter nåværende bibliotek, innstillinger og arkiv med sikkerhetskopien.",
      "file": "Fil",
      "created": "Laget",
      "version": "HCLoader",
      "library": "Innhold",
      "counts": {
        "one": "{n} sett · {sources} kilder · {playlists} spillelister",
        "other": "{n} sett · {sources} kilder · {playlists} spillelister"
      },
      "migrate": "Sikkerhetskopien er eldre (databaseversjon {from}) og oppdateres til versjon {to}.",
      "stripped": "Passord ble ikke lagret i sikkerhetskopien – de nåværende beholdes.",
      "warn": "Nåværende tilstand lagres først som sikkerhetskopi. Deretter lastes appen på nytt.",
      "ok": "Gjenopprett"
    }
  },
  "toast": {
    "enqueued": {
      "one": "{n} mix lagt i køen",
      "other": "{n} mixer lagt i køen"
    },
    "enqueued_none": "Ingenting lagt til – allerede i kø eller lastet ned",
    "enqueued_skipped": "{n} hoppet over",
    "queue_cancelled": "Avbrutt: {title}",
    "queue_removed": "Fjernet: {title}",
    "queue_retry": "I kø igjen: {title}",
    "queue_paused": "Køen satt på pause",
    "queue_resumed": "Køen fortsetter",
    "new_run": "Ny kjøring startet",
    "ignored": "Ignorert: {title}",
    "unignored": "Synlig igjen: {title}",
    "ignored_n": {
      "one": "{n} treff ignorert",
      "other": "{n} treff ignorert"
    },
    "opening": "Åpner {p} i nettleseren …",
    "watch_added": "Lagt til i overvåkingen: {ch}",
    "blocked": "Kanal blokkert: {ch}",
    "genre_set": "Sjanger satt: {genre}",
    "done": "Lastet ned: {title}",
    "failed": "Mislyktes: {title} – {error}",
    "wl_started": {
      "one": "Sjekker overvåkingen ({n} kilde, strupet) …",
      "other": "Sjekker overvåkingen ({n} kilder, strupet) …"
    },
    "wl_started_one": "Sjekker «{name}» …",
    "wl_none": "Ingen aktiv kilde – ingenting å sjekke",
    "wl_done": {
      "one": "Kilde sjekket: ingenting nytt",
      "other": "Overvåking sjekket: {n} kilder, ingenting nytt"
    },
    "wl_done_found": {
      "one": "Overvåking sjekket: {n} nytt treff",
      "other": "Overvåking sjekket: {n} nye treff"
    },
    "wl_errors": {
      "one": "{n} kilde med feil",
      "other": "{n} kilder med feil"
    },
    "source_added": "Kilde lagt til: {name}",
    "source_saved": "Kilde lagret: {name}",
    "source_deleted": "Kilde slettet: {name}",
    "retagged": "Merket på nytt: {title}",
    "retagged_moved": "Merket på nytt og flyttet: {title} → {path}",
    "deleted": "Slettet: {title}",
    "removed": "Oppføring fjernet: {title}",
    "folder_opening": "Åpner mappe …",
    "copied": {
      "one": "{n} linje kopiert",
      "other": "{n} linjer kopiert"
    },
    "copy_failed": "Kopiering er ikke mulig",
    "copy_none": "Ingen synlige linjer",
    "settings_saved": "Innstillinger lagret",
    "settings_errors": {
      "one": "{n} inndata er ugyldig",
      "other": "{n} inndata er ugyldige"
    },
    "backoff_cleared": "Backoff ({p}) opphevet manuelt",
    "genre_moved": "Sjanger: {genre} – flyttet til {path}",
    "genre_retagged": "Sjanger: {genre} – tagger oppdatert",
    "genre_entry_only": "Sjanger: {genre} – bare oppføringen ble endret, filen er ikke tilgjengelig",
    "genre_failed": "Sjangeren kunne ikke settes: {error}",
    "task_created": "Oppgave opprettet i Windows Oppgaveplanlegger",
    "task_removed": "Oppgave fjernet",
    "updated": "Oppdatert til yt-dlp {v}",
    "up_to_date": "Allerede oppdatert (yt-dlp {v})",
    "update_failed": "Oppdateringen mislyktes",
    "restart_required": "Oppdatert – start HCLoader på nytt slik at søk og nedlastinger fungerer igjen",
    "backup_done": "Sikkerhetskopi laget: {path}",
    "reset_all": "Alle innstillinger tilbakestilt",
    "festival_entry_only": "«{name}» ble bare lagret i oppføringen – filen er ikke tilgjengelig",
    "series_saved": "Serien «{name}» lagret",
    "series_deleted": "Serien «{name}» slettet",
    "series_hidden": "Serien «{name}» skjult",
    "series_reset": "Innebygde serier gjenopprettet",
    "assign_done": "Festivaler tilordnet: {assigned} nye, {suggested} forslag",
    "assign_cancelled": "Tilordningen ble avbrutt: {assigned} nye, {suggested} forslag",
    "analysis_done": "Lydstyrke analysert: {n} filer ({failed} mislyktes)",
    "analysis_cancelled": "Analysen ble avbrutt etter {n} filer",
    "fp_done": "Biblioteket sammenlignet: {n} filer, {found} trolige omopplastinger",
    "fp_cancelled": "Sammenligningen avbrutt etter {n} filer",
    "backup_file_done": "Sikkerhetskopi lagret: {path}",
    "restored": "Sikkerhetskopi gjenopprettet",
    "restored_reload": "Sikkerhetskopi gjenopprettet – laster på nytt …",
    "diag_done": "Diagnosepakke lagret: {path}",
    "tempo_done": "BPM og toneart målt: {n} filer ({failed} mislyktes)",
    "tempo_cancelled": "BPM-måling avbrutt etter {n} filer"
  },
  "upd": {
    "available": "Versjon {v} er tilgjengelig",
    "available_sub": "Installert: {cur}",
    "download": "Last ned",
    "notes": "Endringer",
    "later": "Senere",
    "close": "Lukk",
    "cancel": "Avbryt",
    "retry": "Prøv igjen",
    "downloading": "Laster ned oppdatering {v}",
    "phase_download": "Nedlasting",
    "phase_verify": "Verifisering",
    "phase_prepare": "Forberedelse",
    "ready": "Oppdatering {v} er klar",
    "ready_sub": "For å installere den lukkes HCLoader kort og startes på nytt.",
    "restart_now": "Start på nytt nå",
    "on_exit": "Ved avslutning",
    "applying": "Installerer oppdatering …",
    "applying_sub": "HCLoader lukkes og startes på nytt om et øyeblikk.",
    "error": "Appoppdateringen mislyktes",
    "blocked": "Automatisk oppdatering er ikke mulig",
    "notes_title": "Endringer i versjon {v}",
    "notes_empty": "Ingen versjonsnotater tilgjengelig.",
    "notes_link": "Utgivelse på GitHub",
    "notes_all": "Vis alle endringer",
    "notes_less": "Vis bare høydepunkter",
    "confirm_title": "Starte på nytt nå?",
    "confirm_ok": "Start på nytt",
    "confirm_text": "HCLoader lukkes, oppdateringen installeres og appen startes på nytt. En pågående nedlasting avbrytes og blir liggende i køen. Musikk, innstillinger og database forblir uendret.",
    "on_exit_toast": "Oppdateringen installeres når HCLoader avsluttes.",
    "later_toast": "Oppdateringen blir klar og tilbys igjen ved neste start.",
    "section_label": "HCLoader-versjon",
    "section_help": "Nye versjoner kommer fra GitHub. Data, innstillinger og musikk berøres ikke av oppdateringer; det lages automatisk en sikkerhetskopi før en databasemigrering.",
    "current": "Installert",
    "latest": "Nyeste",
    "checked": "Siste sjekk",
    "check_now": "Sjekk nå",
    "checking": "Sjekker …",
    "st_idle": "Oppdatert",
    "st_available": "Ny versjon tilgjengelig",
    "st_checking": "Sjekker …",
    "st_downloading": "Laster ned …",
    "st_ready": "Klar til installasjon",
    "st_applying": "Installerer …",
    "st_error": "Feil",
    "st_unknown": "Ikke sjekket ennå",
    "up_to_date": "HCLoader er oppdatert (v{v})",
    "portable": "Bærbar versjon",
    "installed": "Installert (setup)",
    "git": "Git-utsjekk",
    "from_repo": "fra {repo} (ikke den offisielle kilden)",
    "unverified": "uten kontrollsum (bare ZIP-integriteten er verifisert)",
    "rn_label": "Versjonsnotater",
    "rn_help": "Hva som er endret i hver versjon, fra notatene som følger med (virker også uten nett).",
    "rn_older": "Eldre",
    "rn_newer": "Nyere",
    "rn_pos": "{i} av {n}",
    "rn_installed": "installert",
    "rn_empty": "Fant ingen versjonsnotater.",
    "rn_version": "Versjon",
    "notes_more": "mer"
  },
  "err": {
    "generic": "Ukjent feil",
    "bridge": "Feil i «{name}»: {msg}",
    "boot": "Starten mislyktes: {msg}",
    "no_backend": "Ingen forbindelse til backend"
  },
  "fatal": {
    "title": "Forbindelsen til backend mislyktes",
    "text": "Grensesnittet fikk ikke svar fra Python-delen av HCLoader. Ingenting som ikke er ekte, vises eller lagres.",
    "waiting": "Venter fortsatt på backend …",
    "reload": "Last inn på nytt",
    "diag": "Diagnosepakke",
    "diag_hint": "Ikke mulig uten backend. Start HCLoader med --diagnostics, eller legg ved filene fra mappen «logs» i %APPDATA%\\HCLoader."
  },
  "fest": {
    "all": "Alle serier",
    "other": "Øvrig / ikke tilordnet",
    "other_hint": "Ingen festival",
    "sets": {
      "one": "{n} sett",
      "other": "{n} sett"
    },
    "editions": {
      "one": "{n} utgave",
      "other": "{n} utgaver"
    },
    "suggestions": {
      "one": "{n} forslag",
      "other": "{n} forslag"
    },
    "all_years": "Alle",
    "no_stage": "Ingen scene",
    "kind": {
      "festival": "Festival",
      "radio": "Radioprogram",
      "podcast": "Podkast"
    },
    "set_type": {
      "live_set": "Livesett",
      "closing_ceremony": "Avslutningsseremoni",
      "opening": "Åpning",
      "endshow": "Endshow",
      "full_show": "Hele showet",
      "warm_up": "Warm-up",
      "anthem": "Anthem",
      "episode": "Episode"
    },
    "change": "endre festival",
    "change_manual": "satt manuelt, klikk for å endre",
    "add": "Angi festival eller serie",
    "suggested": "Usikkert forslag: {name}",
    "accept": "Godta forslaget",
    "p_title": "Festival / serie",
    "p_search": "Søk etter serie …",
    "p_none": "Ingen festival",
    "p_no_match": "Fant ingen serie",
    "p_year": "År",
    "p_variant": "Variant",
    "p_stage": "Scene",
    "p_type": "Sett-type",
    "p_apply": "Bruk",
    "p_auto": "Tilbake til automatisk"
  },
  "backfill": {
    "action": "Les inn alt (én gang)",
    "action_title": "Les inn hele listen for denne kilden én gang, side for side – nye treff havner i innboksen",
    "again_title": "Les inn alt på nytt – bare oppføringer som ennå er ukjente legges til",
    "search_title": "Ikke for lagrede søk – et søk gir maks. 100 treff",
    "why_open": "Innlesingen har allerede startet – sett den på pause eller avbryt under navnet",
    "st_pending": "Venter",
    "st_running": "Leser inn …",
    "st_paused": "Satt på pause",
    "progress": "{n} / ~{total}",
    "progress_cap": "{n} / maks. {cap}",
    "added": "+{n} i innboksen",
    "done_short": "Alt innlest {date}",
    "done_title": "Helt innlest: {date} · {n} oppføringer",
    "note_title": "Siste avbrudd",
    "pause": "Pause",
    "resume": "Fortsett",
    "cancel": "Avbryt",
    "keep": "Fortsett å lese",
    "dlg_title": "Lese inn alt fra «{name}»?",
    "dlg_text": "Leser inn hele listen for denne kilden én gang, side for side – flatt og billig, gjennom begrensningen; ingenting lastes ned. Treff som består filtrene dine havner i <b>innboksen</b>, også for kilder med automatisk nedlasting. Videoer du allerede kjenner legges aldri til to ganger.",
    "dlg_requests": "forespørsler",
    "dlg_time": "varighet",
    "dlg_entries": "oppføringer",
    "dlg_known": "Kjent fra siste kontroll: <b>{n}</b> oppføringer.",
    "dlg_unknown": "Størrelsen er ukjent – forsiktig anslått for maksimum {cap} oppføringer.",
    "dlg_capped": "Bare de første {cap} oppføringene leses inn (Innstillinger › Tidsplan).",
    "dlg_resume": "Fortsetter etter {n} allerede leste oppføringer; sidene deres hentes først på nytt.",
    "dlg_headless": "For stort for en planlagt kjøring ({n} forespørsler per time): lukkes appen før det er ferdig, fortsetter det bare i appen.",
    "dlg_pace": "Maks. {n} forespørsler per time, jevnt fordelt. En backoff (HTTP 429 / botsjekk), at appen lukkes eller en feil avbryter bare – det fortsetter automatisk senere. Du kan sette på pause eller avbryte når som helst.",
    "dlg_ok": "Start innlesing",
    "dlg_ok_resume": "Fortsett å lese",
    "dlg_cancel_title": "Avbryte innlesingen?",
    "dlg_cancel_text": "Innlesingen av «{name}» stopper og fremdriften forkastes. Treff som allerede er i innboksen blir værende.",
    "toast_started": "«{name}» leses inn helt – kjører i bakgrunnen",
    "toast_done": "«{name}» helt innlest – +{n} i innboksen",
    "toast_paused": "«{name}» satt på pause – fortsett med «Fortsett»",
    "toast_cancelled": "Innlesingen av «{name}» ble avbrutt"
  },
  "collector": {
    "nav": "Samler",
    "open_title": "Festivalsamleren: samle alle sett fra en festivalutgave med en sjekkliste",
    "title": "Festivalsamler",
    "sub": "Alle sett fra én festivalutgave – etter spilleplanen, med sjekkliste",
    "back_library": "Tilbake til biblioteket",
    "back_list": "Alle sjekklister",
    "collect": "Samle denne utgaven",
    "collect_title": "Sjekkliste over alle sett fra {name}: finn manglende sett og last dem ned",
    "open_checklist": "Sjekkliste {n} / {total}",
    "sets": "Sett",
    "lists": "Sjekklister",
    "card_empty": "Ingen sett ennå",
    "new_title": "Ny sjekkliste",
    "new_text": "Velg en festival og et år. Settene kommer fra arrangørens spilleliste, en innlimt spilleplan eller en medfølgende fil.",
    "new_ok": "Åpne sjekkliste",
    "f_series": "Festival / serie",
    "f_series_ph": "Velg …",
    "f_series_other": "Radioprogrammer og podkaster",
    "err_series": "Velg en festival eller serie.",
    "err_year": "Oppgi året for utgaven.",
    "empty_title": "Ingen sjekkliste ennå",
    "empty_text": "En sjekkliste lister opp hvert sett fra én festivalutgave og viser hva du allerede har.",
    "step1": "Velg festival og år ovenfor.",
    "step2": "Importer arrangørens spilleliste eller lim inn spilleplanen.",
    "step3": "Fjern haken for det du ikke vil ha, søk etter manglende sett og last ned.",
    "delete": "Slett sjekkliste",
    "dlg_delete_title": "Slette sjekklisten?",
    "dlg_delete_text": "Sjekklisten for «{name}» fjernes med alle rader. Et pågående søk stopper.",
    "dlg_delete_keep": "Nedlastede filer, bibliotekoppføringer og lagrede treff beholdes.",
    "toast_deleted": "Sjekklisten «{name}» ble slettet",
    "in_library": "{n} i biblioteket",
    "show_library": "Vis i biblioteket ({n})",
    "more": "Mer",
    "st": {
      "found": "Funnet",
      "queued": "I kø",
      "downloaded": "Lastet ned",
      "missing": "Mangler",
      "ignored": "Ignorert"
    },
    "filter_status": "Vis bare: {name}",
    "sources": "Kilder",
    "src_playlist": "Importer arrangørens spilleliste",
    "src_paste": "Lim inn spilleplan",
    "files": "Medfølgende spilleplaner",
    "src_add": "Legg til rad",
    "all_stages": "Alle scener",
    "all_days": "Alle dager",
    "no_day": "Ingen dag",
    "search": "Filtrer på DJ …",
    "col_dj": "DJ / sett",
    "col_when": "Dag / tid",
    "col_status": "Status",
    "col_match": "Funnet video",
    "source": {
      "playlist": "Spilleliste",
      "timetable": "Spilleplan",
      "file": "Spilleplanfil",
      "manual": "Lagt til for hånd"
    },
    "edited": "Endret for hånd – disse verdiene går foran senere importer",
    "check_title": "Samle dette settet",
    "all_title": "Velg alle / ingen (viste rader)",
    "m_none": "Ikke søkt ennå",
    "m_searched": "Ingenting funnet ({date})",
    "confirm": "Bekreft",
    "confirm_title": "Usikkert treff – bekreft at dette er riktig sett",
    "reject_title": "Ikke denne videoen – aldri foreslå den for denne raden igjen",
    "reject": "Forkast treffet",
    "candidates": "Andre treff: {n}",
    "candidates_head": "Bruk et annet treff",
    "ignore": "Ignorer dette settet",
    "unignore": "Slutt å ignorere",
    "delete_row": "Slett rad",
    "f_artist": "DJ / artist",
    "f_day": "Dag",
    "f_start": "Start",
    "f_end": "Slutt",
    "add_ok": "Legg til",
    "err_artist": "DJ / artist er påkrevd.",
    "none_title": "Ingen rader",
    "none_text": "Ingen rad passer til de gjeldende filtrene.",
    "rows_empty_title": "Denne sjekklisten er tom",
    "rows_empty_text": "Start med arrangørens offisielle spilleliste – én flat oppføring dekker som regel de fleste settene. Eller lim inn spilleplanen som tekst.",
    "checked_of": "av {total} haket av",
    "select_all": "Velg alle",
    "select_none": "Ingen",
    "shown": "{n} av {total} rader vises",
    "to_confirm": "Må bekreftes: {n}",
    "to_confirm_title": "Usikre treff venter på bekreftelsen din – klikk for å vise bare dem",
    "find": "Søk etter manglende sett ({n})",
    "find_again": "Søk på nytt ({n})",
    "find_title": "Søker etter avhakede sett uten treff, ett om gangen og i rolig tempo – viser først et anslag",
    "find_again_title": "Alle sett er allerede søkt – søk på nytt etter dem uten treff",
    "find_none": "Ingenting å søke etter – hvert avhaket sett har et treff",
    "find_running": "Søket pågår",
    "queue": "Last ned avhakede ({n})",
    "queue_title": "Legg alle avhakede, bekreftede sett i nedlastingskøen",
    "queue_none": "Ingenting å laste ned – ingen avhakede sett med et bekreftet treff som ikke er lastet ned",
    "job_pending": "Venter",
    "job_running": "Søker …",
    "job_paused": "Satt på pause",
    "job_hits": "Funnet: {n}",
    "job_cancel": "Stopp",
    "job_resume": "Fortsett",
    "imp_running": "Leser spillelisten …",
    "imp_entries": "Oppføringer: {n}",
    "imp_hint": "flat oppføring, side for side",
    "imp_busy": "En spilleliste leses allerede",
    "imp_added": "nye: {n}",
    "imp_merged": "slått sammen: {n}",
    "imp_matched": "funnet i biblioteket: {n}",
    "imp_unchecked": "uten hake (for korte / aftermovie): {n}",
    "imp_invalid": "ugyldige: {n}",
    "pl_title": "Importer arrangørens spilleliste",
    "pl_text": "Arrangørens offisielle liveset-spilleliste er den billigste kilden: én flat oppføring, ingenting lastes ned. Hver oppføring blir en bekreftet rad; DJ, scene og settype hentes fra tittelen.",
    "pl_url": "Lenke til spillelisten",
    "pl_hint": "YouTube-spilleliste eller SoundCloud-sett. For korte oppføringer, aftermovies og trailere legges til uten hake. Rader fra en spilleplan får den videoen som passer.",
    "pl_ok": "Importer",
    "pl_err_empty": "Lim inn lenken til en spilleliste.",
    "toast_pl_started": "Leser spillelisten – kjører i bakgrunnen",
    "toast_pl_done": "Spillelisten er lest –",
    "toast_pl_cancelled": "Importen av spillelisten ble stoppet –",
    "tt_title": "Lim inn spilleplan – {name}",
    "tt_text": "Lim inn spilleplanen som tekst eller tabell. Forhåndsvisningen viser hvordan hver linje ble lest: juster tolkningen eller enkeltlinjer til det stemmer. Ingenting lagres før du importerer.",
    "tt_input": "Spilleplan",
    "tt_preview": "Forhåndsvisning",
    "tt_placeholder": "Saturday – RED\n18:00 – 19:00 Headhunterz\n19:00 – 20:00 Sub Zero Project (Live)\n\nBLUE\nRebelion | 21:00–22:00",
    "tt_empty": "Her vises settene som gjenkjennes.",
    "tt_nothing": "Ingen sett gjenkjent ennå.",
    "tt_sum": "Sett: {n}",
    "tt_days": "Dager: {n}",
    "tt_stages": "Scener: {n}",
    "tt_skipped": "Linjer som ikke ble forstått: {n}",
    "tt_ok": "Importer ({n})",
    "tt_edit_hint": "Velg hvordan en linje leses, rett celler direkte her eller ignorer en linje. Endrer du den innlimte teksten, leses den på nytt.",
    "tt_map": "Tolkning",
    "tt_map_empty": "Lim inn en spilleplan – alternativene for lesing vises her.",
    "tt_read_as": "Les som",
    "tt_mode_text": "Tekst",
    "tt_mode_table": "Tabell",
    "tt_sep": "Skilletegn",
    "tt_sep_tab": "Tabulator",
    "tt_sep_semicolon": "Semikolon ;",
    "tt_sep_comma": "Komma ,",
    "tt_sep_pipe": "Loddrett strek |",
    "tt_header": "Første linje er en overskriftsrad",
    "tt_columns": "Kolonner",
    "tt_col": "Kolonne {n}",
    "tt_col_role": "Betydning av kolonne {n}",
    "tt_role_artist": "DJ / artist",
    "tt_role_stage": "Scene",
    "tt_role_day": "Dag",
    "tt_role_time": "Tid (start–slutt)",
    "tt_role_start": "Start",
    "tt_role_end": "Slutt",
    "tt_role_set_type": "Settype",
    "tt_role_ignore": "Ignorer",
    "tt_stage_from": "Scene fra",
    "tt_stage_auto": "Automatisk",
    "tt_stage_headings": "Overskriftslinjer",
    "tt_stage_prefix": "Linjestart (RED: …)",
    "tt_stage_none": "Ingen scene",
    "tt_times": "Tidene er",
    "tt_times_auto": "Automatisk",
    "tt_times_start": "Bare start",
    "tt_times_range": "Start–slutt (slutt fra neste sett)",
    "tt_times_none": "Ignoreres",
    "tt_tz": "Tidssoneforskyvning (timer)",
    "tt_tz_hint": "Legges til hver tid, f.eks. 1 eller -6. 0 beholder tidene som limt inn.",
    "tt_join": "Slå sammen brutte linjer",
    "tt_timed_only": "Bare linjer med tid er sett",
    "tt_credits": "Fjern MC-angivelser",
    "tt_reset": "Tilbakestill",
    "tt_remembered": "Tolkning husket for {name}",
    "tt_h_read": "Les som",
    "tt_h_line": "Innlimt linje",
    "tt_line_role": "Hvordan linje {n} leses",
    "tt_kind_auto": "Auto: {kind}",
    "tt_kind_reset": "Automatisk",
    "tt_kind_set": "Sett",
    "tt_kind_stage": "Sceneoverskrift",
    "tt_kind_day": "Dagsoverskrift",
    "tt_kind_ignore": "Ignorer",
    "tt_kind_skip": "Ikke forstått",
    "tt_kind_info": "Del av et sett",
    "tt_kind_header": "Overskriftsrad",
    "tt_kind_joined": "Slått sammen med linjen over",
    "tt_label": "Overskriftstekst",
    "tt_show_all": "Vis alle {n} linjer",
    "tt_show_less": "Vis de første {n} linjene",
    "tt_dup": "duplikat – importeres én gang",
    "toast_tt": "Spilleplanen er importert –",
    "files_text": "Spilleplaner som vedlikeholdes i HCLoader-repositoriet og følger med oppdateringer. En import oppretter sjekklisten for den utgaven.",
    "files_empty_title": "Ingen spilleplaner følger med ennå",
    "files_empty": "Bare spilleplaner som beviselig stemmer følger med – denne versjonen har ingen. Lim inn spilleplanen som tekst i stedet.",
    "files_how_title": "Bidra med en spilleplan",
    "files_how": "Én JSON-fil per utgave med settene (artist, scene, dag, start, slutt) og en lenke til den offisielle spilleplanen som kilde. Send den inn som issue eller pull request på GitHub; README-filen ved siden av filene beskriver formatet.",
    "files_meta": "Sett: {n} · oppdatert {date}",
    "files_source": "offisiell kilde",
    "files_import": "Importer",
    "files_broken": "Ugyldig fil: {error}",
    "files_unknown": "Serien er ukjent eller skjult her",
    "est_title": "Søk etter manglende sett – {name}",
    "est_text": "Søker etter hvert avhaket sett uten treff, ett om gangen: <b>DJ + festival + år</b> som flatt søk gjennom strupingen. Ingenting lastes ned.",
    "est_requests": "søk",
    "est_left": "ledige denne timen",
    "est_again": "Alle sett er allerede søkt – nå søkes de uten treff på nytt.",
    "est_offline": "Nettopp koblet til biblioteket ditt, gratis: {n}.",
    "est_resume": "Fortsetter det avbrutte søket.",
    "est_wait": "Søkegrensen for denne timen er brukt opp – det første søket starter {t}.",
    "est_backoff": "Backoff aktiv til {t} – ingen søk kan starte før det.",
    "est_pace": "Høyst {n} søk per time, jevnt fordelt (omtrent ett hvert {min}. min). Usikre treff venter på bekreftelsen din. En backoff, at appen lukkes eller en feil avbryter bare søket – det fortsetter automatisk.",
    "est_ok": "Start søk",
    "est_ok_resume": "Fortsett søk",
    "toast_find_started": "Søker etter manglende sett fra «{name}» – kjører i bakgrunnen",
    "toast_find_done": "Søket er ferdig – fant {n} av {total}",
    "toast_find_cancelled": "Søket ble stoppet – «Søk etter manglende sett» fortsetter det",
    "toast_offline": "Koblet til biblioteket ditt: {n} – ingen søk nødvendig",
    "toast_confirmed": "«{name}» bekreftet",
    "toast_rejected": "Treffet for «{name}» forkastet",
    "toast_ignored": "«{name}» ignoreres",
    "toast_unignored": "«{name}» samles igjen",
    "toast_row_added": "«{name}» lagt til",
    "toast_row_added_hit": "«{name}» lagt til – funnet i biblioteket",
    "toast_row_saved": "«{name}» lagret",
    "toast_row_retag": "«{name}» lagret – filen tagges på nytt",
    "toast_row_deleted": "Raden «{name}» ble slettet",
    "q_none": "Ingenting ble lagt i køen",
    "q_unconfirmed": "ubekreftet: {n}",
    "q_missing": "uten treff: {n}",
    "q_other": "kan ikke lastes: {n}",
    "q_retag": "tagget på nytt: {n}",
    "export": "Spilleliste",
    "export_title": "Eksporter de nedlastede settene i sjekklisten som M3U8-spilleliste"
  },
  "tracks": {
    "nav": "Spor",
    "open_title": "Hvilke sett spiller et spor? Søk i bibliotekets sporlister",
    "title": "Spor",
    "sub": "Hvilke sett spiller dette sporet?",
    "back": "Tilbake til biblioteket",
    "search": "Artist eller tittel, f.eks. Dragonborn",
    "n_tracks": {
      "one": "{n} spor",
      "other": "{n} spor"
    },
    "n_sets": {
      "one": "{n} sett",
      "other": "{n} sett"
    },
    "status": "{tracks} i {sets}",
    "status_last": "Lest inn:",
    "scan": "Les inn sporlister",
    "scan_title": "Les inn sporlistene for alle sett (frakoblet: kapitler, beskrivelser, CUE-filer)",
    "rescan": "Les inn alt på nytt",
    "rescan_title": "Les inn sporlistene for alle sett på nytt",
    "scan_new": "Les inn nye",
    "scan_new_title": "Les bare inn sett som er nye eller endret siden forrige gang",
    "running": "Leser inn sporlister … {done} / {total}",
    "engine_like": "Enkelt søk: denne SQLite har ingen fulltekstindeks",
    "top_title": "Mest spilte spor",
    "top_sub": "i flest sett",
    "top_sets": {
      "one": "{n} sett",
      "other": "{n} sett"
    },
    "top_find": "Vis sett med dette sporet",
    "top_empty": "Ingen spor finnes ennå i mer enn ett sett.",
    "results": {
      "one": "{n} sett med «{q}»",
      "other": "{n} sett med «{q}»"
    },
    "truncated": "de første {n} – avgrens søket",
    "more_hits": {
      "one": "+ {n} treff til",
      "other": "+ {n} treff til"
    },
    "no_results_title": "Ingen sett spiller «{q}»",
    "no_results_text": "Prøv en del av artisten eller tittelen. Bare sett med sporliste (kapitler, beskrivelse, CUE-fil) blir funnet.",
    "empty_title": "Ingen sporlister ennå",
    "empty_text": "HCLoader leser sporlister fra kapitler, beskrivelser og CUE-filer i settene dine – frakoblet, uten å spørre YouTube.",
    "empty_none_title": "Ingen av settene dine har en sporliste",
    "empty_none_text": "Sporlister kommer fra kapitler, beskrivelser med tidsstempler og CUE-filer. Sett uten dem kan ikke søkes i.",
    "library_empty": "Last ned noen sett først – sporlistene deres vises her.",
    "jump": "Spill fra {time}",
    "jump_external": "Åpnet i standardspilleren – hopp til {time} der",
    "no_time": "Ingen tidsstempel i sporlisten",
    "tracklist": "Sporliste",
    "tracklist_title": "Vis hele sporlisten for dette settet",
    "panel_source": "Kilde: {source}",
    "source_chapters": "kapitler",
    "source_description": "beskrivelse",
    "source_id3": "ID3-kapitler",
    "source_cue": "CUE-fil",
    "source_none": "ingen",
    "panel_empty": "Dette settet har ingen sporliste",
    "panel_empty_hint": "Fant verken kapitler, en beskrivelse med sporliste eller en CUE-fil.",
    "close": "Lukk",
    "id_track": "Uutgitt eller ukjent spor (ID)",
    "play_set": "Spill settet fra starten",
    "toast_done": "Sporlister lest inn: {sets}, {tracks}",
    "toast_cancelled": "Innlesing av sporlister avbrutt",
    "source_recognised": "gjenkjent"
  },
  "pl": {
    "title": "Eksporter spilleliste",
    "export": "Eksporter",
    "overwrite": "Overskriv",
    "exists": "Det finnes allerede en spilleliste med dette navnet i mappen. «Overskriv» erstatter den.",
    "nothing": "Ingenting å eksportere – her er ingen nedlastede sett.",
    "missing": "{n} filer mangler – de hoppes over",
    "name": "Filnavn",
    "folder": "Mappe",
    "browse": "Bla gjennom …",
    "paths": "Stier i spillelisten",
    "relative": "Relative",
    "absolute": "Absolutte",
    "relative_help": "Relativt til spillelisten – virker fortsatt hvis du flytter hele musikkmappen. Filer på en annen stasjon skrives med full sti.",
    "absolute_help": "Fulle stier – spillelisten kan ligge hvor som helst, men slutter å virke hvis musikken flyttes.",
    "sync": "Hold oppdatert etter nedlastinger",
    "sync_help": "Skrives automatisk på nytt etter hver nedlasting.",
    "sync_off": "Notert – gjelder når «Oppdater lagrede spillelister etter nedlastinger» er på (Innstillinger › Lagring).",
    "done": "Spilleliste lagret ({sets}): {path}",
    "skipped": "{n} manglende hoppet over",
    "fallback": "{n} på annen stasjon med full sti",
    "synced": "Spillelister oppdatert: {n}",
    "sync_failed": "Spillelister ikke oppdatert: {n} (se loggen)"
  },
  "djs": {
    "nav": "DJ-er",
    "open_title": "DJ-sider: alle artister i biblioteket ditt, med alias og b2b-sett",
    "title": "DJ-er",
    "sub": "Artister i biblioteket ditt",
    "back_library": "Tilbake til biblioteket",
    "back": "Alle DJ-er",
    "add": "Legg til DJ / akt",
    "search": "Søk etter DJ-er eller alias",
    "sort": "Sorter",
    "sort_sets": "Sett",
    "sort_recent": "Nylige",
    "sort_name": "Navn",
    "hidden_chip": "Skjult: {n}",
    "n_festivals": "Festivaler: {n}",
    "n_b2b": "b2b: {n}",
    "aka": "alias {names}",
    "unhide": "Vis i listen igjen",
    "none_title": "Fant ingen DJ",
    "none_text": "Prøv et annet navn eller alias.",
    "empty_title": "Ingen DJ-er ennå",
    "empty_text": "DJ-er gjenkjennes frakoblet fra titlene på de nedlastede settene dine, festivalsjekklister og artistkanaler.",
    "b2b_title": "Spilt sammen (b2b) – settet teller for hver artist",
    "b2b_with": "b2b med {names}",
    "aliases": "Alias",
    "no_aliases": "Ingen alias",
    "split_title": "Skill ut «{alias}» – tell som egen DJ",
    "play_all": "Spill alle",
    "export": "Eksporter M3U",
    "export_title": "Eksporter spilleliste: {name}",
    "watch": "Legg til i overvåking",
    "discover": "Søk i Oppdag",
    "stat_sets": "Sett",
    "stat_hours": "Timer",
    "stat_festivals": "Festivaler",
    "stat_years": "År",
    "stat_b2b": "b2b",
    "other_sets": "Andre sett · {year}",
    "tracks": "Mest spilt i settene",
    "track_sets": "{n}×",
    "tracks_none": "Ingen sporlister for disse settene ennå – Bibliotek › Spor leser dem inn frakoblet.",
    "play_all_external": "«Spill alle» krever den innebygde spilleren (Innstillinger › Avspilling).",
    "watch_exists": "Allerede i overvåkingen: {name}",
    "watch_title": "Overvåk {name}",
    "watch_ok": "Legg til i overvåking",
    "watch_channel": "Nye sett fra {name}s egen kanal havner i innboksen din:",
    "watch_search": "Ingen egen kanal kjent – overvåkingen søker jevnlig på YouTube etter:",
    "watch_note": "Ingenting lastes ned automatisk. Du kan endre eller fjerne kilden i overvåkingen når som helst.",
    "watch_added": "Lagt til i overvåkingen: {name}",
    "split_q_title": "Skill ut alias",
    "split_q": "Telle sett kreditert som «{alias}» som en egen DJ i stedet for {name}?",
    "split_ok": "Skill ut",
    "split_done": "«{alias}» er en egen DJ igjen",
    "edit": "Rediger navn og alias",
    "edit_title": "Rediger {name}",
    "add_title": "Legg til DJ eller akt",
    "f_name": "Navn",
    "f_aliases": "Alias",
    "f_aliases_help": "Andre stavemåter og korte navn (f.eks. «HH»). Sett med et alias teller for denne DJ-en.",
    "f_act_help": "Valgfritt. En duo med «&» i navnet (f.eks. «D-Block & S-te-Fan») telles da som én akt i stedet for b2b.",
    "f_alias_add": "+ alias",
    "f_channel": "Egen kanal (valgfritt)",
    "f_channel_help": "URL til YouTube- eller SoundCloud-kanalen – brukes av «Legg til i overvåking».",
    "saved": "Lagret",
    "merge": "Slå sammen med annen DJ …",
    "merge_title": "Slå sammen {name}",
    "merge_text": "Alle sett og stavemåter av {name} teller da for valgt DJ. Du kan skille den ut igjen senere.",
    "merge_into": "Slå sammen med",
    "merge_ok": "Slå sammen",
    "merge_none": "Det finnes ingen annen DJ å slå sammen med.",
    "merged": "{name} slått sammen",
    "hide": "Ikke en DJ – skjul",
    "hidden_done": "Skjult i DJ-listen",
    "unhidden_done": "Vises i DJ-listen igjen",
    "sub_n": {
      "one": "{n} DJ",
      "other": "{n} DJ-er"
    }
  },
  "stats": {
    "title": "Statistikk",
    "sub": "Biblioteket ditt i tall – offline, fra databasen",
    "range": "Periode",
    "p_all": "Alt",
    "p_12m": "12 måneder",
    "p_30d": "30 dager",
    "p_year": "I år",
    "p_custom": "Egendefinert",
    "from": "Fra",
    "to": "Til",
    "n_sets": {
      "one": "{n} sett",
      "other": "{n} sett"
    },
    "sets_word": {
      "one": "sett",
      "other": "sett"
    },
    "k_sets": "Sett",
    "k_hours": "Spilletid",
    "k_size": "På disken",
    "k_avg": "Gjennomsnittlig sett",
    "of_library": "av {n} i biblioteket",
    "since": "siden {d}",
    "days_nonstop": "{n} døgn nonstop",
    "last_dl": "siste nedlasting {d}",
    "avg_size": "{s} per sett",
    "sizes_missing": {
      "one": "{n} fil ikke målt ennå",
      "other": "{n} filer ikke målt ennå"
    },
    "measuring": "Måler filstørrelser … {done} / {total}",
    "h_months": "Nedlastinger per måned",
    "h_years_dl": "Nedlastinger per år",
    "best_month": "Best: {m} ({n})",
    "h_genres": "Etter sjanger",
    "h_sources": "Kilder",
    "h_festivals": "Toppfestivaler",
    "editions": {
      "one": "{n} utgave",
      "other": "{n} utgaver"
    },
    "festivals_other": "+ {n} sett fra {f} andre festivaler",
    "no_festivals": "Ingen festivalsett i perioden – Innstillinger › Festivaler og serier tildeler dem.",
    "h_djs": "Topp-DJ-er",
    "open_dj": "Åpne DJ-siden til {name}",
    "no_djs": "Ingen DJ-er gjenkjent i perioden.",
    "h_years": "Etter settets år",
    "year_unknown": "{n} uten kjent år",
    "h_tracks": "Mest spilte låter",
    "no_tracks": "Ingen låt finnes ennå i to sett – låtlister kommer fra kapitler og beskrivelser (Bibliotek › Låter).",
    "h_watchlist": "Aktivitet i overvåkingslisten",
    "w_checks": "Kontroller",
    "w_scheduled": "av dem planlagt",
    "w_found": "Funnet",
    "w_inbox": "I innboksen",
    "w_library": "I biblioteket",
    "w_source": "Kilde",
    "w_found_n": "{n} funnet",
    "w_checks_n": "{n} kontroller",
    "w_last": "siste kontroll {t}",
    "w_none_range": "Ingen kilde fant noe i perioden.",
    "w_no_sources": "Ingen kilder i overvåkingslisten ennå.",
    "none": "Ingenting i perioden.",
    "range_empty": "Ingenting ble lastet ned i perioden – velg en lengre.",
    "error": "Statistikk ikke tilgjengelig",
    "empty_title": "Ingen sett ennå",
    "empty_text": "Så snart de første settene er i biblioteket, ser du her hva du samler – sjangre, festivaler, DJ-er, timer.",
    "empty_go": "Oppdag sett"
  },
  "reupload": {
    "tag": "Omopplasting?",
    "tag_title": "Trolig en omopplasting av «{title}» ({p}, {score} % treff) – klikk for å bestemme",
    "linked": "Samme miks",
    "linked_title": "Koblet som samme miks som «{title}» ({p})",
    "chip": "Omopplastinger ({n})",
    "chip_title": "Vis bare sett som er merket som trolig omopplasting",
    "menu_head": "Trolig omopplasting av «{title}» · {score} %",
    "menu_head_linked": "Samme miks som «{title}»",
    "keep": "Behold begge",
    "link": "Koble som samme miks",
    "undo": "Angre beslutning",
    "show_original": "Vis originalen",
    "delete_new": "Slett denne nyere filen",
    "toast_keep": "Begge beholdt – merket er borte",
    "toast_link": "Koblet som samme miks",
    "toast_open": "Beslutningen angret",
    "toast_found": "Trolig omopplasting: «{title}» samsvarer med «{of}» – se biblioteket",
    "dl_notice": "Nylige nedlastinger som trolig er omopplastinger av sett du allerede har ({n}):",
    "review": "Se i biblioteket",
    "adopt": "Originalen mangler – behold denne kopien",
    "toast_adopt": "Denne kopien erstatter nå den manglende originalen",
    "original_missing_head": "Originalfilen mangler – denne kopien er den siste og kan ikke slettes her",
    "original_unknown_head": "Målmappen er ikke tilgjengelig – originalen kan ikke kontrolleres"
  },
  "catchup": {
    "cancel": "Stopp innhentingen i bakgrunnen",
    "tip": "Eldre elementer i biblioteket behandles frakoblet i bakgrunnen. Stoppet fortsetter den ved neste oppstart.",
    "step": {
      "festivals": "Tildeler festivaler",
      "tracklists": "Leser sporlister",
      "analysis": "Analyserer lydstyrke",
      "fingerprints": "Fingeravtrykk",
      "tempo": "Måler BPM og toneart"
    }
  },
  "care": {
    "nav": "Importer og kontroller",
    "open_title": "Importer en eksisterende samling, kontroller og reparer biblioteket",
    "title": "Importer og kontroller",
    "sub": "Frakoblet – filene dine blir der de er",
    "back": "Tilbake til biblioteket",
    "tab_import": "Importer",
    "tab_check": "Kontroller biblioteket",
    "import_h": "Importer en eksisterende samling",
    "import_lead": "HCLoader leser en mappe med mikser du allerede har, kobler dem til biblioteket ditt og husker dem, så de aldri lastes ned igjen.",
    "folder": "Mappe",
    "folder_ph": "f.eks. D:\\Musikk\\Gamle mikser",
    "opt_fp": "Sammenlign filer uten id via lyden",
    "opt_fp_help": "Finner samme sett under et annet navn. Tregere: noen sekunder per fil.",
    "opt_fp_off": "Krever ffmpeg – ikke tilgjengelig, filene sammenlignes bare via tagger og navn.",
    "opt_move": "Flytt filene til musikkmappen",
    "opt_move_help": "Av: filene blir der de er og kobles bare. På: flyttes og får nytt navn som nedlastinger.",
    "scan": "Les mappen",
    "safe_note": "Ingenting går over nettverket. Filene endres ikke.",
    "resume_text": "Lesingen av {path} ble satt på pause etter {n} av {total} filer.",
    "resume": "Fortsett",
    "discard": "Forkast",
    "pause": "Pause",
    "listing": "Ser etter lydfiler …",
    "scanning": "Leser {done} av {total} filer …",
    "scan_hint": "Du kan ta pause når som helst – lesingen fortsetter der den stoppet.",
    "paused": "Lesingen er satt på pause – fortsetter neste gang",
    "last": "Siste import {when}: {added} lagt til, {relinked} koblet på nytt",
    "preview_h": "Forhåndsvisning",
    "filter": "Vis",
    "search": "Filtrer filer …",
    "select_all": "Velg alle viste",
    "select_none": "Velg ingen",
    "truncated": "Viser de første {n} av {total} filer.",
    "col_include": "Legg til",
    "col_file": "Fil",
    "col_cat": "Resultat",
    "col_why": "Hvorfor",
    "col_dur": "Lengde",
    "col_size": "Størrelse",
    "include": "Legg til {name}",
    "cat": {
      "all": "Alle",
      "new": "Ny",
      "match": "Samsvarer med biblioteket",
      "duplicate": "Duplikat",
      "unknown": "Ukjent"
    },
    "conf": {
      "strong": "sikker",
      "medium": "sannsynlig"
    },
    "via": {
      "tag": "Funnet via id i taggene",
      "filename": "Funnet via id i filnavnet",
      "url": "Funnet via lenken i kommentaren",
      "title": "Funnet via tittel, artist og lengde",
      "fingerprint": "Funnet via lydfingeravtrykket",
      "none": "Ingen treff",
      "local": "Lokal fil (ingen plattform)",
      "filename_weak": "Bare en mulig id i filnavnet (ikke bekreftet)"
    },
    "reason": {
      "new": "Ikke i biblioteket ennå – legges til",
      "in_queue": "Venter i nedlastingskøen – legges til i stedet",
      "was_removed": "Du fjernet dette settet tidligere – legge til igjen?",
      "downloading": "Lastes ned akkurat nå",
      "same_file": "Allerede i biblioteket: {title}",
      "in_library": "Allerede i biblioteket med filen sin: {title}",
      "file_missing": "Biblioteksfilen mangler – koble denne: {title}",
      "same_id_in_folder": "Samme sett som {path}",
      "same_audio_in_folder": "Samme lyd som {path}",
      "no_id": "Ingen id, ingen treff – kan ikke legges til",
      "unreadable": "Ikke en lesbar lydfil",
      "local": "Ingen plattform-id – legges til som lokal fil",
      "local_match": "Samme lyd som den lokale filen {title} – legges til og kobles til den",
      "weak_id": "Navnet ser ut som en YouTube-id, men ingenting bekrefter det – huk av for å legge til likevel (ingen arkivlinje)"
    },
    "empty_h": "Ingenting her",
    "empty_filter": "Ingen fil passer til filteret.",
    "empty_text": "Ingen lydfiler ble funnet i denne mappen.",
    "chosen": {
      "one": "{n} fil valgt",
      "other": "{n} filer valgt"
    },
    "commit": {
      "one": "Legg til {n} fil",
      "other": "Legg til {n} filer"
    },
    "commit_title": "Legg til i biblioteket",
    "commit_text": {
      "one": "{n} fil legges til i biblioteket og nedlastingsarkivet. Filen endres ikke.",
      "other": "{n} filer legges til i biblioteket og nedlastingsarkivet. Filene endres ikke."
    },
    "commit_text_move": {
      "one": "{n} fil legges til i biblioteket og flyttes til musikkmappen.",
      "other": "{n} filer legges til i biblioteket og flyttes til musikkmappen."
    },
    "committing": "Legger til {done} av {total} …",
    "committed": {
      "one": "{n} sett er nå i biblioteket ({failed} mislyktes)",
      "other": "{n} sett er nå i biblioteket ({failed} mislyktes)"
    },
    "more": "Vis {n} til",
    "check_h": "Kontroller biblioteket",
    "check_lead": "Ser etter manglende filer, filer i musikkmappen som ikke er i biblioteket, ødelagte tagger og hull i nedlastingsarkivet.",
    "opt_tags": "Kontroller også taggene (leser hver fil)",
    "check": "Kontroller biblioteket",
    "check_again": "Kontroller igjen",
    "check_safe": "Frakoblet. Ingen fil slettes noensinne.",
    "checked": "Kontrollert {when}",
    "check_files": "Går gjennom musikkmappen …",
    "check_progress": "Kontrollerer {done} av {total} oppføringer …",
    "repairing": "Reparerer {done} av {total} …",
    "found": {
      "one": "{n} ting å se på",
      "other": "{n} ting å se på"
    },
    "all_good": "Alt er i orden.",
    "root_down": "Musikkmappen {path} er ikke tilgjengelig – filene der ble ikke kontrollert.",
    "fix_safe": {
      "one": "Fiks {n} trygg",
      "other": "Fiks alle {n} trygge"
    },
    "fix_safe_title": "Fiks de trygge",
    "fix_safe_text": {
      "one": "{n} reparasjon kjøres: koble en funnet fil, tagge på nytt eller legge til en arkivlinje. Ingenting slettes.",
      "other": "{n} reparasjoner kjøres: koble funne filer, tagge på nytt og legge til arkivlinjer. Ingenting slettes."
    },
    "repaired": {
      "one": "{n} problem fikset ({failed} mislyktes)",
      "other": "{n} problemer fikset ({failed} mislyktes)"
    },
    "import_all": {
      "one": "Importer {n} fil …",
      "other": "Importer {n} filer …"
    },
    "capped": "Viser {n} av {total}.",
    "found_at": "Funnet i {path}",
    "archive_status": "I arkivet, men oppføringen er «{status}» – den ville blitt hoppet over som allerede nedlastet",
    "archive_no_row": "I arkivet, men ikke i databasen",
    "kind": {
      "missing": "Manglende filer",
      "orphans": "Filer utenfor biblioteket",
      "tags": "Taggproblemer",
      "archive_only": "Arkivlinjer uten oppføring",
      "archive_missing": "Oppføringer uten arkivlinje"
    },
    "kind_help": {
      "missing": "Oppføringen peker på en fil som er borte",
      "orphans": "Lyd i musikkmappen som ingen oppføring kjenner",
      "tags": "Tagger uleselige eller uten tittel/id",
      "archive_only": "Disse ville aldri blitt lastet ned",
      "archive_missing": "Disse kan lastes ned igjen"
    },
    "problem": {
      "unreadable": "uleselig",
      "no_tags": "ingen tagger",
      "no_title": "ingen tittel",
      "no_id": "id-tagg mangler",
      "wrong_id": "annen id i taggene"
    },
    "act": {
      "relink": "Koble funnet fil",
      "forget": "Fjern oppføringen",
      "retag": "Tagg på nytt",
      "archive_add": "Legg til arkivlinje",
      "archive_remove": "Fjern arkivlinje",
      "import": "Importer …"
    },
    "confirm": {
      "forget_title": "Fjerne oppføringen?",
      "forget": "Oppføringen forlater biblioteket (ingen fil slettes). Den blir i arkivet og lastes derfor ikke ned igjen.",
      "archive_remove_title": "Fjerne arkivlinjen?",
      "archive_remove": "Uten linjen kan settet lastes ned igjen.",
      "retag_title": "Tagge en fil fra et annet sted på nytt?",
      "retag_intro": "«{title}» har ingen HCLoader-id-tagg og kommer trolig ikke fra HCLoader. Ny tagging endrer filen:",
      "retag_tags": "Tittel, artist, albumartist, album, sjanger, dato, lenke og id overskrives med verdiene fra biblioteket",
      "retag_cover": "Innebygd omslag, kapittelmerker og .cue-filen erstattes",
      "retag_move": "Filen får nytt navn og flyttes dit mappemalen din angir",
      "retag_keep": "Andre tagger (BPM, toneart, vurdering, ReplayGain, sangtekst) blir værende. Ingenting slettes.",
      "retag_ok": "Tagg denne filen på nytt"
    },
    "foreign": "ikke fra HCLoader – tagg på nytt én og én",
    "fix_safe_rename": "Bare filer med HCLoader-id-tagg tagges på nytt; de kan få nytt navn eller flyttes etter mappemalen din."
  },
  "smart": {
    "title": "Smarte spillelister",
    "sub": "Regler i stedet for lister – de oppdaterer seg selv",
    "sub_n": {
      "one": "{n} smart spilleliste",
      "other": "{n} smarte spillelister"
    },
    "new": "Ny smart spilleliste",
    "nav": "Spillelister",
    "open_title": "Smarte spillelister og synk til telefon eller USB-stasjon",
    "empty_title": "Ingen smarte spillelister ennå",
    "empty_text": "Kombiner sjanger, BPM, toneart, DJ, festival eller avspilt-status – listen holder seg selv oppdatert.",
    "no_rules": "Alle mikser",
    "no_rules_help": "Uten regler inneholder listen hele biblioteket.",
    "or": "eller",
    "max_n": "maks. {n}",
    "sort": {
      "newest": "Nyeste først",
      "oldest": "Eldste først",
      "title": "Tittel",
      "bpm": "BPM stigende",
      "bpm_desc": "BPM synkende",
      "duration": "Lengste først",
      "played": "Nylig avspilt",
      "upload": "Opplastingsdato"
    },
    "field": {
      "genre": "Sjanger",
      "series": "Festival/serie",
      "dj": "DJ",
      "year": "År",
      "uploaded": "Lastet opp",
      "duration": "Lengde",
      "bpm": "BPM",
      "key": "Toneart",
      "platform": "Plattform",
      "played": "Avspilt",
      "added": "Lagt til",
      "title": "Tittel"
    },
    "op": {
      "in": "er",
      "not_in": "er ikke",
      "between": "mellom",
      "within": "de siste",
      "not_within": "ikke de siste",
      "is": "ja",
      "is_not": "nei",
      "contains": "inneholder",
      "not_contains": "inneholder ikke",
      "compatible": "passer harmonisk med"
    },
    "days": {
      "one": "{n} dag",
      "other": "{n} dager"
    },
    "days_label": "Antall dager",
    "days_unit": "dager",
    "from": "fra",
    "to": "til",
    "dj_hint": "DJ-navn, skilt med komma",
    "field_label": "Felt",
    "op_label": "Betingelse",
    "remove_rule": "Fjern regel",
    "name": "Navn",
    "match": "Mikser må oppfylle",
    "match_all": "alle regler",
    "match_any": "én regel",
    "add_rule": "Legg til regel",
    "sort_label": "Rekkefølge",
    "max": "Grense",
    "max_none": "ingen grense",
    "edit_title": "Rediger «{name}»",
    "new_title": "Ny smart spilleliste",
    "saved": "«{name}» lagret",
    "delete": "Slett smart spilleliste",
    "delete_title": "Slette smart spilleliste?",
    "delete_text": "«{name}» fjernes. Selve miksene blir i biblioteket.",
    "deleted": "«{name}» slettet",
    "export_title": "Eksporter «{name}» som M3U"
  },
  "sync": {
    "title": "Synk til telefon eller USB-stasjon",
    "button": "Synk",
    "button_long": "Synk til enhet",
    "from_library_title": "Kopier gjeldende visning (eller spillelister) til en telefon eller USB-stasjon",
    "src_view": "Gjeldende bibliotekvisning",
    "n_files": {
      "one": "{n} fil",
      "other": "{n} filer"
    },
    "group_preset": "Fra biblioteket",
    "group_smart": "Smarte spillelister",
    "group_saved": "Spillelister",
    "group_genre": "Sjangre",
    "target": "Målmappe eller stasjon",
    "target_hint": "f.eks. E:\\Musikk",
    "sources": "Hva skal kopieres",
    "limit": "Størrelsesgrense",
    "limit_none": "ingen grense",
    "strategy": "Hvis alt ikke får plass, foretrekk",
    "strategy_newest": "Nyeste",
    "strategy_newest_title": "Sist nedlastede mikser først",
    "strategy_random": "Tilfeldig",
    "strategy_random_title": "Et tilfeldig utvalg som holder seg likt så lenge kildene ikke endres",
    "strategy_played": "Nylig avspilt",
    "strategy_played_title": "Sist avspilte mikser først (HCLoader har ingen vurderinger)",
    "remove": "Fjern fravalgte filer",
    "remove_help": "Bare filer HCLoader selv har kopiert dit (liste på målet). Dine andre filer forblir urørt. Spør først.",
    "m3u": "Skriv M3U-spilleliste",
    "m3u_help": "En spilleliste med relative stier ved siden av filene på målet.",
    "will_copy": "Skal kopieres",
    "already": "Finnes allerede",
    "will_delete": "Skal fjernes",
    "left_out": "Utelatt (grense)",
    "free": "{size} ledig",
    "limit_is": "grense {size}",
    "too_large": "{n} filer er større enn 4 GB og får ikke plass på FAT32.",
    "kept": "{n} filer som er endret på målet beholdes.",
    "need_target": "Velg en målmappe eller stasjon.",
    "need_source": "Velg minst én spilleliste eller sjanger.",
    "close": "Lukk",
    "start": "Synk",
    "start_delete": "Synk og fjern {n}",
    "confirm_delete": "{n} filer ({size}) som HCLoader kopierte tidligere fjernes fra målet. Klikk igjen for å bekrefte.",
    "nothing": "Alt er allerede oppdatert.",
    "running": "{done} / {total} kopiert · {size} av {all}",
    "stop": "Avbryt",
    "done_errors": "Synk ferdig med {failed} feil – se loggen.",
    "toast_done": "Synk ferdig: {copied} kopiert, {skipped} fantes allerede, {deleted} fjernet",
    "toast_cancelled": "Synk avbrutt: {copied} kopiert, {skipped} fantes allerede, {deleted} fjernet",
    "space_note": "Plass som frigjøres ved fjerning telles ikke – synk igjen etterpå for å fylle den.",
    "checking": "Kontrollerer målet …"
  },
  "dj": {
    "title": "Eksport for DJ-programvare",
    "button": "DJ-eksport",
    "button_title": "Eksporter for rekordbox eller Serato, som M3U8 eller CSV",
    "library": "Hele biblioteket",
    "format": "Format",
    "fmt_rekordbox": "rekordbox",
    "fmt_serato": "Serato",
    "fmt_m3u8": "M3U8",
    "fmt_csv": "CSV",
    "fmt_rekordbox_help": "Én XML-fil med alle spor og spillelister, BPM, toneart og cue-punkter fra sporlister. Du importerer den i rekordbox – rekordbox-biblioteket ditt forblir urørt.",
    "fmt_serato_help": "Én crate per spilleliste under «HCLoader». Velg mappen Subcrates i _Serato_ – selve Serato-databasen endres aldri.",
    "fmt_m3u8_help": "Én spillelistefil per kilde – fungerer med nesten alle spillere og DJ-programmer.",
    "fmt_csv_help": "Én tabell med alle spor, BPM, toneart og stier – for regneark.",
    "sources": "Hva skal eksporteres",
    "group_preset": "Gjeldende utvalg",
    "group_library": "Bibliotek",
    "group_smart": "Smarte spillelister",
    "group_saved": "Lagrede spillelister",
    "group_genre": "Sjangre",
    "group_festival": "Festivaler og serier",
    "folder": "Mappe",
    "file_name": "Filnavn",
    "name_ph": "Standardnavn",
    "memory_cues": "Memory cues fra sporlister",
    "memory_cues_help": "Hver sporstart med tid blir en memory cue.",
    "hot_cues": "De åtte første også som hot cues A–H",
    "beat_grid": "Beatgrid fra BPM",
    "beat_grid_help": "Starter på 0:00 – bare nyttig for sett med jevnt tempo. Av: rekordbox analyserer rutenettet selv.",
    "delimiter": "Skilletegn",
    "delim_comma": "Komma",
    "delim_semicolon": "Semikolon (Excel)",
    "serato_note": "Serato holder crates per stasjon: sett på en annen stasjon enn denne mappen utelates. Start Serato på nytt for å se nye crates.",
    "need_source": "Velg minst én kilde.",
    "checking": "Kontrollerer …",
    "sum_tracks": {
      "one": "{n} spor",
      "other": "{n} spor"
    },
    "sum_playlists": {
      "one": "{n} spilleliste",
      "other": "{n} spillelister"
    },
    "sum_cues": "med cue-punkter: {n}",
    "sum_bpm": "med BPM: {n}",
    "sum_key": "med toneart: {n}",
    "missing": "fil mangler: {n}",
    "unsupported": "format støttes ikke: {n}",
    "other_drive": "på annen stasjon, utelatt: {n}",
    "files": "Filer: {n}",
    "exists": {
      "one": "{n} fil finnes allerede og erstattes:",
      "other": "{n} filer finnes allerede og erstattes:"
    },
    "export": "Eksporter",
    "overwrite": "Erstatt",
    "close": "Lukk",
    "done": "{tracks} i {playlists} eksportert til {folder}.",
    "howto_rekordbox": "I rekordbox: Innstillinger › Visning › Oppsett › slå på «rekordbox xml», deretter Innstillinger › Avansert › Database › rekordbox xml › velg denne filen. Spillelistene vises under «rekordbox xml».",
    "howto_serato": "Start Serato DJ på nytt – crates vises under «HCLoader».",
    "howto_m3u8": "Åpne filene i spilleren eller DJ-programmet ditt, eller dra dem inn.",
    "howto_csv": "Åpne filen i et regnearkprogram.",
    "not_serato": "Dette er ikke Seratos Subcrates-mappe: Serato ser disse cratene først når de er kopiert til _Serato_\\Subcrates."
  },
  "cp": {
    "title": "Kommandopalett",
    "placeholder": "Søk i visninger, innstillinger, handlinger, mikser …",
    "results": "Resultater",
    "help": "↑↓ velg · Enter kjør · Esc lukk",
    "none": "Ingenting funnet.",
    "count": {
      "one": "{n} treff",
      "other": "{n} treff"
    },
    "g": {
      "recent": "Nylig",
      "action": "Handlinger",
      "view": "Visninger",
      "setting": "Innstillinger",
      "playlist": "Spillelister",
      "dj": "DJ-er",
      "festival": "Festivaler",
      "mix": "Mikser",
      "smart": "Smart spilleliste"
    },
    "a": {
      "queue_start": "Start nedlastingskøen",
      "queue_pause": "Sett nedlastingskøen på pause",
      "watchlist": "Kontroller overvåkingen nå",
      "loudness": "Analyser lydstyrke og bølgeform",
      "tempo": "Analyser BPM og toneart",
      "fingerprint": "Finn re-opplastinger (fingeravtrykk)",
      "tracklists": "Les inn sporlister",
      "festivals": "Tildel festivaler",
      "dj_export": "Eksport for DJ-programvare",
      "sync": "Synkroniser til telefon eller USB-stasjon",
      "import": "Importer eksisterende samling",
      "check": "Kontroller biblioteket",
      "backup": "Sikkerhetskopier databasen",
      "update": "Se etter appoppdatering",
      "setup": "Åpne oppsettsveiviseren",
      "shortcuts": "Hurtigtaster"
    },
    "k": {
      "queue": "nedlastinger kø start gjenoppta pause",
      "watchlist": "overvåking kilder kontroller nye sett",
      "analysis": "analyse gjennomgang bibliotek skann",
      "dj_export": "rekordbox serato crate xml m3u csv dj eksport",
      "sync": "synkroniser telefon usb pinne kopier enhet",
      "import": "import samling mappe vedlikehold",
      "backup": "sikkerhetskopi database",
      "update": "oppdatering versjon",
      "setup": "oppsett veiviser første start velkommen",
      "shortcuts": "taster tastatur hurtigtaster hjelp"
    },
    "started": "Startet: {what}",
    "already_running": "Kjører allerede: {what}",
    "queue_started": "Nedlastingskøen startet",
    "queue_paused": "Nedlastingskøen satt på pause",
    "backup_done": "Sikkerhetskopi lagret: {path}",
    "dj_export_hint": "DJ-eksport",
    "sc": {
      "palette": "Åpne kommandopaletten (også i tekstfelt)",
      "views": "Bytt visning (Utforsk … Innstillinger)",
      "save": "Lagre innstillinger",
      "search": "Gå til søkefeltet (Utforsk)",
      "space": "Mellomrom",
      "play": "Spill av eller pause i minispilleren",
      "seek": "Hopp 10 s tilbake eller frem",
      "close": "Lukk dialoger og menyer"
    }
  },
  "setup": {
    "title": "Oppsettsveiviser",
    "step_of": "Trinn {n} av {total}",
    "step_language": "Språk",
    "step_tools": "Verktøy",
    "step_folder": "Musikkmappe",
    "step_pace": "YouTube-tempo",
    "step_interests": "Interesser",
    "step_watchlist": "Forslag til overvåking",
    "step_analysis": "Analyse",
    "welcome": "Velkommen til HCLoader! Noen få spørsmål, så er du klar. Du kan hoppe over når som helst og endre alt senere i Innstillinger.",
    "language_note": "Veiviseren bytter med en gang, resten av appen når du er ferdig.",
    "tools_lead": "HCLoader trenger to hjelpeprogrammer. Ingenting lastes ned her.",
    "deno_what": "Løser YouTubes JavaScript-utfordringer – trengs for YouTube-nedlastinger.",
    "ffmpeg_what": "Konverterer til MP3 og måler lydstyrke, BPM og toneart.",
    "tool_ok": "funnet",
    "tool_missing": "mangler",
    "tools_ok": "Alt klart.",
    "fix_portable": "Last ned den portable ZIP-filen på nytt og pakk den ut over denne mappen – den inneholder begge programmene.",
    "fix_installed": "Kjør HCLoader-installasjonen på nytt (reparer) – den installerer begge programmene.",
    "fix_venv": "Kjør scripts\\fetch_binaries.ps1 i PowerShell og kontroller på nytt.",
    "recheck": "Kontroller på nytt",
    "folder_lead": "Hvor skal miksene dine lagres? HCLoader sorterer dem der i mapper etter sjanger og artist.",
    "import": "Jeg har allerede mikser på denne datamaskinen",
    "import_help": "Etter veiviseren åpnes importen: den leser mappen din én gang, frakoblet, og endrer ingenting uten å spørre.",
    "pace_lead": "HCLoader skåner YouTube: én forespørsel om gangen, pauser, daglige grenser og en lang pause etter en sperre. Du kan tillate litt mer:",
    "pace_note": "«Uten hensyn» finnes bare i Innstillinger › Struping – YouTube kan sperre IP-adressen din.",
    "interests_lead": "Hva hører du på? Dette velger bare forslagene til overvåking.",
    "genres": "Sjangre",
    "festivals": "Festivaler",
    "watchlist_lead": "Kildene i overvåkingen kontrolleres for nye sett. Ingenting søkes nå – første kontroll kjører senere i det skånsomme tempoet.",
    "watchlist_title": "Forslag",
    "watchlist_none": "Ingen forslag – velg sjangre eller festivaler i forrige trinn, eller legg til kilder senere i Overvåking.",
    "watchlist_note": "Nye sett havner i Innboksen; ingenting lastes ned automatisk.",
    "analysis_lead": "Etter hver nedlasting kan HCLoader analysere filen frakoblet (lav prioritet, én fil om gangen):",
    "an_loudness": "Lydstyrke og bølgeform",
    "an_loudness_help": "Jevn lydstyrke i spilleren og en bølgeform som tidslinje.",
    "an_tempo": "BPM og toneart",
    "an_tempo_help": "For filtre, smarte spillelister og DJ-eksporten.",
    "an_fingerprint": "Lydfingeravtrykk",
    "an_fingerprint_help": "Gjenkjenner re-opplastinger av sett du allerede har.",
    "analysis_note": "Du kan kjøre gjennomgangene for hele biblioteket senere i Innstillinger.",
    "back": "Tilbake",
    "next": "Neste",
    "finish": "Fullfør",
    "skip": "Hopp over veiviseren",
    "skipped": "Veiviseren ble hoppet over – du finner den alltid under Innstillinger › Generelt.",
    "done": "Alt klart – ha det gøy!",
    "done_sources": {
      "one": "Alt klart – {n} kilde lagt til i overvåkingen.",
      "other": "Alt klart – {n} kilder lagt til i overvåkingen."
    },
    "hint_title": "Nytt: oppsettsveiviser",
    "hint_text": "Kontroller verktøy, mappe, YouTube-tempo og analyse i noen få trinn.",
    "hint_open": "Åpne",
    "hint_later": "Ikke nå"
  },
  "rc": {
    "title": "Gjenkjenn låter",
    "open": "Gjenkjenn låter",
    "open_title": "Finn låtene som spilles i denne miksen – offline mot dine egne låter, eventuelt med en gjenkjenningstjeneste",
    "eta_s": "~{n} s",
    "eta_min": "~{n} min",
    "step_index": "Oppdaterer indeksen over låtene dine … {done} / {total}",
    "step_scan": "Søker gjennom miksen … {done} / {total}",
    "step_service": "Spør gjenkjenningstjenesten … {done} / {total}",
    "queued": "Venter – en annen analyse kjører",
    "starting": "Starter …",
    "left": "{time} igjen",
    "pause": "Pause",
    "service_btn": "Tjeneste for hull ({n} igjen)",
    "service_title": "Send korte utdrag av hullene til gjenkjenningstjenesten – maks {n} til for denne miksen",
    "none": "Ikke gjennomsøkt ennå. {n} egne låter i indeksen – tar omtrent {time}.",
    "none_empty": "Ikke gjennomsøkt ennå. Indeksen over dine egne låter er tom – den bygges først.",
    "run": "Gjenkjenn",
    "with_service": "Med tjeneste",
    "with_service_title": "Offline-søk, deretter gjenkjenningstjenesten for hullene – omtrent {time}",
    "paused": "Pauset ved {done} av {total} – fortsetter der den stoppet.",
    "resume": "Fortsett",
    "done": "{n} forslag · {open} åpne",
    "done_none": "Gjennomsøkt – ingen låt gjenkjent.",
    "written": "skrevet",
    "rerun": "Søk på nytt",
    "rerun_title": "Søk gjennom hele miksen på nytt – endringene og valgene dine beholdes",
    "conf_tracklist": "Fra den eksisterende låtlisten – ingen lydtreff",
    "conf_title": "Sikkerhet {n} %",
    "artist": "Artist",
    "artist_at": "Artist ({time})",
    "title_ph": "Tittel",
    "title_at": "Tittel ({time})",
    "src_own": "egen låt",
    "src_service": "tjeneste",
    "src_tracklist": "låtliste",
    "src_manual": "for hånd",
    "in_tracklist": "Også i den eksisterende låtlisten",
    "edited": "Endret av deg",
    "accept_at": "Godta {time}",
    "reject_at": "Avvis {time}",
    "gap": "{time} – ikke gjenkjent",
    "add": "Legg til låt",
    "add_at": "Legg til en låt ved {time}",
    "empty_title": "Ingen forslag ennå",
    "empty_text": "Start søket – du kan lukke dialogen i mellomtiden, jobben kjører i bakgrunnen.",
    "nothing_title": "Ingenting gjenkjent",
    "nothing_text": "Ingen av dine egne låter ble funnet i denne miksen. Legg til låter for hånd eller spør gjenkjenningstjenesten om hullene.",
    "existing": "Eksisterende låtliste: {n} låter ({source})",
    "write_all": "Godta alle og skriv ({n})",
    "write": "Skriv låtliste ({n})",
    "write_title": "Skriver bare de godtatte låtene som CUE-fil, ID3-kapitler (MP3) og som låtliste for denne miksen",
    "discard": "Forkast forslag",
    "discard_q": "Forkaste alle forslag?",
    "discard_text": "Forslagene, endringene dine og søkestatusen for denne miksen glemmes. En CUE-fil og kapitler som HCLoader skrev, erstattes med de tidligere.",
    "start": "Start (m:ss)",
    "end": "Slutt (m:ss)",
    "bad_time": "Skriv tider som m:ss eller h:mm:ss, slutten etter starten.",
    "written_toast": "Låtliste skrevet ({n} låter).",
    "paused_toast": "Pauset – fortsetter der den stoppet.",
    "write_all_title": "Godta også alle åpne forslag og skriv alt – gå gjennom dem først",
    "replace_q": "Erstatte den eksisterende låtlisten?",
    "replace_text": "Skriving erstatter data som HCLoader ikke skrev selv:",
    "replace_cue": "CUE-filen ved siden av miksen",
    "replace_chapters": "{n} ID3-kapitler i MP3-filen",
    "replace_tracklist": "låtlisten med {n} låter ({source})",
    "replace_undo": "En kopi beholdes: «Forkast forslag» setter alt tilbake.",
    "replace_ok": "Erstatt",
    "restored_toast": "Den forrige CUE-filen og kapitlene er tilbake.",
    "running_title": "Søker …",
    "running_text": "Forslagene vises her når søket er ferdig. Du kan lukke dialogen i mellomtiden.",
    "index_first": "Først legges {n} nye låter til i indeksen (~{time})."
  }
});
