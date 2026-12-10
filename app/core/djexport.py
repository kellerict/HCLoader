"""Export for DJ software (v0.15.0): rekordbox XML, Serato crates, M3U8 and CSV. Local only.

Principles (docs/decisions.md «DJ export»):
- **Only files the user picks.** The export writes exactly the files listed in `targets` into
  the chosen folder, each atomically (temporary file + `os.replace`). An existing file is never
  replaced without `overwrite` (the UI asks first). The DJ software's own database
  (`rekordbox` master.db, `_Serato_\\database V2`, `neworder.pref` …) is never opened or written.
- **rekordbox XML** («rekordbox XML format», Pioneer DJ / AlphaTheta): `DJ_PLAYLISTS` with
  `PRODUCT`, a `COLLECTION` of `TRACK` elements (`Location` = `file://localhost/` + the
  percent-encoded path with `/`, `AverageBpm`, `Tonality`, optional `TEMPO` beat grid,
  `POSITION_MARK` memory cues `Num="-1"` / hot cues `Num="0".."7"` from the tracklist) and
  `PLAYLISTS` with a folder node «HCLoader» holding one playlist node per source
  (`KeyType="0"` = tracks referenced by `TrackID`). The user imports it via rekordbox ›
  Preferences › Advanced › rekordbox xml.
- **Serato crates** (community-documented binary format, Mixxx wiki «Serato Database Format»):
  a sequence of records `tag (4 ASCII bytes) + length (uint32 big endian) + payload`; text is
  UTF-16 big endian; `vrsn` = «1.0/Serato ScratchLive Crate», `osrt` (sort column), `ovct`
  (columns), one `otrk` { `ptrk` = path relative to the drive root with `/` } per track. Crates go
  to `<folder>\\HCLoader%%<name>.crate` (`%%` = subcrate of «HCLoader») plus an empty parent
  `HCLoader.crate`. Serato keeps crates per drive: tracks on another drive than the crate folder
  are left out and counted (`other_drive`).
- **M3U8** one file per source (same writer as the playlist export), **CSV** one file with a
  row per (playlist, track), UTF-8 with BOM for Excel, cells that would start a formula are
  prefixed with «'».
"""

from __future__ import annotations

import contextlib
import csv
import io
import logging
import os
import re
import struct
import tempfile
import xml.etree.ElementTree as ET
from collections.abc import Callable, Iterable, Mapping
from dataclasses import dataclass, field
from pathlib import Path, PurePosixPath, PureWindowsPath
from typing import Any
from urllib.parse import quote, unquote

from . import artists, paths, playlists, series, tempo
from .config import Settings, expand_path
from .db import Database
from .i18n import tr

log = logging.getLogger(__name__)

FORMATS = ("rekordbox", "serato", "m3u8", "csv")
MAX_SOURCES = 200
MAX_NAME = 100
PARENT_CRATE = "HCLoader"
ROOT_FOLDER = "HCLoader"  # folder node in the rekordbox playlist tree
XML_NAME = "HCLoader rekordbox"
CSV_NAME = "HCLoader tracks"
CRATE_VERSION = "1.0/Serato ScratchLive Crate"
CRATE_COLUMNS = ("song", "artist", "album", "length", "bpm", "key", "comment")
CRATE_SORT = "song"
HOT_CUES = 8
# rekordbox: supported file types and their «Kind» text
KINDS = {
    ".mp3": "MP3 File",
    ".m4a": "M4A File",
    ".aac": "M4A File",
    ".mp4": "M4A File",
    ".wav": "WAV File",
    ".aif": "AIFF File",
    ".aiff": "AIFF File",
    ".flac": "FLAC File",
}
SERATO_EXT = {".mp3", ".m4a", ".aac", ".mp4", ".wav", ".aif", ".aiff", ".flac", ".ogg", ".alac"}
CSV_COLUMNS = (
    "Playlist",
    "Position",
    "Artist",
    "Title",
    "Album",
    "Genre",
    "Year",
    "Duration",
    "Seconds",
    "BPM",
    "Key",
    "Camelot",
    "Cues",
    "Path",
    "URL",
)
# hot cue colours of rekordbox (A..H), as rekordbox itself writes them
_HOT_COLOURS = (
    (40, 226, 20),
    (48, 90, 255),
    (255, 160, 0),
    (230, 40, 40),
    (180, 50, 255),
    (0, 224, 255),
    (255, 18, 123),
    (224, 100, 27),
)
# characters XML 1.0 cannot carry (C0 controls except tab/LF/CR, surrogates, U+FFFE/FFFF)
_XML_BAD = re.compile("[\x00-\x08\x0b\x0c\x0e-\x1f\ud800-\udfff￾￿]")
_DRIVE = re.compile(r"^[A-Za-z]:[\\/]")
_FORMULA = ("=", "+", "-", "@", "\t", "\r")


