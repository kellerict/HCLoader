# Changelog

All notable changes to this project are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), versioning follows [SemVer](https://semver.org/).
Entries are written in English from v0.2.1 on; older entries are in German.

Every version starts with `### Highlights` (3 to 6 one-line bullets for users), followed by
`### Added` / `### Changed` / `### Fixed` with short one-line bullets. Implementation details belong
in `docs/` and the wiki, not here. The app shows the Highlights; the rest appears after «Show all
changes». Full rule: `docs/RELEASING.md` › "Writing release notes".

## [Unreleased]

### Fixed

- Setup assistant: chosen genres and festivals are now clearly marked, with a check mark and a count per group.

## [0.16.0] - 2026-12-10

### Highlights
- **Recognise tracks in a mix**: offline against your own tracks, tempo changes up to ±8 %
- Review every proposal, then write CUE, ID3 chapters and the tracklist
- Optional recognition service (AudD) for gaps – off by default, your own key

### Added
- Track index of your own singles (library and an extra folder), about 8 KB per minute
- Resumable background scan with progress and remaining time
- Proposals merge with existing tracklists; your edits survive a new scan
- Service quota per mix and hour, backoff on refusals, consent before sending
- API key stored in the Windows Credential Manager, never logged
- Your own CUE files and chapters are only replaced after you confirm; Discard restores them
- Removing a mix but keeping its file puts your earlier CUE and chapters back

### Known limitations
- AudD is a paid third-party service: check its current pricing and terms yourself before enabling it
- Recognition quality on real recordings is still being verified on Windows; please report misses

## [0.15.0] - 2026-12-10

### Highlights
- **DJ export** for rekordbox and Serato, plus M3U8 and CSV
- Cue points from tracklists, BPM and key go with your mixes into rekordbox
- **Command palette**: press *Ctrl+K* to find views, settings, actions, mixes and DJs
- **Setup assistant** guides new users through language, folder, YouTube pace and analysis

### Added
- rekordbox XML with playlists, BPM, key and memory cues; optional hot cues and beat grid
- Serato crates under «HCLoader»; the Serato database itself is never changed
- One M3U8 per playlist, or one CSV table for spreadsheets
- Export the whole library, smart or saved playlists, genres, festivals or a DJ page
- Existing export files are only replaced after you confirm
- The palette remembers what you used last and works fully by keyboard
- Keyboard shortcut overview in the palette
- Setup assistant checks Deno and ffmpeg and explains how to fix them
- Watchlist suggestions from your genres and festivals, without any search
- Reopen the setup assistant in *Settings › General*

### Changed
- Existing users see a short one-time hint about the setup assistant instead of the assistant

## [0.14.0] - 2026-12-10

### Highlights
- **BPM and key** for every mix, measured offline – filter and sort the library by tempo and key
- **Smart playlists**: rules instead of lists, with a live count, that keep themselves up to date
- **Sync to phone or USB drive** with a size limit, skipping files that are already there
- Sync only removes files HCLoader copied there itself, and only after you confirm

### Added
- BPM column, BPM range and key filters, and BPM sorting in the library
- Tempo stays in the hard dance range 140–230 BPM, so no half- or double-time readings
- Optional TBPM/TKEY tags, by default only in files HCLoader downloaded itself
- Settings › Playback › BPM & key measures the existing library; cancel and resume at any time
- Unsorted mixes get a clickable genre hint from their BPM
- Smart playlist rules: genre, festival, DJ, year, upload, length, BPM, key, platform, played, added, title
- Smart playlists export as M3U and can be kept up to date like other playlists
- A set counts as played after 30 seconds
- Sync checks first what would be copied, skipped, left out or removed
- Fill order for the size limit: newest, random or recently played
- Sync writes an M3U with relative paths and follows FAT32/exFAT name rules
- Mixes with tempo changes show a BPM range; mixes without a clear beat stay «unknown»

### Changed
- The library header has a *Playlists* button for smart playlists and sync
- numpy is a new dependency; the app update installs it automatically
- Files or playlists you changed on the device are never overwritten or removed by sync

## [0.13.0] - 2026-12-10

### Highlights
- **Import your existing collection**, including files from no platform, and never download them again
- A preview sorts every file into new, matches library, duplicate or unknown – you choose what to add
- **Check the library**: missing files, stray files, broken tags and archive gaps, with *Fix all safe ones*
- **Backup and restore** in one file, with a preview and an automatic backup of the current state
- **Diagnostics bundle** for bug reports, with passwords and your user name removed

### Added
- Import reads tags, ids, comment links, file names and the length – fully offline
- Files without an id can be matched by their audio fingerprint
- Files from no platform are added as **local files** with a *Local* badge and are never downloaded
- A later download or import of the same set is matched to the local file by its audio
- Reading a large folder can be paused and continues where it stopped
- Imported files stay where they are unless you choose *Move files into the music folder*
- Library check offers relink, re-tag, archive fixes and import of stray files; it never deletes files
- Restore updates backups from older versions and keeps your current passwords
- A diagnostics button in Settings › Maintenance and on the error screen; also `--diagnostics`
- New settings: import defaults and the backup folder

### Changed
- Settings › Maintenance groups backup, import & check and diagnostics in their own sections
- A start error now writes a diagnostics bundle and names it in the message
- *Fix all safe ones* only re-tags files with HCLoader's own id tag; others one by one after a confirmation
- An id guessed from a file name is only a hint until a tag or the audio fingerprint confirms it
- Import, library check, repair and restore can no longer run at the same time
- Restore waits until a watchlist check and the library analysis and fingerprint passes have finished
- A guessed id never gets an archive line or an id tag

### Fixed
- Restoring a backup no longer resets the YouTube throttle, its backoff or its counters
- Restore checks backup files strictly and replaces the settings only once the new ones are ready
- An import that cannot move a file no longer leaves a half-added entry behind
- A new import of single files no longer shows files from the previous one
- Diagnostics bundles also remove tokens, cookies, passwords and API keys from log lines
- Dialogs keep the keyboard focus inside until they are closed

## [0.12.0] - 2026-12-09

### Highlights
- **Guided timetable import**: see how every pasted line was read and fix it in place
- Pick a meaning per column, or where stages and times come from in free text
- The import remembers your choices per festival and is no longer marked beta
- **Filtered out, explained**: a click on «N filtered out» in Discover lists every hidden result with its reason
- **YouTube pace** in Settings › Throttling: gentle (default), more results & details, or no consideration at your own risk
- **Results grow while you look**: missing lengths load one by one after the search («Loading details … 2 of 5»)

### Added
- Mark single lines as set, stage heading, day heading or ignored
- Time-zone offset, joining of wrapped lines and removal of MC credits when pasting
- Chat forwards, «TBA» slots and times in two zones are read correctly
- Discover: a summary per reason above the list of hidden results
- «More results & details» loads up to 100 results per search
- Discover loads missing lengths in the background after a search, also in «Gentle» (at most 10, adjustable)
- Detail lookups have their own hourly quota (default 30), shown next to «Searches this hour»
- Loading stops at once on backoff, a used-up quota or bot check; the rest stays «Duration unknown»
- A badge in Discover shows when the YouTube pace is not «Gentle»

### Changed
- Results without a known length are shown with a «Duration unknown» hint instead of being hidden
- The watchlist never downloads such a result automatically; it waits in the inbox
- «No consideration» asks for confirmation and shows a red warning; the backoff after HTTP 429 / bot check always stays

### Fixed
- View titles no longer get cut off in the smallest window (e.g. Finnish watchlist)
- An unchanged interpretation is no longer remembered for the festival
- Sorting by length no longer mixes up results without a length
- Shown geo-blocked results are checked against the length filter like everywhere else
- The watchlist uses a length already known from an earlier search instead of treating the video as unknown
- The status bar tooltip shows «∞» searches per hour with «No consideration», plus the detail lookups
- Installer defaults can no longer raise the YouTube pace; only the app settings can

## [0.11.0] - 2026-11-20

### Highlights
- **Calmer interface**: surfaces instead of frames, quieter labels, one main action per view
- Watchlist rows show *Check* and a «⋯» menu with read everything, edit and delete
- Library: *Tracks*, *DJs* and *Collector* sit next to the title, the numbers take one line
- Status bar shows «System OK» – click it for yt-dlp, Deno, ffmpeg and PO token
- Settings tabs come in five groups instead of one long list
- Discover: the keywords fold into one row that still lists the active ones

### Changed
- Genre in the library table is a coloured dot with text; a click still changes it
- Card status is a dot with text; the inbox no longer repeats «In inbox» on every card
- *Reset* in the settings only shows when a value differs from its default
- The backoff entry in the status bar only appears while a backoff is active
- A missing tool brings the single values back into the status bar
- The file path of a library row moved to its tooltip; the search still finds it
- Downloads: only the active and the failed entry keep a frame
- The sidebar no longer repeats today's count and the next check
- Menus work by keyboard: arrows move, Enter picks, Escape returns to the button
- Settings tabs: arrow keys move between tabs
- A second click on «⋯» closes its menu again

### Fixed
- The «Run history» title in the log is no longer cut off
- The «⋯» button of a library row showed the wrong tooltip
- Leaving the track search right after opening it no longer raises an error

## [0.10.2] - 2026-11-19

### Highlights
- Much more reliable timetable text import (still marked beta – check the preview)
- Post lines like «Swipe for more» or «Save the date» are reported, never imported as artists
- Stages in front of the sets of a line are understood («RED: 18:00 A, 19:00 B», «[BLUE] 20:00 …»)
- Area names in capitals between artist names («UNDERGROUND», «ENDSHOW») become stages
- Info lines like «Last entry 21:30» or «Parking info» are reported, never artists
- Your own maintenance jobs reliably take over from the automatic catch-up

### Changed
- Times followed by «Uhr» or «uur» keep the artist name clean
- App cards with stage and time on one line («MAINSTAGE · 22:00 - 23:00») are read
- App cards with an unknown stage on its own line become stages when the layout repeats
- «Bühne ROT» or «Scène PURPLE» headings give the stage «ROT» or «PURPLE»
- «Re-measure all» during the automatic loudness or fingerprint pass starts right after it

### Fixed
- Entry, parking, ticket and sponsor lines in four languages no longer become artists
- A user job could wait behind the automatic catch-up pass in a rare case
- Waiting for the maintenance worker no longer fails with an error after a long job
- Keyword suggestions no longer repeat a saved keyword in other letter case
- «Undo» after clearing keywords is reachable by keyboard

## [0.10.1] - 2026-11-19

### Highlights
- Festivals are now assigned automatically for existing libraries – no button needed
- Tracklists, loudness and fingerprints of older sets also catch up by themselves
- The catch-up runs quietly in the background, shown in the status bar, and can be stopped
- Shorter, readable release notes: highlights first, details on demand
- Discover: compact source menu with platform icons and a new «All» option
- Filter keywords: clear a whole box with one click, re-add saved ones as suggestions

### Added
- Source menu in Discover: one click shows all platforms with their icons
- «All» searches every enabled platform one after another, each with its own limits
- «Remove all» button in the include/exclude keyword boxes, with undo
- Saved keywords that are not in the box appear as suggestions to re-add
- Automatic catch-up after the start for sets downloaded with older versions
- Status bar shows which catch-up pass runs, with progress and a stop button
- A new festival list in an app update re-checks sets without a festival

### Changed
- Your own festival choices are never overwritten; a suggestion is never replaced by a weaker one
- Starting a maintenance job yourself pauses the automatic catch-up
- Release notes show only the highlights first, for every version
- Release notes of all versions since 0.5.0 rewritten to be short and plain

### Fixed
- Sets downloaded before festival detection existed no longer stay in «Other / unassigned»
- Italic text in release notes no longer shows literal asterisks
- Very long release-note bullets are cut after three lines, with «more» to expand

## [0.10.0] - 2026-11-19

### Highlights
- **Re-upload detection**: recognises the same mix uploaded again on another channel or platform
- Probable re-uploads are **marked in the library** – you decide, nothing is deleted automatically
- **Fingerprint your existing library** in the background, with progress and cancel
- **Mixcloud** as a new source: search, users and playlists, downloads
- **hearthis.at** as a new source: search, users and sets, downloads
- Every source has **its own throttle** – a block on one never stops the others

### Added
- New settings tab **Re-uploads** with an offline audio fingerprint after each download
- Library tag **RE-UPLOAD?** with *Keep both*, *Link as the same mix* and *Delete this newer file*
- Filter chip **Re-uploads** in the library, notes in Downloads and after a download
- Optional check by length and title before downloading, without extra requests
- Mixcloud search, user uploads and playlists in the watchlist, downloads
- hearthis.at search, user uploads and sets in the watchlist, downloads
- Settings tab **More sources** with a switch and its own throttle per source
- Status bar items for Mixcloud and hearthis.at while they are active
- Platform switch for four sources in Discover and saved searches
- Texts in all languages; wiki pages for re-uploads and supported sources

### Changed
- Fingerprints compare several parts of a set, so trimmed or noisy copies are found
- Sets that only share a track or the intro are not taken for re-uploads
- A block by Mixcloud or hearthis.at pauses only that source
- The next episode of a weekly show is no longer taken for a re-upload

### Fixed
- *Delete this newer file* only works while the original file is still there
- New option *Original missing – keep this copy* when the original is gone
- Deleting a set while it is fingerprinted no longer fails on Windows
- Mixcloud playlists and search stop paging at the right place

### Not included
- **archive.org** is postponed: yt-dlp does not support its collections or search

## [0.9.0] - 2026-11-18

### Highlights
- **Statistics view**: sets, hours and GB of your library by genre, festival, year and DJ
- **Downloads over time**, sources, most played tracks and watchlist activity, with a date filter
- **Windows notifications** for new sets and finished or failed downloads – bundled, with quiet hours
- A click on a notification **opens the app at the right view**
- **Plex and Jellyfin** rescan their library after downloads
- Media server tokens are kept in the **Windows Credential Manager**

### Added
- Statistics view with totals, charts per month, genre, festival, DJ and year
- Date range presets: all time, 12 months, 30 days, this year, custom
- File sizes of older libraries are measured once in the background
- Settings tab **Notifications** with switches per event and quiet hours
- **Send test** button for notifications
- Settings tab **Media server** for Plex or Jellyfin with **Test connection** and **Scan now**
- Texts in all languages; wiki pages for statistics, notifications and media servers

### Changed
- New navigation entry *Statistics*; log and settings moved to Ctrl+7 and Ctrl+8

## [0.8.0] - 2026-11-18

### Highlights
- **DJ pages**: every artist with sets, hours, festivals and years
- **Aliases and b2b**: spelling variants fold into one DJ, b2b sets count for everyone
- **Play all** sets of a DJ in the built-in player
- **Add a DJ to the watchlist** with one click
- **Playlist export (M3U8)** for festivals, genres, DJs, searches and checklists

### Added
- DJ list with search, sorting and a page per DJ
- Edit, merge, split or hide DJs – kept across updates
- Most played tracks per DJ from the tracklists
- Playlist export with relative paths, so playlists survive a moved music folder
- Saved playlists can update themselves after downloads
- Texts in all languages; wiki page for DJ pages and playlists

### Fixed
- Names like "Mark With a K" are no longer cut apart
- An MC is no longer counted as a b2b partner
- Hidden artists no longer appear as b2b partners
- The DJ index builds about three times faster on large libraries
- Playlist entries are written so every player reads them correctly
- A playlist deleted in Explorer is no longer recreated

## [0.7.0] - 2026-11-18

### Highlights
- **Loudness normalisation**: every set plays equally loud in the built-in player
- **ReplayGain tags** written into your files – the audio itself is never changed
- **Waveform seek bar** with tracklist marks: hover for the track, click to jump
- The player **remembers where you stopped** in every set
- **Continue listening**: your last unfinished sets at the top of the library
- **Sleep timer** with a gentle fade-out

### Added
- Offline loudness and waveform analysis after each download and for the whole library
- Loudness badge in the player and a configurable target loudness
- Player memory with *Ask*, *Automatic* or *Off*
- Sleep timer: 15, 30, 45, 60 minutes or end of the set
- New settings tab **Playback**
- Texts in all languages; wiki pages updated

### Fixed
- Tags are never written into the set that is currently playing
- The player falls back to normal playback if the audio engine stays silent

## [0.6.0] - 2026-11-18

### Highlights
- New **Tracks** search: find every set that plays an artist or track
- Click a timestamp to play the set from exactly that point
- **Tracklist** panel for every set with clickable timestamps
- **Most played tracks** across all your sets
- Tracklists come from chapters, descriptions and CUE files – offline, no extra requests

### Added
- Tracklists are read after every download and once for the existing library
- Fast search over thousands of sets
- Deleting a set also removes its tracklist
- External player mode tells you where to jump
- Texts in all languages; wiki page for tracklist search

### Changed
- Long descriptions are kept in full, so late tracklists are found

### Fixed
- Chapter titles no longer lose a closing bracket
- A damaged audio file no longer breaks the tracklist panel
- Local download errors now name the file and the cause

## [0.5.1] - 2026-11-18

### Highlights
- The installer installs the Microsoft WebView2 Runtime if it is missing
- Portable build: a clear message with a download link when WebView2 is missing
- Nothing changes on PCs that already have WebView2

### Added
- WebView2 check and silent install in the installer, also without admin rights
- Start check with a link to Microsoft's download page

### Changed
- The WebView2 installer is checked for Microsoft's signature at build time
- README and wiki mention the WebView2 step

## [0.5.0] - 2026-11-18

### Highlights
- **Festival collector**: a checklist of the expected sets of one festival edition
- Fill it from the organiser's playlist, a pasted timetable or by hand
- Missing sets are found in your library first, then searched gently one by one
- Only ticked and confirmed sets are downloaded, tagged with stage and set type

### Added
- Collector view in the library with status tiles, filters and a set table
- Import from the organiser's playlist, a pasted timetable or a shared file
- Timetable preview before import, with lines that could not be read
- Estimate of searches and time before the search starts
- Search pauses on a block and continues after a restart
- *Collect this edition* button in the festival view
- Settings for searches per hour and automatic confirmation
- Texts in all languages; wiki page for the festival collector

## [0.4.0] - 2026-11-18

### Highlights
- «Read everything (once)»: fetch the complete back catalogue of a channel, playlist or SoundCloud artist/set into the Inbox
- Gentle by design: paced page by page through the central throttle with its own hourly budget, automatic pause on backoff
- Confirmation with the estimated number of requests and time before anything starts; adjustable cap (default 2000 entries)
- Progress right at the source («Reading … 240 / ~486»), pause, resume and cancel
- Interrupted by a backoff, a restart or an error? It continues automatically where it stopped – also in scheduled runs

### Added
- «Read everything (once)» per watchlist source (channel, playlist, SoundCloud user or set; not for
  saved searches): reads the whole flat listing page by page up to `watchlist.backfill_max_entries`
  (default 2000, 100–10000). Every single page request goes through the throttle of the platform:
  backoff check, even pacing of `watchlist.backfill_requests_per_hour` (default 120 = one every 30 s,
  persisted across restarts) and the normal request spacing; the metadata lock is held per request,
  so searches and downloads keep working in between.
- Hits always go to the inbox, never into the download queue (also for auto-download sources);
  filters, de-duplication (never twice) and festival detection work exactly as for a normal check.
- Resumable: the position is stored after every page. Backoff, closing the app, a network error or
  the request budget of a scheduled run only interrupt it; it continues automatically 90 s after the
  next app start, after the next watchlist check and in headless runs (at most one hour's worth of
  requests per run). Pause waits for «Resume»; cancel discards the position (hits stay in the inbox).
  Three errors in a row pause the backfill with the error as a note.
- Confirmation dialog with the estimated requests and duration, based on the size reported by the
  last check (new: `item_count` per source, no extra request) or a conservative estimate.
- Bridge: `estimate_backfill`, `start_backfill`, `pause_backfill`, `cancel_backfill`, event `backfill`,
  `Source.backfill` and `Source.item_count` (docs/bridge-api.md).
- Settings tab «Schedule»: new section «Read everything (once)» (`watchlist.backfill_max_entries`,
  `watchlist.backfill_requests_per_hour`).
- Texts in all 19 languages.

### Changed
- Database migration 8 (`backfills` table, `sources.item_count`) with the automatic pre-migration
  backup.
- The watchlist check and the backfill share one ingestion step (`watchlist.Ingest`).

### Fixed
- Uninstall could hang while removing the scheduled task; the cleanup now gives up after 60 s. Installer messages respect silent mode.
- Installer upgrades only close HCLoader's own processes (python.exe, pythonw.exe, deno.exe in the install folder), never other programs that merely have one of its files open.

## [0.3.0] - 2026-11-18

### Highlights
- Festivals & series: HCLoader recognises festival, year, stage and set type (Defqon.1, Qlimax, Dominator, Q-dance Radio …) – offline, no extra requests
- Library «Group by» festival, genre, artist or year – festival tiles with a year timeline and sets per stage
- Click the festival badge to correct or confirm an assignment; the file is retagged right away
- Album tag = edition (e.g. «Defqon.1 2024») so Plex/Jellyfin group sets as albums (switchable)
- New settings tab «Festivals & series» with an editable list of 35 festivals and shows and a one-click pass for your existing library

### Added
- Festivals & series (backend): built-in, editable list of 35 hard dance festivals, radio shows and
  podcasts (`app/data/series.yaml`: Defqon.1 incl. Australia/Chile/at Home, Qlimax, Dominator,
  Masters of Hardcore, Thunderdome, Q-dance Radio, Hardstyle Mag Podcast …), stored in the database
  (migration 7 with automatic pre-migration backup). Updates of the list never overwrite series you
  edited, hid or added.
- Offline detection of festival/series, edition year (title, else upload year), variant, stage (RED,
  BLUE, BLACK, UV, Mainstage …), set type (live set, closing ceremony, endshow, warm-up, anthem,
  episode …) and episode number with a confidence score; below the threshold it is only a suggestion.
  Runs on new search and watchlist results and after each download; manual values are never
  overwritten.
- One-off «Assign festivals» pass over the existing library (background, progress events, cancellable).
- New tags `TXXX:FESTIVAL`, `TXXX:EVENT_YEAR`, `TXXX:STAGE`, `TXXX:SET_TYPE`, `TXXX:EPISODE`; album tag =
  edition (e.g. «Defqon.1 2024») when `storage.album_from_edition` is on (default). Re-tagging removes
  stale frames and keeps foreign ones.
- Path placeholders `{festival}`, `{event_year}`, `{stage}`; empty values are tidied away. The default
  path template is unchanged.
- Settings section `festivals` (detection on/off, confidence threshold, upload year fallback,
  description matching, extra stages and set-type keywords) and `storage.album_from_edition`.
- Bridge API for the coming UI: `get_series`, `save_series`, `delete_series`, `reset_series`,
  `get_festival_options`, `get_library_groups`, `set_festival`, `reset_festival`, `detect_festival`,
  `get_festival_status`, `assign_festivals`, `cancel_assign_festivals`; event `festival_assign`;
  library items carry `festival` / `festival_suggestion` (docs/bridge-api.md).
- Library: «Group by» switch (none · genre · festival · artist · year), remembered between starts.
  The festival view shows one tile per series (kind, number of sets, year range) – click a tile for
  the editions as a year timeline and the sets grouped by stage. Search and filters keep working;
  entries without a festival sit in «Other / unassigned».
- Festival badge on library entries (edition + stage). Click it to pick the series (searchable),
  year, variant, stage and set type, or to go back to automatic; the file is retagged right away.
  Uncertain detections appear as dashed suggestions with a one-click «accept».
- Settings tab «Festivals & series»: detection options and threshold, own stage names and set-type
  terms, a title test field, «Assign festivals now» with progress and cancel, and the series list
  (built-in or own, on/off, aliases, kind, default genre; add, edit, delete, hide, reset).
  `storage.album_from_edition` is explained there and under «Storage & tags»; the path preview
  offers `{festival}`, `{event_year}` and `{stage}`.
- All new texts in every UI language.

### Changed
- Library: the «By genre» checkbox became the «Group by» switch; a saved «By genre» choice is kept.

## [0.2.1] - 2026-11-17

### Highlights
- Readable release notes in the app: highlights first, all changes on demand
- The update dialog lists every skipped version with its own highlights, newest first
- Links in the release notes open in your system browser
- Release notes of every version are readable offline under Settings › Maintenance, with ‹ Older / Newer ›

### Added
- Settings › Maintenance › «Release notes»: browse the notes of every version from the CHANGELOG.md
  shipped with the app (offline), newest first, with ‹ Older / Newer ›, a version list and "x of n";
  the installed version is marked and shown first. Same calm view as the update dialog: highlights,
  «Show all changes» on demand. Bridge method `get_release_notes()`.
- Update check: when an update is available, one extra request to the GitHub release list fills in
  the notes and dates of all versions between the installed and the offered one (drafts and
  pre-releases are skipped; on any error only the offered release is shown). Without GitHub
  releases the sections of the tag's `CHANGELOG.md` are used. The list survives a restart while an
  update is ready.
- Bridge method `open_url(url)`: opens `https://` links on github.com (or the update repo's host) in
  the system browser; every other target is refused. In the app all `target="_blank"` links go
  through it.

### Changed
- Update dialog («Changes»): shows the version, its date and its highlights (at most 8 bullets)
  instead of the whole text; «Show all changes» expands the full notes, «Release on GitHub» opens
  the release page in the browser. Skipped versions are listed newest first.
- Release notes are rendered as Markdown (headings, lists, **bold**, `code`, tables, quotes, rules,
  `https://` links). All text is escaped; raw HTML and other link schemes are never rendered.
- CHANGELOG entries are written in English from this version on.

### Fixed
- Dialogs: Enter on a link or button inside the dialog text no longer triggers the primary button.

## [0.2.0] - 2026-11-17

Mehrsprachige Version. / Multilingual release.

**Highlights**
- 19 Sprachen, Englisch als Standard: Englisch, Deutsch (Schweizer Schreibweise), Chinesisch (vereinfacht), Hindi, Spanisch, Französisch, Bengali, Portugiesisch (Brasilien), Russisch, Indonesisch, Niederländisch, Flämisch (Belgien), Schwedisch, Norwegisch (Bokmål), Finnisch, Litauisch, Lettisch, Estnisch und Fränggisch (Spass-Dialekt). Wechsel sofort, ohne Neustart. / 19 languages, English default, live switching.
- Schriften je Schriftsystem (Devanagari, Bengalisch, Chinesisch, Kyrillisch …) und Layout für lange Texte. / Script-specific fonts.
- Installer: Seite «Datenschutz und Netzwerkzugriffe» mit abwählbarer Update-Prüfung beim Start. / Installer privacy page with an opt-out update-check checkbox.
- Automatische Releases: neue Version + CHANGELOG-Abschnitt auf `main` → Tag, Release und Assets. / Automatic releases from `main`.
- Öffentliche Roadmap (v0.2.0 – v0.10.0) im Wiki und als GitHub-Milestones; Wiki im App-Look. / Public roadmap and redesigned wiki.

### Added
- Mehrsprachige Oberfläche: Sprache unter Einstellungen › Allgemein
  (`general.language`, Standard Englisch, «Automatisch» = Windows-Anzeigesprache).
  19 Sprachen: Englisch, Deutsch (Schweizer Schreibweise), Chinesisch (vereinfacht), Hindi,
  Spanisch, Französisch, Bengali, Portugiesisch (Brasilien), Russisch, Indonesisch, Niederländisch,
  Flämisch (`nl-BE`, «Vlaams (België)»), Schwedisch, Norwegisch (Bokmål), Finnisch, Litauisch,
  Lettisch, Estnisch und Fränggisch (Spass-Dialekt; wird von «Automatisch» nie gewählt, fehlende
  Texte fallen auf Deutsch zurück). Der Wechsel wirkt sofort, ohne App-Neustart. / Multilingual UI:
  language picker in Settings › General, English default, 19 languages incl. Flemish and the
  Fränggisch fun dialect.
- Sprachkataloge können eine Rückfallsprache angeben (`_meta.fallback`, z. B. `de-x-frk` → `de`
  → `en`). Regionale Varianten wie `nl-BE` enthalten nur die abweichenden Texte (Rest aus `nl`);
  «Automatisch» wählt `nl-BE` bei belgisch-niederländischer Systemsprache.
- Installer: Seite «Datenschutz und Netzwerkzugriffe» nach der Ordnerwahl – beschreibt, welche
  Dienste HCLoader kontaktiert (GitHub/PyPI für Update-Prüfungen beim Start, YouTube/SoundCloud nur
  auf Aktion, keine Telemetrie) und bietet «Beim Start nach Updates suchen» zum Abwählen an
  (still: `/UPDATECHECK=0`). Die Wahl gilt für eine neue Konfiguration (`installer-defaults.json`),
  eine bestehende bleibt unverändert – bei einem Upgrade zeigt die Seite deshalb einen Hinweis statt
  der Checkbox. Weitere Installer-Sprachen: es, fr, pt-BR, ru, nl, fi, nb (sv,
  falls Inno Setup sie mitbringt).
- Release-Automatik: Ein Push auf `main` mit neuer Version (`__version__` ohne Tag) und
  CHANGELOG-Abschnitt `## [X.Y.Z]` erstellt nach erfolgreichem Build und Smoke-Test Tag, Release
  (Notizen aus dem CHANGELOG) und Assets (`docs/RELEASING.md`).
- Datum, Zahlen, Dauer und Dateigrössen im Format der gewählten Sprache (Intl).
- Meldungen des Backends (Validierung, Fehler, Toasts, Protokoll, Kommandozeile) in der gewählten
  Sprache. Leitfaden für Übersetzungen: `docs/TRANSLATING.md`.

### Changed
- Tests lesen Navigationstexte über `textContent` (die Navigation ist per CSS in Grossbuchstaben).
- Standardsprache ist Englisch, auch für bestehende Installationen ohne Spracheinstellung.
  Daten bleiben sprachneutral (Genre «Unsortiert», Ordner, Tags, Datenbank).

### Fixed
- Plural-Formen richten sich nach der Sprache, aus der ein Text tatsächlich stammt (fehlt eine
  Übersetzung, gelten die Regeln der Rückfallsprache, z. B. Englisch statt Russisch).
- Headless-Lauf: der Backoff-Hinweis erscheint in jeder Sprache nur einmal in der Lauf-Notiz.
- Portable-Version: der bgutil-PO-Token-Provider lief nach dem Verschieben bzw. Entpacken an einem
  anderen Ort nicht mehr (`Could not find package 'lru-cache'`). Der Provider wird jetzt mit dem
  hoisted Linker von Deno ohne Links installiert (`deno install --node-modules-linker=hoisted`, Deno ≥ 2.8) und
  nach jeder Installation geprüft (`scripts/hoisted_node_modules.py`). Bestehende Installationen werden
  bei `fetch_binaries.ps1` bzw. beim Selbst-Update neu aufgebaut; ein `deno.exe` älter als 2.8 wird ersetzt.

## [0.1.0] - 2026-11-17

Erste öffentliche Version. / First public release.

**Highlights**
- Entdecken: YouTube- und SoundCloud-Suche mit Filtern (Dauer, Jahr/Zeitraum, Keywords, Genre, Kanal-Blacklist), Duplikat-Erkennung über Plattformen.
- Watchlist für Kanäle, Playlists (auch rückwärts), SoundCloud-Künstler/-Sets und gespeicherte Suchen; Eingang, Auto-Download, In-App-Intervall und Windows-Aufgabenplanung (headless).
- Downloads: sequenzielle Warteschlange mit Fortschritt, Pausen, Lauf-/Tageslimits und Backoff pro Plattform (YouTube schonen).
- MP3 320 bzw. Original, ID3v2.4-Tags, quadratisches Cover, CUE und ID3-Kapitel; Ordnerstruktur für Plex/Jellyfin.
- Bibliothek mit eingebautem Mini-Player (Kapitel-Sprungmarken, Trackliste) oder Standardplayer, Genre per Klick ändern (Datei wird verschoben), Neu taggen, Löschen.
- Protokoll mit Lauf-Historie, Wartung (yt-dlp-Update, DB-Backups), Selbst-Update mit Rollback.
- Windows-Installer `HCLoader-Setup-0.1.0.exe` (pro Benutzer, ohne Admin-Rechte, Startmenü, Deinstallation) – empfohlen; Portable-ZIP als Alternative. / Windows installer (per user, no admin rights) – recommended; portable ZIP as alternative.
- Portable-Build mit eingebettetem Python, Setup per `setup.ps1`, Dark-Hardcore-UI mit App-Icon.


### Added
- Windows-Installer (Inno Setup 6, `installer/HCLoader.iss`): `HCLoader-Setup-<version>.exe` installiert
  pro Benutzer nach `%LOCALAPPDATA%\Programs\HCLoader` (ohne Admin-Rechte), mit Startmenü-Eintrag,
  optionaler Desktop-Verknüpfung, «HCLoader starten» am Ende und Deinstallation. Inhalt = Portable-Build
  ohne `portable.txt`, Daten daher in `%APPDATA%\HCLoader`. Ein neueres Setup installiert über die
  bestehende Version (schliesst HCLoader, ersetzt die Programmordner). Die Deinstallation entfernt den
  ganzen Programmordner (auch `_previous*`, Caches) und die geplante Aufgabe dieser Kopie, nie
  `%APPDATA%\HCLoader` oder die Musik. Das Selbst-Update erkennt installierte Kopien (Modus `installed`,
  pip im mitgelieferten Python wie bei der Portable-Version). `portable.yml` baut das Setup aus dem
  Portable-ZIP, prüft die Pfadlänge (MAX_PATH), testet Installation, Upgrade und Deinstallation und
  hängt das Setup bei Tags an das Release (inkl. `SHA256SUMS`).
- Selbst-Update von HCLoader über GitHub-Releases: Prüfung einmal pro Start (abschaltbar,
  `maintenance.check_app_updates_on_start`), Banner «Version x verfügbar – Herunterladen / Änderungen /
  Später», Download und Vorbereitung im Hintergrund erst nach Klick (Fortschritt), «Jetzt neu starten» bzw.
  Einspielen beim Beenden (`maintenance.apply_update_on_exit`). Updater `scripts/apply_update.ps1` mit
  Rollback, pip/`fetch_binaries.ps1` nur bei Bedarf, Daten und Musik bleiben unberührt; Git-Checkouts
  werden nur informiert. Abschnitt «App-Update» im Wartung-Tab, Repo als Setting `maintenance.update_repo`.
  Bridge `get_update_status`, `check_update`, `download_update`, `cancel_update`, `apply_update_now`,
  Events `update`, `update_progress`. Release-Ablauf in `docs/RELEASING.md`; `portable.yml` hängt bei Tags
  Portable-ZIP, Source-ZIP und `SHA256SUMS` an das Release.
- Automatische Sicherung vor jeder Datenbank-Migration (`backups/hcloader-premigrate-v<alt>-to-v<neu>-<ts>.db`,
  die 5 neuesten bleiben, eigene Rotation). Eine neuere Datenbank in einer älteren App zeigt eine klare
  Meldung statt eines Absturzes.
- Version zentral in `app/__init__.py` (`__version__`), `pyproject.toml` liest sie dynamisch.
- Phase 8 Player (Backend): Einstellung `player.mode` (`internal`/`external`, Default `internal`), Bridge
  `get_media(id)` (prozentkodierte `file:`-URL, Cover-Cache unter `cache/covers/`, Kapitel aus Sidecar > ID3 CHAP > CUE)
  und `play_external(id)` (Standardplayer). Nur lokale Dateien innerhalb des Zielordners, kein Netzwerk.
- `--smoke` nimmt SoundCloud-Permalinks an (auflösen über den Throttle, dann Download per ID).
- yt-dlp-Cache im Datenordner (`cache/yt-dlp`); `curl-cffi` als Extra von yt-dlp (Impersonation gegen
  SoundCloud-403).
- Phase 7a SoundCloud als zweite Plattform (Backend): Suche `scsearch` (`search(query, {platform})`),
  Watchlist-Quellen `soundcloud.com/<nutzer>` (liest `/tracks`, neueste zuerst, inkrementell),
  `…/sets/<set>` (inkl. «Neueste stehen hinten») und SoundCloud-Suchquellen, Download mit eigenem
  Throttle (Zähler, Backoff, Pausen, Prozess-Locks pro Plattform; ein 429 von SoundCloud sperrt
  YouTube nicht und umgekehrt, die Warteschlange lädt die freie Plattform weiter). DB-Migration 5
  (`platform`, `url`, `channel_url`, `preview`, `sources.platform`, `sources.name_auto`), IDs `sc:<id>`,
  Dateiname `[sc-<id>]`, Archiv `soundcloud <id>`, Tags `TXXX:SOUNDCLOUD_ID` / `SOURCE=SoundCloud`,
  Platzhalter `{platform}`. Go+-Vorschauen werden verworfen («Nur Vorschau (Go+)»). Vermutliche
  Duplikate über Plattformen (`duplicate_of`, Option `filters.hide_cross_platform_duplicates`), nie
  automatisch geladen. Einstellungen `soundcloud.*`, `download.keep_original_soundcloud`.
  `get_status().platforms`, `clear_backoff(platform?)`, `get_queue().platform_blocked`.
  Erweiterte SoundCloud-Extractoren für flache Listen: Metadaten ohne Zusatz-Request, kein
  HEAD-Request pro Treffer.
- Quellen-Namen automatisch vorschlagen: `suggest_source(url_or_query, type_hint?)` (ohne Netzwerk),
  `sources.name_auto`; die nächste Prüfung ersetzt einen unveränderten Vorschlag durch den echten
  Kanal-/Nutzer-/Playlist-Namen aus der flachen Liste (Event `source` mit `name`).
- Phase 6 Portable-Version: `scripts/build_portable.ps1` baut `dist\HCLoader\` (Windows-embeddable-Python
  3.12 amd64 mit pip, Abhängigkeiten, App, `bin\` mit Deno/ffmpeg/bgutil-Provider, Lizenzen) und mit
  `-Zip` `HCLoader-portable-<version>-win64.zip`. Starter `HCLoader.vbs` (ohne Konsole),
  `HCLoader-Konsole.cmd` (Fehlersuche), `Verknuepfung-erstellen.cmd`. Portable-Modus über
  `portable.txt`: Daten in `<App>\data\` (Reihenfolge `HCLOADER_HOME` > Portable > `%APPDATA%`),
  relativer Zielordner relativ zum App-Ordner. Update-Knopf aktualisiert das eingebettete Python.
  Aufgabenplanung erkennt einen verschobenen App-Ordner (`path_mismatch`, Hinweis + «Aufgabe neu
  anlegen», Toast beim Start). Download-Markierung (Mark of the Web) der .NET-DLLs wird beim Start
  entfernt. `get_versions` liefert `app_dir`/`portable`. Workflow `.github/workflows/portable.yml`
  (Tags `v*`, manuell, Arbeitsbranch) mit Rauchtests vor und nach dem Verschieben, ZIP als Artefakt.
  `fetch_binaries.ps1` mit `-BinDir`/`-Python`/`-LicenseDir`.

### Fixed
- Review Phase 7a/8/Selbst-Update: **M1** ein geo-gesperrter SoundCloud-Track (`policy: BLOCK`) bricht
  Suchen, Nutzer-Listen und Sets nicht mehr ab, er erscheint mit Filtergrund «Nicht verfügbar (Region)»
  (`videos.geo_blocked`, DB-Migration 6); **M2** Fähigkeitsprüfung der yt-dlp-SoundCloud-Interna
  (Methoden, Attribute, Signaturen) und Rückfall auf das Originalverhalten bei Laufzeitabweichungen;
  **M3** SoundCloud-403 nach dem client_id-Refresh (Datadome) gilt als Bot-Prüfung → Backoff nur für
  SoundCloud (404/CDN-403 nicht); **M4** Updater prüft vor jeder Änderung per Rename-Probe, ob alle
  Einträge verschiebbar sind, und trägt Einträge vor dem Verschieben ins Rollback-Journal ein.
  **m1** kein Updater-Start beim Abmelden/Herunterfahren; **m2** Journal `in_progress.json` +
  Wiederherstellung (`-Recover`) beim nächsten Start, `_previous` bleibt nach einem nicht sauberen Lauf
  erhalten; **m3** Updater wartet auf einen laufenden Headless-Lauf (Lauf-Lock); **m4** SoundCloud-`resolve`
  ohne Extractor-Retry; **m5** Backoff-Stufe pro Plattform nach erfolgreicher Watchlist-Prüfung
  zurückgesetzt, Headless-Exit-Code ohne abgeschaltete Plattformen; **m6** Download-Adressen nur https auf
  GitHub-Hosts, `SHA256SUMS` fail-closed, Banner «ohne Prüfsumme»; **m7** fremdes `update_repo` im Banner;
  **m8** Neustart mit `-X utf8`; **m9** `fetch_binaries.ps1`/`build_portable.ps1`: Längenprüfung gegen
  Content-Length, relative Pfade gegen `$PWD`. Nits: `wiki.yml` nur `main`, `portable.yml` ohne
  Arbeitsbranch, Manifest im `try`, `update.lock` als Lebenszeichen, lange Pfade beim Löschen von `_previous`.
- Windows-CI: Prozess-Locks (Named Mutex) nie besessen, Freigabe per `CloseHandle` aus jedem Thread,
  zusätzlich prozessintern exklusiv; Tests plattformneutral (Pfadtrenner, `?` in Dateinamen,
  Gross/Klein-Dateisystem, Loopback, Zeitstempel kurz nach 1970).
- QA 7a/8: `enqueue` lehnt Go+-Vorschauen und regionsgesperrte Tracks ab (`skipped_unloadable`);
  Update-Banner als Leiste über dem Inhalt (verdeckt keine Knöpfe mehr); Meldung «neuere Datenbank»
  nur einmal auf stderr.
- Review Phase 5: **M1** Neu-Taggen behält fremde ID3-Frames (BPM, Key, Rating, ReplayGain, Lyrics …);
  **m1** zu langer Pfad beim Neu-Taggen als saubere Fehlermeldung; **m2** nicht erreichbarer Zielordner
  (`get_library_status`, `unknown`, Banner, Timeout-Prüfung); **m3** «Nur Eintrag entfernen» für Dateien
  ausserhalb des Zielordners; Hinweise n1-n7, n12, n13 (gemeinsamer Dateisperre, .cue vor MP3, Gross/Klein-
  Umbenennung, Aufräumen nach fehlgeschlagenem Verschieben, desktop.ini/Thumbs.db, Backup-Namensmuster,
  lesbarer Job-Name, Sidecar-Name mit Hash, CI `HCLOADER_REQUIRE_NETWORK`). UI: Felder «Zielordner»/«Pfadmuster»
  volle Breite, Trefferzeile ohne Umbruch, Bibliothek-Grösse unter 1 MB in KB.

### Added
- Phase 5 Backend: Bibliothek (`core/library.py`: `get_library(filters)` mit Suche/Genre/Kanal/Jahr/
  `missing`, `open_folder` mit Explorer-Markierung, `retag` ohne Netzwerk inkl. Verschieben nach
  aktuellem Pfad-Template, `delete_library_item` mit Pfadprüfung und Aufräumen), Metadaten-Sidecar
  (`<app_home>/meta/<id>.json`), Protokoll (`get_log(filters)`, Log-Historie aus der Logdatei, `Run.duration`,
  Event `run`), gültige CUE-Dateien (Raster, erster Track 0, max. 99 Tracks, Kapitel hinter dem Ende
  verworfen), DB-Backup-Aufbewahrung (letzte 10), `run_update(executable=…)` auf fremdem venv,
  Abnahmetests (CUE-Validator, echtes venv-Update mit Marker `network`). `next_run` der Aufgabe aus
  `schtasks /Query /XML` (Review Phase 2 n7).
- Phase 4 Backend: Watchlist (`core/watchlist.py`: inkrementelle Prüfung bis zum ersten bekannten
  Video, Filter, Eingang bzw. Auto-Download, Backoff bricht den Lauf ab), API `save_source`,
  `check_sources` (Events `source`, `watchlist_done`), `get_inbox`, In-App-Intervall
  (`WatchlistScheduler`, `Status.next_check`), Headless-Lauf `--headless --run-watchlist`
  (`app/headless.py`, Exit-Codes 0/1/2/3/4, ein `headless`-Run-Eintrag, PO-Token-Server selbst
  starten/stoppen, `max_downloads_per_run`), Watchlist-Lock.
- Aufgabenplanung per XML (`StartWhenAvailable`, Akku erlaubt, `IgnoreNew`, 6 h; Review Phase 2 n6).

- Playlist-Option «Neueste stehen hinten» (`Source.newest_last`, DB-Migration 3): liest die letzten
  N Einträge rückwärts (`playlist_items "-1:-N:-1"`), damit neue Videos am Ende langer Playlists
  gefunden werden; kostet ca. 1 Request pro 100 Einträge (siehe `docs/decisions.md`).

### Changed
- Review Phase 1: **N3** Mutex im Namensraum `Global\` (Rückfall `Local\`, dann Datei-Lock);
  **N5** Request-Abstand, Suchzähler und Backoff-Eskalation prozessübergreifend (DB-State unter
  Datei-Lock).
- Review Phase 3 Runde 2: **R2-m1** Request-Abstand nach dem Warten auf den Metadaten-Lock erneut
  erzwungen; **R2-n1** `url`/`url_transparent` werden abgelehnt; **R2-n2** Metadaten-Lock
  prozessübergreifend; **R2-n3** `redact` für `@` im Passwort und Proxys ohne Schema; **R2-n4**
  Shutdown vor `activation.stop()`; n5/n7 zurückgestellt (docs/decisions.md).

### Fixed
- Review Phase 4:
  - **M1** Die Watchlist bricht nur noch bei Videos ab, die **diese Quelle** schon gesehen hat
    (DB-Migration 4 `source_videos`). Aus einer Suche oder einer anderen Quelle bekannte Videos werden
    übersprungen und, falls noch `new` und passend, in den Eingang bzw. die Queue gelegt. Die erste
    Prüfung einer Quelle bricht nie ab.
  - **m1** Headless (HTTP-Modus) benutzt den PO-Token-Server der offenen GUI mit, statt mit Exit 1 abzubrechen.
  - **m2** Die geplante In-App-Prüfung zeigt keinen Toast, wenn die Aufgabe gerade prüft, sondern wartet
    10 min. Der Laufmarker `watchlist_running_since` wird beim Start gesetzt.
  - **m3** `watchlist_last_run` nur nach mindestens einer erfolgreichen Quelle, sonst neuer Versuch nach 1 h.
  - **m4** `newest_last` mit harter Grenze von 2000 Einträgen (Fehler «Playlist zu lang …»).
    Suchquellen max. 100 Einträge. Der Request-Abstand zählt ab dem Ende einer mehrseitigen Liste.
  - **m5** Kanal-URLs nur Root, `/videos`, `/streams`.
  - **n1–n8** Backoff-Reset unter Prozess-Lock, Mutex-`restype`/`get_last_error`, Toast maskiert,
    `StartBoundary` in der Zukunft, Abbruch erreicht laufende Listen und schliesst den Run, Auto-Download
    zuerst im Eingang, `max_entries` leer = Default aus den Einstellungen, Premieren/Livestreams werden
    neu bewertet.
  - QA: Die Headless-Notiz beim Lauf-Limit lautet «Rest wird beim nächsten Lauf geladen».
  - Tests gehen nie mehr ins Netz: Playwright-Chromium läuft offline, und eine autouse-Sperre für
    Nicht-Loopback-Verbindungen gilt ausser bei Tests mit Marker `network`.
- Review Phase 3:
  - **M1** Das Genre aus dem Such-Chip bleibt bis in Datei, TCON, Zielordner und DB erhalten:
    `YtClient._finish` nimmt das gespeicherte, nicht manuelle Genre, wenn die Keywords nichts
    entscheiden (manuell > Quelle > Keyword > Chip > Unsortiert; unbekannte Genres fallen auf
    «Unsortiert»). Suchen ändern das Genre von Einträgen in `queued`/`downloading`/`done` nicht
    mehr; die Suche berücksichtigt den Quellen-Default (Phase 4).
  - **m1** Einstellungen übernehmen das Ergebnis von `get_task_status` (`true`/`false`) in
    Formular, gespeicherten Stand und `HC.settings.values`; eine extern gelöschte Aufgabe wird
    nicht mehr still neu angelegt. `null` ändert nichts, ungespeicherte Eingaben bleiben.
  - **m2** Lokale Fehler blockieren die Warteschlange statt Einträge `failed` zu setzen:
    PO-Token-Server nicht bereit (`blocked_code: "pot"`), Zielordner nicht erreichbar oder nicht
    beschreibbar (`"target"`). Einträge bleiben `queued`, kein Lauf-Eintrag, nichts gezählt, keine
    Pause. Beim Start im HTTP-Modus wartet die Queue bis 20 s auf den ersten Watchdog-Check.
    Die Pause zwischen Downloads gilt nur noch nach einem echten Request. UI: Hinweise mit Link
    zu den passenden Einstellungen.
  - **m3** Der Download-Client wird vor dem Lauf erzeugt; schlägt das fehl (z.B. defektes
    yt-dlp), blockiert die Queue mit `blocked_code: "error"`, ohne Lauf-Eintrag und ohne
    30-s-Schleife. Neuer Versuch nach «Fortsetzen», `enqueue` oder Speichern der Einstellungen.
  - **m4** YouTube-Metadaten-Lock (`Throttle.metadata_lock`): Suche, Quellenliste, Auflösen und
    die Extraktion eines Downloads laufen nie gleichzeitig. Der Download gibt den Lock vor der
    Medienübertragung frei (`extract_info(process=False)` + `process_ie_result`). Eine Suche wartet
    max. 60 s, sonst «Download-Abfrage läuft gerade – bitte gleich erneut versuchen».
  - **m5** Beim Beenden wartet HCLoader bis 60 s auf den Queue-Thread (laufender Download wird
    abgebrochen, Eintrag bleibt `queued`) und schliesst die DB erst danach. Endet der Thread
    nicht (lange Konvertierung), bleibt die DB offen und der Eintrag wird auf `queued` gesetzt.
  - **m6** `video`-Event auch, wenn der Throttle einen Download ablehnt (Karte zurück auf
    «wartend»).
  - **m7** `enqueue` und `move_in_queue` laufen in einer Transaktion (`Database.transaction`).
  - **n1** `Video.is_live` (bool); die UI erkennt Livestreams nicht mehr am Text von
    `filter_reason`.
  - **n2** `YtdlpGate`: Update und Suche sperren sich gegenseitig ohne Prüf-Lücke.
  - **n3** `queue_cancel` meldet `{ok:false, error:"Download bereits fertig"}`, wenn der
    Download schon fertig ist oder seinen letzten Schritt (Verschieben) erreicht hat.
  - **n4** Zugangsdaten in URLs (Proxy `user:pass@`) werden in Fehlertexten und allen Logs
    maskiert (`app/core/redact.py`, `RedactingFormatter`).
  - **n6** `.part`/`.ytdl`-Reste in `<Ziel>/.tmp`, älter als 7 Tage, werden beim Start
    aufgeräumt, ausser sie gehören zu einem Eintrag in der Warteschlange (wartend, aktiv oder
    fehlgeschlagen).

### Added
- Phase 3b Integration Entdecken & Downloads: `search(query, opts)` über einen eigenen
  Such-Worker (Throttle, deutsche Meldungen inkl. «wieder möglich ab …»), Treffer in der DB
  (Status `new`, Genre-Erkennung, `filter_reason`, `hidden_count`), `get_last_search` aus der DB;
  Download-Warteschlange `worker.DownloadQueue` (ein aktiver Download, eigener Thread, Reihenfolge
  persistent über DB-Migration 2 `videos.queue_pos`/`date_approx`, Pausieren persistent,
  Verschieben, Abbrechen auch während der Throttle-Pause, manuelles Wiederholen, Lauf-/Tageslimit
  und Backoff mit `blocked_reason`/`blocked_code`, Lauf-Einträge `manual`); Events `progress`
  (`sleep` mit Countdown, `download`, `convert`, `tag`), `done`, `failed`, `queue`, `video`;
  `enqueue`, `add_channel_source`; `Throttle.download_wait()`/`wait_between_downloads()`/
  `search_available_at()`; Integrationstest Suche → Filter → Queue → Download → Tags → DB.
- Fixes (Review Phase 2): yt-dlp wird in der GUI erst bei Bedarf importiert, nach einem Update
  mit geladenem yt-dlp blockiert «Neustart nötig» Queue und Suche (m2); Wartungsaufträge melden
  sofort «Wartung läuft gerade (…)» bzw. eine Zeitüberschreitung (m3); nur der Event-Dispatcher
  ist im UI-Log stumm, Worker-/Watchdog-/Queue-Meldungen sind sichtbar (m4);
  `get_task_status` speichert bei unbekanntem Status nichts und liefert `error` (m5);
  Speicherfehler der Config werden deutsch gemeldet, die Windows-Aufgabe wird erst nach
  erfolgreichem Speichern angelegt/entfernt, sonst zurückgerollt (m8); PO-Token-Server mit
  `--host 127.0.0.1`, Windows Job Object (Kill-on-close) gegen verwaiste deno-Prozesse,
  belegter Port wird gemeldet statt übernommen (m11); Worker vergisst erledigte Aufträge vor dem
  Auflösen (n3); Startfehler der GUI landen im Log und unter Windows in einer MessageBox (n4).
- Phase 3a Backend Entdecken: Einstellungen `search.append_year`, `filters.upload_period` (`year`, `custom`),
  `upload_year`, `upload_from`, `upload_to` mit Validierung; Jahr-/Zeitraum-Filter (Jahr im Titel,
  ungefähres Datum ±1 Jahr) in `filters.passes`; `ytclient.search(query, n, genre=, year=)` und
  `build_search_query`; `approximate_date` für flache Abfragen (`date_approx` am Video);
  `YtClient(pot_server=...)` für extern verwalteten PO-Token-Server.
- Fixes (Review Phase 2): Update-Timeout greift wirklich (m1), Aufgabenplanung unterscheidet
  «nicht registriert» von «Status unbekannt» (m6), Datumsparsing tag-zuerst (m7), Update nur in
  venv (n5).
- Projektgerüst, Konfiguration (YAML/pydantic), SQLite-Schema mit Migrationen.
- Kernmodule: Pfade, Filter, Genre-Erkennung, Throttle mit Backoff, Logging.
- CI-Workflow (Windows, ruff, pytest).
- Kern-Download: `ytclient` (Suche, Quellenliste, Auflösen, Download-Pipeline mit Archiv, Throttle,
  Backoff, Abbruch), `binaries` (deno/ffmpeg/Provider-Status, HTTP-Provider-Kindprozess),
  `tagging` (ID3v2.4, Cover quadratisch, CUE, CHAP/CTOC; m4a/opus).
- CLI `python -m app.main --smoke <URL>`; Stub für `--headless --run-watchlist`.
- `scripts/setup.ps1` und `scripts/fetch_binaries.ps1` (venv, deno, ffmpeg, bgutil-Provider, Verknüpfung).
- README.
- Phase 2 Integration: `app/api.py` (js_api, Methoden exakt wie `ui/js/bridge.js`), `app/worker.py`
  (EventBus → `window.mv.emit`, Hintergrund-Worker, `run_session` für Download-Läufe,
  PO-Token-Watchdog, Live-Log als `log`-Events), `run_gui()` mit pywebview-Fenster
  (1440×900, min. 1100×700, `#08080a`), Single-Instance-Aktivierung (zweiter Start holt das Fenster
  nach vorne, `app/instance.py`).
- Einstellungen speichern/zurücksetzen mit deutschen Feldmeldungen (`section.key`,
  `genres.items.<i>.<feld>`), sofort wirksam (Throttle, Log-Stufe, PO-Token-Server).
- Statusleiste mit echten Werten (Versionen, Deno/ffmpeg, PO-Token-Status, Backoff, Zähler, Queue,
  Eingang, nächste geplante Prüfung).
- Wartung: yt-dlp & Plugin per pip aktualisieren, tägliche Update-Prüfung (PyPI), DB-Sicherung
  (`backups/hcloader-<Zeit>.db`), PO-Token-Test ohne YouTube-Request (`app/core/maintenance.py`,
  `app/core/potoken.py`, `app/core/status.py`).
- Windows-Aufgabenplanung anlegen/prüfen/entfernen (`app/core/scheduler.py`,
  `scripts/run_watchlist.pyw`).
- `docs/bridge-api.md`: Methoden, Rückgaben, Events, Phase-Status.

### Fixed
- Review Phase 1: `download()` akzeptiert nur Einzelvideos (Playlist-/Kanal-/Such-URLs werden vor dem Throttle abgelehnt).
- Migrationen atomar (kein `executescript`), Rollback-Test.
- Download-Archiv wird erst nach `done` von HCLoader geschrieben; hängende `downloading`-Zeilen werden beim Start auf `failed` ("Unterbrochen") gesetzt.
- Throttle thread-sicher; Pause zwischen Downloads zentral erzwungen (persistiert, abbrechbar); Fehlversuche zählen gegen Lauf-/Tageslimit; `finish_run(success)` setzt den Backoff zurück.
- 429/Bot-Check als yt-dlp-Warnung löst den Backoff aus; Abbruch setzt den vorherigen Status zurück ("Abgebrochen"); `.part` bleibt für Wiederholungen erhalten; Schritte nach dem Verschieben sind nicht mehr fatal.
- Pfadlänge in UTF-16-Einheiten, `CONIN$`/`CONOUT$` reserviert; CUE mit UTF-8-BOM; unlesbare `config.yaml` wird als `.bak-<Zeitstempel>` gesichert.
- HTTP-PO-Token-Server: Warten auf `/ping` (10 s); TOKEN_TTL in ganzen Stunden.
- Echte Single-Instance und Lauf-Lock (`app/core/locks.py`); `setup.ps1` wählt Python 3.13/3.12/`py -3` (>= 3.12); `fetch_binaries.ps1` prüft SHA256 und kopiert statt zu verschieben; `.gitignore` ergänzt.

### Changed
- `yt-dlp[default]` (enthält yt-dlp-ejs) in den Abhängigkeiten.
- `bridge.js`: Live-Modus erst, wenn die pywebview-API-Funktionen existieren; mit `?host=pywebview`
  kein Mock-Fallback nach 1,2 s (Wartezeit 30 s).
- Validierung: Maximaldauer muss ≥ Mindestdauer sein (0 = unbegrenzt); doppelte Genre-Namen werden
  zusätzlich an der Zeile gemeldet. Live-Log-Einträge tragen optional `ui_level` (z.B. `ok`).
