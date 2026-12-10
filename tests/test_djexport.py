"""v0.15.0 DJ export (core/djexport.py): rekordbox XML structure, escaping, file URLs (Windows,
UNC, non-ASCII), cue points from tracklists, the structural validator, Serato crate binary
round trip and drive-relative paths, M3U8/CSV output, overwrite protection, and the bridge
methods. No network, no ffmpeg, no DJ software. Paths are built from tmp_path (Windows CI has
long temp paths) and nothing relies on timing."""

from __future__ import annotations

import csv
import io
import struct
import xml.etree.ElementTree as ET

import pytest

from app.core import artists, djexport, tempo, tracklist
from app.core.config import Settings
from tests.test_api import env  # noqa: F401  (fixture)
from tests.test_artists_playlists import add_set


@pytest.fixture
def settings(tmp_path):
    s = Settings()
    s.storage.target_dir = str(tmp_path / "music")
    return s


def _tempo(db, vid, bpm, key):
    db.execute(
        "INSERT INTO audio_tempo(video_id, bpm, bpm_min, bpm_max, bpm_conf, key, key_conf, "
        "version, analysed) VALUES (?,?,?,?,?,?,?,?,?)",
        (vid, bpm, bpm, bpm, 0.9, key, 0.8, tempo.VERSION, "2026-12-01T00:00:00+00:00"),
    )


@pytest.fixture
def lib(db, settings):
    add_set(db, settings, "a1", "Angerfist | Dominator 2024", genre="Hardcore")
    add_set(db, settings, "h2", 'Headhunterz & "Friends" <Live> | Defqon.1 2024')
    add_set(db, settings, "u1", "Ünïcödé Mix – Straße 100% #1", genre="Uptempo")
    add_set(db, settings, "gone", "Missing Set", missing=True)
    _tempo(db, "a1", 199.6, "Am")
    _tempo(db, "h2", 150.0, "F#")
    tracklist.store(
        db,
        "a1",
        "chapters",
        [
            tracklist.Track(0.0, "Angerfist", "Intro"),
            tracklist.Track(65.5, "Miss K8", "Raise & Revolt"),
            tracklist.Track(65.5, "dup", "same start"),
            tracklist.Track(None, "no", "time"),
            tracklist.Track(9999.0, "after", "the end"),
        ],
    )
    artists.invalidate()


def opts(fmt, folder, **kw):
    return {
        "format": fmt,
        "sources": kw.pop("sources", [{"spec": {"kind": "library"}}]),
        "folder": str(folder),
        **kw,
    }


# --------------------------------------------------------------------------- URLs and paths


@pytest.mark.parametrize(
    ("path", "url"),
    [
        (r"C:\Music\HCLoader\a b.mp3", "file://localhost/C:/Music/HCLoader/a%20b.mp3"),
        (
            r"D:\Mixes\Straße & Co #1 (100%).mp3",
            "file://localhost/D:/Mixes/Stra%C3%9Fe%20%26%20Co%20%231%20%28100%25%29.mp3",
        ),
        (r"\\nas\music\set.mp3", "file://localhost//nas/music/set.mp3"),
        ("/home/me/set one.mp3", "file://localhost/home/me/set%20one.mp3"),
        ("relative.mp3", None),
        (r"\\server", None),
    ],
)
def test_file_url_encoding(path, url):
    assert djexport.file_url(path) == url
    if url:
        assert djexport.path_from_url(url) == path


def test_file_url_long_windows_path_is_not_cut():
    deep = "C:\\" + "\\".join(["very long folder name with spaces"] * 8) + "\\set.mp3"
    url = djexport.file_url(deep)
    assert url.startswith("file://localhost/C:/") and url.endswith("/set.mp3")
    assert djexport.path_from_url(url) == deep and " " not in url


