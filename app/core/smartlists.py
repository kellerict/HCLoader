"""Smart playlists (v0.14.0): rule-based playlists that update themselves. No network.

A smart playlist is {name, match: "all" | "any", rules: [Rule], sort, max_items}. A rule is
{field, op, value} (language-neutral, stored as JSON in `smart_playlists.rules`):

  genre     in | not_in        [names]               («Unsorted» = UNSORTED)
  series    in | not_in        [series ids]          festival / series of the assigned edition
            is | is_not        null                  any festival assigned / none
  dj        in | not_in        [artist keys]         credited DJs (core/artists.py)
  year      between            [from, to]            upload year (either end may be null)
  uploaded  within | not_within days                 upload date within the last n days
  duration  between            [min, max] minutes
  bpm       between            [min, max]            analysed tempo (core/tempo.py)
  key       in | not_in        [«Am», «F#» …]
            compatible         «Am»                  same/neighbouring Camelot number (DJ mixing)
  platform  in | not_in        [youtube|soundcloud|mixcloud|hearthis|local]
  played    is | is_not        null                  played at least once (30 s, `plays`)
            within | not_within days                 played / not played in the last n days
  added     within | not_within days                 downloaded / imported within n days
  title     contains | not_contains text             title or channel, accent-insensitive

There is no rating in HCLoader (yet): no rating rule. The list is evaluated on the library
items (`library.list_library`), so it is always current; exports (M3U, kind «smart») and the
device sync resolve it again each time.
"""

from __future__ import annotations

import json
import logging
from collections.abc import Callable, Iterable, Mapping
from datetime import UTC, datetime, timedelta
from typing import Any

from . import artists, library, tempo
from .config import UNSORTED, Settings
from .db import Database, now_iso
from .filters import normalize
from .i18n import tr

log = logging.getLogger(__name__)

FIELDS: dict[str, tuple[str, ...]] = {
    "genre": ("in", "not_in"),
    "series": ("in", "not_in", "is", "is_not"),
    "dj": ("in", "not_in"),
    "year": ("between",),
    "uploaded": ("within", "not_within"),
    "duration": ("between",),
    "bpm": ("between",),
    "key": ("in", "not_in", "compatible"),
    "platform": ("in", "not_in"),
    "played": ("is", "is_not", "within", "not_within"),
    "added": ("within", "not_within"),
    "title": ("contains", "not_contains"),
}
PLATFORMS = ("youtube", "soundcloud", "mixcloud", "hearthis", "local")
SORTS = ("newest", "oldest", "title", "bpm", "bpm_desc", "duration", "played", "upload")
MATCH = ("all", "any")
MAX_RULES = 20
MAX_NAME = 120
MAX_LIST = 200  # values per «in» rule


class SmartError(ValueError):
    """User-facing error (translated)."""


# --------------------------------------------------------------------------- validation


def _list(value: Any, conv: Callable[[Any], Any]) -> list[Any]:
    if not isinstance(value, (list, tuple)):
        value = [value]
    out = []
    for v in value[:MAX_LIST]:
        try:
            c = conv(v)
        except (TypeError, ValueError):
            continue
        if c not in (None, "") and c not in out:
            out.append(c)
    return out


def _opt_num(v: Any) -> float | None:
    if v in (None, ""):
        return None
    f = float(v)
    if f != f:
        raise ValueError
    return f


def _range(value: Any, lo: float, hi: float) -> list[float | None]:
    if not isinstance(value, (list, tuple)) or len(value) != 2:
        raise ValueError
    a, b = _opt_num(value[0]), _opt_num(value[1])
    if a is None and b is None:
        raise ValueError
    for x in (a, b):
        if x is not None and not lo <= x <= hi:
            raise ValueError
    if a is not None and b is not None and a > b:
        a, b = b, a
    return [a, b]


def _days(value: Any) -> int:
    n = int(float(value))
    if not 1 <= n <= 36500:
        raise ValueError
    return n


