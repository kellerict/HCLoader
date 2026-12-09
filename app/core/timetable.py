"""Timetables for the v0.5.0 «Festival collector» - pure functions, no network.

- `parse(text, stages, set_types)`: pasted timetable text or CSV -> rows
  `{artist, stage, day, start, end, set_type}`. Robust against the usual shapes:
  `18:00 - 19:00 Headhunterz`, `Headhunterz 18:00–19:00`, `Headhunterz | 18:00–19:00 | RED`,
  `18.00 Headhunterz (RED)`, CSV/TSV/semicolon tables with a header row, day headings
  (`Saturday`, `Samstag 28.06.`, `Day 2`, `## Zaterdag`) and stage headings (`RED`, `Stage: BLUE`,
  `[UV]`, `Mainstage:`, `=== The Gathering Stage ===`), combined headings (`Saturday – RED`,
  `SAT | RED STAGE`), `Sat 18.00–19.00 Name @ PURPLE`, CSV without header row (columns told
  apart by content), dated day headings (`Samstag, 12.07.`, `Saturday 12 July`, `12/07 –
  Saturday`), line-ups without times under stage headings (`MAINSTAGE`, `RED`, `THE GATHERING`),
  labelled lists (`FRIDAY: A, B`, `Line-up: A, B, C`), festival-app cards (name line, time line,
  also `MAINSTAGE · 22:00 - 23:00`), a stage in front of the sets of a line (`RED: 18:00 A,
  19:00 B`, `Bühne RED – 18:00 A · 19:00 B`, `[BLUE] 20:00 Angerfist`, `Mainstage 19:00 Name`;
  only for that line), capital area names between mixed-case names (`UNDERGROUND`, unknown ones
  like `ENDSHOW` when the layout repeats or after a day heading), app cards with the stage on its
  own line before the name or after the time (when the card layout repeats).
  Emoji/symbols and `**bold**` are removed first. Each line is scored (heading, free text,
  title, table cells, stage heading, time only, artist); free text (sentences, URLs, hashtags,
  «tickets», «doors open», UI/marketing lines like «Swipe for more», «Save the date», «Add to
  favourites», imperatives), info lines also with a time («Last entry 21:30», «Parking info: see
  website», «Sponsored by X», «Entrée gratuite avant 17h»; en/de/nl/fr lexicon), titles (also
  «SET TIMES», «Phase 1», a name with a year) and lines
  without any letter or digit are reported in
  `skipped` (separators like `=====` are dropped), never a stage or an artist.
  Nothing is guessed from websites: the user pastes, the parser only splits
  (docs/concepts/festivals.md, no scraping).
- Shipped timetable files `app/data/timetables/<series-key>/<year>[-<variant>].json`
  (`list_files`, `load_file`); format in docs/bridge-api.md «Festival collector».

Times are normalised to `HH:MM` (24 h), `set_type` is a code of festivals.SET_TYPES or None.
"""

from __future__ import annotations

import csv
import json
import re
import unicodedata
from collections.abc import Iterable, Mapping, Sequence
from pathlib import Path
from typing import Any

from . import festivals as fx

MAX_ARTIST = 120
MAX_STAGE = 40
MAX_DAY = 40
MAX_LINES = 2000  # a pasted timetable larger than this is cut (never a real festival)
MAX_TEXT = 512 * 1024  # characters; a larger paste is cut before anything is parsed
MAX_LIST = 60  # names in one «A, B, C» line (a longer one is no line-up line)
MAX_LINE = 500  # characters per line (a real timetable line is far shorter)
FILE_FORMAT = 1
DATA_DIR = Path(__file__).resolve().parents[1] / "data" / "timetables"

# --------------------------------------------------------------------------- times

_AMPM = r"(?:\s*[ap]\.?\s?m\.?)"
_T = rf"(?:(?:[01]?\d|2[0-4])\s?[:.hH]\s?[0-5]\d{_AMPM}?|(?:1[0-2]|0?[1-9]){_AMPM})"
_SEP = r"\s*(?:-|–|—|~|to|bis|until|tot|à|a)\s*"
_RANGE_RE = re.compile(
    rf"(?<![\d:.])(?P<s>{_T}){_SEP}(?P<e>{_T})(?![\d:])"
    r"|(?<![\d:.])(?P<s4>(?:[01]\d|2[0-4])[0-5]\d)\s*[-–—]\s*(?P<e4>(?:[01]\d|2[0-4])[0-5]\d)(?!\d)",
    re.I,
)
_SINGLE_START_RE = re.compile(rf"^(?P<t>{_T})(?![\d:])", re.I)
_SINGLE_END_RE = re.compile(rf"(?<![\d:.])(?P<t>{_T})$", re.I)
_TIME_PARTS = re.compile(r"^(\d{1,2})(?:\s?[:.hH]\s?(\d{2}))?\s*(?:([ap])\.?\s?m\.?)?$", re.I)
_FOUR = re.compile(r"^(\d{2})(\d{2})$")


def norm_time(text: str | None) -> str | None:
    """'18:00' / '18.00' / '18h00' / '6pm' / '6:30 PM' / '1800' -> 'HH:MM'; else None."""
    t = str(text or "").strip()
    if not t:
        return None
    m = _FOUR.match(t)
    if m:
        h, mi = int(m.group(1)), int(m.group(2))
    else:
        m = _TIME_PARTS.match(t)
        if not m:
            return None
        h, mi = int(m.group(1)), int(m.group(2) or 0)
        ap = (m.group(3) or "").lower()
        if ap:
            if not 1 <= h <= 12:
                return None
            h = (h % 12) + (12 if ap == "p" else 0)
    if h == 24 and mi == 0:
        h = 0
    if not (0 <= h <= 23 and 0 <= mi <= 59):
        return None
    return f"{h:02d}:{mi:02d}"


def _find_times(text: str) -> tuple[str | None, str | None, str]:
    """(start, end, text without the time part)."""
    m = _RANGE_RE.search(text)
    if m:
        s = norm_time(m.group("s") or m.group("s4"))
        e = norm_time(m.group("e") or m.group("e4"))
        if s and e:
            return s, e, (text[: m.start()] + " " + text[m.end() :]).strip()
    for rx in (_SINGLE_START_RE, _SINGLE_END_RE):
        m = rx.search(text.strip())
        if m:
            s = norm_time(m.group("t"))
            if s:
                stripped = text.strip()
                return s, None, (stripped[: m.start()] + " " + stripped[m.end() :]).strip()
    return None, None, text


# --------------------------------------------------------------------------- days

_WEEKDAYS = {
    # en, de, nl, fr, es, sv/nb, fi (enough for the festivals in series.yaml)
    0: ("monday", "mon", "montag", "mo", "maandag", "ma", "lundi", "lunes", "mandag", "måndag"),
    1: ("tuesday", "tue", "tues", "dienstag", "di", "dinsdag", "mardi", "martes", "tisdag"),
    2: ("wednesday", "wed", "mittwoch", "mi", "woensdag", "wo", "mercredi", "miércoles"),
    3: ("thursday", "thu", "thur", "thurs", "donnerstag", "do", "donderdag", "jeudi", "jueves"),
    4: ("friday", "fri", "freitag", "fr", "vrijdag", "vr", "vendredi", "viernes", "fredag"),
    5: ("saturday", "sat", "samstag", "sa", "zaterdag", "za", "samedi", "sábado", "lördag"),
    6: ("sunday", "sun", "sonntag", "so", "zondag", "zo", "dimanche", "domingo", "söndag"),
}
_DAY_WORDS = {w for names in _WEEKDAYS.values() for w in names}
_LONG_DAY_WORDS = {w for w in _DAY_WORDS if len(w) > 3}
_DAY_N_RE = re.compile(r"^(?:day|tag|dag|jour|dia|día|päivä)\s*\d{1,2}$", re.I)
_MONTHS = (
    "jan january januar januari janvier enero feb february februar februari fevrier février "
    "mar march märz maart mars marzo apr april avril abril may mai mei mayo jun june juni juin "
    "junio jul july juli juillet julio aug august augustus aout août agosto sep sept september "
    "septembre oct october oktober octobre octubre nov november novembre dec december dezember "
    "december décembre diciembre"
).split()


_MONTH_SET = frozenset(_MONTHS)
_DATE_RE = re.compile(
    r"^(?:(?P<d>\d{1,2})(?P<sep>[./-])(?P<m>\d{1,2})(?:(?P=sep)(?P<y>\d{2}|\d{4}))?(?P<dot>\.)?"
    r"|(?P<iy>\d{4})-(?P<im>\d{1,2})-(?P<id>\d{1,2}))$"
)
_ORDINAL_RE = re.compile(r"^(\d{1,2})(?:st|nd|rd|th|e|er|de|ste|\.)?$", re.I)
_DAY_TOKEN_SPLIT = re.compile(r"[\s,()\[\]|–—]+")
_DAY_FILLER = frozenset(("den", "the", "of", "le", "el", "de", "on", "-", "/", "&"))
_DAY_N_WORDS = frozenset(("day", "tag", "dag", "jour", "dia", "día", "päivä"))


def _date_token(tok: str, *, weekday: bool) -> bool:
    """«12.07.», «12/07», «12.7.2025», «2025-07-12» with a valid day and month. A bare «12.07»
    (could be a time) only counts next to a weekday."""
    m = _DATE_RE.match(tok)
    if not m:
        return False
    if m.group("iy"):
        d, mo = int(m.group("id")), int(m.group("im"))
    else:
        d, mo = int(m.group("d")), int(m.group("m"))
        strong = m.group("sep") != "." or m.group("y") or m.group("dot")
        if not strong and not weekday:
            return False
    return 1 <= d <= 31 and 1 <= mo <= 12


def _day_heading(text: str) -> str | None:
    """The day label when `text` is a day heading: a weekday and/or a date and nothing else
    («Saturday», «Samstag, 12.07.», «Sa. 12.7.2025», «12/07 – Saturday», «Saturday 12 July»,
    «Sunday, July 13th», «Day 2 – Saturday», «12.07.2025»)."""
    clean = text.strip().strip(":").strip()
    if not clean or len(clean) > MAX_DAY:
        return None
    if _DAY_N_RE.match(clean):
        return clean
    tokens = [t.strip(":") for t in _DAY_TOKEN_SPLIT.split(clean)]
    tokens = [t for t in tokens if t]
    if not tokens:
        return None
    folded = [t.casefold() for t in tokens]
    has_weekday = any(f.rstrip(".") in _DAY_WORDS for f in folded)
    weekdays = day_n = dates = months = numbers = 0
    i = 0
    while i < len(tokens):
        f = folded[i]
        word = f.rstrip(".")
        if word in _DAY_WORDS:
            weekdays += 1
        elif word in _DAY_N_WORDS and i + 1 < len(tokens) and tokens[i + 1].isdigit():
            day_n += 1
            i += 1
        elif word in _MONTH_SET:
            months += 1
        elif _date_token(f, weekday=has_weekday):
            dates += 1
        elif re.fullmatch(r"(?:19|20)\d{2}", f):
            pass  # a year
        elif _ORDINAL_RE.match(f) and 1 <= int(_ORDINAL_RE.match(f).group(1)) <= 31:
            numbers += 1
        elif f not in _DAY_FILLER:
            return None
        i += 1
    if weekdays > 1 or day_n > 1 or dates > 1 or months > 1:
        return None
    if weekdays or day_n:
        if numbers and not months and not dates and weekdays and not day_n:
            # «Sa 12»: a short weekday with a bare number is no heading; «Saturday 12» is
            first = next(f for f in folded if f.rstrip(".") in _DAY_WORDS).rstrip(".")
            if first not in _LONG_DAY_WORDS:
                return None
        return clean
    if dates or (months and numbers):
        return clean  # a date alone («12.07.2025», «12 July»)
    return None


_DATE_LEAD = re.compile(
    r"^([^\W\d_]{2,12}\.?,? \d{1,2}[./]\d{1,2}(?:[./](?:\d{4}|\d{2})?)?)[ ,|:\-–—]+(?=\d)"
)
_DAY_LEAD = re.compile(r"^([^\W\d_]{2,12})\.?(?: ?[|,:/\-–—])? ?(?=\d)")


