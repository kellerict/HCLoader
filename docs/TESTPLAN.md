# Testplan HCLoader (Windows-Abnahme bis v0.16.0)

Gedacht für den Test auf einem echten Windows-PC und in Windows Sandbox. Alles, was auf Linux nur simuliert
oder gar nicht prüfbar war, steht hier. Jede Zeile: Aktion → erwartetes Ergebnis. Haken setzen mit `- [x]`.
Schlägt etwas fehl: Abschnitt 5 «Fehler melden».

## 1. Vorbereitung

- [ ] **Windows 10/11 64-bit**, ohne Adminrechte testen (nichts darf Adminrechte verlangen).
- [ ] **Variante A Installer:** `HCLoader-Setup-<version>.exe` vom GitHub-Release laden (SmartScreen: «Weitere Informationen» → «Trotzdem ausführen»).
- [ ] **Variante B Portable:** `HCLoader-portable-<version>-win64.zip` → Rechtsklick Eigenschaften → «Zulassen» → nach `C:\Tools\` entpacken → `HCLoader\HCLoader.cmd`.
- [ ] **Windows Sandbox** (für «frisches System», ohne WebView2): Netzwerk aktiviert lassen, Setup-Datei per Ordnerfreigabe hineinkopieren. Alles in der Sandbox ist nach dem Schliessen weg.
- [ ] **Zweiter, normaler PC mit WebView2** für alles mit Aufgabenplanung, Credential Manager, Toasts, Plex/Jellyfin (Sandbox ist dafür ungeeignet).
- [ ] **Testdaten bereit:** YouTube-Mix `https://www.youtube.com/watch?v=QeD-amb0vA0`; ein SoundCloud-Set, ein Mixcloud-Link (`mixcloud.com/<user>/<mix>`), ein hearthis.at-Link (`hearthis.at/<user>/`); ein echter Festival-Timetable (Text); zwei Uploads desselben Sets (z.B. YouTube und Mixcloud); ein kleiner Kanal (< 50 Videos).
- [ ] **Zeitbedarf grob:** Kerntests ca. 30 Min., Rest ca. 3,5 bis 4 Std. (verteilbar, Downloads laufen nebenbei).
- [ ] Ordner `%APPDATA%\HCLoader\` und den Musikordner vor dem Test notieren (Logs unter `%APPDATA%\HCLoader\logs\`).

## 2. Zuerst das Wichtigste (10 Kerntests, ca. 30 Min.)

- [ ] **K1 Installation:** Installer mit Standardwerten ausführen → Installation ohne Adminabfrage, Eintrag im Startmenü, Ende ohne Fehlermeldung.
- [ ] **K2 Start:** HCLoader aus dem Startmenü starten → Fenster öffnet in ca. wenigen Sekunden, dunkles Theme, Navigation und Statusleiste sichtbar, keine weisse/leere Seite.
- [ ] **K3 Sprache:** Einstellungen › Allgemein › Sprache auf Deutsch, dann Englisch → alle Texte wechseln sofort, kein Text abgeschnitten.
- [ ] **K4 Suche:** Entdecken → «hardstyle mix» suchen → Trefferliste mit Dauer/Kanal; Filter (Dauer, Keywords) reduzieren die Liste sichtbar.
- [ ] **K5 Download:** Test-URL (QeD-amb0vA0) in die Warteschlange → Fortschritt läuft, am Ende Status «fertig», MP3 liegt im Musikordner.
- [ ] **K6 Tags/Ordner:** Datei im Explorer prüfen → Ordner nach Muster (Genre/Plattform), Dateiname ohne Sonderzeichen, Eigenschaften › Details zeigen Titel, Interpret, Genre, Cover.
- [ ] **K7 Player:** Bibliothek → Set abspielen → Ton kommt, Lautstärke regelbar, Kapitel-Sprungmarken/Trackliste klickbar, Pause/Weiter funktioniert.
- [ ] **K8 Update-Prüfung:** Einstellungen › Wartung › «Nach Updates suchen» → Meldung «aktuell» bzw. Dialog mit Highlights; Release Notes lassen sich blättern.
- [ ] **K9 Neustart:** App schliessen und neu starten → Einstellungen, Bibliothek und Fensterzustand bleiben erhalten; ein zweiter Start bringt das vorhandene Fenster nach vorn (keine zweite Instanz).
- [ ] **K10 Deinstallation:** Windows-Einstellungen › Apps › HCLoader deinstallieren → Programmordner und geplante Aufgabe weg, **Daten (`%APPDATA%\HCLoader\`) und Musik bleiben**.

## 3. Pro Version

### v0.1.0 bis v0.2.1 (Grundfunktionen, Sprachen, Installer, Update-Notes)
- [ ] Download unterbrechen (App während Download schliessen) → nach Neustart bleibt der Eintrag in der Warteschlange, kein doppelter Download, keine Reste (`.part`) nach spätestens 7 Tagen.
- [ ] Pausen/Limits: mehrere Downloads in Folge → deutliche Pausen zwischen den Titeln, nie zwei Downloads gleichzeitig.
- [ ] Dasselbe Video nochmals hinzufügen → wird als «schon vorhanden» erkannt, kein zweiter Download.
- [ ] Genre in der Bibliothek ändern → Datei wird in den neuen Genre-Ordner verschoben, Tag aktualisiert.
- [ ] Neu taggen und Löschen im Menü → Datei und Eintrag verhalten sich wie beschriftet; «Im Ordner zeigen» öffnet Explorer mit markierter Datei.
- [ ] Ordnerdialog («Ordner wählen») öffnet nativ und übernimmt den Pfad; sehr langer Pfad → klare Meldung statt Absturz.
- [ ] Windows-Sprache auf Deutsch/Französisch stellen, Einstellung «Systemsprache» → App startet in dieser Sprache; Installer-Sprache passt.
- [ ] «Protokoll kopieren» in der Log-Ansicht → Text liegt in der Zwischenablage.
- [ ] Datums-Felder (Von/Bis) und Jahr-Auswahl in Entdecken bedienbar (WebView2-Darstellung).
- [ ] Datenbankfehler provozieren (`hcloader.db` kurz sperren/unlesbar machen) → verständliche MessageBox statt stillem Abbruch.

### v0.3.0 (Festivals und Serien)
- [ ] Set mit Titel «Defqon.1 2024 … Red Stage» laden → Festival, Jahr, Bühne erkannt; Album-Tag = «Defqon.1 2024».
- [ ] Festival-Badge anklicken, Zuordnung korrigieren → Datei wird sofort neu getaggt (Eigenschaften › Details prüfen).
- [ ] «Gruppieren nach Festival» → Kacheln mit Jahres-Zeitleiste; Plex/Jellyfin zeigt das Festival als Album (falls vorhanden).

### v0.4.0 (Alles einlesen, Aufgabenplanung, Gedrosselter Betrieb)
- [ ] Watchlist: kleinen Kanal hinzufügen → «Alles einlesen (einmal)» → Bestätigung mit Schätzung (Anfragen/Zeit), danach Fortschritt «Lese … n / ~m» an der Quelle.
- [ ] Einlesen abbrechen, App neu starten, fortsetzen → macht an der Stelle weiter, Eintrag-Zahl steigt nicht doppelt.
- [ ] Einstellungen › Zeitplan › «Windows-Aufgabe anlegen» → Aufgabe `HCLoader` erscheint in der Aufgabenplanung (`taskschd.msc`), läuft täglich, Benutzerkontext.
- [ ] Aufgabe manuell «Ausführen» (App geschlossen) → kein sichtbares Fenster, Log zeigt Lauf, neue Sets im Eingang.
- [ ] Aufgabe läuft, während die GUI offen ist → kein Doppellauf (globaler Mutex), App zeigt Hinweis oder wartet.
- [ ] Aufgabe in der GUI ändern und entfernen → Aufgabenplanung folgt; nächster Lauf wird in der GUI angezeigt.
- [ ] YouTube-Playlist mit «neueste zuletzt» einlesen → Obergrenze 2000 gilt, Hinweis sichtbar.
- [ ] Bei YouTube-429/Bot-Check (falls auftretend) → sofortiger Backoff in der Statusleiste, keine Wiederholungsschleife.

### v0.5.0 / v0.5.1 (Festival-Sammler, WebView2)
- [ ] **Sandbox ohne WebView2, Installer:** Setup mit Internet ausführen → Statustext «WebView2 wird installiert», danach startet die App; ohne Internet: Installation läuft durch, Hinweis mit Download-Seite, `setup.log` nennt jeden Schritt.
- [ ] **Sandbox ohne WebView2, Portable:** `HCLoader.cmd` starten → verständliche Meldung mit Link zu Microsofts Download-Seite, kein kaputtes Fenster.
- [ ] Mit WebView2 vorhanden: Installer überspringt die Installation ohne Meldung.
- [ ] Sammler: Edition (z.B. Defqon.1 2024) anlegen → «Aus Organisator-Playlist füllen» oder **Timetable-Text einfügen** mit einem echten Timetable → Vorschau korrekt (Künstler, Bühne, Zeit), erst nach Bestätigung importiert.
- [ ] Fehlende Sets: zuerst Treffer aus der Bibliothek (kostenlos), danach einzelne Suchen, übers Stundenfenster verteilt; nur angehakte, bestätigte Sets landen in der Warteschlange.
- [ ] Heruntergeladene Sets tragen Edition, Bühne und Set-Typ aus der Checkliste.

### v0.6.0 (Trackliste)
- [ ] Bibliothek › Tracks → Künstler/Titel suchen → Liste der Sets mit Zeitstempel; Klick spielt das Set ab dieser Stelle.
- [ ] Beim ersten Öffnen: Bestand wird einmalig eingelesen (Fortschritt, Abbrechen); «Neu lesen» liest nur Neues.
- [ ] «Meistgespielte Tracks» (Top 20) zeigt plausible Werte; Set löschen → Tracks verschwinden aus Suche und Top-Liste.
- [ ] Externer Player-Modus: Zeitstempel-Klick öffnet die Datei im Standardplayer (`os.startfile`) und nennt die Sprungstelle.
- [ ] Beschädigte MP3 (Datei abschneiden) → Tracklisten-Panel zeigt Meldung, kein Absturz.

### v0.7.0 (Lautstärke, Wellenform, Merkfunktion)
- [ ] **Web Audio mit `file:`-URLs:** Player spielt lokales Set mit Lautstärke-Badge (Gain, z.B. «+3 dB») → Ton hörbar, deutlich anders laut bei einem sehr leisen und einem sehr lauten Set.
- [ ] **Stille-Fallback:** Falls das Set stumm bleibt, schaltet der Player nach ca. 1,5 s auf einfache Wiedergabe an derselben Stelle um (Badge weg, nur Absenken möglich). Fehler = dauerhaft stumm.
- [ ] Pfade mit `#`, `%`, `[ ]`, Umlauten im Dateinamen abspielen → Ton kommt (WebView2-`file:`-Handling).
- [ ] Wellenform-Seekbar: Hover zeigt Trackname, Klick/Ziehen springt; mit «Effekte reduzieren» keine Animation.
- [ ] Einstellungen › Wiedergabe › «N neue analysieren» → Fortschritt, Abbrechen möglich; danach ReplayGain-Tags in den Dateieigenschaften/foobar (Audio unverändert).
- [ ] Set mitten drin schliessen, erneut öffnen → Angebot «Fortsetzen»; «Weiterhören»-Zeile in der Bibliothek zeigt bis zu 5 Sets.
- [ ] Sleep-Timer (15 Min. oder «Ende des Sets») → Ausblenden der letzten 10 s, Wiedergabe stoppt.
- [ ] Während eine Datei analysiert wird, Neu taggen/Löschen → bei Sperre klare Meldung, Wiederholen klappt (akzeptierte Grenze).

