![](images/divider.svg)

![Discover view with search results and filters](images/screenshot-discover.jpg)

**Entdecken** (Discover) is where you find mixes on demand.

## Searching

- Type free text and press **Suchen**. HCLoader asks the platform with a flat metadata query (no
  per-video requests) and returns up to *results count* hits (default 30, max 100; Settings, Filter &
  Keywords).
- **Genre chips** (Uptempo, Hardcore, Hardstyle, Unsortiert) preselect a genre and append that
  genre's search terms to your query.
- A year filter can append the year to the query (setting *append_year*, default on).
- Searches count against the hourly search limit (default 20 per hour). The counter is shown next
  to the chips.
- The **platform selector** left of the search field shows the current choice (logo and name);
  click it, or press Enter or the arrow keys, to open the list. Esc or a click outside closes it.
  The last choice is remembered. Platforms that are turned off in the settings are greyed out.
- **All** searches every enabled platform, strictly one after another through the normal search of
  each platform. Every platform keeps its own pauses and its own hourly search limit, so one search
  on "All" counts once per platform. A platform in backoff (or one that does not answer) is skipped
  and named in a small note above the results. The hits are merged in turns (first hit of each
  platform, then the second, …) and carry a platform badge; sorting works as usual.

## Filters

The filter panel works live on the results you already have. Defaults come from your settings; you
can override them temporarily here.

| Filter | Notes |
|---|---|
| Duration (minutes) | Minimum default 10 min, maximum open. Livestreams are always dropped. A result whose flat entry has no length is completed in the background after the search (v0.12.0: «Loading details … 2 of 5» above the grid; the result appears or moves to *filtered out* as soon as its length is known). If loading is off, capped or stopped, it is **shown** with a «Duration unknown» hint; the watchlist never downloads such a result automatically. |
| Upload period | All, last 7 days, last 30 days, last 12 months, a specific year, or a custom range. |
| Genre | Multiple selection, including Unsortiert. |
| Include keywords | At least one must match the title (if the list is not empty). |
| Exclude keywords | None may match. |
| Hide downloaded and ignored | On by default. |
| Apply channel blacklist | On by default. |
| Sorting | Relevance, newest first, longest first, most views. |

The keyword boxes sit behind the row **Keywords** in the filter panel; closed, it shows how many
include and exclude keywords are active. They are a **session filter**: they start with the keywords saved under Settings,
Filters & keywords, and nothing you change here is saved. The small bin icon at the bottom right of
a box removes all its keywords at once (the toast offers **Undo**). Saved keywords that are missing
from a box are offered below it as faint "+ keyword" chips; a click adds them again.

Keyword matching is case-insensitive, on word boundaries, with umlauts and accents normalized. By
default only the title is checked; the description is optional (*match_description*) because flat
queries often do not return it.

About dates: a flat search only returns an approximate upload date ("3 years ago"). The year filter
therefore accepts a video if the year appears as a separate word in the title **or** the approximate
upload year matches (one year of tolerance at the edges when the date is approximate). Unknown date
and no year in the title: the video is filtered out. Filtered-out results are counted, not lost:
the header shows "N results · M filtered out".

### Why was a result hidden? (v0.12.0)

Click **M filtered out**: below the grid a calm list opens with every hidden result and its reason,
plus a count per reason. Reasons, in the order they are checked: livestream, not available in your
region, subscribers only / preview only (only while "Hide downloaded & ignored" is on), too short,
too long, upload date unknown, outside the upload period, no include keyword, excluded keyword «x»,
channel blacklisted, already downloaded, ignored, cross-platform duplicate, genre not selected (the
genre chips). Loosen the matching filter on the left and the result moves back into the grid.

A mix that appears neither in the grid nor in this list was **not returned by the search** at all.
Try other words, or raise the number of results (Settings › Filter & Keywords › results per search,
or the YouTube pace «More results & details», see [Throttling and backoff](Throttling-and-Backoff#youtube-pace-v0120)).

## Actions on a card

- **Download**: puts the mix in the queue.
- **Ignore**: never show it again (undo possible).
- **Open on YouTube** (or SoundCloud).
- **More** menu: add the channel to the watchlist, block the channel, set the genre manually.
- Select several cards, then **Alle wählen** (select all) / **Auswahl laden** (download selection).

Status badges: new, in inbox, queued, downloaded, ignored, failed.

## Blocked channels

Channels you block are hidden from all results. You can unblock them in Settings, Filter & Keywords.

## When the search is blocked

During a backoff, or when the hourly limit is reached, the search says why instead of sending a
request. See [Throttling and backoff](Throttling-and-Backoff).

---

[← App updates](App-Updates) · [🏠 Home](Home) · [Watchlist and Inbox →](Watchlist-and-Inbox)