class DJExportError(ValueError):
    """User-facing error (already translated)."""


# --------------------------------------------------------------------------- options


def clean_opts(opts: Any, settings: Settings) -> dict[str, Any]:
    """Validate the options from the UI; raises DJExportError."""
    o = opts if isinstance(opts, Mapping) else {}
    fmt = o.get("format")
    if fmt not in FORMATS:
        raise DJExportError(tr("dj.format_invalid"))
    raw = o.get("sources")
    if not isinstance(raw, list) or not raw:
        raise DJExportError(tr("dj.no_sources"))
    if len(raw) > MAX_SOURCES:
        raise DJExportError(tr("dj.too_many_sources", max=MAX_SOURCES))
    sources = []
    for s in raw:
        spec = s.get("spec") if isinstance(s, Mapping) else None
        if isinstance(spec, Mapping) and spec.get("kind") == "library":
            clean: dict[str, Any] = {"kind": "library"}
        else:
            try:
                clean = playlists.clean_spec(spec)
            except playlists.PlaylistError as exc:
                raise DJExportError(str(exc)) from exc
        label = str((s.get("label") if isinstance(s, Mapping) else "") or "").strip()
        sources.append({"spec": clean, "label": playlists._LINE.sub(" ", label)[:MAX_NAME]})
    dj = settings.dj_export
    folder = str(o.get("folder") or "").strip()
    if folder:
        folder_path = expand_path(folder)
    elif fmt == "serato":
        folder_path = default_serato_folder(settings)
    else:
        folder_path = settings.dj_export_dir_path()
    if not folder_path.is_absolute():
        raise DJExportError(tr("dj.folder_relative"))
    if fmt == "serato" and folder_path.name.lower() == "_serato_":
        folder_path = (
            folder_path / "Subcrates"
        )  # the crates live in Subcrates, never next to the DB
    delim = o.get("csv_delimiter", dj.csv_delimiter)
    return {
        "format": fmt,
        "sources": sources,
        "folder": folder_path,
        "name": str(o.get("name") or "").strip(),
        "overwrite": bool(o.get("overwrite", False)),
        "memory_cues": bool(o.get("memory_cues", dj.memory_cues)),
        "hot_cues": bool(o.get("hot_cues", dj.hot_cues)),
        "beat_grid": bool(o.get("beat_grid", dj.beat_grid)),
        "relative": bool(o.get("relative", settings.playlists.relative_paths)),
        "csv_delimiter": delim if delim in ("comma", "semicolon") else "comma",
    }


def serato_home() -> Path:
    """The `_Serato_` folder of the system drive (Serato DJ keeps it in the Music folder)."""
    return Path(os.path.expanduser("~")) / "Music" / "_Serato_"


def default_serato_folder(settings: Settings, home: Path | None = None) -> Path:
    if settings.dj_export.serato_folder:
        return expand_path(settings.dj_export.serato_folder)
    sub = (home or serato_home()) / "Subcrates"
    with contextlib.suppress(OSError):
        if sub.is_dir():
            return sub
    return settings.dj_export_dir_path() / "Serato"


# --------------------------------------------------------------------------- collection


@dataclass
class Item:
    id: str
    row: dict[str, Any]
    artist: str
    title: str
    album: str
    genre: str
    year: str
    path: str
    exists: bool
    bpm: float | None = None
    key: str | None = None
    cues: list[tuple[float, str]] = field(default_factory=list)

    @property
    def ext(self) -> str:
        return os.path.splitext(self.path)[1].lower()


@dataclass
class Collection:
    items: dict[str, Item]
    lists: list[tuple[str, list[str]]]  # (playlist name, video ids in order)


# Name of the «whole library» playlist/crate. Deliberately not translated: the crate file name and
# the rekordbox playlist must stay the same across UI languages (review v0.15.0 m8).
LIBRARY_NAME = "Library"
_MARK_TYPES = {"0", "1", "2", "3", "4"}  # POSITION_MARK Type: cue, fade-in, fade-out, load, loop


def _resolve(db: Database, settings: Settings, spec: Mapping[str, Any]) -> list[dict[str, Any]]:
    if spec["kind"] == "library":
        spec = {"kind": "filter", "filters": {}, "sort": "newest"}
    return playlists.resolve(db, settings, spec)


def _name(db: Database, settings: Settings, src: Mapping[str, Any]) -> str:
    if src["label"]:
        return src["label"]
    if src["spec"]["kind"] == "library":
        return LIBRARY_NAME  # language-neutral (see LIBRARY_NAME)
    return playlists.default_name(db, settings, src["spec"])