### v0.8.0 (DJs, Playlists)
- [ ] Bibliothek › DJs → DJ-Seite öffnen → Statistik, Sets nach Festival/Jahr, Top-Tracks; «Alle abspielen» spielt nacheinander.
- [ ] Alias «HH» → Headhunterz zusammenführen, b2b-Set zählt für beide Künstler; «Mark With a K» bleibt ein Name.
- [ ] «Zur Watchlist hinzufügen» → Bestätigung, danach Eintrag (eigener Kanal bzw. «live set»-Suche); nichts wird automatisch geladen.
- [ ] **Playlist-Export M3U8 auf USB/Handy:** Festival-Edition exportieren nach USB-Stick (anderes Laufwerk) → Datei öffnet in VLC/Handy-Player; relative Pfade funktionieren nach Verschieben des Musikordners, Pfade auf anderem Laufwerk sind absolut (Dialog nennt die Zahl).
- [ ] Dateien mit `#` im Namen in der M3U8 (`.\#1 …`) → Player liest sie als Titel, nicht als Kommentar.
- [ ] Überschreiben-Frage beim zweiten Export; im Explorer gelöschte Playlist wird nicht automatisch neu angelegt.
- [ ] «Nach Downloads aktualisieren» einschalten, ein Download → gespeicherte Playlist hat den neuen Eintrag (auch nach geplantem Lauf).