@pytest.mark.parametrize(
    ("file", "root", "expected"),
    [
        (r"C:\Users\me\Music\HCLoader\a.mp3", ("win", "C:"), "Users/me/Music/HCLoader/a.mp3"),
        (r"c:\Music\a.mp3", ("win", "C:"), "Music/a.mp3"),
        (r"D:\Music\a.mp3", ("win", "C:"), None),
        (r"\\nas\share\Mixes\a.mp3", ("unc", r"\\nas\share"), "Mixes/a.mp3"),
        (r"\\other\share\a.mp3", ("unc", r"\\nas\share"), None),
        ("/Users/me/Music/a.mp3", ("posix", "/"), "Users/me/Music/a.mp3"),
        ("/Volumes/USB/Mixes/a.mp3", ("posix", "/Volumes/USB"), "Mixes/a.mp3"),
        ("/Volumes/USB/Mixes/a.mp3", ("posix", "/"), None),
    ],
)
def test_serato_paths_relative_to_drive(file, root, expected):
    assert djexport.serato_path(file, root) == expected


def test_crate_root_from_serato_folder_or_music_folder(settings):
    assert djexport.crate_root(r"E:\_Serato_\Subcrates", settings) == ("win", "E:")
    settings.storage.target_dir = r"D:\Music\HCLoader"
    assert djexport.crate_root(r"C:\Export\Crates", settings) == ("win", "D:")


# --------------------------------------------------------------------------- Serato crates


def test_crate_binary_round_trip():
    paths = ["Users/me/Music/a b.mp3", "Mixes/Ünïcödé – 100%.mp3", "x/🎧.mp3"]
    data = djexport.build_crate(paths)
    assert data[:4] == b"vrsn"
    (n,) = struct.unpack(">I", data[4:8])
    assert data[8 : 8 + n].decode("utf-16-be") == djexport.CRATE_VERSION
    parsed = djexport.parse_crate(data)
    assert parsed["version"] == "1.0/Serato ScratchLive Crate"
    assert parsed["tracks"] == paths
    assert parsed["columns"] == list(djexport.CRATE_COLUMNS)
    assert parsed["sort"] == "song" and parsed["reverse"] is False
    assert djexport.build_crate(parsed["tracks"]) == data  # byte-identical


def test_crate_record_layout():
    data = djexport.build_crate(["a.mp3"], columns=["song"])
    # otrk { ptrk "a.mp3" } at the end: 4+4 + (4+4+10)
    tail = data[-26:]
    assert tail[:4] == b"otrk" and struct.unpack(">I", tail[4:8])[0] == 18
    assert tail[8:12] == b"ptrk" and struct.unpack(">I", tail[12:16])[0] == 10
    assert tail[16:].decode("utf-16-be") == "a.mp3"


def test_damaged_crate_is_rejected():
    data = djexport.build_crate(["a.mp3"])
    with pytest.raises(djexport.CrateError):
        djexport.parse_crate(data[:-3])
    with pytest.raises(djexport.CrateError):
        djexport.parse_crate(data + b"otr")


def test_crate_file_names():
    assert djexport.crate_file_name("Defqon.1 2024") == "HCLoader%%Defqon.1 2024.crate"
    assert djexport.crate_file_name("100%% Raw: A/B").startswith("HCLoader%%100% Raw")
    assert "%%" not in djexport.crate_file_name("a%%%%b")[len("HCLoader%%") :]


def test_serato_export_writes_only_crates(db, settings, lib, tmp_path):
    root = settings.target_dir_path().anchor or "/"
    serato = tmp_path / "_Serato_"
    (serato / "Subcrates").mkdir(parents=True)
    db_file = serato / "database V2"
    db_file.write_bytes(b"do not touch")
    res = djexport.export(
        db,
        settings,
        opts(
            "serato",
            serato,
            sources=[
                {"spec": {"kind": "library"}},
                {"spec": {"kind": "genre", "genre": "Hardcore"}},
            ],
        ),
    )
    assert res["ok"] and res["format"] == "serato"
    sub = serato / "Subcrates"  # «_Serato_» itself is mapped to its Subcrates folder
    names = sorted(p.name for p in sub.iterdir())
    assert names == ["HCLoader%%Hardcore.crate", "HCLoader%%Library.crate", "HCLoader.crate"]
    assert db_file.read_bytes() == b"do not touch"
    lib_crate = djexport.parse_crate((sub / "HCLoader%%Library.crate").read_bytes())
    assert len(lib_crate["tracks"]) == 3 and res["missing"] == 1
    for p in lib_crate["tracks"]:
        assert not p.startswith("/") and "\\" not in p
        assert (root + p if root != "/" else "/" + p).endswith(".mp3")
    assert djexport.parse_crate((sub / "HCLoader.crate").read_bytes())["tracks"] == []


