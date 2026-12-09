"""v0.14.0 smart playlists (core/smartlists.py): rule validation, every rule field, all/any,
sort and limit, storage, M3U export of kind «smart» (core/playlists.py) and the played state
(core/playback.py). No network, no ffmpeg."""

from __future__ import annotations

from datetime import UTC, datetime

import pytest

from app.core import playback, playlists, smartlists, tempo
from app.core.config import UNSORTED, Settings


@pytest.fixture
def settings(tmp_path):
    s = Settings()
    s.storage.target_dir = str(tmp_path / "music")
    return s


def add(db, settings, vid, title, **kw):
    path = settings.target_dir_path() / kw.pop("folder", "Hardstyle") / f"{vid}.mp3"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(b"ID3" + b"x" * 100)
    bpm = kw.pop("bpm", None)
    key = kw.pop("key", None)
    downloaded = kw.pop("downloaded_at", "2026-11-01T10:00:00+00:00")
    db.upsert_video(
        {
            "id": vid,
            "title": title,
            "channel_name": kw.pop("channel", "Q-dance"),
            "duration": kw.pop("duration", 3600),
            "upload_date": kw.pop("upload_date", "20240701"),
            "genre": kw.pop("genre", "Hardstyle"),
            "platform": kw.pop("platform", "youtube"),
        }
    )
    db.set_status(vid, "done", file_path=str(path))
    db.execute("UPDATE videos SET downloaded_at=? WHERE id=?", (downloaded, vid))
    if bpm or key:
        tempo._store(
            db, vid, bpm=bpm, bpm_conf=0.9, key=key, key_conf=0.8, version=1, analysed="2026-11-02"
        )
    return path


NOW = datetime(2026, 12, 1, tzinfo=UTC)


@pytest.fixture
def lib(db, settings):
    add(
        db,
        settings,
        "hs1",
        "Headhunterz | Defqon.1 2024",
        bpm=150,
        key="Am",
        upload_date="20240629",
    )
    add(
        db,
        settings,
        "hc1",
        "Angerfist live",
        genre="Hardcore",
        bpm=178,
        key="Em",
        upload_date="20230101",
        downloaded_at="2026-11-28T10:00:00+00:00",
    )
    add(
        db,
        settings,
        "ut1",
        "Uptempo Session",
        genre="Uptempo",
        bpm=210,
        key="C",
        duration=1800,
        platform="soundcloud",
        upload_date="20261120",
    )
    add(
        db,
        settings,
        "un1",
        "Unknown thing",
        genre=UNSORTED,
        duration=600,
        platform="local",
        upload_date="20200101",
    )
    playback.mark_played(db, "hc1", "2026-11-30T20:00:00+00:00")
    return db


def ids(db, settings, spec):
    return [i["id"] for i in smartlists.evaluate(db, settings, smartlists.clean(spec), now=NOW)]


def rule(field, op, value=None):
    return {"field": field, "op": op, "value": value}


def test_validation_rejects_broken_rules():
    with pytest.raises(smartlists.SmartError, match="bpm"):
        smartlists.clean({"rules": [rule("bpm", "between", [None, None])]})
    with pytest.raises(smartlists.SmartError):
        smartlists.clean({"rules": [rule("bpm", "in", [150])]})  # wrong operator
    with pytest.raises(smartlists.SmartError):
        smartlists.clean({"rules": [rule("rating", "is")]})  # no rating in HCLoader
    with pytest.raises(smartlists.SmartError):
        smartlists.clean({"rules": [rule("genre", "in", [])]})
    with pytest.raises(smartlists.SmartError):
        smartlists.clean({"rules": [rule("added", "within", 0)]})
    with pytest.raises(smartlists.SmartError):
        smartlists.clean({"rules": [rule("title", "contains", "x")] * 21})
    c = smartlists.clean(
        {"match": "bogus", "sort": "bogus", "rules": [rule("bpm", "between", [200, 150])]}
    )
    assert c["match"] == "all" and c["sort"] == "newest"
    assert c["rules"][0]["value"] == [150, 200]  # swapped
    assert smartlists.clean({"rules": [rule("key", "in", ["a#m", "x", "Am"])]})["rules"][0][
        "value"
    ] == ["Bbm", "Am"]


