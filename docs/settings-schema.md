# Settings-Schema (Vertrag Backend ↔ UI)

Verbindliche Struktur von `config.yaml` / `app/core/config.py` (pydantic v2) und der Einstellungs-Tabs in der GUI.
Schlüssel = Englisch, snake_case. UI-Labels kommen aus `ui/js/locales/<code>.js` (Engine `ui/js/i18n.js`,
Leitfaden `docs/TRANSLATING.md`); Validierungsmeldungen aus `app/locales/<code>.json` in der aktiven Sprache. Änderungen an diesem Schema nur durch den Orchestrator.

| Abschnitt (Tab) | Schlüssel | Typ | Default | Grenzen / Werte |
|---|---|---|---|---|
| `general` (Allgemein) | `language` | str | `en` | auto, en, de, zh-CN, hi, es, fr, bn, pt, ru, id, nl, nl-BE, sv, nb, fi, lt, lv, et, de-x-frk (v0.2.0). `auto` = Windows-Anzeigesprache, nicht unterstützt → `en`; `auto` wählt nie `de-x-frk` (Fränggisch, Spass-Dialekt; fehlende Texte → `de` → `en`). `nl-BE` (Vlaams) enthält nur abweichende Texte (Rest → `nl` → `en`); `auto` wählt es bei belgisch-niederländischer Systemsprache, übrige `nl-*` → `nl`. Fehlt der Schlüssel (Konfiguration vor v0.2.0) → `en` |
| | `start_view` | str | `discover` | discover, inbox, watchlist, downloads, library, stats (v0.9.0), log |
| | `log_level` | str | `INFO` | DEBUG, INFO, WARNING, ERROR |
| | `confirm_delete` | bool | true | |
| `search` (Filter & Keywords) | `results_count` | int | 30 | 1–100 |
| | `append_year` | bool | true | Bei Jahr-Filter Jahreszahl an Suchbegriff anhängen |
| `filters` (Filter & Keywords) | `min_duration` | int (s) | 600 | ≥ 0 |
| | `max_duration` | int (s) | 0 | ≥ 0, 0 = unbegrenzt, sonst ≥ min_duration |
| | `upload_period` | str | `all` | all, 7d, 30d, 1y, year, custom |
| | `upload_year` | int | 0 | 0 = nicht gesetzt, sonst 2005–aktuelles Jahr; Pflicht bei `year` |
| | `upload_from` | str | `""` | `YYYY-MM-DD` oder leer (für `custom`) |
| | `upload_to` | str | `""` | `YYYY-MM-DD` oder leer, ≥ upload_from |
| | `include_keywords` | list[str] | SPEC §4 | |
| | `exclude_keywords` | list[str] | SPEC §4 | |
| | `match_description` | bool | false | |
| | `hide_done_ignored` | bool | true | |
| | `apply_channel_blacklist` | bool | true | |
| | `hide_cross_platform_duplicates` | bool | false | Phase 7a: Treffer ausblenden, die vermutlich schon von der anderen Plattform geladen/eingereiht sind (Dauer ±5 s, Titel-Jaccard ≥ 0.8) |
| `genres` (Genres) | `items` | list[{`name`, `color` (#rrggbb), `keywords` list[str], `priority` int}] | SPEC §8 | Namen eindeutig, "Unsortiert" immer vorhanden |
| `download` (Download & Qualität) | `audio_format` | str | `mp3` | mp3, original |
| | `mp3_quality` | str | `320` | 320, v0 |
| | `embed_cover` | bool | true | |
| | `write_cover_jpg` | bool | false | |
| | `write_cue` | bool | true | |
| | `write_id3_chapters` | bool | true | |
| | `keep_original_soundcloud` | bool | true | Phase 7a: SoundCloud-Audio unverändert behalten (AAC 160 → `.m4a`, MP3 128 → `.mp3`); `false` = wie `audio_format` |
| | `keep_original_mixcloud` | bool | true | v0.10.0: Mixcloud-Audio unverändert behalten (AAC, meist 64–128 kbps → `.m4a`); `false` = wie `audio_format` |
| | `keep_original_hearthis` | bool | true | v0.10.0: hearthis.at-Stream unverändert behalten (MP3); `false` = wie `audio_format` |
| `storage` (Ablage & Tags) | `target_dir` | str | `%USERPROFILE%\Music\HCLoader` | relativ (z.B. `.\Music`) = relativ zum App-Ordner, nur Portable-Version (Phase 6) |
| | `path_template` | str | `{genre}/{artist}/{year}/{date} - {title} [{id}]` | Platzhalter: genre, artist, channel, year, date, title, id, platform («YouTube»/«SoundCloud», Phase 7a; «Mixcloud»/«hearthis.at», v0.10.0), festival, event_year, stage (v0.3.0; leer → Reste wie « - »/«()» entfernt, leere Ordnerebene entfällt). `{id}` bei SoundCloud = `sc-<id>`, Mixcloud `mc-<nutzer>_<slug>`, hearthis.at `ht-<id>`. Standard bleibt unverändert |
| | `max_title_length` | int | 120 | 20–200 |
| | `max_path_length` | int | 240 | 100–259 |
| | `artist_from_title` | bool | false | |
| | `album_from_edition` | bool | true | v0.3.0: Album-Tag = Ausgabe («Defqon.1 2024»), wenn ein Festival/eine Serie zugeordnet ist; aus = Album wie bisher = Titel |
| | `title_cleanup_patterns` | list[str] (Regex) | `\(Official[^)]*\)`, `\[HQ\]`, `\[HD\]`, `\(HQ\)`, `\(HD\)`, `\[Official[^\]]*\]` | gültige Regex |
| `throttle` (Schonung) | `sleep_requests` | float (s) | 3 | 0–60 |
| | `sleep_interval` | int (s) | 30 | 0–3600 |
| | `max_sleep_interval` | int (s) | 120 | ≥ sleep_interval |
| | `limit_rate_mb` | float (MB/s) | 3.0 | 0 = unbegrenzt |
| | `max_downloads_per_run` | int | 10 | 1–100 |
| | `max_downloads_per_day` | int | 25 | 1–500 |
| | `max_searches_per_hour` | int | 20 | 1–200 |
| | `backoff_initial_hours` | float | 6 | 0.5–168 |
| | `backoff_max_hours` | float | 48 | ≥ initial |
| | `pace` | str | `gentle` | gentle, more, unlimited (v0.12.0 YouTube-Tempo, nur YouTube; wirksame Werte über `Settings.throttle_for("youtube")`, gespeicherte Zahlen bleiben) |
| | `resolve_missing_per_search` | int 0–30 | 10 | YouTube-Treffer ohne Dauer nach der Suche einzeln im Hintergrund nachladen (eigenes Kontingent `max_details_per_hour`): bei `gentle` höchstens so viele pro Suche, bei `more`/`unlimited` alle; 0 = aus. Nicht per `installer-defaults.json` setzbar |
| | `max_details_per_hour` | int 0–200 | 30 | Eigenes Stundenkontingent dieser Detail-Abfragen (zählt nicht als Suche; Zähler im DB-State wie die Suchen). 0 = keine automatischen Abfragen; `more`: mind. 120, `unlimited`: ohne Grenze (0 bleibt aus). Nicht per `installer-defaults.json` setzbar |
| `network` (Netzwerk & PO-Token) | `po_token_mode` | str | `script` | off, script, http |
| | `po_token_port` | int | 4416 | 1024–65535 |
| | `po_token_ttl_hours` | float | 6 | 0.5–48 |
| | `cookies_from_browser` | str | `""` | "", edge, chrome, firefox, brave (Notlösung, Warnung) |
| | `proxy` | str | `""` | |
| `soundcloud` (SoundCloud, Phase 7a) | `enabled` | bool | true | aus = keine SoundCloud-Suche, -Quelle, -Download |
| | `sleep_requests` | float (s) | 3 | 0–60 |
| | `sleep_interval` | int (s) | 30 | 0–3600 |
| | `max_sleep_interval` | int (s) | 120 | ≥ sleep_interval |
| | `limit_rate_mb` | float (MB/s) | 3.0 | 0 = unbegrenzt |
| | `max_downloads_per_run` | int | 10 | 1–100 |
| | `max_downloads_per_day` | int | 25 | 1–500 |
| | `max_searches_per_hour` | int | 20 | 1–200 |
| | `backoff_initial_hours` | float | 6 | 0.5–168 |
| | `backoff_max_hours` | float | 48 | ≥ initial |
| `mixcloud` (Tab «Weitere Quellen», v0.10.0) | `enabled` | bool | true | aus = keine Mixcloud-Suche, -Quelle, -Download |
| | `sleep_requests` … `backoff_max_hours` | wie `soundcloud` | wie `soundcloud` | dieselben neun Schonungs-Felder, Grenzen und Meldungen (Modell erbt von `ThrottleSettings`) |
| `hearthis` (Tab «Weitere Quellen», v0.10.0) | `enabled` | bool | true | aus = keine hearthis.at-Suche, -Quelle, -Download |
| | `sleep_requests` … `backoff_max_hours` | wie `soundcloud` | wie `soundcloud` | dieselben neun Schonungs-Felder |
| `reupload` (Tab «Re-Uploads», v0.10.0) | `enabled` | bool | true | Audio-Fingerabdruck pro Bibliotheks-Eintrag (offline, ffmpeg) und Vergleich mit der Bibliothek |
| | `fingerprint_after_download` | bool | true | Fingerabdruck jedes neuen Downloads (niedrige Priorität, wartet auf die Lautheitsanalyse) |
| | `head_minutes` | int (min) | 3 | 1–10: Minuten ab Anfang im Fingerabdruck |
| | `windows` | int | 3 | 0–8: zusätzliche 30-s-Fenster über den Rest des Sets verteilt |
| | `min_score` | int (%) | 15 | 5–90: Anteil übereinstimmender Hashes (bester Zeitversatz), ab dem ein Set als Re-Upload gilt; zusätzlich ≥ 20 Treffer und Treffer in ≥ 2 Abschnitten |
| | `precheck` | bool | false | Vor dem Download Dauer (±5 s) und Titel auch auf derselben Plattform vergleichen (kein Request); Treffer → Eingang statt Warteschlange |
| `recognition` (Tab «Track-Erkennung», v0.16.0) | `include_library` | bool | true | Heruntergeladene Einzeltracks (≤ `max_track_minutes`) kommen in den Index |
| | `tracks_folder` | str | `""` | Zusätzlicher Ordner mit eigenen Einzeltracks (offline, mit Unterordnern); leer = keiner |
| | `max_track_minutes` | int (min) | 12 | 3–30: längere Dateien gelten als Mixe |
| | `pitch_range` | int (%) | 8 | 0–10: Tempo-Toleranz der Suche (±) |
| | `key_lock` | bool | true | Auch Tempoänderungen ohne Tonhöhenänderung suchen |
| | `service` | str | `off` | `off` \| `audd`: optionaler Erkennungsdienst für Lücken (eigener API-Schlüssel, Windows-Anmeldeinformationsverwaltung) |
| | `service_consent` | bool | false | Zustimmung: Ausschnitte gehen an den Drittanbieter; ohne sie wird nichts gesendet |
| | `service_max_per_mix` | int | 8 | 1–40: Ausschnitte pro Mix |
| | `service_max_per_hour` | int | 20 | 1–120: Anfragen pro Stunde über alle Mixe |
| | `snippet_seconds` | int (s) | 12 | 6–20: Länge eines Ausschnitts |
| `schedule` (Zeitplan) | `watchlist_interval_hours` | float | 24 | 1–168 |
| | `in_app_check` | bool | true | |
| | `task_scheduler_enabled` | bool | false | |
| | `task_time` | str | `03:00` | HH:MM |
| | `entries_per_source` | int | 30 | 1–200 |
| `watchlist` (Tab «Zeitplan», Abschnitt «Alles einlesen (einmalig)», v0.4.0) | `backfill_max_entries` | int | 2000 | 100–10000: so viele Einträge liest «Alles einlesen» höchstens pro Quelle (in Listen-Reihenfolge) |
| | `backfill_requests_per_hour` | int | 120 | 10–600: Seiten-Anfragen von «Alles einlesen» pro Stunde, gleichmässig verteilt (120 = alle 30 s; zusätzlich gilt `sleep_requests`); Headless-Lauf: Budget pro Lauf |
| `appearance` (Darstellung) | `reduce_effects` | bool | false | |
| | `scanlines` | bool | true | |
| | `pulse_bpm` | int | 200 | 60–300 |
| `player` (Tab «Wiedergabe», bis v0.6.0 «Allgemein»; Phase 8) | `mode` | str | `internal` | internal (eingebauter Player), external (Standardplayer des Systems) |
| | `normalize` | bool | true | v0.7.0: Lautheit im eingebauten Player angleichen (ReplayGain aus Analyse/Tags, begrenzt durch den True Peak) |
| | `target_lufs` | float (LUFS) | -18 | -30 – -6 (v0.7.0; -18 = ReplayGain-2.0-Referenz) |
| | `resume` | str | `ask` | ask (fragen), auto (still fortsetzen), off (nichts merken, keine «Weiterhören»-Leiste) – v0.7.0; erste/letzte 30 s werden nie gemerkt |
| | `waveform` | bool | true | v0.7.0: Wellenform als Zeitleiste (sonst einfacher Balken) |
| `loudness` (Tab «Wiedergabe», Abschnitt «Analyse», v0.7.0) | `analyse_after_download` | bool | true | Lautheit + Wellenform direkt nach jedem Download offline berechnen (ffmpeg, niedrige Priorität, eine Datei nach der anderen) |
| | `write_tags` | bool | true | ReplayGain-Tags in die Datei schreiben (MP3 TXXX, M4A Freeform-Atome, Opus R128_TRACK_GAIN); nie neu kodieren |
| | `waveforms` | bool | true | Wellenformen in Analyse/Durchlauf vorberechnen; aus = erst beim ersten Abspielen |
| `tempo` (Tab «Wiedergabe», Abschnitt «BPM & Tonart», v0.14.0) | `analyse_after_download` | bool | true | BPM und Tonart jedes neuen Downloads/Imports offline messen (ffmpeg + numpy, niedrige Priorität, wartet auf Lautheit/Fingerabdruck) |
| | `write_tags` | str | `own` | off, own (nur Dateien mit HCLoader-Sidecar, nie importierte), all: TBPM/TKEY (M4A `tmpo`/`initialkey`, Opus `bpm`/`initialkey`) atomar schreiben |
| | `genre_hint` | bool | true | «Unsortiert» bekommt aus dem BPM einen schwachen Genre-Vorschlag in der Bibliothek (nie automatisch übernommen) |
| `festivals` (Festivals & Serien, v0.3.0) | `detect` | bool | true | Festival/Serie, Jahr, Bühne, Set-Art automatisch erkennen (offline, nur gespeicherte Titel/Kanal/Beschreibung) |
| | `min_confidence` | float | 0.65 | 0.3–1.0; ab diesem Wert zuordnen, darunter nur Vorschlag |
| | `year_from_upload_date` | bool | true | ohne Jahreszahl im Titel das Upload-Jahr nehmen |
| | `match_description` | bool | true | Festivalnamen auch in der Beschreibung suchen (Suchtreffer: nur falls geliefert; Bibliothek: Sidecar) |
| | `extra_stages` | list[str] | `[]` | zusätzliche Bühnennamen, je max. 40 Zeichen (eingebaut: RED, BLUE, BLACK, UV, YELLOW, INDIGO, MAGENTA, GOLD, SILVER, PURPLE, GREEN, ORANGE, WHITE, PINK, Mainstage) |
| | `extra_set_types` | list[{`keyword` str 1–60, `set_type` Code}] | `[]` | eigene Begriffe für Set-Arten, vor den eingebauten geprüft; Codes: live_set, closing_ceremony, opening, endshow, full_show, warm_up, anthem, episode. Fehler: `festivals.extra_set_types.<i>.set_type` |
| | `collector_searches_per_hour` | int | 10 | 1–200 (v0.5.0 Festival-Sammler): Suchen pro Stunde für fehlende Sets, gleichmässig verteilt (10 = alle 6 Min.); nie mehr als `throttle.max_searches_per_hour` |
| | `collector_results_per_search` | int | 10 | 1–20: Treffer pro Suche (eine Anfrage pro Suche, YouTube liefert etwa 20 pro Seite) |
| | `collector_auto_confirm` | float | 0.85 | 0.5–1.0: ab dieser Sicherheit gilt ein Treffer ohne Bestätigung – nur mit DJ, Festival und Jahr im Titel |
| `playlists` (Tab «Ablage & Tags», Abschnitt «Playlists (M3U8)», v0.8.0) | `folder` | str | `""` | Ordner für exportierte Playlists (`%USERPROFILE%` usw. wie beim Zielordner); leer = `<storage.target_dir>\\Playlists`. Der Export-Dialog schlägt ihn vor und erlaubt einen anderen (Ordnerdialog) |
| | `relative_paths` | bool | true | Standard im Export-Dialog: Einträge relativ zum Ort der Playlist; Datei auf anderem Laufwerk/UNC → immer absolut (Hinweis) |
| | `sync_after_download` | bool | false | Gespeicherte Playlists mit «Aktuell halten» nach jedem Download (GUI und Headless-Lauf) neu schreiben – nur lokal |
| `dj_export` (Tab «Ablage & Tags», Abschnitt «DJ-Export», v0.15.0) | `folder` | str | `""` | Ordner für rekordbox-XML-, CSV- und M3U8-Exporte; leer = `<storage.target_dir>\\DJ export`. Der Dialog schlägt ihn vor und erlaubt einen anderen |
| | `serato_folder` | str | `""` | Ordner für Serato-Crates; leer = `%USERPROFILE%\\Music\\_Serato_\\Subcrates`, falls vorhanden, sonst `<folder>\\Serato`. Ein Ordner `_Serato_` wird auf `_Serato_\\Subcrates` abgebildet |
| | `memory_cues` | bool | true | rekordbox: Trackbeginne aus der Tracklist (`tracks.start`) als Memory-Cues (`POSITION_MARK Num="-1"`) |
| | `hot_cues` | bool | false | rekordbox: die ersten acht zusätzlich als Hot Cues A–H (`Num="0"`–`"7"`) |
| | `beat_grid` | bool | false | rekordbox: `TEMPO` ab 0 s aus dem gemessenen BPM; aus = rekordbox analysiert das Grid selbst |
| | `csv_delimiter` | str | `comma` | comma, semicolon (Excel mit deutschen/Schweizer Ländereinstellungen) |
| `notifications` (Tab «Benachrichtigungen», v0.9.0) | `enabled` | bool | true | Windows-Benachrichtigungen (gebündelt; Klick öffnet die App an der passenden Ansicht) |
| | `new_sets` | bool | true | Watchlist-Prüfung (App oder geplante Aufgabe) hat neue Sets in den Eingang gelegt |
| | `downloads_done` | bool | true | Downloads fertig – eine Benachrichtigung pro Queue-Lauf |
| | `downloads_failed` | bool | true | Downloads fehlgeschlagen – eine Benachrichtigung pro Queue-Lauf |
| | `quiet_hours` | bool | false | Ruhezeit: nichts anzeigen, danach eine Zusammenfassung |
| | `quiet_from` | str | `22:00` | HH:MM (Muster wie `schedule.task_time`) |
| | `quiet_to` | str | `07:00` | HH:MM; kleiner als `quiet_from` = über Mitternacht, gleich = ganzer Tag |
| `media_server` (Tab «Medienserver», v0.9.0) | `type` | str | `off` | off, plex, jellyfin |
| | `url` | str | `""` | `http(s)://host[:port][/pfad]`, ohne Benutzer/Query/`#`; Pflicht, wenn `type` ≠ off (Fehler `media_server.url`); `/` am Ende wird entfernt |
| | `library` | str | `""` | Plex-Bibliotheks-Key / Jellyfin-Bibliotheks-Id (aus «Verbindung testen»); leer = alle |
| | `library_name` | str | `""` | Anzeigename der gewählten Bibliothek |
| | `server_root` | str | `""` | Zielordner aus Sicht des Servers (NAS/Docker), leer = gleicher Pfad |
| | `delay_seconds` | int | 120 | 10–3600: Wartezeit nach dem letzten Download bis zum Scan (bündelt) |
| | `verify_tls` | bool | true | HTTPS-Zertifikat prüfen |
| `maintenance` (Wartung) | `check_updates_on_start` | bool | true | max. 1×/Tag |
| | `check_app_updates_on_start` | bool | true | HCLoader-Update (GitHub-Release) einmal pro Start prüfen |
| | `apply_update_on_exit` | bool | true | bereitgelegtes App-Update beim Beenden einspielen |
| | `update_repo` | str | `kellerict/HCLoader` | `besitzer/repo` (auch `https://github.com/…` wird angenommen) |
| | `import_fingerprint` | bool | true | v0.13.0: Import vergleicht Dateien ohne ID per Audio-Fingerprint (braucht ffmpeg) |
| | `import_move` | bool | false | v0.13.0: Vorgabe «beim Import in den Musikordner verschieben»; aus = Dateien bleiben, wo sie sind |
| | `backup_folder` | str | `""` | v0.13.0: Zielordner für Backup-Dateien; leer = `%APPDATA%\HCLoader\backups` |

Installer-Vorgaben: Die Datenschutzseite des Installers schreibt `installer-defaults.json` in den Programmordner (`maintenance.check_app_updates_on_start`, `maintenance.check_updates_on_start`). Diese Werte gelten nur, solange keine `config.yaml` existiert (erster Start), und landen mit dem ersten Speichern darin. Vorrang: vorhandene `config.yaml` > `installer-defaults.json` > Standardwerte.

Bridge (`ui/js/bridge.js`): `get_settings()` → `{values, defaults}`; `save_settings(values)` → `{ok: true}` oder `{ok: false, errors: {"section.key": "Meldung"}}`; `reset_settings(section?)`.

## Phase 3 – Jahr-/Zeitraum-Filter (Entscheid)
- Flache Suche liefert Datum nur ungefähr (`youtubetab:approximate_date`, aus "vor X Jahren").
- `year`: Video besteht, wenn die Jahreszahl als eigenes Wort im Titel steht ODER das (ungefähre) Upload-Jahr == Jahr ist (bei ungefährem Datum ±1 Jahr toleriert). Unbekanntes Datum und kein Jahr im Titel → verwerfen.
- `custom`: Upload-Datum innerhalb [from, to]; bei ungefährem Datum ±1 Jahr Toleranz an den Rändern; unbekannt → verwerfen.
- Suche: `search(query, {genre?, year?})` – Backend hängt Genre-Suchbegriffe (SPEC §3.1) und bei `append_year` die Jahreszahl an.

## Phase 7a – SoundCloud (Entscheid)
- Eigener Abschnitt `soundcloud` statt `throttle.platforms.soundcloud`: ein eigener Tab «SoundCloud» mit
  Ein/Aus-Schalter und denselben Schonungs-Feldern wie `throttle` (gleiche Grenzen und deutsche Meldungen,
  das Modell erbt von `ThrottleSettings`). `throttle` bleibt unverändert = YouTube; bestehende
  `config.yaml` brauchen keine Migration. Zähler, Backoff, Request-Abstand und Pause zwischen Downloads
  sind pro Plattform getrennt (docs/decisions.md).
- `download.keep_original_soundcloud` statt eines allgemeinen `audio_format_by_platform`: eine einfache
  Checkbox; eine dritte Plattform kann es später ablösen.
- Suche: `search(query, {genre?, year?, platform?})`; Genre-Begriffe und Jahr werden auch bei SoundCloud
  angehängt (SoundCloud sucht in Titel, Tags und Beschreibung, die Begriffe grenzen gleich ein).

## v0.10.0 – Mixcloud, hearthis.at, Re-Uploads (Entscheid)
- `mixcloud` und `hearthis` als eigene Abschnitte wie `soundcloud` (eigene Zähler und eigener Backoff je
  Plattform), aber **ein** gemeinsamer Tab «Weitere Quellen» (`tabs.sources`) mit zwei Blöcken; die Felder
  nutzen generische Texte `set.platform.<feld>.label/help` mit `{p}` (Feld-Option `lk`/`lp` in
  `settings.js`), damit nicht pro Plattform 20 neue Texte nötig sind. `config.PLATFORM_SECTIONS` und
  `config.platform_throttle_settings()` sind die einzige Stelle, die Plattform → Abschnitt kennt.
- `download.keep_original_mixcloud` / `keep_original_hearthis` als Schalter neben dem von SoundCloud
  (Zwischenüberschrift «Mixcloud & hearthis.at» im Tab «Download & Qualität»).
- Neuer Abschnitt `reupload` (Tab «Re-Uploads») mit Statusbox «Bibliothek abgleichen» (`get_reupload_status`,
  `fingerprint_library({scope})`, Fortschritt `fingerprint`). Fingerabdrücke und Entscheide (behalten/
  verknüpfen) stehen in der DB (`fingerprints`, `fingerprint_index`, `reuploads`, Migration 16), nicht in
  `config.yaml`.
- archive.org hat keinen Abschnitt: nicht umgesetzt (docs/decisions.md «archive.org»).

## v0.3.0 – Festivals & Serien (Entscheid)
- Neuer Tab «Festivals & Serien» = Abschnitt `festivals` (Tabelle oben) + Serienliste. Die **Serienliste
  steht nicht in `config.yaml`**, sondern in der DB (Tabelle `series`): mitgelieferte Einträge aus
  `app/data/series.yaml` werden beim Start synchronisiert, eigene/geänderte/ausgeblendete bleiben bei
  Updates unangetastet. Bearbeitet wird sie über die Bridge (`get_series`, `save_series`,
  `delete_series`, `reset_series`, docs/bridge-api.md «Festivals & Serien»), nicht über `save_settings`.
- Der Tab enthält ausserdem: Knopf «Festivals zuordnen» (`assign_festivals`, Fortschritt
  `festival_assign`, Stand `get_festival_status`) und ein Testfeld (`detect_festival`).
- `storage.album_from_edition` gehört zum Tab «Ablage & Tags» (bei den Tag-Optionen) und steht zusätzlich
  im Tab «Festivals & Serien» (dasselbe Feld, ein Wert; die UI zählt es bei «ungespeichert» nur einmal).
  Die neuen Platzhalter erklärt der Hinweis unter der Pfad-Vorschau (`set.path_preview.fest`), die
  Vorschau bietet `{festival}`, `{event_year}`, `{stage}` als Knöpfe an.
- UI der Serienliste: Zeile pro Serie (Art, Name, Kennzeichen mitgeliefert/eigene/angepasst/ausgeblendet,
  Aliase, Anzahl, Schalter «erkennen»), Dialog zum Anlegen/Bearbeiten; jede Änderung ruft sofort
  `save_series`/`delete_series`/`reset_series` auf und sendet UI-intern `series_changed`.

## v0.4.0 – «Alles einlesen (einmalig)» (Entscheid)
- Neuer Abschnitt `watchlist` (in `config.yaml` nach `schedule`), in der UI im Tab «Zeitplan» unter der
  Zwischenüberschrift «Alles einlesen (einmalig)» (`set.h.backfill`); Einheit von
  `backfill_requests_per_hour` = `unit.req_h`.
- Bewusst nur zwei Werte: Obergrenze und Tempo. Seitengrösse bestimmt yt-dlp (YouTube-Kanal ~30,
  Playlist 100, SoundCloud 200), das Tempo gilt pro Anfrage. Ein eigenes Stundenbudget mit hartem Stopp
  gibt es nicht (ein Fortsetzen muss die schon gelesenen Seiten erneut abfragen – ein hartes Budget unter
  dieser Seitenzahl käme nie voran); stattdessen gleichmässige Verteilung, im Headless-Lauf als Budget
  pro Lauf (docs/decisions.md «Alles einlesen»).

## v0.5.0 – Festival-Sammler (Entscheid)
- Drei neue Werte im Abschnitt `festivals` (Tabelle oben), in der UI im Tab «Festivals & Serien» unter
  einer Zwischenüberschrift «Festival-Sammler»; Einheit von `collector_searches_per_hour` = `unit.req_h`
  (bzw. «Suchen/h»), `collector_auto_confirm` wie `min_confidence` (0.5–1.0, Schritt 0.05).
- Seitengrösse/Tempo des Playlist-Imports kommen aus `watchlist.backfill_*` (gleiches Seiten-Tor wie
  «Alles einlesen»), die Mindestdauer eines Treffers aus `filters.min_duration` – keine eigenen Werte.
- Die Checklisten selbst stehen in der DB (`checklists`, `checklist_rows`), nicht in `config.yaml`
  (Bridge: docs/bridge-api.md «Festival collector»).

## v0.7.0 – Lautheit, Wellenform, Player-Gedächtnis (Entscheid)
- Neuer Tab «Wiedergabe» (`tabs.playback`) nach «Allgemein»: `player.mode` zieht aus «Allgemein» hierher
  (Schlüssel unverändert, keine Migration), dazu `player.normalize`, `player.target_lufs` (Einheit
  `unit.lufs`; Bereich mit negativen Grenzen wird als «-30 … -6» angezeigt), `player.resume` (Segment),
  `player.waveform` und der Abschnitt «Analyse» mit Statusbox (`get_analysis_status`, Knöpfe «Neue
  analysieren» = `analyse_library({scope:"new"})` / «Alle neu analysieren» = `scope:"all"`, Fortschritt
  `audio_analysis`) und den drei `loudness.*`-Schaltern. Bei `player.mode == "external"` sind die
  Player-Felder ausgegraut (sie betreffen nur den eingebauten Player).
- Eigener Abschnitt `loudness` statt weiterer `player.*`-Schlüssel: die Analyse läuft unabhängig vom
  Player (Tags nützen auch anderen Playern).
- Die Ziel-Lautheit wirkt **nur im eingebauten Player**; die Tags in den Dateien beziehen sich immer auf
  die ReplayGain-2.0-Referenz −18 LUFS (Opus: R128 auf −23 LUFS), damit andere Player sie richtig lesen.
- Der Schlaf-Timer ist bewusst **keine** Einstellung: er gilt nur für die laufende Sitzung und wird im
  Player gewählt (15/30/45/60 Min. oder Ende des Sets; die letzten 10 s blenden aus).

## v0.8.0 – Playlists & DJ-Seiten (Entscheid)
- Neuer Abschnitt `playlists` statt Schlüsseln unter `storage`: der Export hat eigene Optionen; in der GUI steht
  er trotzdem im Tab «Ablage & Tags» (Ordner, relative Pfade, Sync) zusammen mit der Liste «Gespeicherte
  Playlists» (`get_saved_playlists`, «Aktuell halten» pro Playlist, aus der Liste nehmen, «Jetzt aktualisieren»).
- Welche Playlists aktuell gehalten werden, steht in der DB (Tabelle `playlists`, Migration 13), nicht in
  `config.yaml`; der Schalter `sync_after_download` ist der globale Hauptschalter.
- DJ-Aliasse, Zusammenführungen und eigene Kanäle stehen ebenfalls in der DB (Tabelle `artists`), nicht in
  `config.yaml` – es sind Daten, keine Einstellungen. Startliste bekannter Aliasse: `app/data/artists.yaml`
  (wird einmal übernommen, danach gelten die Änderungen des Users).

## v0.9.0 – Statistik, Benachrichtigungen, Medienserver (Entscheid)
- Die Statistik hat keine Einstellungen; der gewählte Zeitraum ist eine Ansichts-Vorliebe (`localStorage`
  `hc.stats`), keine Einstellung.
- Das Plex-Token / der Jellyfin-API-Schlüssel ist **keine** Einstellung: es liegt in der Windows-
  Anmeldeinformationsverwaltung (`HCLoader/media_server/<type>`), wird nur über `test_media_server` (nach
  Erfolg) gespeichert und über `forget_media_server_secret` entfernt – nie in `config.yaml`, DB oder Log.
- Der gesammelte Benachrichtigungs-Stapel und das Ergebnis des letzten Scans stehen in der DB (`state.notify_pending`,
  `state.notify_last_sent`, `state.media_scan_last`), nicht in `config.yaml`.

## v0.14.0 – BPM & Tonart, intelligente Playlists, Abgleich (Entscheid)
- Eigener Abschnitt `tempo` (wie `loudness`): die Messung läuft unabhängig vom Player. In der GUI im Tab
  «Wiedergabe» unter «BPM & Tonart» mit Statusbox (`get_tempo_status`, «Neue messen» =
  `analyse_tempo_library({scope:"new"})`, «Alle neu messen» = `scope:"all"`, Fortschritt `tempo`).
- Intelligente Playlists und der Abgleich mit Handy/USB haben **keine** Einstellungen in `config.yaml`:
  Regeln stehen in der DB (`smart_playlists`), die zuletzt gewählten Abgleich-Optionen (Ziel, Quellen,
  Limit, Reihenfolge, Entfernen, M3U) in `state.sync.last` – es sind Daten bzw. Dialog-Vorgaben.
- Gehört-Status steht in der DB (`plays`), nicht in `config.yaml`.

## v0.15.0 – DJ-Export, Befehlspalette, Einrichtungsassistent (Entscheid)
- Eigener Abschnitt `dj_export` (wie `playlists`): Ordner und Vorgaben des Export-Dialogs; in der GUI im Tab
  «Ablage & Tags» unter «DJ-Export» mit Knopf «DJ-Export öffnen». Der Dialog kann jede Vorgabe pro Export ändern.
- Die Befehlspalette hat **keine** Einstellung; «zuletzt benutzt» ist eine Ansichts-Vorliebe
  (`localStorage` `hc.palette.recent`).
- Der Einrichtungsassistent hat **keine** eigene Einstellung: er setzt nur bestehende Werte
  (`general.language`, `storage.target_dir`, `throttle.pace`, `loudness.analyse_after_download`,
  `tempo.analyse_after_download`, `reupload.fingerprint_after_download`) über `save_settings`. Ob er
  abgeschlossen/übersprungen wurde und ob der Hinweis gezeigt wurde, steht in der DB (`state.setup.done`,
  `state.setup.hint_seen`), nicht in `config.yaml`. Wieder öffnen: Tab «Allgemein».

## v0.16.0 – Track-Erkennung (Entscheid)
- Neuer Abschnitt `recognition` (Tab «Track-Erkennung», Gruppe «Finden & Sortieren») mit Statusbox
  «Index aktualisieren» (`get_recognition_status`, `build_recognition_index({scope})`, Event
  `recognition`) und Schlüsselfeld (`set_recognition_key`/`forget_recognition_key`). Index, Vorschläge
  und Scan-Stand stehen in der DB (`track_prints`, `recognitions`, `recognition_segments`, Migration 21),
  der API-Schlüssel in der Windows-Anmeldeinformationsverwaltung – nichts davon in `config.yaml`.
