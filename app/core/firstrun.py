"""Setup assistant (v0.15.0): when to offer it, local watchlist presets, applying the choices.

Principles (docs/decisions.md «Setup assistant»):
- **Shown by itself only on a real first start:** no `config.yaml` before this start and an
  empty database (no sets, no watchlist sources). Existing users get one calm hint after the
  update (`setup.hint_seen`), never the assistant itself. Finishing or skipping stores
  `setup.done`; the assistant can be reopened from Settings › General any time.
- **No network.** Watchlist suggestions are local presets (search sources built from genre and
  festival names); nothing is searched until the user's first watchlist check, which goes
  through the throttle like every check. Presets are added disabled for automatic download.
- **Pure.** `apply_values` changes a settings dict; saving and adding sources is done by the
  API with the normal validation (`save_settings`, `save_source`).
"""

from __future__ import annotations

import logging
from collections.abc import Mapping, Sequence
from typing import Any

from .config import UNSORTED, expand_path
from .db import Database, now_iso
from .i18n import tr

log = logging.getLogger(__name__)

STATE_DONE = "setup.done"
STATE_HINT = "setup.hint_seen"
PACES = ("gentle", "more", "unlimited")
MAX_FESTIVALS = 24
MAX_SOURCES = 20
# search terms per genre (proper nouns / scene words, not UI text); matched against the
# configured genre names case-insensitively, unknown genres get «<genre> mix»
GENRE_QUERIES: dict[str, tuple[str, ...]] = {
    "hardstyle": ("hardstyle mix", "rawstyle mix"),
    "hardcore": ("hardcore mix", "frenchcore mix"),
    "uptempo": ("uptempo hardcore mix",),
}
FESTIVAL_QUERY = "{name} liveset"


def is_fresh(db: Database) -> bool:
    """No sets and no watchlist sources yet."""
    return db.query_one("SELECT 1 AS x FROM videos LIMIT 1") is None and not db.list_sources()


def mode(db: Database, *, first_start: bool) -> str:
    """«first» = open the assistant now, «hint» = offer it once, «none»."""
    if db.get_state(STATE_DONE):
        return "none"
    if first_start and is_fresh(db):
        return "first"
    if db.get_state(STATE_HINT):
        return "none"
    return "hint"


def mark_done(db: Database, *, skipped: bool) -> None:
    db.set_state(STATE_DONE, f"{'skipped' if skipped else 'done'} {now_iso()}")


def mark_hint_seen(db: Database) -> None:
    if not db.get_state(STATE_HINT):
        db.set_state(STATE_HINT, now_iso())


def done_info(db: Database) -> dict[str, Any]:
    raw = db.get_state(STATE_DONE) or ""
    kind, _, at = raw.partition(" ")
    return {"done": bool(raw), "skipped": kind == "skipped", "at": at or None}


def festivals(db: Database) -> list[dict[str, Any]]:
    """Visible, enabled festival series (built-in first, then by name)."""
    rows = db.query(
        "SELECT key, name, default_genre FROM series WHERE kind = 'festival' AND hidden = 0 "
        "AND enabled = 1 ORDER BY builtin DESC, id"
    )
    return [
        {"key": r["key"], "name": r["name"], "genre": r["default_genre"] or None}
        for r in rows[:MAX_FESTIVALS]
    ]


def presets(db: Database, genre_names: Sequence[str]) -> list[dict[str, Any]]:
    """Watchlist suggestions: [{id, kind: genre|festival, ref, source}] - `ref` is the genre name
    or the festival key the UI filters on; `source` is ready for `save_source`."""
    out: list[dict[str, Any]] = []
    seen: set[str] = set()
    for g in genre_names:
        if not g or g == UNSORTED:
            continue
        for q in GENRE_QUERIES.get(g.strip().lower(), (f"{g.strip().lower()} mix",)):
            if q in seen:  # «Frenchcore» as its own genre and inside «Hardcore»
                continue
            seen.add(q)
            out.append({"id": f"g:{q}", "kind": "genre", "ref": g, "source": _search(q, g)})
    for f in festivals(db):
        q = FESTIVAL_QUERY.format(name=f["name"])
        out.append({"id": f"f:{f['key']}", "kind": "festival", "ref": f["key"]})
        out[-1]["source"] = _search(q, f["genre"] or UNSORTED)
    return out


def _search(query: str, genre: str) -> dict[str, Any]:
    return {
        "type": "search",
        "platform": "youtube",
        "name": query,
        "url_or_query": query,
        "default_genre": genre,
        "enabled": True,
        "auto_download": False,
        "name_auto": False,
    }


def chosen_sources(
    preset_list: Sequence[Mapping[str, Any]],
    ids: Sequence[Any],
    existing: Sequence[Mapping[str, Any]],
) -> list[dict[str, Any]]:
    """Sources of the ticked presets, without those the watchlist already has."""
    have = {str(s.get("url_or_query") or "").strip().lower() for s in existing}
    want = {str(i) for i in ids}
    out = []
    for p in preset_list:
        q = p["source"]["url_or_query"].lower()
        if p["id"] in want and q not in have:
            have.add(q)
            out.append(dict(p["source"]))
    return out[:MAX_SOURCES]


def check_choices(choices: Mapping[str, Any]) -> dict[str, str]:
    """Errors the normal settings validation does not catch: the music folder must be a full
    path (a relative one would end up next to the app)."""
    target = str(choices.get("target_dir") or "").strip()
    if target and not expand_path(target).is_absolute():
        return {"storage.target_dir": tr("setup.target_relative")}
    return {}


def apply_values(values: Mapping[str, Any], choices: Mapping[str, Any]) -> dict[str, Any]:
    """Settings dict with the assistant's choices (unknown or empty choices change nothing)."""
    out = {k: dict(v) if isinstance(v, Mapping) else v for k, v in values.items()}
    lang = choices.get("language")
    if isinstance(lang, str) and lang:
        out["general"]["language"] = lang
    target = str(choices.get("target_dir") or "").strip()
    if target:
        out["storage"]["target_dir"] = target
    pace = choices.get("pace")
    if pace in PACES:
        out["throttle"]["pace"] = pace
    an = choices.get("analysis")
    if isinstance(an, Mapping):
        for key, (sec, field) in {
            "loudness": ("loudness", "analyse_after_download"),
            "tempo": ("tempo", "analyse_after_download"),
            "fingerprint": ("reupload", "fingerprint_after_download"),
        }.items():
            if isinstance(an.get(key), bool):
                out[sec][field] = an[key]
    return out


def tools(status: Mapping[str, Any], runtime_mode: str) -> dict[str, Any]:
    """Deno/ffmpeg check for the assistant: {deno_ok, ffmpeg_ok, deno_path, ffmpeg_path, fix}.
    fix = how to repair: «portable» (download the ZIP again), «installed» (run the setup
    again) or «venv» (scripts\\fetch_binaries.ps1)."""
    fix = runtime_mode if runtime_mode in ("portable", "installed") else "venv"
    return {
        "deno_ok": bool(status.get("deno_ok")),
        "ffmpeg_ok": bool(status.get("ffmpeg_ok")),
        "deno_path": status.get("deno_path"),
        "ffmpeg_path": status.get("ffmpeg_path"),
        "fix": fix,
    }