# --------------------------------------------------------------------------- rekordbox XML


def _xml(db, settings, tmp_path, version="", **kw):
    res = djexport.export(db, settings, opts("rekordbox", tmp_path / "out", **kw), version=version)
    assert res["ok"], res
    path = tmp_path / "out" / "HCLoader rekordbox.xml"
    data = path.read_bytes()
    return res, data, ET.fromstring(data)


def test_rekordbox_xml_structure(db, settings, lib, tmp_path):
    res, data, root = _xml(db, settings, tmp_path, version="9.9.9")
    assert data.startswith(b'<?xml version="1.0" encoding="UTF-8"?>')
    assert djexport.validate_rekordbox(data) == []
    assert root.tag == "DJ_PLAYLISTS" and root.get("Version") == "1.0.0"
    assert root.find("PRODUCT").get("Name") == "HCLoader"
    assert root.find("PRODUCT").get("Version") == "9.9.9"
    tracks = root.findall("COLLECTION/TRACK")
    assert root.find("COLLECTION").get("Entries") == "3" == str(len(tracks))
    assert res["tracks"] == 3 and res["missing"] == 1
    by_id = {t.get("TrackID"): t for t in tracks}
    assert sorted(by_id) == ["1", "2", "3"]
    a1 = next(t for t in tracks if "Angerfist" in t.get("Artist") + t.get("Name"))
    assert a1.get("AverageBpm") == "199.60" and a1.get("Tonality") == "Am"
    assert a1.get("Kind") == "MP3 File" and a1.get("TotalTime") == "3600"
    assert a1.get("Genre") == "Hardcore" and a1.get("Year") == "2024"
    assert a1.get("Location").startswith("file://localhost/")
    folder = root.find("PLAYLISTS/NODE")
    assert folder.get("Name") == "ROOT" and folder.get("Type") == "0" and folder.get("Count") == "1"
    hc = folder.find("NODE")
    assert hc.get("Name") == "HCLoader" and hc.get("Count") == "1"
    pl = hc.find("NODE")
    assert pl.get("Type") == "1" and pl.get("KeyType") == "0" and pl.get("Entries") == "3"
    assert {k.get("Key") for k in pl.findall("TRACK")} == set(by_id)


def test_rekordbox_cues_from_tracklist(db, settings, lib, tmp_path):
    _, _, root = _xml(db, settings, tmp_path, hot_cues=True)
    a1 = next(t for t in root.findall("COLLECTION/TRACK") if t.get("AverageBpm") == "199.60")
    marks = a1.findall("POSITION_MARK")
    memory = [m for m in marks if m.get("Num") == "-1"]
    hot = [m for m in marks if m.get("Num") != "-1"]
    # duplicate start, missing time and a start after the end are dropped
    assert [m.get("Start") for m in memory] == ["0.000", "65.500"]
    assert memory[1].get("Name") == "Miss K8 - Raise & Revolt" and memory[1].get("Type") == "0"
    assert [m.get("Num") for m in hot] == ["0", "1"] and hot[0].get("Red")
    assert a1.find("TEMPO") is None  # beat grid only on request


def test_rekordbox_options_off_and_beat_grid(db, settings, lib, tmp_path):
    _, data, root = _xml(db, settings, tmp_path, memory_cues=False, beat_grid=True)
    assert root.findall(".//POSITION_MARK") == []
    grid = [
        t.find("TEMPO") for t in root.findall("COLLECTION/TRACK") if t.find("TEMPO") is not None
    ]
    assert len(grid) == 2
    assert grid[0].attrib.keys() == {"Inizio", "Bpm", "Metro", "Battito"}
    assert djexport.validate_rekordbox(data) == []


def test_rekordbox_escaping(db, settings, lib, tmp_path):
    db.execute("UPDATE videos SET title = ? WHERE id = 'u1'", ("Bad\x01ctl \x0b<&>\"' set",))
    _, data, root = _xml(db, settings, tmp_path)
    text = data.decode("utf-8")
    assert "\x01" not in text and "\x0b" not in text
    names = [t.get("Name") for t in root.findall("COLLECTION/TRACK")]
    assert any("<&>\"'" in n for n in names)
    assert any('"Friends" <Live>' in n for n in names)
    assert "&lt;&amp;&gt;" in text


