![](images/divider.svg)

![Review dialog: recognised tracks of a mix with source, confidence and accept/reject](images/screenshot-recognise.jpg)

**Recognise tracks** finds the tracks a DJ played in a mix and turns them into a tracklist with
times – CUE file, ID3 chapters and the tracklist used by [Tracklist search](Tracklist-Search).
It works **offline** against the single tracks you already own. An optional recognition service
can fill the gaps; it is off by default. Nothing is written before you have reviewed the result.

## Opening it

- Library → **⋯** on a mix → **Recognise tracks**
- or the **Recognise tracks** button in a mix's tracklist panel

The job runs in the background. You may close the dialog at any time; open it again to see the
progress or the result.

## Your tracks: the index

HCLoader builds an index of **your own single tracks**:

- downloaded files up to *Longest single track* (default 12 minutes) – longer files are mixes;
- optionally an *Extra tracks folder* (MP3, FLAC, WAV …, including subfolders).

Every file is decoded once with ffmpeg at low priority and turned into a compact fingerprint
(about **8 KB per minute** of audio, ~40 MB for 1000 tracks). New tracks are added
automatically before each scan; Settings › **Track recognition** › *Update index* does it by hand.
The tab also shows how much memory the index needs while a mix is recognised (it is freed
afterwards). If the extra folder is not reachable (USB drive or NAS unplugged), its tracks stay
in the index until it is back.

## Scanning a mix

**Recognise** reads the mix in 15-second windows and compares each window with the index. Windows
that match the same track at a consistent position become one entry such as
`0:00–2:39 Headhunterz – Dragonborn` with a **confidence** in percent. Crossfades are split in
the middle.

- **Tempo and pitch:** DJs play tracks faster or slower. The scan tries every tempo within
  *Tempo tolerance* (default ±8 %), both like a turntable (pitch changes too) and – with
  *Also with key lock* – with the pitch kept. Beyond the tolerance a track is not found.
- **Limits:** heavy effects, loops, mashups or an acapella over another track lower the
  confidence or hide the track. Tracks you do not own are only found by the service.
- **Runtime:** roughly 30–60 seconds per hour of mix (the dialog shows an estimate that learns
  from your computer). *Pause* stops the scan; *Resume* continues where it stopped – also after
  a restart.

## Reviewing

Each proposal shows its time range (click to play the mix from there), artist, title, the
**source** and the confidence:

| Source | Meaning |
|---|---|
| own track | found in your index |
| service | answered by the recognition service |
| tracklist | from the tracklist the mix already had (chapters, description, CUE) – fills a gap |
| by hand | added by you |

- ✓ accepts, ✗ rejects (press again to undo). Edit artist or title directly; *Enter* saves.
- Gaps of 40 seconds or more show **Add track** to enter one by hand (`m:ss` times).
- **Scan again** keeps your decisions and edits.
- Everything works with the keyboard: *Tab* moves through the rows, *Enter*/*Space* press the
  buttons, *Esc* closes.

**Write tracklist** writes only the tracks you accepted as a **CUE file** next to the audio,
as **ID3 chapters** (MP3, if *Write ID3 chapters* is on) and as the mix's tracklist with the source
*recognised*. **Accept all and write** is a separate button that also accepts every open
proposal – check them first. Later tracklist reads do not overwrite the result.

If the mix already has a CUE file, ID3 chapters or a tracklist that HCLoader did not write
itself, HCLoader shows what would be replaced and asks first. The originals are kept:
**Discard proposals** forgets the result and puts the previous CUE file, chapters and tracklist
back.

## Optional: recognition service for gaps

For tracks you do not own, HCLoader can ask **[AudD](https://audd.io)** about the gaps.

1. Get your own API key from AudD. **Check their current prices, limits and terms first** – the
   service may cost money per request.
2. Settings › **Track recognition** › *Recognition service* → **AudD**.
3. Turn on **Allow sending snippets** – short audio snippets of the gaps are sent to AudD, a third
   party. Without this consent nothing is sent.
4. Paste the key and press *Save key*. It is stored in the **Windows Credential Manager** – never
   in `config.yaml`, never in the log or a diagnostics file.

Then **With service** (new scan) or **Service for gaps** (after a scan) appears in the dialog.

How HCLoader keeps the cost and load low:

- only gaps without an offline match; one snippet per 150 seconds of gap, longest gaps first;
- at most *Requests per mix* (default 8) and *Requests per hour* (default 20);
- one request at a time, at least 3 seconds apart, no retries;
- when the service refuses (HTTP 429 or limit reached) it pauses for 15 minutes, then 1 h, 6 h,
  24 h; after a server error or when it is not reachable it pauses for 15 minutes;
- a key the service rejected is not tried again until you save a key again;
- switching the service off withdraws the consent. The offline result is kept in any case.

## Settings

See [Settings reference › recognition](Settings-Reference#recognition-tab-track-recognition-v0160).

## Known limitations (v0.16.0)

- **AudD is a paid third-party service.** HCLoader does not know your plan: check AudD's current
  pricing, limits and terms yourself before you turn it on, and again from time to time.
- **Quality on real recordings is still being verified on Windows.** The tests use synthetic
  audio; how well heavy mixing, pitch changes and live MCs are handled on real mixes is still
  being checked. Please report tracks it misses or gets wrong.
