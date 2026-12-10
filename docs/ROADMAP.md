# Roadmap

Agreed with the user on 2026-11-17, extended on 2026-12-09. Order may change; each release ends with QA, review and an
automated GitHub release (see v0.2.0).

| Version | Content |
|---|---|
| v0.1.0 | First public release (done) |
| v0.2.0 | Multilingual UI – 19 languages, English default (en, de, zh-CN, hi, es, fr, bn, pt-BR, ru, id, nl, nl-BE, sv, nb, fi, lt, lv, et, de-x-frk; nl-BE = Flemish variant; de-x-frk = Fränggisch, fun dialect). **Release automation**: pushing a new version to `main` creates tag, release (notes from CHANGELOG) and assets; Claude prepares, the user gives the go. |
| v0.3.0 | Festivals & series in the library – [concept](concepts/festivals.md) |
| v0.4.0 | Watchlist «Read everything (once)» per source – paged, resumable backfill into the inbox |
| v0.5.0 | Festival collector: checklist per edition from organiser playlist / pasted timetable / shared timetable files – [concept](concepts/festivals.md#v050--collect-a-whole-edition-festival-collector) |
| v0.6.0 | Tracklist search: tracklists from chapters/descriptions, «which sets play track X?» |
| v0.7.0 | Loudness normalisation (ReplayGain / EBU R128 tags, offline) · player remembers position, waveform with chapter marks, sleep timer |
| v0.8.0 | Playlist export (M3U per festival/genre/DJ) · DJ pages with aliases and one-click watchlist |
| v0.9.0 | Statistics view · Windows notifications for new watchlist sets · Plex/Jellyfin library scan after download |
| v0.10.0 | Re-upload detection via audio fingerprint · more sources: Mixcloud, hearthis.at (7b); archive.org (7c, optional) postponed – yt-dlp supports single items only (`docs/decisions.md`) |
| v0.11.0 | Calmer interface – surfaces instead of frames, row «⋯» menus, library sections next to the title, collapsed «System OK» status, grouped settings tabs (done) |
| v0.12.0 | Guided timetable import – preview of every pasted line, column/stage/time mapping remembered per festival, no longer beta; Discover lists filtered-out results with their reason, unknown durations are shown; opt-in «YouTube pace» (gentle / more results & details / no consideration) (done) |
| v0.13.0 | Import & library care – import an existing MP3 collection (tags, file name, fingerprint, duplicates, local files), library check and repair, backup/restore, diagnostics bundle (done) |
| v0.14.0 | Offline BPM and key detection · smart playlists · sync to phone/USB drive (done) |
| v0.15.0 | Export for DJ software (rekordbox XML, Serato crates) · command palette (Ctrl+K) · first-start setup assistant (done) |
| v0.16.0 | Recognise tracks in a mix – offline against your own tracks, gaps optionally via a recognition service with your own API key (done) |
| later | **Ratings (1–5 stars)** – candidate: stars in library and player, a rating rule for smart playlists, optional POPM tag |
| any time | **Signed installer** – code signing certificate (e.g. SignPath Foundation for open source), signing in the release workflow, no more SmartScreen warning |

Principles stay the same for every release: gentle on YouTube (central throttle), cheap before
expensive, never download twice, everything configurable in the GUI.