def clean_rule(rule: Any) -> dict[str, Any]:
    """Validate one rule; raises SmartError naming the field."""
    if not isinstance(rule, Mapping):
        raise SmartError(tr("smart.rule_invalid", field="?"))
    field = str(rule.get("field") or "")
    op = str(rule.get("op") or "")
    if field not in FIELDS or op not in FIELDS[field]:
        raise SmartError(tr("smart.rule_invalid", field=field or "?"))
    v = rule.get("value")
    try:
        if op in ("is", "is_not"):
            value: Any = None
        elif op in ("within", "not_within"):
            value = _days(v)
        elif field == "year":
            value = _range(v, 1900, 2100)
        elif field == "duration":
            value = _range(v, 0, 24 * 60)
        elif field == "bpm":
            value = _range(v, 40, 400)
        elif field == "title":
            value = str(v or "").strip()[:200]
            if not value:
                raise ValueError
        elif field == "key" and op == "compatible":
            value = tempo.normalize_key(v)
            if not value:
                raise ValueError
        elif field == "key":
            value = _list(v, tempo.normalize_key)
        elif field == "series":
            value = _list(v, int)
        elif field == "platform":
            value = [p for p in _list(v, str) if p in PLATFORMS]
        else:  # genre, dj
            value = _list(v, lambda x: str(x).strip())
        if isinstance(value, list) and not value and op in ("in", "not_in"):
            raise ValueError
    except (TypeError, ValueError) as exc:
        raise SmartError(tr("smart.rule_invalid", field=field)) from exc
    return {"field": field, "op": op, "value": value}


def clean(data: Any) -> dict[str, Any]:
    """{name, match, rules, sort, max_items} from the UI; raises SmartError."""
    if not isinstance(data, Mapping):
        raise SmartError(tr("smart.invalid"))
    rules = data.get("rules") or []
    if not isinstance(rules, list):
        raise SmartError(tr("smart.invalid"))
    if len(rules) > MAX_RULES:
        raise SmartError(tr("smart.too_many_rules", max=MAX_RULES))
    out_rules = [clean_rule(r) for r in rules]
    match = data.get("match") if data.get("match") in MATCH else "all"
    sort = data.get("sort") if data.get("sort") in SORTS else "newest"
    max_items: int | None = None
    if data.get("max_items") not in (None, "", 0, "0"):
        try:
            max_items = max(1, min(100000, int(data["max_items"])))
        except (TypeError, ValueError) as exc:
            raise SmartError(tr("smart.invalid")) from exc
    name = str(data.get("name") or "").strip()[:MAX_NAME]
    return {"name": name, "match": match, "rules": out_rules, "sort": sort, "max_items": max_items}


# --------------------------------------------------------------------------- evaluation


def _parse_ts(value: Any) -> datetime | None:
    if not value:
        return None
    text = str(value)
    try:
        if len(text) == 8 and text.isdigit():  # YYYYMMDD
            d = datetime.strptime(text, "%Y%m%d")
        else:
            d = datetime.fromisoformat(text[:10] if len(text) == 10 else text)
    except ValueError:
        return None
    return d if d.tzinfo else d.replace(tzinfo=UTC)


def _between(x: float | None, rng: list[float | None]) -> bool:
    if x is None:
        return False
    lo, hi = rng
    return (lo is None or x >= lo) and (hi is None or x <= hi)


def compatible_keys(key: str) -> set[str]:
    """Same key, its relative (same Camelot number) and the neighbours (±1, same letter)."""
    c = tempo.camelot(key)
    if not c:
        return set()
    num, letter = int(c[:-1]), c[-1]
    want = {
        f"{num}{letter}",
        f"{num}{'A' if letter == 'B' else 'B'}",
        f"{(num % 12) + 1}{letter}",
        f"{((num - 2) % 12) + 1}{letter}",
    }
    return {k for k in tempo.KEYS if tempo.camelot(k) in want}


class Context:
    """Lookups a rule needs beyond the library item (built once per evaluation)."""

    def __init__(self, db: Database, settings: Settings, now: datetime | None = None) -> None:
        self.db = db
        self.settings = settings
        self.now = now or datetime.now(UTC)
        self._dj: dict[str, set[str]] = {}

    def dj_ids(self, key: str) -> set[str]:
        if key not in self._dj:
            try:
                k = artists.resolve_key(self.db, self.settings, key)
                self._dj[key] = set(artists.video_ids(self.db, self.settings, k)) if k else set()
            except Exception:
                log.debug("DJ lookup failed: %s", key, exc_info=True)
                self._dj[key] = set()
        return self._dj[key]