### v0.9.0 (Statistik, Toasts, Plex/Jellyfin)
- [ ] **Statistik** (Ctrl+6) → Summen, Monatsdiagramm, Genres, Top-Festivals/DJs plausibel zur Bibliothek; Zeitraum-Filter wirkt; ohne Netz funktionsfähig; Bestand wird einmalig im Hintergrund vermessen.
- [ ] **Toast:** Einstellungen › Benachrichtigungen › «Test senden» → Windows-Benachrichtigung mit Name/Icon «HCLoader» erscheint (PowerShell 5.1).
- [ ] **hcloader://-Klick:** auf Toast klicken, App offen → springt zur passenden Ansicht (Eingang/Downloads/Bibliothek).
- [ ] Wie oben, aber App **geschlossen** (geplanter Lauf findet neue Sets) → Klick startet HCLoader direkt im Eingang.
- [ ] Ruhezeiten einstellen → in dieser Zeit kein Toast, danach eine Sammelmeldung; mehrere Downloads ergeben nur einen Toast.
- [ ] Nach Deinstallation sind die Registry-Schlüssel `HKCU\Software\Classes\hcloader` und `…\AppUserModelId\HCLoader.App` entfernt.
- [ ] **Credential Manager:** Plex-Token bzw. Jellyfin-Key eingeben → «Verbindung testen» ok → Eintrag `HCLoader/media_server/<typ>` in Windows-Anmeldeinformationen; **nicht** in `config.yaml` und nicht im Log.
- [ ] «Zugangsdaten vergessen» → Eintrag aus dem Credential Manager verschwunden.
- [ ] **Echter Plex/Jellyfin:** Bibliothek wählen, Zielordner wie der Server ihn sieht (NAS/Docker), Download → Server scannt nur den neuen Ordner; «Jetzt scannen» funktioniert; falscher Pfad → Fallback auf vollen Scan oder verständliche Meldung.

### v0.10.0 (Re-Uploads, Mixcloud, hearthis.at)
- [ ] **Fingerprint/Re-Upload:** zwei echte Uploads desselben Sets (anderer Kanal/Plattform) nacheinander laden → zweiter trägt Tag **RE-UPLOAD?**, Chip «Re-Uploads (n)», Toast/Hinweis in Downloads.
- [ ] Aktionen prüfen: «Beide behalten», «Als gleichen Mix verknüpfen», «Original zeigen», «Neuere Datei löschen» (danach nie wieder geladen), «Rückgängig».
- [ ] «Neuere Datei löschen» bei fehlendem/gesperrtem Original → Menü erklärt warum, bietet «Original fehlt – diese Kopie behalten».
- [ ] Zwei verschiedene Sets mit gleichem Intro-Track → **kein** Treffer.
- [ ] «Neue Dateien fingerprinten» auf bestehender Bibliothek → Fortschritt, Abbrechen, Fortsetzen; PC bleibt bedienbar (niedrige Priorität); Löschen während Berechnung klappt unter Windows.
- [ ] Optional «Vor dem Download prüfen» einschalten → Treffer nach Länge/Titel gehen in den Eingang statt in die Warteschlange.
- [ ] **Mixcloud:** Suche, Nutzer in Watchlist, Download eines Mixes → Datei `[mc-…]`, Tag `MIXCLOUD_ID`; Select-Upload als «nicht ladbar».
- [ ] **hearthis.at:** Suche, Nutzer/Set in Watchlist, Download → Datei `[ht-…]`, MP3 unverändert; Lossless-Originale übersprungen.
- [ ] Eigene Drosselung: Einstellungen › Weitere Quellen: Backoff einer Plattform auslösen (z.B. Limit auf 1 setzen) → andere Plattformen laufen weiter.
- [ ] Statistik zeigt alle vier Quellen; Platform-Schalter in Entdecken und gespeicherten Suchen vorhanden.

### v0.10.1 / v0.10.2 (Nachholen, Quellen-Auswahl, Keywords)
- [ ] Ältere Bibliothek (z.B. aus v0.9.0) öffnen → Statusleiste zeigt kurz das Nachholen von Festivals, Tracklisten, Lautheit, Fingerabdrücken; danach sind z.B. «Qlimax 2024», «Defqon.1» automatisch einem Festival zugeordnet, manuelle Werte bleiben.
- [ ] Entdecken › Quelle aufklappen → Icons je Plattform, Option «Alle» sucht nacheinander auf allen Plattformen.
- [ ] Keywords «Alle entfernen» → «Rückgängig» stellt sie wieder her; Vorschlags-Chips fügen ein Keyword hinzu.

### v0.11.0 (Ruhigere Oberfläche)
- [ ] Gesamteindruck in jeder Ansicht: Flächen statt Rahmen, eine Hauptaktion pro Ansicht, nichts wirkt abgeschnitten (auch im kleinsten Fenster und auf Deutsch/Finnisch).
- [ ] **Watchlist:** pro Zeile «Prüfen» und Menü «⋯» mit Alles einlesen, Bearbeiten, Löschen; zweiter Klick auf «⋯» schliesst das Menü.
- [ ] **Bibliothek:** *Tracks*, *DJs*, *Sammler* neben dem Titel öffnen ihre Seiten, Zurück-Pfeil führt zurück; Zahlen in einer Zeile; Genre als farbiger Punkt mit Text, Klick ändert weiterhin das Genre.
- [ ] **Statusleiste:** zeigt «System OK»; Klick öffnet yt-dlp, Deno, ffmpeg, PO-Token. Fehlt ein Werkzeug (z.B. `bin\ffmpeg.exe` kurz umbenennen) → Einzelwerte erscheinen wieder. Backoff-Eintrag nur während eines Backoffs.
- [ ] **Einstellungen:** Tabs in fünf Gruppen, alle 17 Tabs vorhanden; «Zurücksetzen» erscheint nur bei geänderten Werten.
- [ ] **Entdecken:** Keyword-Block eingeklappt zeigt die aktiven Keywords in einer Zeile; Filterbereich passt ohne Scrollen.
- [ ] **Tastatur:** Menüs mit Pfeilen/Enter/Escape (Fokus kehrt zum Knopf zurück); Einstellungs-Tabs mit Pfeil hoch/runter, Pos1/Ende; Effekte reduziert (Einstellungen › Darstellung) → keine Animationen.

