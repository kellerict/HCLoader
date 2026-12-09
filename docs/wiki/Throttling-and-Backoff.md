![](images/divider.svg)

> 🛡️ HCLoader's first principle is to **be nice to the platform**. Every network access goes through
> one central throttle. New features must never bypass it. The only exception is the user's own,
> explicit choice of a faster **YouTube pace** (default: gentle), see below.

## Rules

- **Sequential**: one download at a time; no parallel downloads.
- **Cheap before expensive**: flat metadata queries first, filter locally, resolve and download
  individual videos only afterwards.
- **Never twice**: the SQLite state and the yt-dlp download archive are the source of truth.
- **No retry loops**: no automatic retries for the same download within a run (at most one retry on
  a plain network error, never on 403 or 429).
- **Paced**: pauses between requests and between downloads, a bandwidth cap, and counters.

## Defaults

Everything is configurable in Settings, Schonung (throttle). See the
[Settings reference](Settings-Reference#throttle-tab-schonung-youtube).

| Setting | Default |
|---|---|
| Pause between metadata requests | 3 s |
| Pause between downloads (random between minimum and maximum) | 30 / 120 s |
| Download rate | 3 MB/s |
| Downloads per run | 10 |
| Downloads per day | 25 |
| Searches per hour | 20 |
| Watchlist interval | 24 h |
| Entries per source | 30 |
| Backoff | 6 h, doubling up to 48 h |

The counters (searches this hour, downloads today and this run) are kept centrally in the throttle
and shown in the app (Downloads view, Discover header, status bar).

## Backoff

When the platform answers with HTTP 429 or "confirm you're not a bot":

1. A backoff starts immediately (default 6 hours). It is stored in the database and survives
   restarts.
2. Search, watchlist and downloads are blocked. The status bar and the Schonung tab show the
   remaining time.
3. If it happens again, the duration doubles up to the maximum (default 48 hours).
4. After a successful run the level resets.

You can lift a backoff manually (**Manuell aufheben**) after a warning. Doing so right away is
usually a bad idea: it makes a longer block more likely.

## YouTube pace (v0.12.0)

Settings › Schonung (throttle) › **YouTube pace** is a slider with three steps. It applies to YouTube
only; SoundCloud, Mixcloud and hearthis.at keep their own values. Every step stays **sequential** (one
request at a time, through the throttle), and HTTP 429 / a bot check **always** starts the backoff.

| Step | What changes |
|---|---|
| **Gentle** (default) | Nothing: the values of this tab apply unchanged. |
| **More results & details** | Up to 100 results per search; results without length or upload date are resolved one by one (up to 10 per search, setting *Load missing details*); at most 1 s between requests, 10–30 s between downloads, at least 60 searches per hour. Stricter values of this tab are overridden, looser ones stay. |
| **No consideration** | No pause between requests or downloads, no hourly search limit, no speed cap, up to 200 results and 25 resolves per search. The run and daily download limits stay. Switching asks for confirmation and shows a red warning: YouTube may rightfully block your IP address, temporarily or longer. Use at your own risk. |

While the pace is not *Gentle*, Discover shows a small badge next to the search quota (a click opens
the tab), and the headless watchlist run writes a warning to the log. Saved numbers in this tab are
never changed by the slider; switching back to *Gentle* restores them as they were.

## Per platform

YouTube and SoundCloud have separate limits, counters and backoff. A backoff on one platform blocks
only that platform; the queue keeps downloading from the other.

## What to do when you hit a backoff

- Wait. This is the cheapest fix.
- Update yt-dlp and the plugin (Settings, Wartung), because YouTube changes often.
- Check that the PO-token status is active (see [Troubleshooting](Troubleshooting)).
- Keep the default limits; lowering the number of searches and downloads helps, raising it does not.

## Update checks

The daily update check asks PyPI (for yt-dlp and the plugin), not YouTube, and is not part of the
throttle.

---

[← Settings reference](Settings-Reference) · [🏠 Home](Home) · [Troubleshooting →](Troubleshooting)