def test_rekordbox_unsupported_format_left_out(db, settings, lib, tmp_path):
    path = settings.target_dir_path() / "Hardstyle" / "op.opus"
    path.write_bytes(b"Ogg")
    add_set(db, settings, "op", "Opus Set")
    db.execute("UPDATE videos SET file_path = ? WHERE id = 'op'", (str(path),))
    res, data, root = _xml(db, settings, tmp_path)
    assert res["unsupported"] == 1 and res["tracks"] == 3
    assert djexport.validate_rekordbox(data) == []


def test_rekordbox_windows_paths(db, settings, lib, tmp_path):
    """Windows paths (also on the Linux runner): `exists` is injected, the URL is built from the
    stored string alone."""
    long_dir = "C:\\Users\\Some Body\\Music\\HCLoader\\" + "Ä long folder\\" * 6
    db.execute("UPDATE videos SET file_path = ? || id || '.mp3'", (long_dir,))
    o, coll, targets = djexport.plan(
        db, settings, opts("rekordbox", tmp_path), exists=lambda p: True
    )
    data, counts = djexport.rekordbox_xml(coll, version="x")
    assert djexport.validate_rekordbox(data) == []
    locs = [t.get("Location") for t in ET.fromstring(data).findall("COLLECTION/TRACK")]
    assert counts["tracks"] == 4 and all(
        u.startswith("file://localhost/C:/Users/Some%20Body/") for u in locs
    )
    assert all(djexport.path_from_url(u).startswith(long_dir) for u in locs)


def test_validator_finds_problems():
    bad = (
        b'<DJ_PLAYLISTS Version="1.0.0"><PRODUCT Name="x"/><COLLECTION Entries="2">'
        b'<TRACK TrackID="1" Location="file://localhost/C:/a b.mp3"/></COLLECTION>'
        b'<PLAYLISTS><NODE Type="0" Name="ROOT" Count="1"><NODE Type="1" Name="p" KeyType="0" '
        b'Entries="1"><TRACK Key="9"/></NODE></NODE></PLAYLISTS></DJ_PLAYLISTS>'
    )
    problems = djexport.validate_rekordbox(bad)
    assert any("Entries" in p for p in problems)
    assert any("Location" in p for p in problems)
    assert any("unknown track key" in p for p in problems)
    assert djexport.validate_rekordbox(b"<nope") != []


# --------------------------------------------------------------------------- M3U8 / CSV


def test_m3u8_one_file_per_source(db, settings, lib, tmp_path):
    out = tmp_path / "m3u"
    res = djexport.export(
        db,
        settings,
        opts(
            "m3u8",
            out,
            sources=[
                {"spec": {"kind": "genre", "genre": "Hardcore"}},
                {"spec": {"kind": "library"}, "label": "All my sets"},
            ],
        ),
    )
    assert res["ok"] and res["playlists"] == 2
    assert sorted(p.name for p in out.iterdir()) == ["All my sets.m3u8", "Hardcore.m3u8"]
    text = (out / "Hardcore.m3u8").read_text(encoding="utf-8")
    assert text.startswith("#EXTM3U\n#EXTINF:3600,")


def test_csv_columns_bom_delimiter_and_formula_guard(db, settings, lib, tmp_path):
    db.execute("UPDATE videos SET title = '=HYPERLINK(\"x\")' WHERE id = 'u1'")
    res = djexport.export(
        db, settings, opts("csv", tmp_path / "csv", csv_delimiter="semicolon", name="list.csv")
    )
    raw = (tmp_path / "csv" / "list.csv").read_bytes()
    assert raw.startswith(b"\xef\xbb\xbf") and b"\r\n" in raw
    rows = list(csv.reader(io.StringIO(raw.decode("utf-8-sig")), delimiter=";"))
    assert rows[0] == list(djexport.CSV_COLUMNS)
    assert len(rows) == 1 + 4 and res["tracks"] == 4 and res["missing"] == 1
    a1 = next(r for r in rows if r[3].startswith("Angerfist") or r[2] == "Angerfist")
    assert a1[9] == "199.6" and a1[10] == "Am" and a1[11] == "8A" and a1[12] == "2"
    assert any(r[3].startswith("'=HYPERLINK") for r in rows)