def rule_matches(item: Mapping[str, Any], rule: Mapping[str, Any], ctx: Context) -> bool:
    field, op, value = rule["field"], rule["op"], rule["value"]
    neg = op.startswith("not_") or op == "is_not"
    if field == "genre":
        hit = (item.get("genre") or UNSORTED) in value
    elif field == "series":
        fest = item.get("festival") or {}
        hit = bool(fest) if op in ("is", "is_not") else fest.get("series_id") in value
    elif field == "dj":
        hit = any(item["id"] in ctx.dj_ids(k) for k in value)
    elif field == "year":
        y = str(item.get("year") or "")
        return _between(int(y) if y.isdigit() else None, value)
    elif field == "duration":
        d = item.get("duration")
        return _between(d / 60 if d else None, value)
    elif field == "bpm":
        return _between(item.get("bpm"), value)
    elif field == "key":
        k = item.get("key")
        if op == "compatible":
            return bool(k) and k in compatible_keys(value)
        hit = bool(k) and k in value
    elif field == "platform":
        hit = (item.get("platform") or "youtube") in value
    elif field == "played":
        if op in ("is", "is_not"):
            hit = bool(item.get("plays"))
        else:
            t = _parse_ts(item.get("last_played"))
            hit = t is not None and t >= ctx.now - timedelta(days=value)
    elif field in ("added", "uploaded"):
        src = item.get("downloaded_at") if field == "added" else item.get("upload_date")
        t = _parse_ts(src)
        hit = t is not None and t >= ctx.now - timedelta(days=value)
    elif field == "title":
        q = normalize(value)
        hit = q in normalize(f"{item.get('title') or ''} {item.get('artist') or ''}")
    else:  # pragma: no cover - clean_rule rejects unknown fields
        return False
    return not hit if neg else hit


def matches(item: Mapping[str, Any], spec: Mapping[str, Any], ctx: Context) -> bool:
    rules = spec.get("rules") or []
    if not rules:
        return True
    results = (rule_matches(item, r, ctx) for r in rules)
    return all(results) if spec.get("match", "all") == "all" else any(results)


def _sort(items: list[dict[str, Any]], sort: str) -> None:
    def text(x: Any) -> str:
        return normalize(str(x or ""))

    if sort == "oldest":
        items.sort(key=lambda i: (i.get("downloaded_at") or "", i["id"]))
    elif sort == "title":
        items.sort(key=lambda i: text(i.get("title")))
    elif sort == "bpm":
        items.sort(key=lambda i: (i.get("bpm") is None, i.get("bpm") or 0, text(i.get("title"))))
    elif sort == "bpm_desc":
        items.sort(key=lambda i: (i.get("bpm") is None, -(i.get("bpm") or 0)))
    elif sort == "duration":
        items.sort(key=lambda i: -(i.get("duration") or 0))
    elif sort == "played":
        items.sort(key=lambda i: i.get("last_played") or "", reverse=True)
    elif sort == "upload":
        items.sort(key=lambda i: str(i.get("upload_date") or ""), reverse=True)
    else:  # newest download first
        items.sort(key=lambda i: i.get("downloaded_at") or "", reverse=True)


def evaluate(
    db: Database,
    settings: Settings,
    spec: Mapping[str, Any],
    *,
    items: Iterable[dict[str, Any]] | None = None,
    now: datetime | None = None,
) -> list[dict[str, Any]]:
    """Library items of a (cleaned) smart playlist spec, sorted and limited."""
    pool = list(items) if items is not None else library.list_library(db)
    ctx = Context(db, settings, now)
    out = [i for i in pool if matches(i, spec, ctx)]
    _sort(out, spec.get("sort") or "newest")
    if spec.get("max_items"):
        out = out[: int(spec["max_items"])]
    return out