def cues_of(db: Database, video_id: str, duration: float | None) -> list[tuple[float, str]]:
    """Track starts of a set (chapters, description, CUE, ID3 - whatever the tracklist index
    found) as (seconds, «Artist - Title»), sorted, unique, inside the set."""
    rows = db.query(
        "SELECT start, artist, title FROM tracks WHERE video_id = ? AND start IS NOT NULL "
        "ORDER BY start, position",
        (video_id,),
    )
    out: list[tuple[float, str]] = []
    seen: set[float] = set()
    for r in rows:
        start = float(r["start"])
        if start < 0 or (duration and start >= float(duration)) or round(start, 3) in seen:
            continue
        seen.add(round(start, 3))
        a, t = str(r["artist"] or "").strip(), str(r["title"] or "").strip()
        out.append((start, f"{a} - {t}" if a and t else a or t))
    return out


def collect(
    db: Database,
    settings: Settings,
    sources: list[dict[str, Any]],
    *,
    exists: Callable[[str], bool] | None = None,
) -> Collection:
    """All sets of the sources (status done), each once, plus the playlists in source order."""
    has = exists or playlists._exists
    idx = artists.index(db, settings)
    editions = series.edition_map(db)
    tmap = tempo.tempo_map(db)
    items: dict[str, Item] = {}
    lists: list[tuple[str, list[str]]] = []
    used: set[str] = set()
    for src in sources:
        ids: list[str] = []
        for r in _resolve(db, settings, src["spec"]):
            vid = r["id"]
            if vid not in items:
                artist, title = playlists.label_parts(r, idx.names_of(vid), settings)
                ed = editions.get(r.get("edition_id") or -1)
                t = tmap.get(vid) or {}
                fp = str(r.get("file_path") or "")
                items[vid] = Item(
                    id=vid,
                    row=r,
                    artist=artist,
                    title=title or str(r.get("title") or vid),
                    album=ed["edition"] if ed else "",
                    genre=str(r.get("genre") or ""),
                    year=str(r.get("upload_date") or "")[:4],
                    path=fp,
                    exists=bool(fp) and has(fp),
                    bpm=float(t["bpm"]) if t.get("bpm") else None,
                    key=tempo.normalize_key(t.get("key")),
                    cues=cues_of(db, vid, r.get("duration")),
                )
            if vid not in ids:
                ids.append(vid)
        name = _unique(_name(db, settings, src), used)
        lists.append((name, ids))
    return Collection(items, lists)


def _unique(name: str, used: set[str]) -> str:
    base = name.strip() or "HCLoader"
    out, n = base, 2
    while out.lower() in used:
        out = f"{base} ({n})"
        n += 1
    used.add(out.lower())
    return out


# --------------------------------------------------------------------------- rekordbox XML


def file_url(path: str) -> str | None:
    """rekordbox `Location`: «file://localhost/» + the path with «/», percent-encoded as UTF-8
    (spaces, «#», «&», «%», non-ASCII). Windows drive paths, UNC paths (as
    «file://localhost//server/share/…») and absolute POSIX paths; None for anything else."""
    p = str(path or "")
    if _DRIVE.match(p):
        return "file://localhost/" + quote(p.replace("\\", "/"), safe="/:")
    if p.startswith(("\\\\", "//")):
        rest = p.replace("\\", "/").lstrip("/")
        if "/" not in rest:
            return None
        return "file://localhost//" + quote(rest, safe="/")
    if p.startswith("/"):
        return "file://localhost" + quote(p, safe="/")
    return None


def path_from_url(url: str) -> str:
    """Inverse of `file_url` (tests, validation)."""
    rest = url[len("file://localhost") :] if url.startswith("file://localhost") else url
    rest = unquote(rest)
    if re.match(r"^/[A-Za-z]:/", rest):
        return rest[1:].replace("/", "\\")
    if rest.startswith("//"):
        return "\\\\" + rest[2:].replace("/", "\\")
    return rest


def xml_text(value: Any) -> str:
    """Text an XML 1.0 attribute can carry (invalid characters removed; escaping is done by
    ElementTree: & < > " and line breaks as character references)."""
    return _XML_BAD.sub("", str(value if value is not None else ""))


def _num(x: float, nd: int = 3) -> str:
    return f"{x:.{nd}f}"