# --------------------------------------------------------------------------- safety


def test_existing_file_needs_overwrite(db, settings, lib, tmp_path):
    out = tmp_path / "out"
    out.mkdir()
    target = out / "HCLoader rekordbox.xml"
    target.write_text("mine", encoding="utf-8")
    res = djexport.export(db, settings, opts("rekordbox", out))
    assert res == {"ok": False, "exists": [str(target)], "files": [str(target)]}
    assert target.read_text(encoding="utf-8") == "mine"
    res = djexport.export(db, settings, opts("rekordbox", out, overwrite=True))
    assert res["ok"] and target.read_bytes().startswith(b"<?xml")
    assert [p.name for p in out.iterdir()] == ["HCLoader rekordbox.xml"]  # no temp file left


def test_preview_writes_nothing(db, settings, lib, tmp_path):
    out = tmp_path / "never"
    p = djexport.preview(db, settings, opts("serato", out))
    assert not out.exists()
    assert p["tracks"] == 3 and p["missing"] == 1 and p["with_cues"] == 1
    assert p["with_bpm"] == 2 and p["with_key"] == 2 and p["exists"] == []
    assert [f.rsplit("HCLoader", 1)[-1] for f in p["files"]] == [".crate", "%%Library.crate"]


@pytest.mark.parametrize(
    ("o", "msg"),
    [
        ({"format": "traktor", "sources": [{"spec": {"kind": "library"}}]}, "format"),
        ({"format": "csv", "sources": []}, "source"),
        ({"format": "csv", "sources": [{"spec": {"kind": "nope"}}]}, "playlist"),
        ({"format": "csv", "sources": [{"spec": {"kind": "library"}}], "folder": "rel"}, "path"),
    ],
)
def test_invalid_options(db, settings, o, msg):
    with pytest.raises(djexport.DJExportError, match=f"(?i){msg}"):
        djexport.preview(db, settings, o)


def test_same_name_twice_is_numbered(db, settings, lib, tmp_path):
    p = djexport.preview(
        db,
        settings,
        opts(
            "m3u8",
            tmp_path,
            sources=[
                {"spec": {"kind": "library"}, "label": "X"},
                {"spec": {"kind": "genre", "genre": "Hardcore"}, "label": "x"},
            ],
        ),
    )
    assert [x["name"] for x in p["playlists"]] == ["X", "x (2)"]


def test_path_too_long_is_refused(db, settings, lib, tmp_path):
    settings.storage.max_path_length = 100
    deep = tmp_path / ("d" * 90)
    with pytest.raises(djexport.DJExportError):
        djexport.preview(db, settings, opts("rekordbox", deep))


# --------------------------------------------------------------------------- bridge


def test_api_dj_export_flow(env, tmp_path):  # noqa: F811
    api = env.make()
    s = api._cfg
    s.storage.target_dir = str(tmp_path / "music")
    add_set(api._db, s, "a1", "Angerfist | Dominator 2024")
    artists.invalidate()
    o = api.get_dj_export_options()
    assert o["ok"] and o["folder"].endswith("DJ export") and o["settings"]["memory_cues"] is True
    o2 = {
        "format": "rekordbox",
        "sources": [{"spec": {"kind": "library"}}],
        "folder": str(tmp_path / "x"),
    }
    p = api.preview_dj_export(o2)
    assert p["ok"] and p["tracks"] == 1 and p["exists"] == []
    r = api.export_dj(o2)
    assert r["ok"] and r["files"] == [str(tmp_path / "x" / "HCLoader rekordbox.xml")]
    again = api.export_dj(o2)
    assert again["ok"] is False and again["exists"] == r["files"]
    assert api.export_dj({**o2, "overwrite": True})["ok"]
    bad = api.preview_dj_export({"format": "x"})
    assert bad["ok"] is False and bad["error"]


# --------------------------------------------------------------------------- review v0.15.0