def preview(db: Database, settings: Settings, data: Any) -> dict[str, Any]:
    """Live count for the editor: {count, seconds, size_mb, missing, sample:[{id, title}]}."""
    spec = clean(data)
    items = evaluate(db, settings, spec)
    present = [i for i in items if not i.get("missing")]
    return {
        "count": len(items),
        "missing": len(items) - len(present),
        "seconds": int(sum(int(i.get("duration") or 0) for i in items)),
        "size_mb": round(sum(float(i.get("size_mb") or 0) for i in present), 1),
        "sample": [{"id": i["id"], "title": i["title"], "bpm": i.get("bpm")} for i in items[:8]],
    }


# --------------------------------------------------------------------------- storage


def _view(r: Mapping[str, Any]) -> dict[str, Any]:
    try:
        rules = json.loads(r["rules"] or "[]")
    except (TypeError, ValueError):
        rules = []
    return {
        "id": r["id"],
        "name": r["name"],
        "match": r["match"],
        "rules": rules,
        "sort": r["sort"],
        "max_items": r["max_items"],
        "created": r["created"],
        "updated": r["updated"],
    }


def get(db: Database, sid: int) -> dict[str, Any] | None:
    r = db.query_one("SELECT * FROM smart_playlists WHERE id = ?", (int(sid),))
    return _view(r) if r else None


def list_all(db: Database, settings: Settings, *, counts: bool = True) -> list[dict[str, Any]]:
    """Saved smart playlists with their current count (one library read for all)."""
    rows = [
        _view(r) for r in db.query("SELECT * FROM smart_playlists ORDER BY name COLLATE NOCASE")
    ]
    if counts and rows:
        pool = library.list_library(db)
        for r in rows:
            try:
                items = evaluate(db, settings, r, items=pool)
            except Exception:
                log.debug("Smart playlist not evaluable: %s", r["id"], exc_info=True)
                items = []
            r["count"] = len(items)
            r["seconds"] = int(sum(int(i.get("duration") or 0) for i in items))
    return rows


def save(db: Database, data: Any) -> dict[str, Any]:
    """Create or update ({id?} + fields) -> the stored playlist; raises SmartError."""
    spec = clean(data)
    if not spec["name"]:
        raise SmartError(tr("smart.name_missing"))
    sid = data.get("id") if isinstance(data, Mapping) else None
    now = now_iso()
    clash = db.query_one(
        "SELECT id FROM smart_playlists WHERE name = ? COLLATE NOCASE AND id IS NOT ?",
        (spec["name"], int(sid) if sid not in (None, "") else None),
    )
    if clash:
        raise SmartError(tr("smart.name_taken", name=spec["name"]))
    rules = json.dumps(spec["rules"], ensure_ascii=False)
    if sid not in (None, ""):
        cur = db.execute(
            "UPDATE smart_playlists SET name=?, match=?, rules=?, sort=?, max_items=?, updated=? "
            "WHERE id=?",
            (spec["name"], spec["match"], rules, spec["sort"], spec["max_items"], now, int(sid)),
        )
        if not cur.rowcount:
            raise SmartError(tr("smart.unknown"))
        new_id = int(sid)
    else:
        cur = db.execute(
            "INSERT INTO smart_playlists(name, match, rules, sort, max_items, created, updated) "
            "VALUES (?,?,?,?,?,?,?)",
            (spec["name"], spec["match"], rules, spec["sort"], spec["max_items"], now, now),
        )
        new_id = int(cur.lastrowid)
    out = get(db, new_id)
    assert out is not None
    return out


def delete(db: Database, sid: int) -> bool:
    """Remove a smart playlist; an exported M3U of it stops being kept up to date."""
    ok = db.execute("DELETE FROM smart_playlists WHERE id = ?", (int(sid),)).rowcount > 0
    if ok:
        spec = json.dumps({"id": int(sid), "kind": "smart"}, sort_keys=True)
        db.execute("UPDATE playlists SET sync = 0 WHERE spec = ?", (spec,))
    return ok


def resolve_ids(db: Database, settings: Settings, sid: int) -> list[str]:
    """Video ids of a saved smart playlist in playlist order (empty if it is gone)."""
    spec = get(db, sid)
    if spec is None:
        return []
    try:
        spec = {**spec, **clean(spec)}
    except SmartError:
        return []
    return [i["id"] for i in evaluate(db, settings, spec)]