def test_every_field(lib, settings):
    db = lib
    assert set(ids(db, settings, {"rules": [rule("genre", "in", ["Hardcore", "Uptempo"])]})) == {
        "hc1",
        "ut1",
    }
    assert "un1" in ids(db, settings, {"rules": [rule("genre", "in", [UNSORTED])]})
    assert set(ids(db, settings, {"rules": [rule("genre", "not_in", ["Hardstyle"])]})) == {
        "hc1",
        "ut1",
        "un1",
    }
    assert ids(db, settings, {"rules": [rule("bpm", "between", [170, 190])]}) == ["hc1"]
    assert set(ids(db, settings, {"rules": [rule("bpm", "between", [200, None])]})) == {"ut1"}
    assert ids(db, settings, {"rules": [rule("key", "in", ["Am"])]}) == ["hs1"]
    # Em (9A) is compatible with Am (8A); C (8B) is Am's relative major
    assert set(ids(db, settings, {"rules": [rule("key", "compatible", "Am")]})) == {
        "hs1",
        "hc1",
        "ut1",
    }
    assert ids(db, settings, {"rules": [rule("platform", "in", ["local"])]}) == ["un1"]
    assert ids(db, settings, {"rules": [rule("platform", "in", ["soundcloud"])]}) == ["ut1"]
    assert ids(db, settings, {"rules": [rule("played", "is")]}) == ["hc1"]
    assert "hc1" not in ids(db, settings, {"rules": [rule("played", "is_not")]})
    assert ids(db, settings, {"rules": [rule("played", "within", 7)]}) == ["hc1"]
    assert ids(db, settings, {"rules": [rule("added", "within", 7)]}) == ["hc1"]
    assert ids(db, settings, {"rules": [rule("uploaded", "within", 30)]}) == ["ut1"]
    assert set(ids(db, settings, {"rules": [rule("year", "between", [2024, None])]})) == {
        "hs1",
        "ut1",
    }
    assert set(ids(db, settings, {"rules": [rule("duration", "between", [None, 30])]})) == {
        "ut1",
        "un1",
    }
    assert ids(db, settings, {"rules": [rule("title", "contains", "défqon")]}) == ["hs1"]
    assert ids(db, settings, {"rules": [rule("series", "is")]}) == []


def test_all_versus_any_sort_and_limit(lib, settings):
    db = lib
    rules = [rule("bpm", "between", [140, 160]), rule("genre", "in", ["Uptempo"])]
    assert ids(db, settings, {"match": "all", "rules": rules}) == []
    assert set(ids(db, settings, {"match": "any", "rules": rules})) == {"hs1", "ut1"}
    by_bpm = ids(db, settings, {"rules": [rule("bpm", "between", [100, 300])], "sort": "bpm"})
    assert by_bpm == ["hs1", "hc1", "ut1"]
    desc = {"rules": [rule("bpm", "between", [100, 300])], "sort": "bpm_desc", "max_items": 2}
    assert ids(db, settings, desc) == ["ut1", "hc1"]
    assert ids(db, settings, {"rules": [], "sort": "newest"})[0] == "hc1"


def test_dj_rule_uses_the_artist_index(lib, settings):
    assert ids(lib, settings, {"rules": [rule("dj", "in", ["headhunterz"])]}) == ["hs1"]
    assert "hs1" not in ids(lib, settings, {"rules": [rule("dj", "not_in", ["headhunterz"])]})


def test_storage_preview_and_m3u_export(lib, settings, tmp_path):
    db = lib
    sp = smartlists.save(
        db, {"name": "Fast", "rules": [rule("bpm", "between", [170, None])], "sort": "bpm"}
    )
    assert sp["id"] and sp["rules"][0]["field"] == "bpm"
    with pytest.raises(smartlists.SmartError):
        smartlists.save(db, {"name": "fast", "rules": []})  # name taken (case-insensitive)
    with pytest.raises(smartlists.SmartError):
        smartlists.save(db, {"name": " ", "rules": []})
    listed = smartlists.list_all(db, settings)
    assert listed[0]["count"] == 2 and listed[0]["seconds"] == 3600 + 1800
    pv = smartlists.preview(db, settings, {"rules": [rule("bpm", "between", [170, None])]})
    assert pv["count"] == 2 and pv["sample"][0]["title"]
    # export like any other playlist; the saved playlist follows rule changes on sync
    res = playlists.export(
        db, settings, {"kind": "smart", "id": sp["id"]}, {"folder": str(tmp_path / "pl")}
    )
    assert res["ok"] and res["count"] == 2
    text = (tmp_path / "pl" / "Fast.m3u8").read_text(encoding="utf-8")
    assert text.index("ut1.mp3") > text.index("hc1.mp3")  # sorted by BPM
    smartlists.save(db, {**sp, "rules": [rule("bpm", "between", [200, None])]})
    db.execute("UPDATE playlists SET sync = 1")
    playlists.sync_all(db, settings)
    text = (tmp_path / "pl" / "Fast.m3u8").read_text(encoding="utf-8")
    assert "ut1.mp3" in text and "hc1.mp3" not in text
    assert smartlists.delete(db, sp["id"]) and not smartlists.delete(db, sp["id"])
    assert db.query_one("SELECT sync FROM playlists")["sync"] == 0
    assert playlists.resolve(db, settings, {"kind": "smart", "id": sp["id"]}) == []


def test_played_sessions(db, settings):
    add(db, settings, "p1", "x")
    playback.mark_played(db, "p1", "2026-12-01T10:00:00+00:00")
    playback.mark_played(db, "p1", "2026-12-01T10:20:00+00:00")  # same session
    playback.mark_played(db, "p1", "2026-12-01T12:00:00+00:00")
    row = db.query_one("SELECT * FROM plays WHERE video_id='p1'")
    assert row["count"] == 2 and row["last_played"].startswith("2026-12-01T12")
    settings.player.resume = "off"  # nothing remembered, but the set counts as played
    add(db, settings, "p2", "y")
    assert playback.save(db, settings, "p2", 45, 3600) == {"ok": True, "stored": False}
    assert db.query_one("SELECT count FROM plays WHERE video_id='p2'")["count"] == 1
    assert playback.save(db, settings, "p2", 5, 3600)["ok"]  # too early: no extra play
