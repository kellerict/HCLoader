"""Command palette index (v0.15.0): what Ctrl+K can find besides views, settings and actions.

Local data only, one compact list per kind; the UI ranks it (`ui/js/palette.js`). Names are
data (titles, DJ names, festival names), never UI text.
"""

from __future__ import annotations

from typing import Any

from . import artists, playlists, smartlists
from .config import Settings
from .db import Database

MAX_MIXES = 5000
MAX_DJS = 2000


def index(db: Database, settings: Settings) -> dict[str, Any]:
    """{mixes:[{id, title, channel, genre, year}], djs:[{key, name, sets}],
    festivals:[{id, name}], smart:[{id, name}], playlists (saved M3U):[{id, name, spec}]}."""
    mixes = [
        {
            "id": r["id"],
            "title": r["title"] or r["id"],
            "channel": r["channel_name"] or "",
            "genre": r["genre"] or "",
            "year": (r["upload_date"] or "")[:4],
        }
        for r in db.query(
            "SELECT id, title, channel_name, genre, upload_date FROM videos WHERE status = 'done' "
            "ORDER BY downloaded_at DESC, id LIMIT ?",
            (MAX_MIXES,),
        )
    ]
    djs = [
        {"key": a["key"], "name": a["name"], "sets": a["sets"]}
        for a in artists.list_artists(db, settings, {"sort": "sets"})[:MAX_DJS]
    ]
    fests = [
        {"id": r["id"], "name": r["name"]}
        for r in db.query("SELECT id, name FROM series WHERE hidden = 0 ORDER BY name")
    ]
    smart = [
        {"id": s["id"], "name": s["name"]} for s in smartlists.list_all(db, settings, counts=False)
    ]
    saved = [
        {"id": p["id"], "name": p["name"], "spec": p["spec"] or None}
        for p in playlists.saved(db)
        if p.get("spec")
    ]
    return {"mixes": mixes, "djs": djs, "festivals": fests, "smart": smart, "playlists": saved}
