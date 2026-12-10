![](images/divider.svg)

![Command palette: one search box for views, settings, actions, mixes and DJs](images/screenshot-palette.jpg)

## Command palette (Ctrl+K)

Press **Ctrl+K** anywhere – also inside a search field – and type. The palette finds:

| Group | Examples | Enter does |
|---|---|---|
| Actions | *Start download queue*, *Check watchlist now*, *Analyse BPM & key*, *Read tracklists*, *Export for DJ software*, *Sync to phone or USB drive*, *Back up database*, *Open setup assistant* | runs it |
| Views | Discover, Library, Statistics, Tracks, Playlists, DJs, Collector … | opens it |
| Settings | every tab and every setting by its label or help text (*CSV separator*, *Max. downloads per day* …) | opens the tab and highlights the setting |
| Playlists | smart and saved playlists | opens them / the DJ export |
| DJs, Festivals | names from your library | DJ page / library search |
| Mixes | titles of your downloaded mixes | plays it in the mini player |

The search is forgiving: start of a word, any part of it, or just the letters in order (`dq1` finds
*Defqon.1*); accents and case do not matter, and it searches the texts of your app language. With an
empty box the things you used last come first.

**Keyboard:** ↑/↓ and Page up/down move, Enter runs, Esc (or Ctrl+K again) closes and puts the
cursor back where it was. *Keyboard shortcuts* in the palette shows all shortcuts of the app. The
palette never reacts to other keys, so typing in a text field is never interrupted. With *Reduce
effects* or Windows animations turned off it appears without animation.

![](images/divider.svg)

![Setup assistant: tools check with a clear fix when Deno is missing](images/screenshot-setup.jpg)

## Setup assistant

On the very **first start** (no settings file yet and an empty library) HCLoader opens a short
assistant. Every step can be skipped (*Skip assistant* or Esc), and everything can be changed later
in Settings:

1. **Language** – the assistant switches right away, the rest of the app when you finish.
2. **Tools** – checks Deno (YouTube) and ffmpeg (MP3, analysis) and says how to fix a missing one:
   download the portable ZIP again, run the setup again (repair), or run `scripts\fetch_binaries.ps1`.
   *Check again* looks once more; nothing is downloaded.
3. **Music folder** – where mixes are stored. *I already have mixes on this computer* opens the
   [import](Import-and-Maintenance) afterwards (it reads your folder once, offline).
4. **YouTube pace** – *Gentle* (default) or *More results & details*, with what each means.
   *No consideration* is only available in Settings › Throttling, with its warning.
5. **Interests** – genres and festivals you like.
6. **Watchlist suggestions** – saved searches built from your interests (for example “hardstyle mix”,
   “Defqon.1 liveset”). They are local presets: nothing is searched when you finish; the first
   watchlist check runs later at the normal, throttled pace, and new sets go to the Inbox.
7. **Analysis** – loudness & waveform, BPM & key, audio fingerprints after each download.

**Existing users** do not get the assistant after an update – only once a small hint in the
bottom right corner (*Open* / ×). Reopen it any time: Settings › General › *Open setup assistant*,
or *Ctrl+K* → “setup”.
