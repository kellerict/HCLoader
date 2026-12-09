![](images/divider.svg)

![Import preview: files sorted into new, matches library, duplicate and unknown](images/screenshot-import-preview.jpg)

Since **v0.13.0** HCLoader can take over a collection you already have, check the library for
problems, move everything to a new PC with one backup file, and collect a diagnostics bundle for
bug reports. All of it works **offline** – no request goes to YouTube or any other platform.

## Import an existing collection

Library → **Import & check** → tab **Import** (or Settings › Maintenance › *Import collection …*).

1. Pick the folder with your mixes (**Browse** opens the normal Windows folder dialog).
2. **Read folder.** HCLoader reads every audio file (MP3, M4A, Opus, Ogg, FLAC, AAC, WAV, WebM): tags, the id
   tags HCLoader writes itself, links in the comment, the length and ids in the file name such as
   `[yt-…]`, `[sc-…]` or `[dQw4w9WgXcQ]`. A bare 11-character name in brackets is only a *likely*
   YouTube id (names like `[Hardstyle12]` look the same): such a file is not preselected and gets no
   archive line, unless a link in its comment or its audio fingerprint confirms the id.
3. Check the **preview** and untick what you do not want.
4. **Add n files.** The sets are now in the library as downloaded, with their file, and their ids are
   in the download archive – HCLoader will never download them again. Genre and festival are
   detected like for a download.

Reading runs in the background at low priority and can be **paused** at any time. The next time you
read the same folder, HCLoader continues where it stopped and skips files that have not changed.

### The four categories

| Category | Meaning | Added by default |
|---|---|---|
| **New** | Has a platform id that is not in the library yet – or has no platform id at all and matches nothing, then it is added as a **local file** (see below). | yes (except sets you removed earlier) |
| **Matches library** | Belongs to a set in the library whose file is missing – the file is linked to it. Found by id or audio fingerprint (*sure*) or by title, artist and length (*likely*). | only *sure* matches |
| **Duplicate** | The same set is already in the library with its file, or a second copy in the folder. | never |
| **Unknown** | Not a readable audio file. | never |

The **Why** column says exactly what was found. Use the chips and the filter box to narrow the list.

### Local files (no platform)

Most collections come from elsewhere – CDs, DJ pools, your own recordings – and carry no YouTube or
SoundCloud id. Such a file is added as a **local file**: it gets a stable id of its own (computed
from its audio fingerprint, or from size, length and title/artist tags – never from the file
name, so renaming the file does not matter) and shows a **Local** badge in the library.

A local file works like every other set: library search, genre and festival detection, DJ pages,
tracklists, playlists, statistics, loudness analysis, the player and re-upload detection. It is
**never downloaded**, never written to the download archive and has no web page.

If you later download or import the same set from a platform, the audio fingerprint finds the
local file: an import adds the platform copy and links both as the same mix; a download is marked
in the library (*Re-upload*) so you can link it, keep both or delete the new copy. Your own file is
never the one that gets marked.

### Your files stay where they are

By default nothing is moved, renamed or re-tagged – HCLoader only remembers the path. If you tick
**Move files into the music folder**, the files are moved and named like downloads (a `.cue` next to
the file moves with it). The default for this switch is in Settings › Maintenance.

**Compare files without an id by their audio** uses the audio fingerprint from
[re-upload detection](Re-upload-Detection) and needs ffmpeg. It finds the same set under another
name but takes a few seconds per file. Turn it off for very large folders.

## Check and repair the library

![Library check: missing files, files not in the library, tag problems and archive mismatches](images/screenshot-library-check.jpg)

Library → **Import & check** → tab **Check library**. The check looks for:

| Problem | What you can do |
|---|---|
| **Missing files** – the entry points to a file that is gone | *Link found file* (when a file with the same id is in the music folder) or *Remove entry* |
| **Files not in the library** – audio in the music folder that no entry knows | *Import …* (one file or all of them) |
| **Tag problems** – tags unreadable or without title or id | *Re-tag* (files from elsewhere: one by one, after a confirmation that lists what changes) |
| **Archive lines without entry** – these would never be downloaded | *Remove archive line* |
| **Entries without archive line** – these could be downloaded again | *Add archive line* |

**Fix all safe ones** runs every repair that cannot lose anything: linking found files, adding
archive lines and re-tagging files that carry HCLoader's own id tag (these can be renamed or moved to
match your folder template). Files without that tag – usually imported ones – are never re-tagged in
bulk: *Re-tag* on such a file first lists what changes (tags, cover, chapter marks, `.cue`, and the
new name and place inside the music folder). Removing an entry or an archive line always asks first.
Import, check, repair and restore never run at the same time.
**No file is ever deleted.** If the music folder is not reachable (e.g. a NAS that is off), the
check says so and does not report its files as missing.

## Backup and restore

Settings › Maintenance › **Backup & restore**.

**Create backup** writes one ZIP file with the database, your settings, the download archive and the
metadata files – everything to continue on a new PC. Passwords, tokens and cookies are **not** in
the file; Plex/Jellyfin tokens stay in the Windows Credential Manager. Music files are not part of a
backup – copy your music folder separately.

**Restore …** first shows what is in the file (date, HCLoader version, number of sets, sources and
playlists) and asks. Before anything changes, the current state is saved as a backup
(`HCLoader-before-restore-….zip`, the last five are kept). A backup from an older HCLoader is updated
to the current database version; a backup from a newer one is refused. Passwords that were not in
the backup keep their current values. The archive is merged, so nothing that was already downloaded
can be downloaded twice. The app reloads afterwards.

A restore never lifts a YouTube pause (backoff) and never resets the hourly and daily limits – the
stricter of the current state and the backup counts. Backup files are checked strictly (only the
expected files, sizes and packing) before anything changes; the settings file is only replaced once
the new one is ready.

Restoring is not possible while a download runs – pause the downloads first.

## Diagnostics bundle

Settings › Maintenance › **Create diagnostics bundle**, or the button on the error screen. The ZIP
contains the logs, the versions of HCLoader, yt-dlp, deno, ffmpeg and the plugin, your settings and a
short summary of recent errors. Passwords, tokens, API keys and cookies are removed – also from log
lines such as `token=…`, `Cookie: …` or `X-Plex-Token=…` – and your Windows user name
in paths is replaced. There is no music and no database in it. Attach it to a
[bug report](https://github.com/kellerict/HCLoader/issues).

If the app does not start at all, run `python -m app.main --diagnostics` (in the portable build
`HCLoader-Konsole.cmd --diagnostics`); a start error writes the bundle automatically and shows where
it is.