def test_library_crate_name_is_language_neutral(db, settings, lib, tmp_path):
    """m8: a re-export after a language switch hits the same crate, not a second one."""
    from app.core import i18n

    sub = tmp_path / "_Serato_" / "Subcrates"
    for lang in ("de", "fr", "en"):
        i18n.set_language(lang)
        assert djexport.export(db, settings, {**opts("serato", sub), "overwrite": True})["ok"]
    assert sorted(p.name for p in sub.iterdir()) == ["HCLoader%%Library.crate", "HCLoader.crate"]
    _, _, root = _xml(db, settings, tmp_path)
    assert [n.get("Name") for n in root.findall("PLAYLISTS/NODE/NODE/NODE")] == ["Library"]


def test_serato_write_failure_replaces_nothing(db, settings, lib, tmp_path, monkeypatch):
    """m7: all crates are staged first - a failing temp write leaves every old crate intact."""
    sub = tmp_path / "_Serato_" / "Subcrates"
    o = opts(
        "serato",
        sub,
        sources=[{"spec": {"kind": "library"}}, {"spec": {"kind": "genre", "genre": "Hardcore"}}],
    )
    assert djexport.export(db, settings, o)["ok"]
    before = {p.name: p.read_bytes() for p in sub.iterdir()}
    real = djexport.tempfile.mkstemp
    calls = []

    def flaky(*a, **kw):
        calls.append(1)
        if len(calls) == 3:
            raise OSError(28, "No space left on device")
        return real(*a, **kw)

    monkeypatch.setattr(djexport.tempfile, "mkstemp", flaky)
    with pytest.raises(djexport.DJExportError):
        djexport.export(db, settings, {**o, "overwrite": True, "sources": o["sources"][::-1]})
    assert {p.name: p.read_bytes() for p in sub.iterdir()} == before  # no .hcl-*.tmp left either


def test_serato_partial_rename_names_written_files(db, settings, lib, tmp_path, monkeypatch):
    """m7: should a rename fail half-way (crate locked), the error says what was replaced."""
    sub = tmp_path / "_Serato_" / "Subcrates"
    o = opts(
        "serato",
        sub,
        sources=[{"spec": {"kind": "library"}}, {"spec": {"kind": "genre", "genre": "Hardcore"}}],
    )
    real = djexport.os.replace
    n = []

    def locked(src, dst):
        n.append(1)
        if len(n) == 2:
            raise PermissionError(13, "locked")
        return real(src, dst)

    monkeypatch.setattr(djexport.os, "replace", locked)
    with pytest.raises(djexport.DJExportError) as exc:
        djexport.export(db, settings, o)
    msg = str(exc.value)
    assert "1" in msg and "3" in msg and "HCLoader.crate" in msg
    assert not [p for p in sub.iterdir() if p.name.startswith(".hcl-")]


def test_serato_folder_flag_in_preview(db, settings, lib, tmp_path):
    """QA minor 2: the dialog learns whether Serato will actually read the chosen folder."""
    assert djexport.preview(db, settings, opts("serato", tmp_path / "_Serato_"))["serato_folder"]
    assert not djexport.preview(db, settings, opts("serato", tmp_path / "crates"))["serato_folder"]
    assert djexport.preview(db, settings, opts("m3u8", tmp_path / "crates"))["serato_folder"]
    assert djexport.is_serato_folder(r"D:\_Serato_\Subcrates\\")
    assert not djexport.is_serato_folder(r"D:\Subcrates")


def test_validator_position_mark_type_strict():
    """m10: a missing or odd Type is a problem, not a crash or a pass."""
    base = (
        '<DJ_PLAYLISTS Version="1.0.0"><PRODUCT Name="x"/><COLLECTION Entries="1">'
        '<TRACK TrackID="1" Location="file://localhost/C:/a.mp3">{pm}</TRACK></COLLECTION>'
        '<PLAYLISTS><NODE Type="0" Name="ROOT" Count="0"/></PLAYLISTS></DJ_PLAYLISTS>'
    )
    for pm in (
        '<POSITION_MARK Start="1" Num="-1"/>',
        '<POSITION_MARK Start="1" Type="01" Num="-1"/>',
        '<POSITION_MARK Start="1" Type="" Num="-1"/>',
    ):
        assert any(
            "POSITION_MARK" in p for p in djexport.validate_rekordbox(base.format(pm=pm).encode())
        )
    ok = '<POSITION_MARK Start="1" Type="0" Num="-1"/>'
    assert not any(
        "POSITION_MARK" in p for p in djexport.validate_rekordbox(base.format(pm=ok).encode())
    )