def _day_lead(text: str) -> tuple[str | None, str]:
    """«Sat 18.00-19.00 Lil Texas» -> ('Sat', '18.00-19.00 Lil Texas'): a weekday directly in
    front of the time of a set line; anything else -> (None, text)."""
    m = _DAY_LEAD.match(text)
    if m and m.group(1).casefold() in _DAY_WORDS:
        dated = _DATE_LEAD.match(text)
        if dated and _day_heading(dated.group(1)) and _find_times(text[dated.end() :])[0]:
            return dated.group(1), text[dated.end() :]  # «Sat 12.07 18:00 Sefa»: a date
        return m.group(1), text[m.end() :]
    return None, text


# separators between day and stage in one heading: punctuation (also «Sat | RED», «Sat, RED»)
# or plain spaces («SAT RED STAGE»); the searched text is a short heading line
_HEAD_SEP = re.compile(r" ?(?:[|,:/–—]|-(?= )) ?| ")


def _combined_heading(text: str, names: dict[str, str]) -> tuple[str, str] | None:
    """«Saturday – RED» / «SAT | RED STAGE» / «RED - Sunday» -> (day, stage); else None."""
    if len(text) > MAX_DAY + MAX_STAGE or not re.search(r"[^\W\d_]", text):
        return None
    if _TITLE_RE.search(text) or _TITLE_EXTRA.search(text):
        return None  # «SATURDAY TIMETABLE»: a title (reported), no stage «TIMETABLE»
    seps = list(_HEAD_SEP.finditer(text))[:16]
    for m in reversed(seps):  # the last separator first: «Saturday 28.06. – RED»
        a, b = text[: m.start()].strip(), text[m.end() :].strip()
        if not a or not b:
            continue
        punct = m.group(0).strip() != ""
        day = _day_heading(a)
        if day and (punct or len(a.split()[0]) >= 3):
            stage = _stage_label(b, names, loose=punct)
            if stage:
                return day, stage
        day = _day_heading(b) if punct else None
        if day:
            stage = _stage_label(a, names, loose=True)
            if stage:
                return day, stage
    return None


# --------------------------------------------------------------------------- stages

_STAGE_WORDS = frozenset(
    "stage bühne buhne buehne area arena tent hall floor podium room zone dome hangar garden "
    "terrace theatre theater circus temple cathedral mainstage".split()
)
_STAGE_SUFFIXES = ("stage", "floor", "podium", "bühne", "buhne", "arena")
# colour names of festival stages (Defqon.1, Qlimax, Decibel ...): a line with only a colour is
# a stage heading even without a catalog
_COLOURS = frozenset(
    "red blue black uv yellow indigo magenta gold silver purple green orange white pink grey "
    "gray violet brown".split()
)
_STAGE_PREFIX = re.compile(r"^(?:stage|bühne|buhne|area|podium)\s*[:\-–]\s*(.+)$", re.I)


def _stage_word(word: str) -> bool:
    """«stage», «arena», «mainstage», «hoofdpodium», «dancefloor»."""
    return word in _STAGE_WORDS or (len(word) > 5 and word.endswith(_STAGE_SUFFIXES))


def _has_stage_word(text: str) -> bool:
    return any(_stage_word(w) for w in fx.norm(text).split())


def _colour_label(text: str) -> bool:
    """«RED», «Black», «UV stage»: only a colour name (and the word stage)."""
    words = fx.norm(text).split()
    if words and words[-1] in ("stage", "area"):
        words = words[:-1]
    return len(words) == 1 and words[0] in _COLOURS


def _stage_names(stages: Sequence[fx.StageDef]) -> dict[str, str]:
    """{normalised alias: stage name}."""
    out: dict[str, str] = {}
    for st in stages:
        for alias in (st.name, *st.aliases):
            n = fx.norm(alias)
            if n:
                out.setdefault(n, st.name)
    return out


def _known_stage(text: str, names: dict[str, str]) -> str | None:
    n = fx.norm(text)
    if not n:
        return None
    if n in names:
        return names[n]
    for suffix in (" stage", " area", " buhne"):
        if n.endswith(suffix) and n[: -len(suffix)] in names:
            return names[n[: -len(suffix)]]
    if n.startswith("stage ") and n[6:] in names:
        return names[n[6:]]
    return None


_STAGE_LEAD_WORD = re.compile(
    r"^(?:stage|bühne|buhne|buehne|scène|scene|podium|area)\s+(?P<name>.+)$", re.I
)


def _stage_core(label: str) -> str:
    """«Bühne ROT» / «Scène PURPLE» / «Stage BLUE» -> «ROT» / «PURPLE» / «BLUE»: the generic
    stage word in front of a name in capitals or a colour is dropped; anything else is kept."""
    m = _STAGE_LEAD_WORD.match(label)
    if m and (_caps_label(m.group("name")) or _colour_label(m.group("name"))):
        return _clean_stage(m.group("name")) or label
    return label