def rekordbox_xml(
    coll: Collection,
    *,
    version: str,
    memory_cues: bool = True,
    hot_cues: bool = False,
    beat_grid: bool = False,
) -> tuple[bytes, dict[str, int]]:
    """The XML document and counts {tracks, playlists, cues, missing, unsupported}."""
    counts = {"tracks": 0, "playlists": 0, "cues": 0, "missing": 0, "unsupported": 0}
    root = ET.Element("DJ_PLAYLISTS", {"Version": "1.0.0"})
    ET.SubElement(root, "PRODUCT", {"Name": "HCLoader", "Version": version, "Company": ""})
    collection = ET.SubElement(root, "COLLECTION")
    ids: dict[str, int] = {}
    for it in coll.items.values():
        url = file_url(it.path) if it.exists else None
        if not it.exists:
            counts["missing"] += 1
            continue
        if it.ext not in KINDS or url is None:
            counts["unsupported"] += 1
            continue
        tid = len(ids) + 1
        ids[it.id] = tid
        r = it.row
        attrs = {
            "TrackID": str(tid),
            "Name": xml_text(it.title),
            "Artist": xml_text(it.artist),
            "Album": xml_text(it.album),
            "Genre": xml_text(it.genre),
            "Kind": KINDS[it.ext],
            "Size": str(int(r.get("file_size") or 0)),
            "TotalTime": str(int(r.get("duration") or 0)),
            "Year": it.year if it.year.isdigit() else "",
            "AverageBpm": _num(it.bpm, 2) if it.bpm else "0.00",
            "DateAdded": _date(r.get("downloaded_at")),
            "Comments": xml_text(r.get("url") or ""),
            "Rating": "0",
            "Location": url,
            "Tonality": it.key or "",
        }
        track = ET.SubElement(collection, "TRACK", attrs)
        if beat_grid and it.bpm:
            ET.SubElement(
                track,
                "TEMPO",
                {"Inizio": "0.000", "Bpm": _num(it.bpm, 2), "Metro": "4/4", "Battito": "1"},
            )
        if memory_cues:
            for start, name in it.cues:
                ET.SubElement(
                    track,
                    "POSITION_MARK",
                    {"Name": xml_text(name), "Type": "0", "Start": _num(start), "Num": "-1"},
                )
        if hot_cues:
            for n, (start, name) in enumerate(it.cues[:HOT_CUES]):
                red, green, blue = _HOT_COLOURS[n]
                ET.SubElement(
                    track,
                    "POSITION_MARK",
                    {
                        "Name": xml_text(name),
                        "Type": "0",
                        "Start": _num(start),
                        "Num": str(n),
                        "Red": str(red),
                        "Green": str(green),
                        "Blue": str(blue),
                    },
                )
        counts["cues"] += int(bool(it.cues) and (memory_cues or hot_cues))
    collection.set("Entries", str(len(ids)))
    counts["tracks"] = len(ids)
    pl = ET.SubElement(root, "PLAYLISTS")
    top = ET.SubElement(pl, "NODE", {"Type": "0", "Name": "ROOT", "Count": "1"})
    folder = ET.SubElement(
        top, "NODE", {"Type": "0", "Name": ROOT_FOLDER, "Count": str(len(coll.lists))}
    )
    for name, vids in coll.lists:
        keys = [ids[v] for v in vids if v in ids]
        node = ET.SubElement(
            folder,
            "NODE",
            {"Name": xml_text(name), "Type": "1", "KeyType": "0", "Entries": str(len(keys))},
        )
        for k in keys:
            ET.SubElement(node, "TRACK", {"Key": str(k)})
        counts["playlists"] += 1
    ET.indent(root, space="  ")
    body = ET.tostring(root, encoding="unicode", short_empty_elements=True)
    data = ('<?xml version="1.0" encoding="UTF-8"?>\n' + body + "\n").encode("utf-8")
    return data, counts


def _date(value: Any) -> str:
    s = str(value or "")[:10]
    return s if re.match(r"^\d{4}-\d{2}-\d{2}$", s) else ""