### v0.12.0 (Geführter Timetable-Import, Filtergründe, YouTube-Tempo)
- [ ] Timetable-Text-Import mit geführter Zuordnung: nach dem Einfügen zeigt die Vorschau jede Zeile mit ihrer Deutung (Set, Bühnen-/Tages-Überschrift, nicht verstanden). Exotische Quelle einfügen (WhatsApp-/Telegram-Weiterleitung, Newsletter, PDF mit umbrochenen Zeilen, «20:00 CET / 14:00 EST», TBA, «ft. MC …»), Deutung anpassen (Lesen als Text/Tabelle, Spaltenbedeutung, Bühne aus, Zeiten, Zeitzonen-Verschiebung, «Nur Zeilen mit Zeit», «MC-Angaben entfernen»), einzelne Zeilen als Set/Bühne/Tag/ignorieren setzen, eine Überschrift kürzen, eine Zelle korrigieren → nur die erwarteten Sets werden importiert. Erneut einfügen für dieselbe Serie: Deutung ist vorgewählt («gemerkt»), «Zurücksetzen» geht zurück zur Vermutung. Alles per Tastatur bedienbar; kein «(Beta)» mehr im Titel.
- [ ] **Filtergründe:** Suche «Melbourne Shuffle» (YouTube). Klick auf «N ausgefiltert» öffnet unter dem Raster die Liste aller ausgeblendeten Treffer mit Grund (zu kurz, zu lang, Datum unbekannt, ausserhalb des Zeitraums, kein Include-Keyword, ausgeschlossenes Keyword «x», Kanal-Blacklist, geladen, ignoriert, Duplikat, Genre nicht gewählt, Livestream, Vorschau) plus Zusammenfassung je Grund. Anzahl Zeilen = Zahl im Knopf; sichtbare + ausgefilterte Treffer = alle Treffer. Filter links lockern → der Treffer wandert ins Raster. Ein gesuchter Mix, der weder im Raster noch in der Liste steht, wurde von der Suche nicht geliefert.
- [ ] **Dauer unbekannt:** Treffer ohne Länge stehen im Raster mit «Dauer unbekannt» (auch bei hoher Mindestdauer). Watchlist-Quelle mit Auto-Download: solch ein Treffer landet im Eingang, wird nie automatisch geladen (Log-Zeile) – ausser die Datenbank kennt seine Länge schon (frühere Suche), dann gilt der normale Filter.
- [ ] **Details nachladen (auch «Schonend»):** Suche «Melbourne Shuffle 2012». Treffer mit Länge erscheinen sofort; über dem Raster läuft die rote Leiste mit Spinner «Details laden … 2 von 5» (Screenreader liest sie höflich vor). Jeder nachgeladene Treffer erscheint einzeln im Raster bzw. – zu kurz o.ä. – mit Grund in «N ausgefiltert»; die Zählzeile läuft mit; neben «Suchen diese Stunde» zählt «Details diese Stunde: n / 30» hoch (eigenes Kontingent, die Suchen bleiben unverändert; auch im Statusleisten-Tooltip bei «Heute»). Effekte reduziert → statische rote Markierung + Text. Während des Ladens neu suchen oder Entdecken verlassen → Laden endet sofort, der Rest steht mit «Dauer unbekannt» da. Backoff während des Ladens → gelbe Leiste «gestoppt: Backoff aktiv. Nicht geladen: N». *Detail-Abfragen pro Stunde* auf 2 setzen (201 → Validierungsfehler) → nach zwei Treffern «gestoppt: Stundenlimit der Detail-Abfragen erreicht», der Rest «Dauer unbekannt»; Suchen funktionieren weiter. 0 = keine automatischen Abfragen. «Mehr» hebt das Kontingent auf mind. 120, «Ohne Rücksicht» zeigt «∞». `installer-defaults.json` mit `max_details_per_hour` wird ignoriert. Einstellungen › Schonung › *Fehlende Details pro Suche laden*: Standard 10 (bei «Schonend»), 0 = aus, max. 30; «Mehr Treffer & Details» und «Ohne Rücksicht» laden alle.
- [ ] **YouTube-Tempo** (Einstellungen › Schonung): Schieber mit drei Stufen, Standard «Schonend». «Mehr Treffer & Details» ohne Rückfrage; Suche liefert bis 100 Treffer, danach werden alle Treffer ohne Länge nachgeladen (Log «Suchdetails: genaue Dauer für n von N Treffern geladen»). Statusleisten-Tooltip zeigt bei «Ohne Rücksicht» «∞» Suchen pro Stunde. `installer-defaults.json` mit `throttle.pace` wird ignoriert. «Ohne Rücksicht» (Maus und Pfeiltaste) fragt nach; «Abbrechen» lässt die Stufe unverändert; nach Bestätigung erscheint die rote Warnung (IP-Sperre möglich, Backoff bei 429 bleibt). Speichern → Badge in Entdecken, Suchkontingent «∞»; Klick aufs Badge öffnet den Tab. Andere Plattformen behalten ihre Pausen. Headless-Lauf (`--headless --run-watchlist`) schreibt bei Stufe ≠ Schonend eine Warnung ins Log und nutzt das Tempo.