def _clean_stage(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip(" :-–—=*#[]()|").strip()[:MAX_STAGE]


def _has_letter(text: str | None) -> bool:
    return bool(text) and re.search(r"[^\W\d_]", text) is not None


def _stage_label(text: str, names: dict[str, str], *, loose: bool = False) -> str | None:
    """`text` as a stage name: known stage, «Stage: X», a stage word, a short capital label
    («RED», «THE GATHERING»); `loose` also accepts any short name («Black»)."""
    text = text.strip()
    if not _has_letter(text) or len(text) > MAX_STAGE or re.match(r"^\d", text):
        return None
    m = _STAGE_PREFIX.match(text)
    if m:
        return _known_stage(m.group(1), names) or _clean_stage(m.group(1)) or None
    known = _known_stage(text, names)
    if known:
        return known
    words = fx.norm(text).split()
    if not 0 < len(words) <= 6:
        return None
    if _has_stage_word(text) or _caps_label(text) or (loose and len(words) <= 3):
        return _clean_stage(text) or None
    return None


def _stage_heading(
    raw: str, text: str, names: dict[str, str], *, wrapped: bool = False
) -> str | None:
    """Stage label when the (time-less) line is a stage heading, else None. `wrapped`: the
    line was framed by decoration («🔥 RED 🔥», «=== RED ===»)."""
    if not _has_letter(text):
        return None  # «????? ##» is never a stage
    m = _STAGE_PREFIX.match(text)
    if m:
        return _known_stage(m.group(1), names) or _clean_stage(m.group(1))
    known = _known_stage(text, names)
    if known:
        return known
    marked = (
        wrapped
        or raw.lstrip().startswith(("#", "[", "==", "--", "**"))
        or raw.rstrip().endswith(":")
        or re.match(r"^\s*\[.+\]\s*$", raw) is not None
    )
    words = fx.norm(text).split()
    if _colour_label(text):
        return _clean_stage(text)
    if _has_stage_word(text) and len(words) <= 6:
        return _clean_stage(text)
    if marked and 0 < len(words) <= 6:
        return _clean_stage(text)
    return None


# --------------------------------------------------------------------------- set types


def _set_type(text: str, set_types: Sequence[fx.SetTypeDef]) -> str | None:
    n = fx.norm(text)
    for st in set_types:
        for kw in st.keywords:
            k = fx.norm(kw)
            if k and f" {k} " in f" {n} ":
                return st.code
    return None


_GROUP_RE = re.compile(r"[(\[]([^()\[\]]*)[)\]]")
_LIVE_TAIL = re.compile(r" (?:\(live\)|-\s*live|LIVE)$")


def _split_artist(
    text: str, names: dict[str, str], set_types: Sequence[fx.SetTypeDef]
) -> tuple[str, str | None, str | None]:
    """Artist text -> (artist, stage, set type): bracket groups / «@ RED» / «- RED» with a
    known stage become the stage, bracket groups with a set-type keyword the set type."""
    stage = None
    set_type = None
    out = text

    def group(m: re.Match[str]) -> str:
        nonlocal stage, set_type
        inner = m.group(1).strip()
        known = _known_stage(inner, names)
        if known and stage is None:
            stage = known
            return " "
        if _has_stage_word(inner) and stage is None:
            stage = _clean_stage(inner)
            return " "
        code = _set_type(inner, set_types)
        if code and set_type is None:
            set_type = code
            return " "
        if fx.norm(inner) in ("live", "live set", "liveset"):
            set_type = set_type or "live_set"
            return " "
        return m.group(0)

    # the callers collapse whitespace runs to one space (`_line`), so the regexes below never
    # backtrack over long runs (review v0.5.0 m1)
    out = re.sub(r"\s+", " ", _GROUP_RE.sub(group, out))
    m = re.search(r"(?:@|\bat\b|[-–—|/]) ?([^@\-–—|/]+)$", out)
    if m and stage is None:
        known = _known_stage(m.group(1), names)
        if not known and m.group(0).startswith("@"):
            # «Lil Texas @ PURPLE»: after an explicit «@» a short name is the stage
            known = _stage_label(m.group(1), names, loose=True)
        if known:
            stage = known
            out = out[: m.start()]
    if _LIVE_TAIL.search(out):
        out = _LIVE_TAIL.sub("", out)
        set_type = set_type or "live_set"
    if set_type is None:
        code, phrase = _set_type_phrase(out, set_types)
        if code:
            set_type = code
            # «Headhunterz Endshow» -> artist «Headhunterz»; «Closing Ceremony» stays the name
            loose = r"[\W_]*".join(re.escape(w) for w in fx.norm(phrase).split())
            rest = re.sub(rf"(?i)[\s\-–—:]*\b{loose}\b[\s\-–—:]*", " ", out)
            # «Endshow Closing Ceremony»: only set-type words, the whole text is the name
            if re.search(r"[^\W\d_]{2,}", rest) and not _set_type_phrase(rest, set_types)[0]:
                out = rest
    return _clean_artist(out), stage, set_type


def _set_type_phrase(text: str, set_types: Sequence[fx.SetTypeDef]) -> tuple[str | None, str]:
    """(code, keyword as written in the set types) of the first keyword in `text`."""
    n = fx.norm(text)
    for st in set_types:
        for kw in st.keywords:
            k = fx.norm(kw)
            if k and f" {k} " in f" {n} ":
                return st.code, kw
    return None, ""


_TITLE_RE = re.compile(
    r"\b(?:time\s?table|line[\s-]?up|schedule|zeitplan|programm?e?|speelschema|blokkenschema)\b",
    re.I,
)
_BULLET = re.compile(r"^\s*(?:[-*•·>]+\s*|\d{1,3}[.)]\s+|#+\s*)")


_EMPTY_GROUP = re.compile(r"\(\s*\)|\[\s*\]")


def _clean_artist(text: str) -> str:
    text = re.sub(r"\s+", " ", _EMPTY_GROUP.sub(" ", text)).strip()
    text = text.strip(" \t-–—|:,;/@•*").strip()
    return text[:MAX_ARTIST]


# --------------------------------------------------------------------------- CSV

_HEADER_ALIASES = {
    "artist": (
        "artist, artists, dj, djs, act, acts, name, performer, kunstler, kuenstler, artiest, "
        "artiesten, lineup, line up, artist name"
    ),
    "stage": "stage, stages, buhne, buehne, area, podium, floor",
    "day": "day, tag, dag, date, datum, jour, dia",
    "start": "start, from, begin, beginn, von, starttime, start time, time start, aanvang",
    "end": "end, to, until, bis, ende, endtime, end time, time end, einde, tot",
    "time": "time, zeit, tijd, slot, timeslot, time slot, uhrzeit",
    "set_type": "type, set type, settype, set_type, kind, art, set",
}
_HEADERS = {
    fx.norm(alias): key
    for key, aliases in _HEADER_ALIASES.items()
    for alias in aliases.split(",")
    if fx.norm(alias)
}


def _header_key(cell: str) -> str | None:
    n = fx.norm(cell)
    return _HEADERS.get(n) or _HEADERS.get(n.replace(" ", ""))


def _csv_layout(line: str) -> tuple[str, list[str | None]] | None:
    """(delimiter, column keys) if `line` is a header row, else None."""
    for delim in ("\t", ";", ",", "|"):
        if delim not in line:
            continue
        cells = next(csv.reader([line], delimiter=delim))
        keys = [_header_key(c) for c in cells]
        known = [k for k in keys if k]
        if "artist" in known and len(known) >= 2 and len(known) >= len(cells) // 2:
            return delim, keys
    return None


def _time_cell(cell: str) -> str | None:
    """'time' for «18:00-19:00», 'single' for «18:00», else None."""
    c = cell.strip()
    m = _RANGE_RE.fullmatch(c)
    if m and norm_time(m.group("s") or m.group("s4")):
        return "time"
    return "single" if norm_time(c) and re.search(r"\d[:.hH]\d|[ap]\.?m", c, re.I) else None


def _headerless_layout(
    lines: list[str], names: dict[str, str], set_types: Sequence[fx.SetTypeDef]
) -> tuple[str, list[str | None]] | None:
    """(delimiter, column keys) of a CSV without header row («Dillytek,BLUE,Sat,16:00,17:00»):
    most lines split into the same number (>= 3) of cells and one column holds only times.
    The columns are told apart by their content: times, weekdays, set types, stages (known,
    capitals, stage words, few distinct values) and the artist (the rest)."""
    for delim in (";", ","):
        table = [
            next(csv.reader([ln], delimiter=delim, skipinitialspace=True))
            for ln in lines
            if delim in ln
        ]
        table = [[c.strip() for c in row] for row in table]
        counts: dict[int, int] = {}
        for row in table:
            if len(row) >= 3:
                counts[len(row)] = counts.get(len(row), 0) + 1
        if not counts:
            continue
        width = max(counts, key=lambda k: counts[k])
        rows = [row for row in table if len(row) == width]
        if len(rows) < max(1, (len(lines) * 3 + 4) // 5):
            continue
        keys = _column_keys(rows, width, names, set_types, need_time=True)
        if keys is not None:
            return delim, keys
    return None


def _column_keys(
    rows: Sequence[Sequence[str]],
    width: int,
    names: dict[str, str],
    set_types: Sequence[fx.SetTypeDef],
    *,
    need_time: bool,
) -> list[str | None] | None:
    """Column keys told apart by content (times, weekdays, set types, stage-like text, the
    artist = the least stage-like text column). None without a text column (or, with
    `need_time`, without a time column)."""
    keys: list[str | None] = [None] * width
    texts: list[int] = []
    for j in range(width):
        col = [row[j] for row in rows if j < len(row) and row[j]]
        if not col:
            continue
        kinds = {_time_cell(c) for c in col}
        if kinds == {"time"}:
            keys[j] = "time"
        elif kinds == {"single"}:
            keys[j] = "end" if "start" in keys else "start"
        elif all(_day_heading(c) for c in col):
            keys[j] = "day"
        elif all(c in fx.SET_TYPES or _set_type(c, set_types) for c in col):
            keys[j] = "set_type"
        elif any(_has_letter(c) for c in col):
            texts.append(j)
    if (need_time and not any(k in ("time", "start") for k in keys)) or not texts:
        return None

    def stageness(j: int) -> tuple[float, float, int]:
        col = [row[j] for row in rows if j < len(row) and row[j]]
        hits = sum(
            1
            for c in col
            if _known_stage(c, names)
            or _caps_label(c)
            or any(w in _STAGE_WORDS for w in fx.norm(c).split())
        )
        return hits / len(col), -len({fx.norm(c) for c in col}) / len(col), -j

    ordered = sorted(texts, key=stageness)
    keys[ordered[0]] = "artist"
    if len(ordered) > 1:
        keys[ordered[-1]] = "stage"
    return keys


# --------------------------------------------------------------------------- parse


def _row(
    artist: str,
    *,
    stage: str | None,
    day: str | None,
    start: str | None,
    end: str | None,
    set_type: str | None,
) -> dict[str, Any]:
    return {
        "artist": artist[:MAX_ARTIST],
        "stage": (stage or None) and stage[:MAX_STAGE],
        "day": (day or None) and day[:MAX_DAY],
        "start": start,
        "end": end,
        "set_type": set_type if set_type in fx.SET_TYPES else None,
    }


def _parse_csv(
    lines: list[str],
    delim: str,
    keys: list[str | None],
    names: dict[str, str],
    set_types: Sequence[fx.SetTypeDef],
    *,
    width: int | None = None,
) -> tuple[list[dict[str, Any]], list[str]]:
    """Table rows -> (rows, skipped). A line without the delimiter (or, with `width`, with
    another number of cells) is no row: a day heading sets the day of the following rows,
    anything else is reported."""
    rows: list[dict[str, Any]] = []
    skipped: list[str] = []
    day: str | None = None
    for ln in lines:
        clean = _undecorate(ln)[0]
        cells = next(csv.reader([clean], delimiter=delim, skipinitialspace=True))
        if not any(re.search(r"[^\W_]", c) for c in cells):
            if not _filler_only(delim.join(cells)):
                skipped.append(ln.strip())
            continue  # empty line or a markdown separator row (|---|---|)
        if not keys or len(cells) < 2 or (width is not None and len(cells) != width):
            label = _day_heading(_BULLET.sub("", clean).strip())
            if label:
                day = label
            else:
                skipped.append(ln.strip())  # a title or note between the rows
            continue
        row = _table_row(cells, keys, names, set_types, day)
        if row is None:
            skipped.append(ln.strip())
            continue
        rows.append(row)
    return rows, skipped


def _table_row(
    cells: Sequence[str],
    keys: Sequence[str | None],
    names: dict[str, str],
    set_types: Sequence[fx.SetTypeDef],
    day: str | None,
) -> dict[str, Any] | None:
    """One table line with its column keys -> row (None without an artist)."""
    values: dict[str, str] = {}
    for k, c in zip(keys, cells, strict=False):
        if k and c.strip() and k not in values:
            values[k] = c.strip()
    raw_artist = values.get("artist", "")
    artist, stage2, st2 = _split_artist(raw_artist, names, set_types)
    if not artist:
        return None
    start = norm_time(values.get("start"))
    end = norm_time(values.get("end"))
    if values.get("time") and not start:
        s, e, _ = _find_times(values["time"])
        start, end = s, end or e
    stage_raw = values.get("stage")
    stage = (_known_stage(stage_raw, names) or _clean_stage(stage_raw)) if stage_raw else None
    set_type = None
    if values.get("set_type"):
        v = values["set_type"].strip()
        set_type = v if v in fx.SET_TYPES else _set_type(v, set_types)
    return _row(
        artist,
        stage=stage or stage2,
        day=values.get("day") or day,
        start=start,
        end=end,
        set_type=set_type or st2,
    )


def _cells(text: str) -> list[str] | None:
    if "|" in text:
        cells = [c.strip() for c in text.strip().strip("|").split("|")]
    elif "\t" in text:
        cells = [c.strip() for c in text.split("\t")]
    else:
        return None
    cells = [c for c in cells if c]
    return cells if len(cells) >= 2 else None


def _parse_cells(
    cells: list[str],
    names: dict[str, str],
    set_types: Sequence[fx.SetTypeDef],
) -> tuple[str, str | None, str | None, str | None, str | None, str | None]:
    """(artist, stage, day, start, end, set type) of «Headhunterz | 18:00–19:00 | RED»."""
    artist = ""
    stage = day = start = end = set_type = None
    texts: list[str] = []  # cells that are neither time, known stage, day nor set type
    for cell in cells:
        if day is None and _day_heading(cell):
            day = _day_heading(cell)  # before the times: «Sat 12.07» is a date, no 12:07
            continue
        if start is None or end is None:
            s, e, rest = _find_times(cell)
            if s and not rest.strip(" -–—"):
                if start is None:
                    start, end = s, e
                else:  # «10:00 <tab> 11:00»: start and end in their own columns
                    end = s
                continue
        if stage is None:
            known = _known_stage(cell, names)
            if known:
                stage = known
                continue
        code = cell if cell in fx.SET_TYPES else None
        if code is None and fx.norm(cell) and _set_type(cell, set_types) and artist:
            code = _set_type(cell, set_types)
        if code and set_type is None:
            set_type = code
            continue
        if not artist:
            artist = cell
            texts.append(cell)
        elif stage is None and _has_stage_word(cell):
            stage = _clean_stage(cell)
        else:
            texts.append(cell)
    if stage is None and len(texts) >= 2:
        # «Freitag | UV | 18:00-19:00 | Max Enforcer» / «Vrijdag | BLUE | ... | TNT» with an
        # unknown stage: the cell that looks most like a stage (colour or stage word, then a
        # short all-caps label) is the stage, the first other one the artist
        def stageness(c: str) -> int:
            return 2 if _colour_label(c) or _has_stage_word(c) else int(_caps_label(c))

        scores = [stageness(c) for c in texts]
        best = max(scores)
        if best and scores.count(best) == 1:
            pick = texts[scores.index(best)]
            stage = _clean_stage(pick)
            artist = next(c for c in texts if c is not pick)
    a, st2, type2 = _split_artist(artist, names, set_types)
    return a, stage or st2, day, start, end, set_type or type2


def _caps_label(text: str) -> bool:
    """A short label written in capitals («RED», «UV», «THE GATHERING»): a stage name."""
    letters = [c for c in text if c.isalpha()]
    words = text.split()
    return bool(letters) and all(c.isupper() for c in letters) and 0 < len(words) <= 3


_SPACES = re.compile(r"[^\S\t\n]+")
_DECOR_CHARS = frozenset("\ufe0f\ufe0e\u200d\u20e3")
_FRAME = frozenset("=*#~-–—_+")
_FILLER = frozenset(" \t=-–—_*~#+.:;,|/\\<>•·[](){}")


def _is_symbol(c: str) -> bool:
    """Emoji and pictographs (🔥 ★ ► ♫ ⏰ ─), their joiners/selectors and skin tones."""
    if c in _DECOR_CHARS or "\U0001f3fb" <= c <= "\U0001f3ff":
        return True
    return unicodedata.category(c) in ("So", "Cs", "Co")


def _undecorate(text: str) -> tuple[str, bool, bool]:
    """(text without emoji/symbols and **bold** marks, framed, leading-only). `framed`: the
    line had decoration on both sides («🔥 RED 🔥», «=== RED ===», «**RED**»): a heading;
    `leading-only` («► Sefa»): a list bullet."""
    chars = [" " if _is_symbol(c) else c for c in text]
    first = next((i for i, c in enumerate(chars) if c.isalnum()), None)
    if first is None:
        lead = trail = ""
    else:
        last = max(i for i, c in enumerate(chars) if c.isalnum())
        lead, trail = text[:first], text[last + 1 :]

    def decor(part: str) -> bool:
        return any(_is_symbol(c) or c in _FRAME for c in part)

    clean = "".join(chars).replace("**", " ").replace("__", " ")
    clean = _SPACES.sub(" ", clean).strip(" ")
    framed = decor(lead) and decor(trail.rstrip(":"))
    bullet = not framed and any(_is_symbol(c) for c in lead)
    return clean, framed, bullet


def _filler_only(text: str) -> bool:
    """A separator line («=====», «-----», «|---|---|», «🔥🔥🔥» after cleaning): not reported."""
    return all(c in _FILLER for c in text)


_MULTI_SPLIT = re.compile(r" ?[|,;/•·] ?")


def _split_sets(line: str) -> list[str]:
    """«18:00 Headhunterz, 19:00 Wildstylez» / «18:00 A | 19:00 B» -> one line per set: only
    when every piece has its own time and a name (a «Name | 18:00 | RED» row stays whole)."""
    pieces = [p.strip() for p in _MULTI_SPLIT.split(line)]
    if len(pieces) < 2:
        return [line]
    for piece in pieces:
        start, _end, rest = _find_times(piece)
        if start is None or not re.search(r"[^\W\d_]", rest):
            return [line]
    return pieces


# a stage (or day + stage) in front of the sets of a line: «RED: 18:00 A, 19:00 B»,
# «Bühne RED – 18:00 A · 19:00 B», «[BLUE] 20:00 Angerfist», «THE GATHERING | 14:00 Warface»,
# «Mainstage 19:00 Gridkiller». Label <= 80 characters, no nested quantifiers (linear).
_BRACKET_PREFIX = re.compile(r"^\[(?P<label>[^\[\]]{1,40})\] ?(?P<rest>.+)$")
_PREFIX_SEP = re.compile(r" ?(?::|\||–|—| - ) ?")
_SPACE_PREFIX = re.compile(r"^(?P<label>[^\W\d_][^\d:|]{0,39}?) (?P<rest>\d.+)$")
_STAGE_WORD_LEAD = re.compile(r"^(?:stage|bühne|buhne|podium|area)\s+(?P<name>.+)$", re.I)


def _prefix_stage(label: str, names: dict[str, str], *, caps: bool) -> str | None:
    """`label` in front of timed sets as a stage: known, colour, stage word, «Bühne RED» ->
    «RED»; with `caps` also a short all-caps label («THE GATHERING»)."""
    label = label.strip()
    if not _has_letter(label) or len(label) > MAX_STAGE:
        return None
    known = _known_stage(label, names)
    if known:
        return known
    m = _STAGE_WORD_LEAD.match(label)
    if m and (_known_stage(m.group("name"), names) or _colour_label(m.group("name"))):
        return _known_stage(m.group("name"), names) or _clean_stage(m.group("name"))
    if _colour_label(label) or (_has_stage_word(label) and len(label.split()) <= 4):
        return _clean_stage(label)
    if caps and _caps_label(label) and not _day_heading(label):
        return _clean_stage(label)
    return None


def _timed_rest(rest: str) -> bool:
    """`rest` starts with a time and has a name after it («18:00 Sefa, 19:00 Rooler»)."""
    start, _end, after = _find_times(rest.strip())
    if start is None:
        return False
    first = _RANGE_RE.match(rest.strip()) or _SINGLE_START_RE.match(rest.strip())
    return first is not None and _has_letter(after)


def _line_prefix(text: str, names: dict[str, str]) -> tuple[str | None, str | None, str] | None:
    """(day, stage, sets) when `text` starts with a stage/day label followed by timed sets;
    None otherwise (also for table rows like «Sat | 18:00 | Name | RED»)."""
    m = _BRACKET_PREFIX.match(text)
    if m and _timed_rest(m.group("rest")):
        stage = _known_stage(m.group("label"), names) or _clean_stage(m.group("label"))
        return (None, stage, m.group("rest")) if stage else None
    if not re.match(r"[\d\[]", text):
        for m in list(_PREFIX_SEP.finditer(text, 0, 81))[:4]:
            label, rest = text[: m.start()].strip(), text[m.end() :].strip()
            if not label or not _timed_rest(rest):
                continue
            if m.group(0).strip() == "|" and "|" in rest:
                return None  # a table row: the cells decide
            day = _day_heading(label)
            if day:
                return day, None, rest
            both = _combined_heading(label, names)
            if both:
                return both[0], both[1], rest
            stage = _prefix_stage(label, names, caps=True)
            return (None, stage, rest) if stage else None
    m = _SPACE_PREFIX.match(text)
    if m and _timed_rest(m.group("rest")):
        stage = _prefix_stage(m.group("label"), names, caps=False)
        if stage:
            return None, stage, m.group("rest")
    return None


_FORCED_PREFIX = re.compile(r"^(?P<label>[^\d:|\[\]]{1,40}?) ?(?::|\||–|—| - |→|->) ?(?P<rest>.+)$")


def _forced_prefix(text: str, names: dict[str, str]) -> tuple[str | None, str | None, str] | None:
    """Guided mapping «stage from the line prefix»: any short label in front of timed sets is
    the stage (or the day, when it is a day) - «Main: 18:00 A, 19:00 B», «Hangar - 20:00 X»."""
    m = _FORCED_PREFIX.match(text)
    if not m or not _timed_rest(m.group("rest")):
        return None
    label = m.group("label").strip()
    if not _has_letter(label):
        return None
    day = _day_heading(label)
    if day:
        return day, None, m.group("rest")
    stage = _known_stage(label, names) or _stage_core(_clean_stage(label))
    return (None, stage, m.group("rest")) if stage else None


def _role_label(text: str, role: str) -> str:
    """The heading text of a line the user marked as a stage or day heading («📍 Q-BASE ·
    hosted by Q-dance» stays as written, only decoration and separators are trimmed)."""
    label = _clean_stage(text) if role == "stage" else text.strip(" :-–—=*#|")
    return re.sub(r"\s+", " ", label).strip()


def _line(raw: str) -> str:
    """One input line, made safe for the regexes: runs of spaces (not tabs: they are column
    separators) collapsed to one, cut to MAX_LINE characters (review v0.5.0 m1)."""
    return _SPACES.sub(" ", raw)[:MAX_LINE]


def _heading_before_times(
    raw: str, body: str, following: list[str], bullet: bool, names: dict[str, str]
) -> bool:
    """A short time-less line (no list bullet) directly above a line with a time is a stage
    heading of an unknown stage («RED», «Black», «THE GATHERING»), not a set without time."""
    if not following or bullet or _BULLET.match(raw) or len(body) > MAX_STAGE:
        return False
    if not _has_letter(body):
        return False
    if not 0 < len(body.split()) <= 3:
        return False
    nxt = following[0].strip()
    if _day_heading(nxt) or _cells(nxt) is not None and not _RANGE_RE.search(nxt):
        return False
    start, _end, rest = _find_times(_BULLET.sub("", nxt) if not _RANGE_RE.match(nxt) else nxt)
    if start is not None and _prefix_stage(_clean_artist(rest.strip(" ·•")), names, caps=False):
        return False  # «Headhunterz» above «MAINSTAGE · 22:00 - 23:00»: an app card
    # «Headhunterz» above «18:00 - 19:00» (only a time): a festival-app card, no heading
    return start is not None and (_has_letter(rest) or _cells(nxt) is not None)


# --------------------------------------------------------------------------- line scoring

_CLOCK = re.compile(r"\d\s?[:hH]\s?[0-5]\d|\d\s?[ap]\.?\s?m\b", re.I)
_URL = re.compile(
    r"https?://|\bwww\.|(?:^|\s)[ru]/\w{3,}|\b[\w-]+\.(?:com|nl|de|be|ch|at|org|net|io|eu|fr|uk|tv|fm|app)(?:/|$|\s)",
    re.I,
)
_HASHTAG = re.compile(r"(?:^|\s)#[^\W\d_]")
# words of announcements, not of artist names (en, de, nl); matched as whole words
_PROSE_KEYS = re.compile(
    r"\b(?:tickets?|doors?|einlass|deuren|subject to change|änderungen|vorbehalten|wijzigingen"
    r"|voorbehouden|follow|instagram|facebook|tiktok|link in bio|sold ?out|uitverkocht"
    r"|ausverkauft|more info|meer info|mehr info|announced|angekündigt|aangekondigd"
    r"|stay tuned|giveaway|presale|vorverkauf|voorverkoop|kaarten|karten"
    # UI and marketing phrases of posts and festival apps (v0.10.2)
    r"|swipe|save the date|coming soon|out now|now playing|up next|live now|read more"
    r"|show more|see more|load more|favou?rites?|add to (?:my |calendar|schedule)"
    r"|ohne gewähr|alle angaben|onder voorbehoud|nu bezig|straks)\b",
    re.I,
)
# an imperative at the start of a line («Swipe for more», «Tag your crew», «Teilt den Beitrag»,
# «Deel dit bericht»): free text when the next word is no capitalised name word
_IMPERATIVE = frozenset(
    "swipe save add tag share check click tap buy grab get join follow bring download listen "
    "watch comment like scroll read show book order register subscribe turn don't dont visit "
    "teilt teile markiert markiere sichert sichere holt hol kauft kauf schaut schau klickt klick "
    "folgt folge verpasst bestellt deel koop bestel bekijk kijk volg lees mis tagt".split()
)
_TITLE_EXTRA = re.compile(
    r"\b(?:set\s?times|running\s?order|speeltijden|spielzeiten|announcement|aankondiging)\b"
    r"|^(?:phase|fase|welle)\s*\d{1,2}$",
    re.I,
)
_YEAR = re.compile(r"(?<![\d.:/-])(?:19|20)\d{2}(?![\d.:/-])")
_PROSE_LEAD = re.compile(
    r"^(?:edit|update|ps|p\.s\.|note|nb|hinweis|achtung|let op|info)\s*:", re.I
)
_STOPWORDS = frozenset(
    "the a an you your we our us is are was be will can can't cant don't see via in on at for "
    "to of with all there here this that it its my me i und ist sind wir ihr euch unser unsere "
    "für die der das den dem ein eine mit auf bei im zu von bitte wie es zijn wij jullie het een "
    "voor op met van tot naar hier daar ons onze jij je de dit deze die".split()
)
_NAME_JOIN = re.compile(r"\b(?:b2b|b3b|vs\.?|versus|feat\.?|ft\.?|x|meets)\b|&", re.I)
_MORE_TAIL = re.compile(
    r"(?:^|\s+)((?:and|und|en|&|\+)\s+(?:many\s+|lots\s+|viele\s+|veel\s+|nog\s+veel\s+|so\s+much\s+)?"
    r"(?:more|mehr|meer)\b.*)$",
    re.I,
)
_LIST_SPLIT = re.compile(r"\s*[,•·]\s*")
_CLOCK_WORD = re.compile(r"^(?:uhr|uur|hrs|h|u)\b[.:]? ?", re.I)
_LABEL_LIST = re.compile(r"^(?P<label>[^:,]{1,40}?)\s*:\s*(?P<items>\S.*)$")
_LINEUP_LABEL = re.compile(r"^(?:line[\s-]?up|artists?|acts?|djs?|künstler|artiesten)$", re.I)


# info lines of festival posts (en, de, nl, fr): entry, doors, parking, tickets, sponsors, age
# limits, lockers ... A line led or dominated by these words is information, never an artist -
# also with a time («Last entry 21:30», «Free entry before 14:00», «Entrée gratuite avant 17h»).
_INFO_NOUNS = frozenset(
    "entry entries entrance admission entrée entree entrées einlass eintritt zutritt toegang "
    "ingang accès acces doors türöffnung turoffnung deuren portes ouverture parking parkplatz "
    "parkplätze parken parkeren parkeerplaats parkeerplaatsen stationnement ticket tickets "
    "billet billets billetterie karten kaarten kassa sponsored sponsor sponsors gesponsert "
    "gesponsord sponsorisé presented präsentiert gepresenteerd présenté powered info infos "
    "information informations informationen informatie cashless lockers locker schliessfächer "
    "schließfächer kluisjes consigne consignes shuttle shuttles shuttlebus navette navettes "
    "pendelbus cloakroom garderobe vestiaire curfew sperrstunde wristband wristbands bändchen "
    "polsbandje polsbandjes bracelet bracelets website webseite leeftijd altersbeschränkung "
    "ausweis".split()
)
# words that go with the info nouns («free», «last», «before», «see») - never enough alone
_INFO_FILLER = frozenset(
    "free gratis gratuit gratuite gratuits kostenlos frei last letzter letzte letzten laatste "
    "dernière derniere dernier before after avant après apres vor nach voor na until till bis "
    "tot jusqu jusqu'à from ab vanaf dès des only nur alleen uniquement open opens opening "
    "geöffnet ouvert ouverts see siehe zie voir available verfügbar beschikbaar disponible by "
    "von door par and und en et & min minimum required mandatory vereist obligatoire verplicht "
    "pflicht check our unsere onze nos notre plus and more und mehr en meer here hier ici ab "
    "le la les du au aux der die das den dem het de van op sur auf at on in im of the to with "
    "mit met avec per pro pour für for age âge site years jahre jaar ans".split()
)
# function words of the filler list that also join the words of a name («Entrance Of The Gods»)
_INFO_GLUE = frozenset(
    "le la les du au aux der die das den dem het de van op sur auf at on in im of the to with mit "
    "met avec per pro pour für for our unsere onze nos notre en et and und &".split()
)
_INFO_LEAD = re.compile(
    r"^(?:sponsored|presented|powered|supported|hosted|brought to you|made possible|"
    r"gesponsert|präsentiert|unterstützt|mogelijk gemaakt|gepresenteerd|gesponsord|"
    r"présenté|sponsorisé|en partenariat)\b(?:\s+(?:by|von|door|par|avec|mit)\b|\s*$)",
    re.I,
)
_AGE_TOKEN = re.compile(r"^\d{1,2}\+$")
_TIME_TOKEN = re.compile(r"^\d{1,2}(?:[:.hH]\d{2})?(?:h|u|uhr|uur|[ap]\.?m\.?)?$", re.I)


def _info_line(text: str) -> bool:
    """«Last entry 21:30», «Parking info: see website», «Sponsored by Monster Energy», «Info &
    tickets», «Entrée gratuite avant 17h», «18+ only»: led by an info noun (after filler words
    like «free»/«last») that info words or lower-case words continue, or by «sponsored/presented
    by», or made of info words for >= 60 %. «Age Of Love» stays a name."""
    text = text.strip()
    if _INFO_LEAD.match(text):
        return True
    tokens = [t.strip(".,!?:;'\"()[]«»") for t in re.split(r"[\s/]+", text)]
    tokens = [t for t in tokens if t and not _TIME_TOKEN.match(t)]
    shown = [t for t in tokens if re.search(r"[^\W\d_]", t) or _AGE_TOKEN.match(t)]
    words = [t.casefold() for t in shown]
    if not words:
        return False

    def noun(w: str) -> bool:
        return w in _INFO_NOUNS or _AGE_TOKEN.match(w) is not None

    nouns = sum(1 for w in words if noun(w))
    if not nouns:
        return False
    # led by an info noun that the next word continues as information (not «Age Of Love»)
    lead = next((k for k, w in enumerate(words) if w not in _INFO_FILLER), None)
    if lead is not None and noun(words[lead]):
        after = words[lead + 1] if lead + 1 < len(words) else ""
        if not after or noun(after) or (after in _INFO_FILLER and after not in _INFO_GLUE):
            return True
        if all(w[:1].islower() for w in shown[lead + 1 :]):
            return True  # «Billets en vente sur place»: a sentence, no capitalised name follows
    known = sum(1 for w in words if noun(w) or (w in _INFO_FILLER and w not in _INFO_GLUE))
    return known * 5 >= len(words) * 3


def _prose(line: str, rest: str) -> bool:
    """A free-text line (sentence, announcement, URL, hashtags, info line) - reported, never an
    artist. `rest`: the line without its time."""
    if _URL.search(line) or _HASHTAG.search(line) or _PROSE_LEAD.match(line):
        return True
    if _PROSE_KEYS.search(line) or _info_line(rest):
        return True
    text = rest.strip()
    words = [w for w in re.split(r"[\s,]+", text) if re.search(r"[^\W\d_]", w)]
    if not words:
        return False
    if len(words) >= 2 and _imperative(words):
        return True
    if text.endswith(("!", "?")) and len(words) >= 2:
        return True
    if text.endswith((".", "…")) and len(words) >= 3:
        return True
    if _list_items(text) is not None:
        return False  # «Headhunterz, Wildstylez, Sub Zero Project, ...»: names
    stop = sum(1 for w in words if w.casefold().strip(".,!?:;'\"") in _STOPWORDS)
    if len(words) >= 4 and stop >= 2 and stop * 5 >= len(words) * 2:
        return True
    return len(words) >= 8 and not _NAME_JOIN.search(text)


def _imperative(words: list[str]) -> bool:
    """«Swipe for more», «Add to favourites», «Tag your crew», «SAVE THE DATE», «Deel dit
    bericht»: an imperative first word followed by a lower-case or function word (an artist
    name continues with a capital: «Kill The Noise»)."""
    first = words[0].casefold().strip(".,!?:;'\"").replace("’", "'")
    if first not in _IMPERATIVE:
        return False
    second = words[1].strip(".,!?:;'\"")
    if not second or (second[0].isupper() and not second.isupper()):
        return False  # «Save Me», «Kill The Noise»: a title-case name
    return (
        second[0].islower()
        or second.casefold() in _STOPWORDS
        or second.casefold() in ("more", "mehr", "meer", "left", "right", "up", "now")
    )


def _title(body: str) -> bool:
    """A title line without a time: «Defqon.1 2025 timetable», «TONIGHT'S SET TIMES», «Phase 1»,
    «QLIMAX 2025», «Defqon.1 Weekend Festival 2025» (a year next to a name)."""
    if _TITLE_RE.search(body) or _TITLE_EXTRA.search(body):
        return True
    return _YEAR.search(body) is not None and len(body.split()) >= 2


def _list_items(text: str) -> list[str] | None:
    """«Headhunterz, Wildstylez, Sefa» / «A • B • C» -> the names; None if it is no list."""
    pieces = [p.strip() for p in _LIST_SPLIT.split(text)]
    pieces = [p for p in pieces if p]
    if not 2 <= len(pieces) <= MAX_LIST:
        return None
    for p in pieces:
        if not _has_letter(p) or len(p) > MAX_ARTIST or len(p.split()) > 5:
            return None
    return pieces


def _label_list(
    body: str, names: dict[str, str], set_types: Sequence[fx.SetTypeDef]
) -> tuple[str | None, str | None, list[tuple[str, str | None, str | None]]] | None:
    """«FRIDAY: Headhunterz, Wildstylez» -> ('FRIDAY', None, [names]); «MAINSTAGE: Sefa» ->
    (None, 'MAINSTAGE', [...]); «Line-up: A, B» -> (None, None, [...]). None if the line is
    no labelled list (a time, table cells, «Stage: BLUE», «Saturday: RED» = a heading)."""
    if _CLOCK.search(body) or _cells(body) is not None or _STAGE_PREFIX.match(body):
        return None
    m = _LABEL_LIST.match(body)
    if not m or _find_times(m.group("items"))[0] is not None:
        return None
    text = m.group("items").strip()
    lab = m.group("label").strip()
    lab_day = _day_heading(lab)
    lab_stage = None if lab_day else _stage_label(lab, names)
    if not (lab_day or lab_stage or _LINEUP_LABEL.match(lab)):
        return None
    pieces = _list_items(text)
    if pieces is None:
        if not _has_letter(text) or (
            lab_day and (_stage_label(text, names) or _colour_label(text))
        ):
            return None
        pieces = [text]
    items = []
    for piece in pieces:
        a, st, t = _split_artist(piece, names, set_types)
        if a:
            items.append((a, st, t))
    return (lab_day, lab_stage, items) if items else None


def _parse_lines(
    lines: list[str],
    names: dict[str, str],
    set_types: Sequence[fx.SetTypeDef],
    blank_before: Sequence[bool] = (),
    *,
    roles: Mapping[int, str] | None = None,
    prefix_mode: str = "auto",
    heads: dict[int, tuple[str, str]] | None = None,
) -> tuple[list[dict[str, Any]], list[str]]:
    """Free-form timetable lines -> (rows, skipped). Every line is scored: heading-likeness
    (day, stage, day + stage), time-ness, free text (sentence, URL, hashtags, announcement
    words) and artist-likeness. Every line that is neither a row, a heading nor a blank or
    separator line is reported in `skipped` (also title lines).

    Guided mapping (`analyze`): `roles` {line index: 'set' | 'stage' | 'day' | 'ignore'} are
    the user's choice for single lines and win over every guess; `prefix_mode` 'off' never
    splits a stage off the front of a line, 'force' takes any short «Label: 18:00 A» prefix as
    the stage; `heads` (out) receives {line index: (kind, label)} of the heading lines. Every
    row carries its line index in `_line` (removed by `analyze`/`parse`)."""
    roles = roles or {}
    rows: list[dict[str, Any]] = []
    skipped: list[str] = []
    day: str | None = None
    stage: str | None = None
    # (original line, cleaned piece, framed, bullet, blank line before, (day, stage) of a line
    # prefix, line index) - one entry per set
    expanded: list[
        tuple[str, str, bool, bool, bool, tuple[str | None, str | None] | None, int]
    ] = []
    for n, ln in enumerate(lines):
        clean, framed, bullet = _undecorate(ln)
        blank = bool(blank_before[n]) if n < len(blank_before) else False
        if roles.get(n) in ("stage", "day", "ignore"):
            expanded.append((ln.strip(), clean, framed, bullet, blank, None, n))
            continue
        bare = _BULLET.sub("", clean).strip()
        prefix = None
        if prefix_mode != "off":
            prefix = _line_prefix(bare, names)
            if prefix is None and prefix_mode == "force":
                prefix = _forced_prefix(bare, names)
        over = (prefix[0], prefix[1]) if prefix else None
        for piece in _split_sets(prefix[2] if prefix else clean):
            expanded.append((ln.strip(), piece, framed, bullet, blank, over, n))
    cards = _card_stages([e[1] for e in expanded], names)
    prev_row: dict[str, Any] | None = None  # the row made from the previous entry
    prev_heading = True  # start of the paste or a heading line just above
    pending: tuple[str, str | None, int, str] | None = None  # time-only line waiting for a name
    block = 0  # index of the first row below the last heading

    line_no = 0

    def add(artist: str, st: str | None, d: str | None, s: str | None, e: str | None, t):
        nonlocal pending
        if s is None and pending is not None:
            s, e = pending[0], pending[1]
            pending = None
        row = _row(artist, stage=st, day=d, start=s, end=e, set_type=t)
        row["_line"] = line_no
        rows.append(row)
        return row

    def head(kind: str, label: str | None) -> None:
        if heads is not None and label:
            heads.setdefault(line_no, (kind, label))

    for i, (orig, raw, framed, bullet, blank, over, line_no) in enumerate(expanded):
        if pending is not None and pending[2] < i - 1:
            skipped.insert(pending[3], expanded[pending[2]][0])
            pending = None
        made: dict[str, Any] | None = None
        o_day, o_stage = over or (None, None)
        line = raw.strip()
        role = roles.get(line_no)
        if role == "ignore":
            prev_row, prev_heading = None, False
            continue
        if role in ("stage", "day"):
            label = _role_label(_BULLET.sub("", line).strip(), role) or orig.strip()
            if role == "day":
                day, stage = (_day_heading(label) or label)[:MAX_DAY] if label else None, None
                head("day", day)
            else:
                stage = label[:MAX_STAGE] if label else None
                head("stage", stage)
            prev_row, prev_heading = None, True
            block = len(rows)
            continue
        if role == "set":
            body = _BULLET.sub("", line).strip() if not _RANGE_RE.match(line) else line
            cells = _cells(body)
            if cells is not None:
                a, st, d, s, e, t = _parse_cells(cells, names, set_types)
                a = a or _clean_artist(" ".join(cells))
                made = add(a, st or o_stage or stage, d or o_day or day, s, e, t) if a else None
            else:
                lead_day, timed = _day_lead(body)
                if not (lead_day and _find_times(timed)[0] is not None):
                    lead_day, timed = None, body
                start, end, rest = _find_times(timed)
                rest = _CLOCK_WORD.sub("", rest, count=1) if start else rest
                a, st, t = _split_artist(rest, names, set_types)
                a = a or _clean_artist(rest) or _clean_artist(body)
                d = lead_day or o_day or day
                made = add(a, st or o_stage or stage, d, start, end, t) if a else None
            if made is None:
                skipped.append(orig)
            prev_row, prev_heading = made, False
            continue
        if line.startswith("//"):
            continue
        if not re.search(r"[^\W_]", line):
            if not _filler_only(line):
                skipped.append(orig)  # «????? ##»: no letter, no digit -> reported, no stage
            continue
        body = _BULLET.sub("", line) if not _RANGE_RE.match(line) else line
        body = body.strip().strip("=*").strip()
        if not body:
            continue
        if i in cards:
            # the stage line of an app card or an all-caps area heading (_card_stages)
            card = _stage_core(_known_stage(body, names) or _clean_stage(body))
            if cards[i] == "after":
                if rows:
                    rows[-1]["stage"] = card[:MAX_STAGE]
                prev_row, prev_heading = None, False
            else:  # 'before' / 'head': the stage of the following rows
                stage = card
                head("stage", card)
                prev_row, prev_heading = None, True
                block = len(rows)
            continue
        # --- «..., Wildstylez and many more!» / «+ many more»: the tail is reported
        more = None if _CLOCK.search(body) else _MORE_TAIL.search(body)
        if more:
            body = body[: more.start()].strip()
            if not _has_letter(body):
                skipped.append(orig)
                prev_row, prev_heading = None, False
                continue
            skipped.append(more.group(1))
        # --- «FRIDAY: Headhunterz, Wildstylez» / «MAINSTAGE: Sefa» / «Line-up: A, B»
        listed = _label_list(body, names, set_types)
        if listed is not None:
            lab_day, lab_stage, items = listed
            if lab_day:
                day, stage = lab_day, None
            elif lab_stage:
                stage = lab_stage
            for a, st, t in items:
                add(a, st or stage, day, None, None, t)
            prev_row, prev_heading = None, False
            continue
        # --- headings: a whole line that is a day and/or a stage («Samstag, 12.07.»)
        label = _day_heading(body)
        both = None if label or _CLOCK.search(body) else _combined_heading(body, names)
        if label or both:
            day, stage = (label, None) if label else both  # type: ignore[misc]
            head("day", day) if day else head("stage", stage)
            prev_row, prev_heading = None, True
            block = len(rows)
            continue
        # --- time-ness
        lead_day, timed = _day_lead(body) if _cells(body) is None else (None, body)
        if lead_day and _find_times(timed)[0] is not None:
            body = timed  # «Sat 18.00-19.00 Lil Texas @ PURPLE»
        else:
            lead_day = None
        start, end, rest = _find_times(body)
        if start is not None:
            rest = _CLOCK_WORD.sub("", rest, count=1)  # «18:00 Uhr: Frontliner», «20.00 uur»
        # --- free text
        if _prose(line, rest):
            skipped.append(orig)
            prev_row, prev_heading = None, False
            continue
        if start is None and _title(body):
            skipped.append(orig)  # «Defqon.1 2024 – Timetable»: a title line, reported
            prev_row, prev_heading = None, True
            continue
        cells = _cells(body)
        if cells is not None:
            a, st, d, s, e, t = _parse_cells(cells, names, set_types)
            if a:
                made = add(a, st or o_stage or stage, d or lead_day or o_day or day, s, e, t)
            else:
                skipped.append(orig)
            prev_row, prev_heading = made, False
            continue
        if start is None:
            following = [e[1] for e in expanded[i + 1 : i + 3]]
            heading = _stage_heading(raw, body, names, wrapped=framed)
            if heading is None and _heading_before_times(raw, body, following, bullet, names):
                heading = _clean_stage(body)  # «RED» / «Black» above timed sets
            if heading is None and _caps_heading(
                body, following, bullet, blank, prev_heading, stage, len(rows) - block
            ):
                heading = _clean_stage(body)  # «THE GATHERING» above a line-up without times
            if heading:
                stage = _stage_core(heading)
                head("stage", stage)
                prev_row, prev_heading = None, True
                block = len(rows)
                continue
            items = _list_items(rest)
            if items is not None:
                for item in items:
                    a, st, t = _split_artist(item, names, set_types)
                    if a:
                        add(a, st or stage, lead_day or day, None, None, t)
                prev_row, prev_heading = None, False
                continue
        elif not _has_letter(rest):
            # a line with only a time: a festival-app card («Headhunterz» / «18:00 - 19:00»)
            if prev_row is not None and prev_row["start"] is None:
                prev_row["start"], prev_row["end"] = start, end
                prev_row = None
            else:
                if pending is not None:  # two time-only lines in a row: the first is reported
                    skipped.insert(pending[3], expanded[pending[2]][0])
                pending = (start, end, i, len(skipped))
            continue
        card_stage = _prefix_stage(_clean_artist(rest.strip(" ·•")), names, caps=False)
        if card_stage and prev_row is not None and prev_row["start"] is None:
            # an app card: «Headhunterz» / «MAINSTAGE · 22:00 - 23:00»
            prev_row["start"], prev_row["end"] = start, end
            prev_row["stage"] = card_stage[:MAX_STAGE]
            prev_row = None
            continue
        artist, st, t = _split_artist(rest, names, set_types)
        if not artist or not re.search(r"[^\W_]", artist):
            skipped.append(orig)
            prev_row, prev_heading = None, False
            continue
        made = add(artist, st or o_stage or stage, lead_day or o_day or day, start, end, t)
        prev_row, prev_heading = made, False
    if pending is not None:
        skipped.insert(pending[3], expanded[pending[2]][0])
    return rows, skipped


def _card_kind(raw: str, names: dict[str, str]) -> str:
    """Line kind for the app-card scan: 'T' only a time, 'L' a short time-less line (name or
    stage), 'D' a day heading, 'I' free text (ignored), 'O' anything else."""
    line = raw.strip()
    if not re.search(r"[^\W_]", line):
        return "I"
    body = (_BULLET.sub("", line) if not _RANGE_RE.match(line) else line).strip().strip("=*")
    body = body.strip()
    if not body:
        return "I"
    if _day_heading(body) or (not _CLOCK.search(body) and _combined_heading(body, names)):
        return "D"
    if _cells(body) is not None:
        return "O"
    start, _end, rest = _find_times(body)
    if _prose(line, rest) or (start is None and _title(body)):
        return "I"
    if start is not None:
        return "T" if not _has_letter(rest) else "O"
    if _list_items(body) is not None or len(body) > MAX_ARTIST or len(body.split()) > 4:
        return "O"
    return "L"


def _card_stages(raws: list[str], names: dict[str, str]) -> dict[int, str]:
    """Festival-app cards with the stage on its own line: «Mainstage / Frontliner / 22:00 -
    23:00 / Underground / Ran-D / 21:00 - 22:30» (stage before the name) or «Frontliner / 22:00
    - 23:00 / Mainstage» (stage after the time). Only when the layout repeats - every card of a
    block has exactly two time-less lines and one time line, >= 2 cards - and the stage lines
    look like stages (few distinct values, or all stage-like). {index: 'before' | 'after'}."""
    kinds = [_card_kind(r, names) for r in raws]
    marks: dict[int, str] = {}
    seg: list[int] = []  # indices of 'T' and 'L' lines of the current block

    def flush() -> None:
        times = [k for k in seg if kinds[k] == "T"]
        if len(times) < 2:
            return
        groups: list[list[int]] = [[]]
        for k in seg:
            if kinds[k] == "T":
                groups.append([])
            else:
                groups[-1].append(k)
        lead, middle, tail = groups[0], groups[1:-1], groups[-1]
        if any(len(g) != 2 for g in middle):
            return
        if len(lead) == 2 and not tail:
            kind, picks = "before", [g[0] for g in (lead, *middle)]
            others = [g[1] for g in (lead, *middle)]
        elif len(lead) == 1 and len(tail) == 1:
            kind, picks = "after", [g[0] for g in middle] + tail
            others = lead + [g[1] for g in middle]
        else:
            return
        texts = [_undecorate(raws[k])[0].strip() for k in picks]
        if any(len(t.split()) > 3 or len(t) > MAX_STAGE for t in texts):
            return
        distinct = {fx.norm(t) for t in texts}
        stagey = all(_known_stage(t, names) or _prefix_stage(t, names, caps=True) for t in texts)
        names_distinct = {fx.norm(_undecorate(raws[k])[0]) for k in others}
        if stagey or (len(distinct) < len(texts) and len(distinct) < len(names_distinct)):
            for k in picks:
                marks[k] = kind

    for k, kind in enumerate(kinds):
        if kind in ("T", "L"):
            seg.append(k)
        elif kind != "I":
            flush()
            seg = []
    flush()
    marks.update(_caps_areas(raws, kinds))
    return marks


def _caps_areas(raws: list[str], kinds: list[str]) -> dict[int, str]:
    """Unknown area names in capitals in a line-up without times («Saturday / ENDSHOW / Dr
    Phunk / Sub Zero Project / BEYOND / Mc Lean / Sound Rush»): a short all-caps line followed
    by >= 2 mixed-case name lines is a heading when the layout repeats (>= 2 such lines in the
    paste) or it directly follows a day heading. A lone «B-FRONT» between names stays an
    artist. {index: 'head'}."""
    texts = [_undecorate(r)[0].strip() for r in raws]

    def name_line(k: int) -> bool:
        return k < len(kinds) and kinds[k] == "L" and not _caps_label(texts[k])

    cands = [
        k
        for k, kind in enumerate(kinds)
        if kind == "L"
        and _caps_label(texts[k])
        and len(texts[k]) <= MAX_STAGE
        and name_line(k + 1)
        and name_line(k + 2)
    ]
    if len(cands) >= 2:
        return dict.fromkeys(cands, "head")
    return {k: "head" for k in cands if k > 0 and kinds[k - 1] == "D"}


def _caps_heading(
    body: str,
    following: list[str],
    bullet: bool,
    blank: bool,
    prev_heading: bool,
    stage: str | None,
    block_rows: int = 0,
) -> bool:
    """«THE GATHERING» / «UNDERGROUND» in a line-up without times: a short line in capitals that
    starts a block (after a heading or a blank line inside a paste with stages) or stands out
    among mixed-case names: inside a paste with stages, followed by at least two mixed-case
    names; a single word also needs >= 5 letters only and >= 2 names above it in its block. So
    «TNT» or «B-FRONT» between names and «MC SYCO» above a single name stay artists."""
    if bullet or not following or not _caps_label(body) or len(body) > MAX_STAGE:
        return False
    nxt = _BULLET.sub("", following[0]).strip()
    if not _has_letter(nxt) or _find_times(nxt)[0] is not None or _day_heading(nxt):
        return False
    if _caps_label(nxt):
        # all names in capitals: only a block start in a paste that already has stages
        return blank and stage is not None
    if blank and stage is not None:
        return True
    words = body.split()
    if len(words) >= 2 and prev_heading:
        return True
    if stage is None or len(following) < 2:
        return False
    second = _BULLET.sub("", following[1]).strip()
    if (
        not _has_letter(second)
        or _caps_label(second)
        or _find_times(second)[0] is not None
        or _day_heading(second)
    ):
        return False
    if len(words) >= 2:
        return True
    return body.isalpha() and len(body) >= 5 and block_rows >= 2


def parse(
    text: str,
    stages: Sequence[fx.StageDef] = (),
    set_types: Sequence[fx.SetTypeDef] = (),
) -> dict[str, Any]:
    """Pasted timetable -> {rows:[{artist, stage, day, start, end, set_type}], skipped:[line],
    days:[label], stages:[name], csv: bool}. Duplicate rows (same artist, stage, day, start)
    are dropped. Never raises on odd input."""
    names = _stage_names(stages)
    text = str(text or "")[:MAX_TEXT]
    raw_lines = text.replace("\r\n", "\n").replace("\r", "\n").split("\n")
    lines: list[str] = []
    blank_before: list[bool] = []  # a blank line above (block structure of line-ups)
    blank = False
    for ln in raw_lines:
        if not ln.strip():
            blank = True
            continue
        if len(lines) >= MAX_LINES:
            break
        lines.append(_line(ln))
        blank_before.append(blank and bool(lines[:-1]))
        blank = False
    rows: list[dict[str, Any]] = []
    skipped: list[str] = []
    used_csv = False
    header = next(
        (
            (k, layout)
            for k, ln in enumerate(lines[:5])
            if (layout := _csv_layout(_undecorate(ln)[0])) is not None
        ),
        None,
    )
    if header is not None:
        # lines above the header row (a title) are reported; day headings between rows count
        k, layout = header
        used_csv = True
        rows, skipped = _parse_csv(lines[:k], layout[0], [], names, set_types)
        more_rows, more = _parse_csv(lines[k + 1 :], layout[0], layout[1], names, set_types)
        rows += more_rows
        skipped += more
    elif lines:
        layout = _headerless_layout(lines, names, set_types)
        if layout is not None:
            used_csv = True
            rows, skipped = _parse_csv(
                lines, layout[0], layout[1], names, set_types, width=len(layout[1])
            )
    if not used_csv:
        rows, skipped = _parse_lines(lines, names, set_types, blank_before)
    out: list[dict[str, Any]] = []
    seen: set[tuple[str, str, str, str]] = set()
    for r in rows:
        r.pop("_line", None)
        key = (fx.norm(r["artist"]), fx.norm(r["stage"]), fx.norm(r["day"]), r["start"] or "")
        if key in seen:
            continue
        seen.add(key)
        out.append(r)
    return {
        "rows": out,
        "skipped": skipped,
        "days": _unique(r["day"] for r in out),
        "stages": _unique(r["stage"] for r in out),
        "csv": used_csv,
    }


def _unique(values: Iterable[str | None]) -> list[str]:
    out: list[str] = []
    for v in values:
        if v and v not in out:
            out.append(v)
    return out


# --------------------------------------------------------------------------- guided mapping
# v0.12.0 «Guided column mapping» (docs/decisions.md, docs/bridge-api.md «Festival collector»):
# `analyze(text, mapping)` shows how the paste was read line by line and re-reads it with the
# user's corrections. Pure and offline like `parse`.

COLUMN_ROLES = ("artist", "stage", "day", "time", "start", "end", "set_type", "ignore")
LINE_ROLES = ("set", "stage", "day", "ignore")
STAGE_MODES = ("auto", "headings", "prefix", "none")
TIME_MODES = ("auto", "start", "range", "none")
DELIMITERS = ("\t", ";", ",", "|")
MAX_COLUMNS = 20
TZ_LIMITS = (-12 * 60, 14 * 60)  # minutes
MAPPING_DEFAULTS: dict[str, Any] = {
    "mode": "auto",  # auto | text | table
    "delimiter": None,  # table: one of DELIMITERS (None = detected)
    "header": None,  # table: first table line is a header row (None = detected)
    "columns": None,  # table: one COLUMN_ROLES entry per column (None = detected)
    "stage": "auto",  # text: STAGE_MODES
    "times": "auto",  # TIME_MODES
    "timed_only": False,  # only lines with a time are sets
    "tz": 0,  # minutes added to every time (time-zone offset)
    "join": True,  # text: join wrapped lines («Technoboy &» / «Tuneboy»)
    "credits": "keep",  # keep | strip («Headhunterz ft. MC Tha Watcher» -> «Headhunterz»)
}
# the part of a mapping that is remembered per series; `lines`/`edits` belong to one paste
REMEMBERED = tuple(MAPPING_DEFAULTS)
EDIT_FIELDS = {"artist": MAX_ARTIST, "stage": MAX_STAGE, "day": MAX_DAY, "label": MAX_STAGE}

_TZ_NAMES = (
    r"(?:UTC|GMT)(?:\s?[+-]\s?\d{1,2}(?::?\d{2})?)?|CEST|CET|EEST|EET|WEST|WET|BST|EDT|EST|"
    r"CDT|CST|MDT|MST|PDT|PST|AEST|AEDT|JST|KST|SGT|MSK"
)
_TZ_TIME = re.compile(
    rf"(?P<t>(?i:{_T}))\s?\(?(?:{_TZ_NAMES})\)?(?!\w)"
    rf"(?:\s?/\s?(?i:{_T})\s?\(?(?:{_TZ_NAMES})\)?(?!\w)){{0,3}}"
)
_CHAT_PREFIX = re.compile(
    r"^\s*(?:\[\d{1,2}[./-]\d{1,2}[./-]\d{2,4},? \d{1,2}:\d{2}(?::\d{2})?(?: ?[AaPp][Mm])?\]"
    r"|\d{1,2}[./-]\d{1,2}[./-]\d{2,4},? \d{1,2}:\d{2}(?: ?[AaPp][Mm])? -) [^:\[\]]{1,40}: "
)
_ARROW = re.compile(r"\s*(?:→|->|=>|⇒|➜|➡)\s*")
_NOISE = re.compile(
    r"^(?:forwarded (?:from|message)|weitergeleitet von|doorgestuurd van|transféré de|"
    r"reenviado de|inoltrato da)\b",
    re.I,
)
_PLACEHOLDER = re.compile(
    r"^(?:tba|tbc|tbd|t\.b\.[acd]\.?|to be (?:announced|confirmed)|n/a|\?+)$", re.I
)
_WRAP_TAIL = re.compile(
    r"(?:\s(?:x|b2b|b3b|vs\.?|feat\.?|ft\.?|w/|and|und|en|et|meets)|\s?[&+,])$", re.I
)
_WRAP_HEAD = re.compile(r"^(?:&|\+|b2b|b3b|vs\.?|feat\.?|ft\.?)\s", re.I)
_MC_CREDIT = re.compile(
    r"\s*[(\[]?\s*(?:(?:ft\.?|feat\.?|featuring|w/|with|hosted by|host(?:ed)?:?|\+|&)\s+)"
    r"(?:mc|host)\b.*$",
    re.I,
)


def clean_mapping(data: Any) -> dict[str, Any]:
    """A user mapping from the bridge -> validated mapping with every key (defaults for missing
    or invalid values, never raises). `lines` {line: role}, `edits` {"line:part": {field:
    value}} with `line` = 0-based line number of the pasted text."""
    m: dict[str, Any] = dict(MAPPING_DEFAULTS)
    m["lines"], m["edits"] = {}, {}
    if not isinstance(data, Mapping):
        return m
    if data.get("mode") in ("auto", "text", "table"):
        m["mode"] = data["mode"]
    if data.get("delimiter") in DELIMITERS:
        m["delimiter"] = data["delimiter"]
    if isinstance(data.get("header"), bool):
        m["header"] = data["header"]
    cols = data.get("columns")
    if isinstance(cols, (list, tuple)) and 0 < len(cols) <= MAX_COLUMNS:
        m["columns"] = [c if c in COLUMN_ROLES else "ignore" for c in cols]
    if data.get("stage") in STAGE_MODES:
        m["stage"] = data["stage"]
    if data.get("times") in TIME_MODES:
        m["times"] = data["times"]
    m["timed_only"] = data.get("timed_only") is True
    try:
        tz = int(round(float(data.get("tz") or 0) / 15) * 15)
    except (TypeError, ValueError, OverflowError):
        tz = 0
    m["tz"] = min(max(tz, TZ_LIMITS[0]), TZ_LIMITS[1])
    m["join"] = data.get("join") is not False
    if data.get("credits") in ("keep", "strip"):
        m["credits"] = data["credits"]
    lines = data.get("lines")
    if isinstance(lines, Mapping):
        for k, v in list(lines.items())[: MAX_LINES * 2]:
            if (
                re.fullmatch(r"[0-9]{1,5}", str(k)) and v in LINE_ROLES
            ):  # ASCII only: "²" is isdigit()
                m["lines"][str(int(k))] = v
    edits = data.get("edits")
    if isinstance(edits, Mapping):
        for k, v in list(edits.items())[:MAX_LINES]:
            if not re.fullmatch(r"[0-9]{1,5}:[0-9]{1,3}", str(k)) or not isinstance(v, Mapping):
                continue
            fields: dict[str, str | None] = {}
            for f, val in v.items():
                if f in EDIT_FIELDS:
                    fields[f] = re.sub(r"\s+", " ", str(val or "")).strip()[: EDIT_FIELDS[f]]
                elif f in ("start", "end"):
                    fields[f] = norm_time(str(val)) if val not in (None, "") else None
            if fields:
                m["edits"][str(k)] = fields
    return m


def remembered(mapping: Any) -> dict[str, Any]:
    """The part of a mapping that is stored per series (no single-line choices or edits)."""
    m = clean_mapping(mapping)
    return {k: m[k] for k in REMEMBERED}


def _split_row(line: str, delim: str) -> list[str]:
    """Cells of one table line; markdown pipes at both ends are no columns."""
    if delim == "|":
        return [c.strip() for c in line.strip().strip("|").split("|")]
    try:
        cells = next(csv.reader([line], delimiter=delim, skipinitialspace=True))
    except (csv.Error, StopIteration):
        cells = line.split(delim)
    return [c.strip() for c in cells]


def _width(table: Sequence[Sequence[str]]) -> int:
    counts: dict[int, int] = {}
    for row in table:
        if len(row) >= 2:
            counts[len(row)] = counts.get(len(row), 0) + 1
    return max(counts, key=lambda k: (counts[k], k)) if counts else 0


def _table_guess(
    lines: list[str],
    names: dict[str, str],
    set_types: Sequence[fx.SetTypeDef],
    delim: str | None = None,
) -> dict[str, Any] | None:
    """How the paste reads as a table: {delimiter, header (line index | None), keys, strict,
    auto, delimiters}. `auto`: `parse` reads it as a table too (header row or CSV without
    header); otherwise it is only an offer (most lines split into the same >= 2 cells)."""
    clean = [_undecorate(ln)[0] for ln in lines]
    offers: list[str] = []
    for d in DELIMITERS:
        table = [_split_row(c, d) for c in clean if d in c]
        w = _width(table)
        if w and sum(1 for r in table if len(r) == w) >= max(2, (len(lines) * 3 + 4) // 5):
            offers.append(d)
    found: dict[str, Any] | None = None
    for k, c in enumerate(clean[:5]):
        layout = _csv_layout(c)
        if layout is not None and (delim is None or layout[0] == delim):
            d = layout[0]
            keys = [_header_key(x) for x in _split_row(c, d)]
            found = {"delimiter": d, "header": k, "keys": keys, "strict": False, "auto": True}
            break
    if found is None and delim in (None, ";", ","):
        layout = _headerless_layout(lines, names, set_types)
        if layout is not None and (delim is None or layout[0] == delim):
            found = {
                "delimiter": layout[0],
                "header": None,
                "keys": list(layout[1]),
                "strict": True,
                "auto": True,
            }
    if found is None:
        for d in [delim] if delim else offers:
            table = [_split_row(c, d) for c in clean if d in c]
            w = _width(table)
            if not w:
                continue
            rows = [r for r in table if len(r) == w]
            keys = _column_keys(rows, w, names, set_types, need_time=False) or [None] * w
            if "artist" not in keys:
                keys[0] = "artist"
            found = {"delimiter": d, "header": None, "keys": keys, "strict": True, "auto": False}
            break
    if found is None:
        return None
    if found["delimiter"] not in offers:
        offers.append(found["delimiter"])
    found["delimiters"] = [d for d in DELIMITERS if d in offers]
    return found


def _prepare(text: str) -> str:
    """Harmless clean-ups of a pasted line before it is read: chat-export prefixes
    («[12/06/2026, 18:42] Marco: »), backticks around times, «FRI → 19:00», a time with its
    time zone and the same time in other zones («20:00 CET / 14:00 EST» -> «20:00»)."""
    text = _CHAT_PREFIX.sub("", text, count=1)
    text = text.replace("`", "")
    text = _ARROW.sub(" – ", text)
    return _TZ_TIME.sub(lambda m: m.group("t"), text)


def _join_wrapped(src: list[tuple[int, str]]) -> tuple[list[tuple[int, str]], dict[int, int]]:
    """PDF/newsletter line wraps: a line ending in «&», «b2b», «vs», «feat.», «,» (or a line
    starting with «& Name») is joined with the next one when that one has no time of its own.
    Returns (lines, {joined raw line: raw line it was joined into})."""
    out: list[tuple[int, str]] = []
    joined: dict[int, int] = {}
    prev_raw = -2
    for n, ln in src:
        body = _BULLET.sub("", _undecorate(ln)[0]).strip()
        if out and n == prev_raw + 1 and body and _find_times(body)[0] is None:
            last = _undecorate(out[-1][1])[0].rstrip()
            tail = _WRAP_TAIL.search(last)
            if tail and tail.group(0).strip() == "," and last.count(",") < 2:
                tail = None  # «Hi hardcore family,» is a greeting, «A, B,» a wrapped list
            if (tail or _WRAP_HEAD.match(body)) and not _day_heading(body):
                if len(out[-1][1]) + len(body) < MAX_LINE:
                    out[-1] = (out[-1][0], f"{out[-1][1].rstrip()} {body}")
                    joined[n] = out[-1][0]
                    prev_raw = n
                    continue
        out.append((n, ln))
        prev_raw = n
    return out, joined


def _shift(t: str | None, minutes: int) -> str | None:
    if not t or not minutes:
        return t
    h, m = (int(x) for x in t.split(":"))
    total = (h * 60 + m + minutes) % (24 * 60)
    return f"{total // 60:02d}:{total % 60:02d}"


def _lines_of(text: str) -> tuple[list[tuple[int, str]], list[bool]]:
    raw_lines = str(text or "")[:MAX_TEXT].replace("\r\n", "\n").replace("\r", "\n").split("\n")
    src: list[tuple[int, str]] = []
    blank_before: list[bool] = []
    blank = False
    for n, ln in enumerate(raw_lines):
        if not ln.strip():
            blank = True
            continue
        if len(src) >= MAX_LINES:
            break
        src.append((n, _line(ln)))
        blank_before.append(blank and len(src) > 1)
        blank = False
    return src, blank_before


def _read_table(
    src: list[tuple[int, str]],
    guess: dict[str, Any],
    m: dict[str, Any],
    names: dict[str, str],
    set_types: Sequence[fx.SetTypeDef],
    roles: Mapping[int, str],
    heads: dict[int, tuple[str, str]],
) -> tuple[list[dict[str, Any]], list[str], dict[str, Any]]:
    """Table mode: every line split at the delimiter, cells read by the column roles."""
    delim = guess["delimiter"]
    clean = [_undecorate(ln)[0] for _, ln in src]
    table = [_split_row(c, delim) for c in clean]
    header = guess["header"]
    if m["header"] is True and header is None:
        header = next((k for k, r in enumerate(table) if len(r) >= 2), None)
    elif m["header"] is False:
        header = None
    width = len(table[header]) if header is not None else _width(table)
    guessed = [k or "ignore" for k in guess["keys"]]
    guessed = (guessed + ["ignore"] * width)[:width]
    if header is not None and guess["header"] is None:
        guessed = [_header_key(c) or g for c, g in zip(table[header], guessed, strict=False)]
    cols = m["columns"] if m["columns"] and len(m["columns"]) == width else guessed
    keys: list[str | None] = [None if c == "ignore" else c for c in cols]
    strict = guess["strict"] and header is None
    rows: list[dict[str, Any]] = []
    skipped: list[str] = []
    day: str | None = None
    stage: str | None = None
    for k, cells in enumerate(table):
        role = roles.get(k)
        text = src[k][1].strip()
        if k == header and role is None:
            continue
        if role == "ignore":
            continue
        if role in ("stage", "day"):
            label = _role_label(_BULLET.sub("", clean[k]).strip(), role) or text
            if role == "day":
                day = ((_day_heading(label) or label)[:MAX_DAY]) if label else None
                heads[k] = ("day", day or "")
            else:
                stage = label[:MAX_STAGE] if label else None
                heads[k] = ("stage", stage or "")
            continue
        if not any(re.search(r"[^\W_]", c) for c in cells):
            if not _filler_only(delim.join(cells)):
                skipped.append(text)
            continue
        is_row = len(cells) >= 2 and (not strict or len(cells) == width)
        if header is not None and k < header:
            is_row = False
        if not is_row and role != "set":
            label = _day_heading(_BULLET.sub("", clean[k]).strip())
            if label:
                day = label
                heads[k] = ("day", label)
            else:
                skipped.append(text)
            continue
        if len(cells) < 2:
            cells = [clean[k]] + [""] * (width - 1)
            ks: list[str | None] = ["artist"] + [None] * (width - 1)
        else:
            ks = keys
        row = _table_row(cells, ks, names, set_types, day)
        if row is None and role == "set":
            a = _clean_artist(" ".join(cells))
            row = _row(a, stage=None, day=day, start=None, end=None, set_type=None) if a else None
        if row is None:
            skipped.append(text)
            continue
        if not row["stage"] and stage:
            row["stage"] = stage[:MAX_STAGE]
        row["_line"] = k
        rows.append(row)
    view = {
        "_header": header,
        "delimiter": delim,
        "delimiters": guess["delimiters"],
        "header": header is not None,
        "width": width,
        "guess": guessed,
        "columns": [
            {
                "role": cols[j],
                "head": table[header][j] if header is not None and j < len(table[header]) else None,
                "samples": [
                    r[j]
                    for i, r in enumerate(table)
                    if i != header and len(r) == width and r[j].strip()
                ][:3],
            }
            for j in range(width)
        ],
    }
    return rows, skipped, view


def analyze(
    text: str,
    mapping: Any = None,
    stages: Sequence[fx.StageDef] = (),
    set_types: Sequence[fx.SetTypeDef] = (),
) -> dict[str, Any]:
    """Pasted timetable + the user's mapping -> how every line was read:
    {mode, mapping, table, delimiters, lines:[{n, text, kind, forced, label, rows}], rows,
    skipped, days, stages, csv}. `delimiters`: the separators the paste can be read as a table
    with (the «Table» choice), also in text mode. `kind`: set | stage | day | ignore (the
    user's choice) | skip (not read) | info (a time line or a card stage that went into a row) |
    header | joined (wrapped into the line above). `rows` are the sets to import (duplicates
    removed), each with `line`/`part`.
    Without a mapping the rows equal `parse` up to the harmless clean-ups of `_prepare`,
    wrapped lines and placeholders («TBA»). Never raises on odd input."""
    m = clean_mapping(mapping)
    names = _stage_names(stages)
    orig, blank_before = _lines_of(text)
    original = {n: ln for n, ln in orig}
    src = [(n, _prepare(ln)) for n, ln in orig]
    guess = _table_guess([ln for _, ln in src], names, set_types, m["delimiter"])
    mode = m["mode"]
    if mode == "auto":
        mode = "table" if guess and guess["auto"] else "text"
    if mode == "table" and guess is None:
        mode = "text"
    joined: dict[int, int] = {}
    if mode == "text" and m["join"]:
        kept, joined = _join_wrapped(src)
        keep = {n for n, _ in kept}
        blank_before = [b for (n, _), b in zip(src, blank_before, strict=False) if n in keep]
        src = kept
    labels = {
        int(k.split(":")[0]): v["label"]
        for k, v in m["edits"].items()
        if v.get("label") and m["lines"].get(k.split(":")[0]) in ("stage", "day")
    }
    src = [(n, labels.get(n, ln)) for n, ln in src]
    local = {n: k for k, (n, _) in enumerate(src)}
    roles = {local[int(n)]: r for n, r in m["lines"].items() if int(n) in local}
    for k, (_n, ln) in enumerate(src):
        if k not in roles and _NOISE.match(_BULLET.sub("", _undecorate(ln)[0]).strip()):
            roles[k] = "skip"  # «Forwarded from Hard Dance Alerts»: reported, never read
    heads: dict[int, tuple[str, str]] = {}
    lines_in = [ln for _, ln in src]
    noise = {k for k, r in roles.items() if r == "skip"}
    use_roles = {k: ("ignore" if r == "skip" else r) for k, r in roles.items()}
    table_view = None
    header_line = None
    if mode == "table" and guess is not None:
        rows, skipped, table_view = _read_table(src, guess, m, names, set_types, use_roles, heads)
        header_line = table_view.pop("_header")
    else:
        prefix_mode = {"headings": "off", "prefix": "force"}.get(m["stage"], "auto")
        rows, skipped = _parse_lines(
            lines_in,
            names,
            set_types,
            blank_before,
            roles=use_roles,
            prefix_mode=prefix_mode,
            heads=heads,
        )
    skipped = [src[k][1].strip() for k in sorted(noise)] + skipped
    as_pasted = {}
    for n, ln in src:
        as_pasted.setdefault(ln.strip(), original[n].strip())
    # --- the global choices on the rows
    dropped: set[int] = set()
    for r in rows:
        forced = roles.get(r["_line"]) == "set"
        if not forced and _PLACEHOLDER.match(r["artist"].strip()):
            dropped.add(id(r))
            continue
        if m["credits"] == "strip":
            r["artist"] = _clean_artist(_MC_CREDIT.sub("", r["artist"])) or r["artist"]
        if mode == "text" and m["stage"] == "none":
            r["stage"] = None
        if m["times"] == "none":
            r["start"] = r["end"] = None
        elif m["times"] == "start":
            r["end"] = None
        if m["timed_only"] and not r["start"] and not forced:
            dropped.add(id(r))
            continue
        r["start"], r["end"] = _shift(r["start"], m["tz"]), _shift(r["end"], m["tz"])
    kept_lines = {r["_line"] for r in rows if id(r) not in dropped}
    for r in rows:
        if id(r) in dropped and r["_line"] not in kept_lines:
            kept_lines.add(r["_line"])
            skipped.append(src[r["_line"]][1].strip())  # «19:00 - 20:00 TBA»: reported
    rows = [r for r in rows if id(r) not in dropped]
    if m["times"] == "range":
        for i, r in enumerate(rows):
            if r["start"] and not r["end"]:
                nxt = next(
                    (
                        x["start"]
                        for x in rows[i + 1 :]
                        if x["start"]
                        and fx.norm(x["day"]) == fx.norm(r["day"])
                        and fx.norm(x["stage"]) == fx.norm(r["stage"])
                    ),
                    None,
                )
                if nxt and nxt != r["start"]:
                    r["end"] = nxt
    # --- per line: parts, the user's cell edits, duplicates
    by_line: dict[int, list[dict[str, Any]]] = {}
    for r in rows:
        k = r.pop("_line")
        n = src[k][0]
        part = len(by_line.setdefault(n, []))
        r["line"], r["part"] = n, part
        for f, v in m["edits"].get(f"{n}:{part}", {}).items():
            if f != "label":
                r[f] = v if f == "artist" else (v or None)
        by_line[n].append(r)
    out: list[dict[str, Any]] = []
    seen: set[tuple[str, str, str, str]] = set()
    for r in rows:
        key = (fx.norm(r["artist"]), fx.norm(r["stage"]), fx.norm(r["day"]), r["start"] or "")
        r["dup"] = key in seen and bool(r["artist"].strip())
        if not r["dup"]:
            seen.add(key)
            if r["artist"].strip():
                out.append(r)
    left = list(skipped)
    in_rows = set(by_line)
    line_views: list[dict[str, Any]] = []
    for n, _ln in orig:
        k = local.get(n)
        role = roles.get(k) if k is not None else None
        view: dict[str, Any] = {
            "n": n,
            "text": original[n].strip(),
            "kind": "info",
            "forced": role in LINE_ROLES,
            "label": None,
            "rows": by_line.get(n, []),
        }
        if k is None:
            view["kind"], view["label"] = "joined", None
            view["into"] = joined.get(n)
        elif n in in_rows:
            view["kind"] = "set"
        elif role == "ignore":
            view["kind"] = "ignore"
        elif k in heads:
            view["kind"], view["label"] = heads[k]
        elif k == header_line:
            view["kind"] = "header"
        else:
            t = src[k][1].strip()
            if t in left:
                left.remove(t)
                view["kind"] = "skip"
        line_views.append(view)
    return {
        "mode": mode,
        "mapping": {k: m[k] for k in REMEMBERED},
        "table": table_view,
        "delimiters": guess["delimiters"] if guess else [],
        "lines": line_views,
        "rows": out,
        "skipped": [as_pasted.get(x, x) for x in skipped],
        "days": _unique(r["day"] for r in out),
        "stages": _unique(r["stage"] for r in out),
        "csv": mode == "table",
    }


# --------------------------------------------------------------------------- shipped files


class TimetableFileError(ValueError):
    pass


def _file_id(path: Path, root: Path) -> str:
    return path.relative_to(root).as_posix()


def load_file(path: Path, root: Path | None = None) -> dict[str, Any]:
    """Read and validate one timetable file. Raises TimetableFileError (English, technical:
    the caller shows a translated message)."""
    try:
        data = json.loads(Path(path).read_text(encoding="utf-8-sig"))  # BOM from Windows editors
    except (OSError, ValueError) as exc:
        raise TimetableFileError(f"unreadable: {exc}") from exc
    if not isinstance(data, dict) or data.get("format") != FILE_FORMAT:
        raise TimetableFileError("format must be 1")
    key = str(data.get("series") or "").strip()
    folder = Path(path).parent.name
    if not key or key != folder:
        raise TimetableFileError("series must equal the folder name")
    try:
        year = int(data.get("year"))
    except (TypeError, ValueError):
        raise TimetableFileError("year missing") from None
    if not (fx.MIN_YEAR <= year <= 2100):
        raise TimetableFileError("year out of range")
    sets = data.get("sets")
    if not isinstance(sets, list) or not sets:
        raise TimetableFileError("sets missing")
    rows: list[dict[str, Any]] = []
    for i, s in enumerate(sets):
        if not isinstance(s, dict) or not str(s.get("artist") or "").strip():
            raise TimetableFileError(f"sets[{i}]: artist missing")
        for k in ("start", "end"):
            if s.get(k) not in (None, "") and norm_time(str(s[k])) is None:
                raise TimetableFileError(f"sets[{i}]: invalid {k}")
        st = s.get("set_type") or None
        if st is not None and st not in fx.SET_TYPES:
            raise TimetableFileError(f"sets[{i}]: unknown set_type")
        rows.append(
            _row(
                str(s["artist"]).strip(),
                stage=str(s.get("stage") or "").strip() or None,
                day=str(s.get("day") or "").strip() or None,
                start=norm_time(str(s.get("start") or "")),
                end=norm_time(str(s.get("end") or "")),
                set_type=st,
            )
        )
    root = root or Path(path).parents[1]
    return {
        "file": _file_id(Path(path), root),
        "series_key": key,
        "year": year,
        "variant": str(data.get("variant") or "").strip(),
        "source": str(data.get("source") or "").strip(),
        "updated": str(data.get("updated") or "").strip() or None,
        "rows": rows,
    }


def list_files(root: Path | None = None) -> list[dict[str, Any]]:
    """Every valid file below `root` (default: app/data/timetables): [{file, series_key, year,
    variant, source, updated, sets}] (without the rows). Broken files are skipped with
    `error` set, so a contributor sees why."""
    base = Path(root or DATA_DIR)
    out: list[dict[str, Any]] = []
    if not base.is_dir():
        return out
    for path in sorted(base.glob("*/*.json")):
        try:
            data = load_file(path, base)
        except TimetableFileError as exc:
            out.append({"file": _file_id(path, base), "error": str(exc)})
            continue
        rows = data.pop("rows")
        out.append({**data, "sets": len(rows)})
    return out


def resolve_file(file: str, root: Path | None = None) -> Path | None:
    """Path of a file id (`<series-key>/<name>.json`) inside `root`; None if outside/missing."""
    base = Path(root or DATA_DIR).resolve()
    text = str(file or "").replace("\\", "/").strip("/")
    if not re.fullmatch(r"[A-Za-z0-9._-]+/[A-Za-z0-9._-]+\.json", text) or ".." in text:
        return None
    path = (base / text).resolve()
    try:
        path.relative_to(base)
    except ValueError:
        return None
    return path if path.is_file() else None