def validate_rekordbox(data: bytes | str) -> list[str]:
    """Structural check against what rekordbox's XML import expects (docs/decisions.md):
    returns a list of problems (empty = fine)."""
    problems: list[str] = []
    try:
        root = ET.fromstring(data)
    except ET.ParseError as exc:
        return [f"not well-formed: {exc}"]
    if root.tag != "DJ_PLAYLISTS" or not root.get("Version"):
        problems.append("root must be DJ_PLAYLISTS with Version")
    if root.find("PRODUCT") is None:
        problems.append("PRODUCT missing")
    coll = root.find("COLLECTION")
    if coll is None:
        return [*problems, "COLLECTION missing"]
    tracks = coll.findall("TRACK")
    if coll.get("Entries") != str(len(tracks)):
        problems.append("COLLECTION Entries does not match")
    ids: set[str] = set()
    for t in tracks:
        tid = t.get("TrackID") or ""
        if not tid.isdigit() or tid in ids:
            problems.append(f"TrackID {tid!r} invalid or duplicate")
        ids.add(tid)
        loc = t.get("Location") or ""
        if not loc.startswith("file://localhost/") or " " in loc:
            problems.append(f"Location {loc!r} is not an encoded file URL")
        for attr in ("TotalTime", "Size"):
            if not (t.get(attr) or "0").isdigit():
                problems.append(f"{attr} of {tid} not an integer")
        try:
            float(t.get("AverageBpm") or 0)
        except ValueError:
            problems.append(f"AverageBpm of {tid} not a number")
        for tp in t.findall("TEMPO"):
            if set(tp.attrib) != {"Inizio", "Bpm", "Metro", "Battito"}:
                problems.append(f"TEMPO of {tid} incomplete")
        for pm in t.findall("POSITION_MARK"):
            try:
                ok = float(pm.get("Start") or "x") >= 0 and pm.get("Type") in _MARK_TYPES
                ok = ok and -1 <= int(pm.get("Num") or "x") <= 7
            except ValueError:
                ok = False
            if not ok:
                problems.append(f"POSITION_MARK of {tid} invalid")
    pls = root.find("PLAYLISTS")
    top = pls.find("NODE") if pls is not None else None
    if top is None or top.get("Name") != "ROOT" or top.get("Type") != "0":
        return [*problems, "PLAYLISTS/NODE ROOT missing"]

    def walk(node: ET.Element) -> None:
        if node.get("Type") == "0":
            kids = node.findall("NODE")
            if node.get("Count") != str(len(kids)):
                problems.append(f"folder {node.get('Name')!r}: Count does not match")
            for k in kids:
                walk(k)
        elif node.get("Type") == "1":
            keys = [x.get("Key") for x in node.findall("TRACK")]
            if node.get("Entries") != str(len(keys)) or node.get("KeyType") != "0":
                problems.append(f"playlist {node.get('Name')!r}: Entries/KeyType")
            if any(k not in ids for k in keys):
                problems.append(f"playlist {node.get('Name')!r}: unknown track key")
        else:
            problems.append(f"node {node.get('Name')!r}: unknown Type")

    walk(top)
    return problems


# --------------------------------------------------------------------------- Serato crates


def _record(tag: str, payload: bytes) -> bytes:
    raw = tag.encode("ascii")
    if len(raw) != 4:
        raise ValueError(tag)
    return raw + struct.pack(">I", len(payload)) + payload


def _u16(text: str) -> bytes:
    return text.encode("utf-16-be")


def build_crate(
    tracks: Iterable[str], columns: Iterable[str] = CRATE_COLUMNS, sort: str = CRATE_SORT
) -> bytes:
    """A `.crate` file: version, sort column, columns, one `otrk`/`ptrk` per track path."""
    out = [_record("vrsn", _u16(CRATE_VERSION))]
    out.append(_record("osrt", _record("tvcn", _u16(sort)) + _record("brev", b"\x00")))
    for c in columns:
        out.append(_record("ovct", _record("tvcn", _u16(c)) + _record("tvcw", _u16("0"))))
    for p in tracks:
        out.append(_record("otrk", _record("ptrk", _u16(p))))
    return b"".join(out)


class CrateError(ValueError):
    pass


def _records(data: bytes) -> list[tuple[str, bytes]]:
    out, pos = [], 0
    while pos < len(data):
        if pos + 8 > len(data):
            raise CrateError("truncated header")
        tag = data[pos : pos + 4].decode("ascii", "strict")
        (n,) = struct.unpack(">I", data[pos + 4 : pos + 8])
        if pos + 8 + n > len(data):
            raise CrateError(f"truncated {tag}")
        out.append((tag, data[pos + 8 : pos + 8 + n]))
        pos += 8 + n
    return out


def parse_crate(data: bytes) -> dict[str, Any]:
    """{version, sort, reverse, columns, tracks} of a `.crate` file (round-trip tests, reading
    an existing crate). Raises CrateError on a damaged file."""
    out: dict[str, Any] = {"version": None, "sort": None, "reverse": False}
    out.update({"columns": [], "tracks": []})
    try:
        for tag, payload in _records(data):
            if tag == "vrsn":
                out["version"] = payload.decode("utf-16-be")
            elif tag == "osrt":
                for t2, p2 in _records(payload):
                    if t2 == "tvcn":
                        out["sort"] = p2.decode("utf-16-be")
                    elif t2 == "brev":
                        out["reverse"] = p2 != b"\x00"
            elif tag == "ovct":
                sub = dict(_records(payload))
                if "tvcn" in sub:
                    out["columns"].append(sub["tvcn"].decode("utf-16-be"))
            elif tag == "otrk":
                sub = dict(_records(payload))
                if "ptrk" in sub:
                    out["tracks"].append(sub["ptrk"].decode("utf-16-be"))
    except (UnicodeDecodeError, struct.error) as exc:
        raise CrateError(str(exc)) from exc
    return out