### v0.13.0 (Import & Bibliothekspflege)
- [ ] **Import:** Bibliothek › *Import & Prüfung* › *Import*. Ordner mit gemischten Dateien wählen (*Durchsuchen* öffnet den nativen Ordnerdialog): HCLoader-MP3s mit ID-Tag, Dateien mit `[<11 Zeichen>]`/`[sc-…]` im Namen, eine Datei mit YouTube-Link im Kommentar, eine umbenannte Kopie eines Bibliothekssets, eine Datei ohne ID, eine kaputte Datei (z.B. umbenannte `.txt`). *Ordner einlesen* → Fortschritt «n von N Dateien»; *Anhalten* → «angehalten nach n von N», *Fortsetzen* liest nur den Rest. Netzwerk während des ganzen Imports aus (Flugmodus) → funktioniert gleich.
- [ ] **Vorschau:** Chips Alle/Neu/Passt zur Bibliothek/Duplikat/Unbekannt mit Zahlen; Spalte *Warum* nennt den Grund (ID im Tag/Dateinamen/Kommentar, Titel+Künstler+Länge = «wahrscheinlich», Audio-Fingerprint = «sicher»). Duplikate und Unbekannte lassen sich nicht anhaken; früher entfernte Sets sind nicht vorgewählt. Suchfeld und *Alle angezeigten wählen*/*Keine wählen* funktionieren. Alles per Tastatur bedienbar (Tab, Leertaste, Pfeiltasten zwischen den Tabs).
- [ ] **Lokale Dateien:** Ordner mit MP3s ohne jede ID (CD-Rips, eigene Aufnahmen) einlesen → Kategorie *Neu*, Grund «Keine Plattform-ID – wird als lokale Datei hinzugefügt», vorgewählt. Übernehmen → Bibliothek zeigt das Badge *Lokal*; Suche, Genre, Festival, DJ-Seite, Playlist-Export, Statistik («Lokale Datei» im Quellen-Ring), Lautheit und Player funktionieren; `archive.txt` bleibt unverändert; *Laden* ist nirgends möglich (auch nicht über «Fehlgeschlagen»/Warteschlange). Datei umbenennen, Ordner erneut einlesen → «Bereits in der Bibliothek» bzw. «Neu verknüpfen» (keine zweite Zeile). Danach dasselbe Set von YouTube laden → nach dem Fingerprint-Pass trägt der **Download** die Re-Upload-Markierung mit «Gleicher Mix»; die lokale Datei wird nie als die neuere markiert. Eine YouTube-MP3 desselben Sets importieren (Fingerprint an) → «Passt zur Bibliothek», nach dem Übernehmen als gleicher Mix verknüpft.
- [ ] **Übernehmen:** *n Dateien hinzufügen* → Rückfrage → Fortschritt → Meldung «n Sets sind jetzt in der Bibliothek». Die Sets stehen in der Bibliothek als geladen mit ihrem Pfad, ihre IDs stehen in `archive.txt`, Genre/Festival sind erkannt. Dateien sind unverändert (Änderungsdatum, Tags, Ort). Danach Suche nach einem dieser Sets → «geladen», Watchlist lädt es nicht erneut. Mit *In den Musikordner verschieben* (Standard aus, Einstellungen › Wartung) → Dateien liegen wie Downloads benannt im Musikordner, `.cue` daneben zieht mit.
- [ ] **Bibliothek prüfen:** Tab *Bibliothek prüfen*. Vorbereiten: eine geladene MP3 umbenennen, eine fremde MP3 in den Musikordner legen, bei einer MP3 die Tags leeren (z.B. Mp3tag), eine Zeile aus `archive.txt` löschen. *Bibliothek prüfen* → Abschnitte Fehlende Dateien (mit *Gefundene Datei verknüpfen*), Dateien nicht in der Bibliothek (*Importieren …*), Tag-Probleme (*Neu taggen*), Archivzeilen. *Alle n sicheren beheben* → Rückfrage → behoben; *Eintrag entfernen*/*Archivzeile entfernen* fragen nach. Es wird **nie** eine Datei gelöscht. Musikordner auf nicht erreichbarem Laufwerk → Hinweis, keine «fehlenden» Dateien.
- [ ] **Backup:** Einstellungen › Wartung › *Backup erstellen* → ZIP im Backup-Ordner (Einstellung *Backup-Ordner*, leer = Datenordner\backups); ZIP öffnen: `manifest.json`, `hcloader.db`, `config.yaml` **ohne** Passwörter/Tokens/Cookies, `archive.txt`, `meta\`. *Wiederherstellen …* → Dateidialog → Vorschau (Datei, Datum, Version, Anzahl Sets/Quellen/Playlists, ggf. «wird von Version x auf y aktualisiert») → *Wiederherstellen* → vorher entsteht `HCLoader-before-restore-….zip`, danach lädt die App neu, Daten wie im Backup, eigene Passwörter/Plex-Token bleiben. Backup eines älteren HCLoader (v0.12.0) wiederherstellen → wird migriert. Während eines Downloads → Hinweis «zuerst pausieren».
- [ ] **Neuer PC:** Backup auf zweitem Rechner (oder neuem Windows-Benutzer) wiederherstellen, Musikordner kopiert → Bibliothek vollständig, *Bibliothek prüfen* meldet nichts Fehlendes (gleicher Pfad) bzw. die Dateien lassen sich per Import neu verknüpfen.
- [ ] **Diagnose-Paket:** Einstellungen › Wartung › *Diagnose-Paket erstellen* → Explorer zeigt das ZIP; darin Logs, Versionen, Einstellungen, `errors.txt`. Suche im ZIP nach dem eigenen Windows-Benutzernamen, Passwörtern, Tokens, Cookie-Inhalten → nichts gefunden. Fehlerbildschirm (Backend beendet) → Knopf *Diagnose-Paket* zeigt den Hinweis auf `--diagnostics`; `HCLoader-Konsole.cmd --diagnostics` schreibt das Paket.
- [ ] **Härtung (Review/QA v0.13.0):** (a) Eine Datei `Qlimax 2019 [Hardstyle12].mp3` einlesen → *Neu*, «wahrscheinlich», Grund «sieht wie eine YouTube-ID aus …», **nicht** vorgewählt; angehakt übernommen → keine Zeile in `archive.txt`. Eine yt-dlp-Datei `Titel [<echte ID>].mp3` mit YouTube-Link im Kommentar → «sicher», vorgewählt. (b) *Bibliothek prüfen* nach einem Import fremder Dateien in den Musikordner → *Alle sicheren beheben* ändert diese Dateien **nicht** (Änderungsdatum, Name gleich); Rückfrage erwähnt «umbenannt oder verschoben». *Neu taggen* bei einer fremden Datei → Dialog listet Tags, Cover/Kapitel/CUE und Umbenennen; *Abbrechen* ändert nichts. (c) Während eines aktiven Backoffs (Status zeigt «Pause bis …») ein älteres Backup wiederherstellen → Backoff und Tageszähler bleiben. (d) Ein manipuliertes ZIP (z.B. `meta/C:x.json` oder eine 1-GB-Nullen-Datei) → «zu gross oder verdächtig gepackt», nichts geändert. (e) Während *Bibliothek prüfen* läuft: Import, Reparatur, Restore → «läuft schon». (f) Diagnose-Paket nach einem Plex-Fehler mit `X-Plex-Token` im Log → Token im ZIP maskiert (`***`). (g) Wiederherstellen-Dialog: Tab/Umschalt+Tab bleiben im Dialog.

### v0.14.0 (BPM & Tonart, intelligente Playlists, Abgleich mit Handy/USB)
- [ ] **Migration:** Update von v0.13.0 → im Datenordner liegt eine DB-Sicherung von vor der Migration; Bibliothek, Playlists, Weiterhören unverändert. `pip list` im venv zeigt `numpy`.
- [ ] **BPM nach Download:** Ein Uptempo-Set (ca. 200 BPM), ein Hardcore-Set (ca. 170–180) und ein Hardstyle-Set (ca. 150) laden → Spalte *BPM* zeigt nach kurzer Zeit 195–205 / 165–185 / 147–153 und einen Camelot-Code; **kein** Wert bei der Hälfte oder dem Doppelten (z.B. 100 oder 300). Tooltip: Median, Bereich über den Mix, Tonart; bei Tempowechsel im Mix ein sichtbarer Bereich.
- [ ] **Tags:** Mp3tag/foobar zeigt bei diesen Dateien `TBPM` (ganze Zahl) und `TKEY` (z.B. `Am`). Eine importierte Datei (v0.13.0-Import) bekommt mit Standard *Eigene Dateien* **keine** Tags, mit *Alle Dateien* nach *Alle neu messen* schon. Während das Set im Player läuft, wird es nicht getaggt (später nachgeholt).
- [ ] **Durchlauf:** Einstellungen › Wiedergabe › *BPM & Tonart* → *n neue messen* → Fortschritt, *Abbrechen* mitten drin → Meldung «abgebrochen nach n Dateien»; erneut starten setzt fort (Zahl «gemessen» steigt weiter, nichts doppelt). Ohne ffmpeg bzw. ohne numpy: klare Warnbox, kein Absturz. Beim App-Start läuft der Nachhol-Schritt «BPM und Tonart messen» in der Statusleiste mit.
- [ ] **Filter/Sortierung:** Bibliothek › Filter *Tonart* (mit Camelot-Code) und *BPM von/bis* (z.B. 190–) → nur passende Sets; Sortierung *BPM absteigend*; Kartenansicht zeigt «… BPM · 8A». M3U-Export der gefilterten Ansicht enthält genau diese Sets.
- [ ] **Genre-Hinweis:** Ein Set in «Unsortiert» mit ca. 200 BPM zeigt «≈ Uptempo?»; Klick setzt das Genre, ohne Klick bleibt es unsortiert. Schalter *Genre-Hinweis aus BPM* aus → Hinweis weg.
- [ ] **Intelligente Playlists:** Bibliothek › *Playlists* → *Neue intelligente Playlist*: Regel BPM 190–∞, zweite Regel Genre = Uptempo → Vorschau zählt live; auf «eine Regel» umschalten → Zahl steigt. Regel *Gehört = nein*, *Hinzugefügt in den letzten 30 Tagen*, *Tonart passt harmonisch zu Am*, *Plattform = Lokal* einzeln prüfen. Speichern; doppelter Name → Fehlermeldung im Dialog. Ein Set ≥ 30 s abspielen → *Gehört = nein*-Liste wird beim nächsten Öffnen kürzer. Löschen fragt nach.
- [ ] **Export:** *M3U* einer intelligenten Playlist → Datei im Playlist-Ordner; *Aktuell halten* in Einstellungen › Ablage → nach einem neuen passenden Download enthält die M3U das neue Set.
- [ ] **Abgleich vorbereiten:** USB-Stick (FAT32) und Handy-Ordner (MTP nicht, nur Laufwerksbuchstabe/SD-Karte) bereithalten. *Abgleichen* aus der Bibliothek → Ziel wählen (*Durchsuchen*), Quelle anhaken → Plan zeigt *Zu kopieren*, *Schon vorhanden*, freien Platz, Dateisystem. Ziel = Musikordner oder ein Ordner darin → Fehlermeldung.
- [ ] **Abgleich:** Limit 2 GB, *Neueste* → *Weggelassen (Limit)* > 0; *Abgleichen* → Fortschritt mit Dateiname, Dialog schliessen → läuft weiter, Toast am Ende. Auf dem Ziel: Ordner/Namen ohne verbotene Zeichen, `HCLoader.m3u8` spielt im Handy-Player, `.hcloader-sync.json` vorhanden. Zweiter Lauf → alles *Schon vorhanden*, nichts kopiert. Datei > 4 GB auf FAT32 → als «zu gross» weggelassen.
- [ ] **Abbrechen/Fortsetzen:** Grosser Abgleich, nach einigen Dateien *Abbrechen* → keine halben Dateien (`*.hcltmp` weg), nächster Lauf kopiert nur den Rest.
- [ ] **Entfernen:** Eigene Datei `meine.mp3` auf das Ziel legen. Quelle abwählen, *Abgewählte Dateien entfernen* an → Plan zeigt *Zu entfernen*; erster Klick fragt im Dialog nach (Knopf rot «Abgleichen und n entfernen»), zweiter Klick entfernt nur HCLoader-Kopien; `meine.mp3` und eine auf dem Ziel veränderte HCLoader-Kopie bleiben. Die Quelldateien in der Bibliothek sind unverändert (nur kopiert, nie verschoben).
- [ ] **Härtung (Review/QA v0.14.0):** (a) Ein Set mit Tempowechsel (z.B. 150 → 200 BPM) → Tooltip zeigt einen Bereich (z.B. «150–200»). Ein Ambient-/Intro-Track ohne Beat → BPM «unbekannt», kein Wert ausserhalb 140–230. (b) Eine Datei mit `TBPM` aus einem anderen Programm, *Alle Dateien* + *Alle neu messen* → vorhandenes `TBPM`/`TKEY` bleibt. (c) Karte der Playlist «Uptempo 200+» zeigt «BPM ≥ 200» (nicht «zwischen»), auch auf Deutsch. (d) Abgleich: Plan zeigt *Zu entfernen: n*, danach auf dem Ziel eine weitere HCLoader-Kopie löschen und *Abgleichen* → Hinweis «Ziel hat sich geändert», neuer Plan, nichts gelöscht. (e) Eigene `HCLoader.m3u8` auf dem Ziel oder die von HCLoader geschriebene von Hand ändern → bleibt; HCLoader schreibt `HCLoader (2).m3u8`. (f) App während eines grossen Abgleichs im Task-Manager beenden → nächster Plan zeigt die schon kopierten Dateien als *Schon vorhanden*; später entfernt *Abgewählte Dateien entfernen* sie wie alle anderen HCLoader-Kopien.
- [ ] **Tastatur/Effekte:** Editor und Abgleich-Dialog vollständig mit Tab/Enter/Leertaste bedienbar, Escape schliesst; mit *Effekte reduzieren* keine Animationen.

### v0.15.0 (DJ-Export, Befehlspalette, Einrichtungsassistent)
- [ ] **rekordbox:** Bibliothek › *DJ-Export* → *rekordbox* (Standard), Quelle *Ganze Bibliothek* plus eine intelligente Playlist → Vorschau zählt Tracks, Playlists, «mit Cue-Punkten», «mit BPM/Tonart». *Exportieren* → `HCLoader rekordbox.xml` im Export-Ordner; Hinweis zeigt, wie man in rekordbox einliest. In rekordbox 6/7: Einstellungen › Ansicht › Layout › *rekordbox xml* an, Einstellungen › Erweitert › Datenbank › *rekordbox xml* → Datei wählen → links unter *rekordbox xml* › *HCLoader* stehen die Playlists; Tracks importieren → BPM, Tonart, Genre, Album (Festival) stimmen, ein Set mit Tracklist hat Memory-Cues an den Trackbeginnen. Dateien mit Leerzeichen, Umlauten, `&`, `#`, `%` im Pfad werden gefunden (kein «Datei fehlt»).
- [ ] **rekordbox-Optionen:** *Hot Cues A–H* an → die ersten acht Zeitmarken als farbige Hot Cues; *Beatgrid aus BPM* an → Grid ab 0:00 (bei Sets mit gleichem Tempo brauchbar); beides aus → rekordbox analysiert selbst. Die rekordbox-Bibliothek (master.db) wird nie geändert – nur die XML-Datei.
- [ ] **Serato:** Format *Serato* → Ordner ist `Musik\_Serato_\Subcrates` (oder `_Serato_\Subcrates` auf dem Laufwerk der Musik). Exportieren → `HCLoader.crate` und `HCLoader%%<Name>.crate`; Serato DJ neu starten → Crate *HCLoader* mit Unter-Crates und allen Tracks. `database V2` und `neworder.pref` haben dasselbe Änderungsdatum wie vorher. Musik auf D:, Crates auf C: → Vorschau meldet «auf anderem Laufwerk, weggelassen: n» mit Hinweis.
- [ ] **Netzlaufwerk (UNC, manuell, noch nie mit echtem rekordbox geprüft):** Ein Set nach `\\NAS\Musik\…` verschieben (oder Zielordner auf eine Freigabe legen), *rekordbox* exportieren → in der XML steht `Location="file://localhost//NAS/Musik/…"`. In rekordbox einlesen → Track spielt, kein «Datei fehlt». Ergebnis (geht / geht nicht, rekordbox-Version) hier und in `docs/wiki/DJ-Export.md` nachtragen.
- [ ] **Überschreiben:** Denselben Export zweimal → zweiter Klick zeigt rot *Ersetzen* und die Liste der vorhandenen Dateien; erst der nächste Klick ersetzt. Abbrechen lässt die alten Dateien unverändert. Kein `.hcl-*.tmp` bleibt liegen.
- [ ] **M3U8/CSV:** *M3U8* → eine Datei pro Quelle, spielt in VLC/foobar. *CSV* mit *Semikolon* → öffnet in Excel (de-CH) korrekt in Spalten, Umlaute stimmen; ein Titel, der mit `=` beginnt, wird nicht als Formel ausgeführt.
- [ ] **Einstiege:** DJ-Export auch aus der DJ-Seite, aus *Playlists* (alle bzw. eine intelligente Playlist), aus Einstellungen › Ablage › *DJ-Export* und aus der Befehlspalette. Pfad zu lang (sehr tiefer Ordner) → verständliche Meldung, nichts geschrieben.
- [ ] **Befehlspalette:** Strg+K überall (auch im Suchfeld von Entdecken) öffnet die Palette; Strg+K oder Esc schliesst, der Fokus kehrt ins Suchfeld zurück. Ein normales «k» im Suchfeld öffnet nichts. «stat» → *Statistik* zuoberst, Enter öffnet sie. «csv» → Einstellung *CSV-Trennzeichen*, Enter öffnet Einstellungen › Ablage und hebt das Feld hervor. «down» → *Download-Warteschlange starten*. Ein DJ-Name → DJ-Seite; ein Mix-Titel → spielt im Mini-Player; ein Festival → Bibliothek mit diesem Suchbegriff. Ohne Eingabe stehen die zuletzt benutzten Einträge oben. *Tastenkürzel* zeigt die Übersicht.
- [ ] **Palette barrierefrei:** Nur Tastatur (Pfeile, Bild auf/ab, Enter, Esc), Tab bleibt im Eingabefeld; Screenreader (NVDA) liest Eingabe als Kombinationsfeld und die aktive Option vor. In Deutsch, Finnisch und Chinesisch findet die Suche die übersetzten Namen. Mit *Effekte reduzieren* bzw. Windows-Animationen aus: keine Einblend-Animation.
- [ ] **Einrichtungsassistent (Neuinstallation):** Frischer Windows-User bzw. leerer Datenordner → nach dem Start öffnet sich der Assistent. Sprache wählen → der Assistent wechselt sofort. *Werkzeuge*: `bin\deno.exe` umbenennen → «fehlt» mit passendem Lösungsweg (Portable/Installer/venv), zurückbenennen → *Erneut prüfen* zeigt «gefunden». Ordner wählen (*Durchsuchen*), relativer Pfad → Fehlermeldung im Ordner-Schritt. *YouTube-Tempo* nur *Schonend*/*Mehr*. Interessen Hardstyle + Defqon.1 → Vorschläge vorausgewählt, abwählbar. Analyse-Schalter. *Fertig* → Einstellungen gespeichert, Quellen in der Watchlist (kein Auto-Download, keine Suche beim Abschluss), Sprache der ganzen App gewechselt. *Ich habe schon Mixe* an → danach öffnet sich der Import (v0.13.0).
- [ ] **Überspringen/wieder öffnen:** *Assistent überspringen* oder Esc → nichts geändert, nächster Start ohne Assistent. Einstellungen › Allgemein › *Einrichtungsassistent öffnen* → wieder da.
- [ ] **Bestehende User:** Update von v0.14.0 → **kein** Assistent, nur einmal unten rechts der ruhige Hinweis «Neu: Einrichtungsassistent» (*Öffnen* / ×); nach einem Neustart kommt der Hinweis nicht mehr.

### v0.16.0 (Tracks im Mix erkennen)
- [ ] **Index aufbauen:** Einstellungen › *Track-Erkennung* → *Index aktualisieren*. Fortschritt «Indexiert … n / m», danach «n eigene Tracks im Index», Grösse in MB (Faustregel ~8 KB pro Minute Audio). Einzeltracks aus der Bibliothek (≤ 12 Min.) und aus dem *Zusätzlichen Track-Ordner* (MP3/FLAC/WAV, Unterordner) kommen hinein, Mixe nicht. Abbrechen → beim nächsten Mal weiter. CPU bleibt im Hintergrund niedrig, die App reagiert.
- [ ] **Mix erkennen (echtes Audio):** Ein Mix, der Tracks aus der eigenen Sammlung spielt → Bibliothek › ⋯ › *Tracks erkennen* → *Erkennen*. Dialog zeigt Schritt, Fortschritt und Restzeit (Ziel ~30–60 s pro Stunde Mix). Ergebnis: Zeitbereiche «0:00–2:39 Artist – Titel» mit Quelle *eigener Track* und Sicherheit. Zeitklick spielt den Mix ab dieser Stelle. Mindestens die meisten gespielten eigenen Tracks werden gefunden, auch wenn der DJ sie schneller/langsamer (bis ±8 %, mit und ohne Key-Lock) gespielt hat. Ergebnis (Treffer/verpasst, Pitch) hier notieren.
- [ ] **Pausieren/Fortsetzen:** Während des Scans *Pausieren* → «Pausiert bei x von y»; Dialog schliessen, App neu starten, *Fortsetzen* → macht ab dort weiter (nicht von vorn).
- [ ] **Prüfen:** Tastatur: Tab durch Zeilen, Enter/Leertaste auf ✓/✗ übernimmt bzw. verwirft, Artist/Titel ändern und Enter → gespeichert (Stift-Symbol). In einer Lücke *Track hinzufügen* (Zeit m:ss, Esc bricht ab). Vorhandene Trackliste (Kapitel/Beschreibung) füllt Lücken als *Trackliste*, Doppelte sind markiert. *Neu durchsuchen* behält Entscheide und Änderungen.
- [ ] **Schreiben:** *Alle übernehmen und schreiben* → CUE-Datei neben der MP3, ID3-Kapitel (z.B. in foobar2000/MusicBee sichtbar), Trackliste im Trackliste-Panel mit Quelle *erkannt*; Tracks-Suche findet die neuen Titel. Ein späterer *Tracklisten lesen*-Durchlauf überschreibt sie nicht. *Vorschläge verwerfen* → alte Trackliste ist wieder da, eine vorher fehlende CUE-Datei ist wieder weg.
- [ ] **Dienst (nur mit eigenem AudD-Schlüssel, kostet evtl. Geld):** **Vorher Preise, Limits und AGB auf audd.io prüfen** und in `docs/decisions.md` nachtragen. Dienst *AudD*, Schlüssel einfügen → «gespeichert» (Windows-Anmeldeinformationsverwaltung, Eintrag `HCLoader/recognition/audd`); ohne *Ausschnitte senden erlauben* wird nichts gesendet. Mit Zustimmung: *Dienst für Lücken* → höchstens die eingestellte Zahl Ausschnitte, nacheinander; Treffer mit Quelle *Dienst*. Zähler «n von 20 Anfragen in dieser Stunde» stimmt mit dem AudD-Dashboard überein.
- [ ] **Schlüssel nie sichtbar:** Nach dem Speichern bleibt das Feld leer; `config.yaml`, `logs\*.log`, Diagnose-ZIP und Log-Ansicht enthalten den Schlüssel nicht (Suche nach den ersten 6 Zeichen). Falscher Schlüssel → verständliche Meldung, Offline-Ergebnis bleibt.
- [ ] **Nie still überschreiben (Review):** Mix mit eigener, von Hand bearbeiteter CUE-Datei und ID3-Kapiteln → einige Vorschläge übernehmen → *Trackliste schreiben* → Rückfrage nennt CUE-Datei, Anzahl Kapitel und vorhandene Trackliste; *Abbrechen* lässt alles unverändert. *Ersetzen* → nur übernommene Tracks stehen in CUE/Kapiteln, offene bleiben offen. *Vorschläge verwerfen* → die alte CUE-Datei (Inhalt vergleichen) und die alten Kapitel sind zurück.
- [ ] **Verwerfen während des Scans:** Scan starten, nach einigen Sekunden *Vorschläge verwerfen* → kein Zwischenstand taucht wieder auf, *Erkennen* beginnt von vorn.
- [ ] **Speicher:** Task-Manager: Index mit ~1000 Tracks, Erkennung läuft → Speicher steigt um etwa den im Tab genannten Wert, sinkt nach dem Job wieder. Ein 30-Min.-Track im Track-Ordner wird ohne Speicherspitze indexiert.
- [ ] **Ordner weg:** USB-Stick mit dem Track-Ordner abziehen → *Index aktualisieren* → Hinweis «nicht erreichbar», Anzahl Tracks unverändert; Stick wieder einstecken → Hinweis weg.
- [ ] **Erkennungsqualität mit echtem Audio (noch offen, bisher nur synthetisch getestet):** 3 echte Mixe (Hardstyle, Hardcore, Uptempo, je ≥ 45 Min.), deren Tracks zum grossen Teil im Track-Ordner liegen. Notieren: erkannte / tatsächlich gespielte Tracks, falsche Treffer, Abweichung der Startzeiten (Ziel ≤ 15 s), Laufzeit pro Mix, Spitzen-RAM. Ergebnis hier und in `docs/wiki/Track-Recognition.md` › «Known limitations» eintragen.
- [ ] **Originale bleiben (Re-Review):** Mix mit eigener CUE und Kapiteln → übernehmen und schreiben → Mix aus der Bibliothek entfernen, *Datei behalten* → CUE und Kapitel sind wieder die eigenen. Variante: die MP3 vorher in einem Player geöffnet lassen (gesperrt) → Hinweis, daneben liegen `<mix>.cue.orig` und `<mix>.chapters.orig.id3`. Einstellung *Kapitel schreiben* zuerst aus, übernehmen, dann ein, nochmals übernehmen → Rückfrage nennt die Kapitel; *Vorschläge verwerfen* → Originalkapitel zurück.
- [ ] **Sprachen/Effekte:** Dialog und Einstellungs-Tab in Deutsch, Englisch, Finnisch, Chinesisch ohne abgeschnittene Texte; *Effekte reduzieren* → Fortschritt ohne Animation.

### Selbst-Update (Updater, Phase 7a/8) und Migration
- [ ] **0.15.0 → 0.16.0** (bzw. ältere → neueste): alte Version installieren, Daten anlegen (Bibliothek, Watchlist), dann «Update installieren» → Fortschritt, Neustart in die neue Version, Datenbank-Migration lief (Backup `hcloader.db.bak…` im Datenordner), Bibliothek/Watchlist/Einstellungen unverändert.
- [ ] Update-Dialog listet übersprungene Versionen mit je eigenen Highlights, Links öffnen im Standardbrowser.
- [ ] Update, während eine Datei (z.B. `.pyd`) gesperrt ist → Rückfall auf die alte Version, App startet weiter (Rollback).
- [ ] Portable: Update in `C:\Tools\HCLoader` funktioniert und behält `config.yaml`; Integritätsprüfung (SHA256) schlägt bei manipuliertem Download an.
- [ ] Setup einer neueren Version über die laufende installieren → sauberes Überschreiben, Daten bleiben.

## 4. Bekannte Grenzen (akzeptiert, kein Fehler)

- Installer und Portable sind **nicht signiert**: SmartScreen-Warnung beim ersten Start.
- Portable kann WebView2 nicht selbst installieren (nur Meldung mit Link); Fixed-Version-Runtime braucht `HCLOADER_SKIP_WEBVIEW2_CHECK=1`.
- Timetable-Text-Import: «Bühne: DJ 14:00»-Zeilen, unbekannte Bühnen in Klammern («DJ (Basement)») und Festival-App-Karten brauchen in der Vorschau einzelne Zellkorrekturen; Chat-Fusszeilen als «ignorieren» markieren.
- Erster YouTube-Zugriff kann durch Bot-Check/429 gebremst werden; das ist gewollt (Backoff statt Wiederholung).
- Neu taggen/Löschen einer Datei, die gerade analysiert/fingerprintet wird, kann einmalig scheitern; wiederholen.
- Der Lautstärke-Fallback kann nur absenken, nicht anheben (wenn Web Audio stumm bleibt).
- Relative M3U8-Pfade nutzen `\`; sehr alte Geräte/Player können das ablehnen (dann absolute Pfade wählen).
- Neue Uploads einer Auto-Download-Quelle landen beim Einlesen im Eingang (nicht direkt in der Warteschlange); der Index-Cursor kann bei gelöschten Videos Einträge überspringen.
- archive.org ist zurückgestellt (kein Support).
- Das Quell-ZIP für das Selbst-Update ist gross (ca. 90 MB), Update dauert entsprechend.
- Toasts brauchen Windows PowerShell 5.1 (Bestandteil von Windows); ohne wird nur geloggt.

## 5. Fehler melden

Bitte mitschicken:
- **Version** (Einstellungen › Wartung, oder Fenstertitel) und Variante (Installer/Portable, Windows-Version, Sandbox ja/nein).
- **Log:** Ordner `%APPDATA%\HCLoader\logs\` (letzte Datei `hcloader.log`); in der App «Protokoll kopieren». Keine Cookies/Tokens einfügen (sind nicht im Log, kurz gegenprüfen).
- **Screenshot** der Meldung oder Ansicht (Win+Shift+S) und kurz: Schritt-Nummer aus diesem Plan, erwartet vs. beobachtet.

Wohin: GitHub Issue im Repo `kellerict/HCLoader` oder die Liste direkt in der nächsten Claude-Session einfügen.
