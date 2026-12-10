"""v0.15.0 setup assistant (core/firstrun.py + bridge) and the command palette index: when the
assistant shows itself (only a real first start), the one-time hint for existing users,
skipping, local watchlist presets (no network), applying the choices through the normal
settings validation, the tools check, and the palette data. No network."""

from __future__ import annotations

from app.core import artists, config, firstrun, palette, series, smartlists
from app.core.config import Settings
from tests.test_api import env  # noqa: F401  (fixture)
from tests.test_artists_playlists import add_set


def test_mode_first_start_only_with_empty_db(db):
    assert firstrun.mode(db, first_start=True) == "first"
    assert firstrun.mode(db, first_start=False) == "hint"  # existing config: never automatic
    db.add_source("search", "x", "hardstyle mix")
    assert firstrun.mode(db, first_start=True) == "hint"  # a used DB is no first start


def test_hint_once_and_done_wins(db):
    assert firstrun.mode(db, first_start=False) == "hint"
    firstrun.mark_hint_seen(db)
    assert firstrun.mode(db, first_start=False) == "none"
    db2_state = firstrun.done_info(db)
    assert db2_state == {"done": False, "skipped": False, "at": None}
    firstrun.mark_done(db, skipped=True)
    info = firstrun.done_info(db)
    assert info["done"] and info["skipped"] and info["at"]
    assert firstrun.mode(db, first_start=True) == "none"


def test_presets_are_local_and_cover_genres_and_festivals(db):
    series.sync_builtin(db)
    p = firstrun.presets(db, ["Uptempo", "Hardcore", "Hardstyle", "Unsortiert", "Frenchcore"])
    ids = [x["id"] for x in p]
    assert "g:uptempo hardcore mix" in ids and "g:frenchcore mix" in ids
    assert not any(x["ref"] == "Unsortiert" for x in p)
    fest = [x for x in p if x["kind"] == "festival"]
    assert fest and fest[0]["source"]["url_or_query"].endswith(" liveset")
    assert all(x["source"]["type"] == "search" and x["source"]["auto_download"] is False for x in p)
    assert len(ids) == len(set(ids))
    assert all(f["key"] for f in firstrun.festivals(db))


def test_chosen_sources_skip_existing_and_unknown():
    presets = [
        {"id": "g:a", "source": {"url_or_query": "a mix"}},
        {"id": "g:b", "source": {"url_or_query": "b mix"}},
    ]
    out = firstrun.chosen_sources(presets, ["g:a", "g:b", "g:zzz"], [{"url_or_query": "A Mix"}])
    assert [s["url_or_query"] for s in out] == ["b mix"]


def test_apply_values_only_changes_chosen_fields():
    base = Settings().to_dict()
    out = firstrun.apply_values(
        base,
        {
            "language": "de",
            "target_dir": "  D:\\Mixes  ",
            "pace": "more",
            "analysis": {"loudness": False, "tempo": True, "fingerprint": "yes"},
        },
    )
    assert out["general"]["language"] == "de" and out["storage"]["target_dir"] == "D:\\Mixes"
    assert out["throttle"]["pace"] == "more"
    assert out["loudness"]["analyse_after_download"] is False
    assert out["reupload"]["fingerprint_after_download"] is True  # not a bool: unchanged
    assert base["general"]["language"] != "de" or base is not out
    same = firstrun.apply_values(base, {"pace": "turbo", "target_dir": ""})
    assert same == base


def test_tools_fix_by_runtime():
    st = {"deno_ok": False, "ffmpeg_ok": True, "deno_path": "x", "ffmpeg_path": "y"}
    assert firstrun.tools(st, "portable")["fix"] == "portable"
    assert firstrun.tools(st, "installed")["fix"] == "installed"
    assert firstrun.tools(st, "other")["fix"] == "venv"


# --------------------------------------------------------------------------- bridge


def test_api_setup_first_start_flow(env, tmp_path):  # noqa: F811
    cfg = tmp_path / "fresh" / "config.yaml"
    api = env.make(config_file=cfg)
    st = api.get_setup_state()
    assert (
        st["ok"]
        and st["mode"] == "first"
        and st["tools"]["fix"] in ("portable", "installed", "venv")
    )
    assert st["values"]["pace"] == "gentle" and st["presets"]
    pick = [p["id"] for p in st["presets"]][:2]
    target = str(tmp_path / "Mixes")
    r = api.finish_setup(
        {
            "choices": {"target_dir": target, "pace": "more", "analysis": {"tempo": False}},
            "presets": pick + pick,
        }
    )
    assert r["ok"] and r["added"] == 2 and r["values"]["storage"]["target_dir"] == target
    assert api._cfg.throttle.pace == "more" and api._cfg.tempo.analyse_after_download is False
    assert config.load(cfg).storage.target_dir == target  # saved like any settings change
    sources = api._db.list_sources()
    assert len(sources) == 2 and all(not s["auto_download"] for s in sources)
    assert api.get_setup_state()["mode"] == "none"
    # reopening and finishing again does not add the same sources twice
    assert api.finish_setup({"choices": {}, "presets": pick})["added"] == 0


def test_api_setup_validation_error_keeps_assistant_open(env, tmp_path):  # noqa: F811
    api = env.make(config_file=tmp_path / "c" / "config.yaml")
    r = api.finish_setup({"choices": {"target_dir": "relative\\path"}})
    assert r["ok"] is False and "storage.target_dir" in r["errors"]
    assert api.get_setup_state()["mode"] == "first"


def test_api_existing_user_gets_hint_once(env, tmp_path):  # noqa: F811
    cfg = tmp_path / "old" / "config.yaml"
    config.save(Settings(), cfg)
    api = env.make(config_file=cfg)
    assert api.get_setup_state()["mode"] == "hint"
    assert api.setup_hint_seen() == {"ok": True}
    assert api.get_setup_state()["mode"] == "none"


def test_api_skip(env, tmp_path):  # noqa: F811
    api = env.make(config_file=tmp_path / "s" / "config.yaml")
    before = api._cfg.to_dict()
    assert api.finish_setup({"skipped": True}) == {"ok": True, "skipped": True, "added": 0}
    assert api._cfg.to_dict() == before
    st = api.get_setup_state({"recheck": True})
    assert st["mode"] == "none" and st["skipped"] is True


# --------------------------------------------------------------------------- palette index


def test_palette_index(db, tmp_path):
    s = Settings()
    s.storage.target_dir = str(tmp_path / "music")
    series.sync_builtin(db)
    add_set(db, s, "a1", "Angerfist | Dominator 2024")
    add_set(db, s, "gone", "Missing", missing=True)
    smartlists.save(db, {"name": "Fast", "match": "all", "rules": []})
    artists.invalidate()
    idx = palette.index(db, s)
    assert [m["id"] for m in idx["mixes"]] and {m["id"] for m in idx["mixes"]} == {"a1", "gone"}
    assert idx["mixes"][0].keys() == {"id", "title", "channel", "genre", "year"}
    assert any(d["name"] == "Angerfist" for d in idx["djs"])
    assert any(f["name"] == "Defqon.1" for f in idx["festivals"])
    assert [p["name"] for p in idx["smart"]] == ["Fast"] and idx["playlists"] == []


def test_api_palette_index(env):  # noqa: F811
    r = env.make().get_palette_index()
    assert r["ok"] and set(r) == {"ok", "mixes", "djs", "festivals", "smart", "playlists"}