def crate_root(folder: Path | str, settings: Settings) -> tuple[str, str]:
    """(kind, root) the crate paths are relative to: ("win", «C:») / ("unc", «\\\\srv\\share») /
    ("posix", «/» or «/Volumes/X»). A folder inside a `_Serato_` folder decides; otherwise the
    music folder (crates exported elsewhere are copied into its drive's `_Serato_` later)."""
    f = str(folder)
    if "_serato_" not in re.split(r"[\\/]", f.lower()):
        f = str(settings.target_dir_path())
    return _root_of(f)


def _root_of(p: str) -> tuple[str, str]:
    if _DRIVE.match(p):
        return "win", p[:2].upper()
    if p.startswith(("\\\\", "//")):
        return "unc", PureWindowsPath(p.replace("/", "\\")).drive.lower()
    m = re.match(r"^(/Volumes/[^/]+)", p)
    return "posix", m.group(1) if m else "/"


def serato_path(file: str, root: tuple[str, str]) -> str | None:
    """Path of a file inside a crate (relative to the drive root, «/»), None if the file is on
    another drive than the crate (Serato keeps crates per drive)."""
    kind, base = root
    if kind == "win":
        if not _DRIVE.match(file) or file[:2].upper() != base:
            return None
        return PureWindowsPath(file).relative_to(base + "\\").as_posix()
    if kind == "unc":
        p = PureWindowsPath(file.replace("/", "\\"))
        if p.drive.lower() != base:
            return None
        return PurePosixPath(*p.parts[1:]).as_posix()
    if not file.startswith("/") or _DRIVE.match(file):
        return None
    if base != "/":
        if not file.startswith(base + "/"):
            return None
        return file[len(base) + 1 :]
    if file.startswith("/Volumes/"):
        return None
    return file.lstrip("/")


def crate_file_name(name: str) -> str:
    """«HCLoader%%<name>.crate» (sanitised; «%%» separates subcrates, so it is folded)."""
    base = paths.sanitize_filename(paths.truncate(name, MAX_NAME), fallback="_")
    while "%%" in base:
        base = base.replace("%%", "%")
    return f"{PARENT_CRATE}%%{base}.crate"


# --------------------------------------------------------------------------- CSV


def _cell(value: Any) -> str:
    s = playlists._LINE.sub(" ", str(value if value is not None else ""))
    if s[:1] in _FORMULA and not re.match(r"^-?\d+([.,]\d+)?$", s):
        return "'" + s  # spreadsheet formula injection («=HYPERLINK(…)» in a title)
    return s


def _hms(sec: Any) -> str:
    s = int(sec or 0)
    return f"{s // 3600}:{s // 60 % 60:02d}:{s % 60:02d}"


def csv_bytes(coll: Collection, delimiter: str = "comma") -> tuple[bytes, dict[str, int]]:
    buf = io.StringIO()
    w = csv.writer(buf, delimiter=";" if delimiter == "semicolon" else ",", lineterminator="\r\n")
    w.writerow(CSV_COLUMNS)
    counts = {"tracks": 0, "playlists": 0, "missing": 0, "cues": 0}
    seen: set[str] = set()
    for name, vids in coll.lists:
        counts["playlists"] += 1
        for pos, vid in enumerate(vids, 1):
            it = coll.items[vid]
            if vid not in seen:
                seen.add(vid)
                counts["missing"] += int(not it.exists)
                counts["cues"] += int(bool(it.cues))
            r = it.row
            w.writerow(
                [
                    _cell(name),
                    pos,
                    _cell(it.artist),
                    _cell(it.title),
                    _cell(it.album),
                    _cell(it.genre),
                    it.year if it.year.isdigit() else "",
                    _hms(r.get("duration")),
                    int(r.get("duration") or 0),
                    f"{it.bpm:.1f}" if it.bpm else "",
                    it.key or "",
                    tempo.camelot(it.key) or "",
                    len(it.cues),
                    _cell(it.path),
                    _cell(r.get("url") or ""),
                ]
            )
    counts["tracks"] = len(seen)
    return buf.getvalue().encode("utf-8-sig"), counts


# --------------------------------------------------------------------------- targets


def _file_target(folder: Path, name: str, ext: str, settings: Settings) -> Path:
    raw = str(name or "").strip()
    if raw.lower().endswith(ext):
        raw = raw[: -len(ext)].strip()
    base = paths.sanitize_filename(paths.truncate(raw, MAX_NAME), fallback="")
    if not base:
        raise DJExportError(tr("dj.name_missing"))
    target = folder / f"{base}{ext}"
    _check_length(target, settings)
    return target


