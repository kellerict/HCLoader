![](images/divider.svg)

![DJ export dialog: format, sources, folder and a preview of what will be written](images/screenshot-dj-export.jpg)

**DJ export** (v0.15.0) takes your library – or any part of it – into **rekordbox** and **Serato**,
or writes plain **M3U8** playlists and a **CSV** table. BPM, key and the cue points from tracklists
go with your mixes. Everything happens offline, and HCLoader only writes files you choose.

## Opening it

- Library → **DJ export** (next to *Sync*) – the current view is preselected
- **Playlists** → *DJ export* (all smart playlists) or on a smart playlist card (just that one)
- a DJ page → **DJ export**
- Settings › Storage & tags › *DJ export* → *Open DJ export*
- the [command palette](Command-Palette-and-Setup-Assistant) (*Ctrl+K*, type “dj”)

## What to export

Tick any mix of sources; each one becomes a playlist (rekordbox), a crate (Serato) or a file (M3U8):
the whole library, smart playlists, saved playlists, genres, festivals & series – plus the
selection you opened the dialog from. A mix that appears in several sources is written once and
referenced from every playlist.

The preview updates as you change things and writes nothing: number of tracks and playlists, how
many have cue points, BPM and key, and what is left out (file missing, a format the software
cannot read, a file on another drive for Serato). It also lists the files that will be written.

## rekordbox

One XML file (`HCLoader rekordbox.xml` by default) with a collection and the playlists in a
folder *HCLoader*:

| In rekordbox | From HCLoader |
|---|---|
| Title, Artist, Album, Genre, Year | cleaned title, credited DJs (or channel), festival edition, genre, upload year |
| BPM, Key | measured BPM and key ([BPM and key](Library-and-Player#bpm-and-key-v0140)) |
| Memory cues | every track start from the tracklist (chapters, description, CUE) – on by default |
| Hot cues A–H | the first eight track starts – optional |
| Beat grid | from the BPM, starting at 0:00 – optional, off by default (mixes change tempo; rekordbox analyses a better grid itself) |
| Comments | the source URL |

**Import:** rekordbox › Preferences › View › Layout › turn on *rekordbox xml*; then Preferences ›
Advanced › Database › *rekordbox xml* → choose the file. The playlists appear in the sidebar under
*rekordbox xml* › *HCLoader*; import tracks or whole playlists from there. Your rekordbox library
(master.db) is never touched by HCLoader. Opus and WebM files are left out (rekordbox cannot play
them); MP3, M4A, WAV, AIFF and FLAC are exported.

> **Network shares:** files on a UNC path (`\\server\share\…`) are written as
> `file://localhost//server/share/…`. This form has not been verified with a real rekordbox yet –
> if such tracks show up as missing, map the share to a drive letter and export again.

## Serato

One crate per source, as subcrates of **HCLoader** (`HCLoader%%<name>.crate` plus an empty parent
crate `HCLoader.crate`). Choose the `Subcrates` folder inside `_Serato_`:

- music on the system drive: `C:\Users\<you>\Music\_Serato_\Subcrates` (suggested when it exists)
- music on an external drive: `<drive>:\_Serato_\Subcrates`

Serato keeps crates **per drive** – tracks on another drive than the crate folder are left out, and
the preview says how many. Choosing the `_Serato_` folder itself works too (HCLoader writes into its
`Subcrates`). HCLoader never writes `database V2` or any other Serato file. Restart Serato DJ to see
new crates. You can also export the crates into any folder and copy them yourself later.

Serato reads BPM and key from the file tags; HCLoader writes them into its own downloads by default
(Settings › Playback › *Write BPM/key tags*).

## M3U8 and CSV

- **M3U8** – one playlist file per source, relative or absolute paths, the same format as the
  [playlist export](DJ-Pages-and-Playlists). Works with almost every player and DJ software.
- **CSV** – one table with a row per playlist and track: artist, title, album, genre, year, length,
  BPM, key, Camelot, number of cue points, path and URL. UTF-8 for Excel; choose *Semicolon* if
  Excel puts everything into one column (German or Swiss regional settings). Titles that start like
  a formula (`=`, `+`, `-`, `@`) get a `'` in front, so a spreadsheet never runs them.

## Files are only replaced when you say so

If a file already exists, the export button turns red (*Replace*) and lists the files; nothing is
written until you click again. Every file is written to a temporary file next to it first and then
swapped in, so an interrupted export never leaves a half-written XML or crate.

## Settings

Settings › Storage & tags › *DJ export*: export folder, Serato crates folder, memory cues, hot cues,
beat grid and CSV separator – see the [Settings reference](Settings-Reference#dj_export-tab-storage--tags-section-dj-export-v0150).
The dialog can change each of them per export.