def _check_length(target: Path, settings: Settings) -> None:
    limit = settings.storage.max_path_length
    longest = max(len(target.name), playlists.TMP_NAME_LEN)
    if paths.windows_length(target.parent) + 1 + longest >= limit:
        raise DJExportError(tr("dj.path_too_long", max=limit))


def plan(
    db: Database,
    settings: Settings,
    opts: Any,
    *,
    exists: Callable[[str], bool] | None = None,
) -> tuple[dict[str, Any], Collection, list[tuple[Path, str]]]:
    """(clean options, collection, [(target file, playlist name | "")]) - writes nothing."""
    o = clean_opts(opts, settings)
    coll = collect(db, settings, o["sources"], exists=exists)
    folder: Path = o["folder"]
    fmt = o["format"]
    if fmt == "rekordbox":
        targets = [(_file_target(folder, o["name"] or XML_NAME, ".xml", settings), "")]
    elif fmt == "csv":
        targets = [(_file_target(folder, o["name"] or CSV_NAME, ".csv", settings), "")]
    elif fmt == "serato":
        targets = [(folder / f"{PARENT_CRATE}.crate", "")]
        for name, _ in coll.lists:
            t = folder / crate_file_name(name)
            _check_length(t, settings)
            targets.append((t, name))
    else:
        targets = []
        for name, _ in coll.lists:
            targets.append((playlists.target_path(folder, name, settings), name))
    seen: set[str] = set()
    for t, _ in targets:
        if str(t).lower() in seen:
            raise DJExportError(tr("dj.name_clash", name=t.name))
        seen.add(str(t).lower())
    return o, coll, targets


def summary(
    o: Mapping[str, Any], coll: Collection, targets: list[tuple[Path, str]], settings: Settings
) -> dict[str, Any]:
    """Counts the dialog shows before anything is written."""
    present = [i for i in coll.items.values() if i.exists]
    fmt = o["format"]
    unsupported = other = 0
    if fmt == "rekordbox":
        unsupported = sum(1 for i in present if i.ext not in KINDS or file_url(i.path) is None)
    elif fmt == "serato":
        root = crate_root(o["folder"], settings)
        unsupported = sum(1 for i in present if i.ext not in SERATO_EXT)
        other = sum(1 for i in present if i.ext in SERATO_EXT and serato_path(i.path, root) is None)
    return {
        "format": fmt,
        "folder": str(o["folder"]),
        "tracks": len(present),
        "missing": len(coll.items) - len(present),
        "unsupported": unsupported,
        "other_drive": other,
        "with_cues": sum(1 for i in present if i.cues),
        "with_bpm": sum(1 for i in present if i.bpm),
        "with_key": sum(1 for i in present if i.key),
        "playlists": [{"name": n, "count": len(v)} for n, v in coll.lists],
        "files": [str(t) for t, _ in targets],
        "exists": [str(t) for t, _ in targets if t.exists()],
        "serato_folder": fmt != "serato" or is_serato_folder(o["folder"]),
    }


def is_serato_folder(folder: Path | str) -> bool:
    """True for a `…/_Serato_/Subcrates` folder - the only place Serato reads crates from.
    Elsewhere the crates are written all the same, but Serato does not see them until they are
    copied there (the dialog says so)."""
    parts = [x.lower() for x in re.split(r"[\\/]+", str(folder).rstrip("\\/")) if x]
    return len(parts) >= 2 and parts[-1] == "subcrates" and parts[-2] == "_serato_"


def preview(
    db: Database,
    settings: Settings,
    opts: Any,
    *,
    exists: Callable[[str], bool] | None = None,
) -> dict[str, Any]:
    o, coll, targets = plan(db, settings, opts, exists=exists)
    return summary(o, coll, targets, settings)


def _write_atomic(target: Path, data: bytes) -> None:
    tmp: str | None = None
    try:
        target.parent.mkdir(parents=True, exist_ok=True)
        fd, tmp = tempfile.mkstemp(prefix=".hcl-", suffix=".tmp", dir=target.parent)
        with os.fdopen(fd, "wb") as fh:
            fh.write(data)
        with contextlib.suppress(OSError):
            os.chmod(tmp, 0o644)
        os.replace(tmp, target)
        tmp = None
    except OSError as exc:
        raise DJExportError(tr("dj.write_failed", error=exc)) from exc
    finally:
        if tmp is not None:
            with contextlib.suppress(OSError):
                os.unlink(tmp)


def _write_all(files: list[tuple[Path, bytes]]) -> None:
    """Write several files (one export) as one unit as far as the file system allows: every
    temp file is written first - a failure there (disk full, no permission) replaces nothing.
    Only then are they renamed into place; should a rename fail half-way (a crate locked by
    Serato), the error names the files that were already replaced (review v0.15.0 m7)."""
    staged: list[tuple[str, Path]] = []
    try:
        for target, data in files:
            target.parent.mkdir(parents=True, exist_ok=True)
            fd, tmp = tempfile.mkstemp(prefix=".hcl-", suffix=".tmp", dir=target.parent)
            staged.append((tmp, target))
            with os.fdopen(fd, "wb") as fh:
                fh.write(data)
            with contextlib.suppress(OSError):
                os.chmod(tmp, 0o644)
    except OSError as exc:
        for tmp, _ in staged:
            with contextlib.suppress(OSError):
                os.unlink(tmp)
        raise DJExportError(tr("dj.write_failed", error=exc)) from exc
    done: list[Path] = []
    try:
        for tmp, target in staged:
            os.replace(tmp, target)
            done.append(target)
    except OSError as exc:
        for tmp, _ in staged[len(done) :]:
            with contextlib.suppress(OSError):
                os.unlink(tmp)
        if not done:
            raise DJExportError(tr("dj.write_failed", error=exc)) from exc
        raise DJExportError(
            tr(
                "dj.write_partial",
                done=len(done),
                total=len(staged),
                files=", ".join(p.name for p in done),
                error=exc,
            )
        ) from exc


def export(
    db: Database,
    settings: Settings,
    opts: Any,
    *,
    version: str = "",
    exists: Callable[[str], bool] | None = None,
) -> dict[str, Any]:
    """Write the export. An existing target without `overwrite` -> {ok: False, exists: [paths]}
    (nothing written). Otherwise {ok, format, files, folder, tracks, playlists, missing,
    unsupported, other_drive, cues}."""
    o, coll, targets = plan(db, settings, opts, exists=exists)
    existing = [str(t) for t, _ in targets if t.exists()]
    if existing and not o["overwrite"]:
        return {"ok": False, "exists": existing, "files": [str(t) for t, _ in targets]}
    fmt = o["format"]
    res: dict[str, Any] = {"missing": 0, "unsupported": 0, "other_drive": 0, "cues": 0}
    if fmt == "rekordbox":
        data, counts = rekordbox_xml(
            coll,
            version=version,
            memory_cues=o["memory_cues"],
            hot_cues=o["hot_cues"],
            beat_grid=o["beat_grid"],
        )
        problems = validate_rekordbox(data)
        if problems:  # never expected: a bug, not the user's fault
            log.error("rekordbox XML failed validation: %s", "; ".join(problems[:5]))
            raise DJExportError(tr("dj.invalid_xml"))
        _write_atomic(targets[0][0], data)
        res.update(counts)
    elif fmt == "csv":
        data, counts = csv_bytes(coll, o["csv_delimiter"])
        _write_atomic(targets[0][0], data)
        res.update(counts)
    elif fmt == "serato":
        root = crate_root(o["folder"], settings)
        rel: dict[str, str | None] = {}
        for it in coll.items.values():
            if not it.exists:
                res["missing"] += 1
            elif it.ext not in SERATO_EXT:
                res["unsupported"] += 1
            else:
                rel[it.id] = serato_path(it.path, root)
                res["other_drive"] += int(rel[it.id] is None)
                res["cues"] += int(bool(it.cues))
        crates = [(targets[0][0], build_crate([]))]
        for (target, _), (_, vids) in zip(targets[1:], coll.lists, strict=True):
            crates.append((target, build_crate([p for v in vids if (p := rel.get(v))])))
        _write_all(crates)
        res["tracks"] = sum(1 for p in rel.values() if p)
        res["playlists"] = len(coll.lists)
    else:
        idx = artists.index(db, settings)
        n_tracks: set[str] = set()
        out: list[tuple[Path, bytes]] = []
        for (target, _), (_, vids) in zip(targets, coll.lists, strict=True):
            rows = [coll.items[v].row for v in vids]
            labels = {
                v: playlists.label(coll.items[v].row, idx.names_of(v), settings) for v in vids
            }
            text, counts = playlists.render(rows, target, relative=o["relative"], labels=labels)
            out.append((target, text.encode("utf-8")))
            n_tracks.update(v for v in vids if coll.items[v].exists)
        _write_all(out)
        res["missing"] = sum(1 for i in coll.items.values() if not i.exists)
        res["tracks"] = len(n_tracks)
        res["playlists"] = len(coll.lists)
    files = [str(t) for t, _ in targets]
    log.info(tr("dj.exported", fmt=fmt, n=res.get("tracks", 0), path=o["folder"]))
    return {"ok": True, "format": fmt, "folder": str(o["folder"]), "files": files, **res}
