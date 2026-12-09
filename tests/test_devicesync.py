"""v0.14.0 sync to phone/USB drive (core/devicesync.py): planning (sources, size limit, fill
strategies, skip existing by manifest or size+hash, FAT32 4 GiB limit, free space), FAT/exFAT
names and path length, manifest-only deletion, resumable runs (cancel + continue), the M3U on
the target, and the worker/bridge flow. Local temp folders only."""

from __future__ import annotations

import json
import threading
from pathlib import Path, PurePosixPath

import pytest

from app.core import devicesync as ds
from app.core import playback, smartlists
from app.core.config import Settings
from app.worker import EventBus, SyncJob
from tests.test_api import env  # noqa: F401  (fixture)


@pytest.fixture
def settings(tmp_path):
    s = Settings()
    s.storage.target_dir = str(tmp_path / "music")
    return s


@pytest.fixture
def target(tmp_path):
    t = tmp_path / "usb"
    t.mkdir()
    return t


def add(db, settings, vid, size=1000, *, folder="Hardstyle", name=None, day=1, genre="Hardstyle"):
    path = settings.target_dir_path() / folder / (name or f"{vid}.mp3")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(vid.encode() * (size // len(vid)) + b"x" * (size % len(vid)))
    db.upsert_video(
        {"id": vid, "title": f"Set {vid}", "channel_name": "Q", "duration": 600, "genre": genre}
    )
    db.set_status(vid, "done", file_path=str(path))
    db.execute(
        "UPDATE videos SET downloaded_at=? WHERE id=?", (f"2026-11-{day:02d}T10:00:00+00:00", vid)
    )
    return path


ALL = [{"kind": "filter", "filters": {}}]


def opts(target, **kw):
    return {"target": str(target), "sources": ALL, **kw}


# --------------------------------------------------------------------------- names


def test_safe_component_follows_fat_rules():
    assert all(c not in ds.safe_component('a<b>c:d"e/f\\g|h?i*j') for c in '<>:"/\\|?*')
    assert ds.safe_component("CON") == "_CON"
    assert ds.safe_component("name. ") == "name"
    assert ds.safe_component("tab\there") == "tab here"
    long = "x" * 300 + ".mp3"
    cut = ds.safe_component(long)
    assert len(cut) <= ds.COMPONENT_MAX and cut.endswith(".mp3")


def test_target_rel_and_path_length(tmp_path):
    music = tmp_path / "music"
    rel = ds.target_rel(str(music / "Hardcore" / "A?B" / "x.mp3"), music)
    assert rel.parts[0] == "Hardcore" and "?" not in rel.parts[1] and rel.name == "x.mp3"
    assert ds.target_rel(str(tmp_path / "elsewhere" / "y.mp3"), music) == PurePosixPath(
        "Other", "y.mp3"
    )
    target = tmp_path / "usb"
    long = PurePosixPath("Genre", "Folder " * 20, "Title " * 30 + ".mp3")
    fitted = ds.fit_length(target, long, 160)
    assert len(str(target / fitted)) + len(ds.TMP_SUFFIX) <= 160 and fitted.suffix == ".mp3"
    with pytest.raises(ds.SyncError):
        ds.fit_length(Path("/" + "d" * 150), PurePosixPath("a" * 40, "b.mp3"), 160)
    assert ds.unique(PurePosixPath("a/b.mp3"), {"a/b.mp3"}) == PurePosixPath("a/b (2).mp3")


# --------------------------------------------------------------------------- plan


def test_options_are_validated(db, settings, target):
    with pytest.raises(ds.SyncError):
        ds.plan(db, settings, {"sources": ALL})
    with pytest.raises(ds.SyncError):
        ds.plan(db, settings, {"target": str(target), "sources": []})
    with pytest.raises(ds.SyncError):
        ds.plan(db, settings, opts("relative/dir"))
    with pytest.raises(ds.SyncError):
        ds.plan(db, settings, opts(target / "missing"))
    settings.target_dir_path().mkdir(parents=True)
    with pytest.raises(ds.SyncError):  # the music folder itself / inside it
        ds.plan(db, settings, opts(settings.target_dir_path()))


def test_size_limit_and_strategies(db, settings, target):
    for i, size in enumerate((400, 300, 500, 200), 1):
        add(db, settings, f"v{i}", size, day=i)
    p, _ = ds.plan(db, settings, opts(target, limit_mb=900 / 1024 / 1024))
    # newest first: v4 (200) + v3 (500) = 700, v2 (300) would be 1000 > 900, v1 (400) neither
    assert [i.id for i in p.copy] == ["v4", "v3"]
    assert {x["id"] for x in p.left_out} == {"v2", "v1"}
    assert all(x["reason"] == "limit" for x in p.left_out)
    playback.mark_played(db, "v1", "2026-11-30T10:00:00+00:00")
    p, _ = ds.plan(db, settings, opts(target, limit_mb=900 / 1024 / 1024, strategy="played"))
    assert p.copy[0].id == "v1"
    a, _ = ds.plan(db, settings, opts(target, strategy="random", seed=7))
    b, _ = ds.plan(db, settings, opts(target, strategy="random", seed=7))
    assert [i.id for i in a.copy] == [i.id for i in b.copy] and len(a.copy) == 4


def test_sources_are_united_without_duplicates(db, settings, target):
    add(db, settings, "hs1", genre="Hardstyle")
    add(db, settings, "hc1", genre="Hardcore", folder="Hardcore")
    sp = smartlists.save(
        db, {"name": "HC", "rules": [{"field": "genre", "op": "in", "value": ["Hardcore"]}]}
    )
    p, _ = ds.plan(
        db,
        settings,
        {
            "target": str(target),
            "sources": [{"kind": "smart", "id": sp["id"]}, {"kind": "genre", "genre": "Hardcore"}],
        },
    )
    assert [i.id for i in p.copy] == ["hc1"]


def test_free_space_and_fat32(db, settings, target, monkeypatch):
    add(db, settings, "big", 3000, day=2)
    add(db, settings, "small", 100, day=1)
    monkeypatch.setattr(ds, "free_bytes", lambda t: ds.RESERVE_BYTES + 1000)
    p, _ = ds.plan(db, settings, opts(target))
    assert [i.id for i in p.copy] == ["small"] and p.left_out[0]["reason"] == "space"
    rows = [
        {"id": "huge", "title": "x", "file_path": str(settings.target_dir_path() / "h.mp3")},
    ]
    (settings.target_dir_path() / "h.mp3").write_bytes(b"x")
    monkeypatch.setattr(ds, "FAT32_MAX", 0)  # pretend the file is >= 4 GiB
    plan = ds.build_plan(
        rows,
        target,
        music_root=settings.target_dir_path(),
        manifest={"files": {}},
        limit_bytes=None,
        free=10**9,
        max_path=240,
        remove=False,
        fs="FAT32",
    )
    assert plan.left_out[0]["reason"] == "fat32" and not plan.copy


# --------------------------------------------------------------------------- run


def test_copy_skip_existing_and_manifest(db, settings, target):
    a = add(db, settings, "aaa", 1500, day=1)
    add(db, settings, "bbb", 800, day=2)
    p, o = ds.plan(db, settings, opts(target))
    res = ds.run(p)
    assert res["copied"] == 2 and res["failed"] == 0
    assert (target / "Hardstyle" / "aaa.mp3").read_bytes() == a.read_bytes()
    man = json.loads((target / ds.MANIFEST).read_text(encoding="utf-8"))
    assert set(man["files"]) == {"Hardstyle/aaa.mp3", "Hardstyle/bbb.mp3"}
    m3u = (target / "HCLoader.m3u8").read_text(encoding="utf-8")
    assert (
        m3u.startswith("#EXTM3U") and "Hardstyle/bbb.mp3" in m3u and man["m3u"] == "HCLoader.m3u8"
    )
    assert not list(target.rglob("*" + ds.TMP_SUFFIX))
    # second run: everything is there
    p2, _ = ds.plan(db, settings, opts(target))
    assert not p2.copy and len(p2.skip) == 2
    # a file the user already had (same bytes, not in the manifest) is skipped, not adopted
    add(db, settings, "ccc", 900, day=3)
    (target / "Hardstyle").mkdir(exist_ok=True)
    (target / "Hardstyle" / "ccc.mp3").write_bytes(
        (settings.target_dir_path() / "Hardstyle" / "ccc.mp3").read_bytes()
    )
    p3, _ = ds.plan(db, settings, opts(target))
    assert [i.id for i in p3.skip if i.id == "ccc"] == ["ccc"] and not p3.copy
    ds.run(p3)
    man = json.loads((target / ds.MANIFEST).read_text(encoding="utf-8"))
    assert "Hardstyle/ccc.mp3" not in man["files"]


def test_foreign_file_with_same_name_is_never_overwritten(db, settings, target):
    add(db, settings, "aaa", 500)
    (target / "Hardstyle").mkdir()
    (target / "Hardstyle" / "aaa.mp3").write_bytes(b"the user's own file")
    p, _ = ds.plan(db, settings, opts(target))
    assert p.copy[0].rel == "Hardstyle/aaa (2).mp3"
    ds.run(p)
    assert (target / "Hardstyle" / "aaa.mp3").read_bytes() == b"the user's own file"


def test_removal_touches_only_manifest_files(db, settings, target):
    add(db, settings, "keep", 300, genre="Hardstyle", day=1)
    add(db, settings, "drop", 300, genre="Hardcore", folder="Hardcore", day=2)
    add(db, settings, "edit", 300, genre="Hardcore", folder="Hardcore", day=3)
    ds.run(ds.plan(db, settings, opts(target))[0])
    (target / "Hardcore" / "mine.mp3").write_bytes(b"not from HCLoader")
    (target / "Hardcore" / "edit.mp3").write_bytes(b"changed by the user")  # other size
    only_hs = {"target": str(target), "sources": [{"kind": "genre", "genre": "Hardstyle"}]}
    p, _ = ds.plan(db, settings, {**only_hs, "remove": False})
    assert not p.delete and sorted(p.kept) == ["Hardcore/drop.mp3", "Hardcore/edit.mp3"]
    p, _ = ds.plan(db, settings, {**only_hs, "remove": True})
    # QA v0.14.0: the plan only counts what the run will really remove
    assert [d["rel"] for d in p.delete] == ["Hardcore/drop.mp3"]
    assert p.changed == ["Hardcore/edit.mp3"] and p.summary()["kept"] == 1
    res = ds.run(p)
    assert res["deleted"] == p.summary()["delete"] == 1
    assert not (target / "Hardcore" / "drop.mp3").exists()
    assert (target / "Hardcore" / "edit.mp3").exists()  # changed: left in place
    assert (target / "Hardcore" / "mine.mp3").exists()  # never ours
    man = json.loads((target / ds.MANIFEST).read_text(encoding="utf-8"))
    assert set(man["files"]) == {"Hardstyle/keep.mp3"}


def test_manifest_paths_never_leave_the_target(target):
    (target / ds.MANIFEST).write_text(
        json.dumps(
            {
                "files": {
                    "../evil.mp3": {"id": "x", "size": 1},
                    "C:/Windows/x.dll": {"id": "y", "size": 1},
                    "/abs.mp3": {"id": "z", "size": 1},
                    "ok/a.mp3": {"id": "a", "size": 1},
                },
                "m3u": "../x.m3u8",
            }
        ),
        encoding="utf-8",
    )
    man = ds.read_manifest(target)
    assert set(man["files"]) == {"ok/a.mp3"} and man["m3u"] is None


def test_cancel_and_resume(db, settings, target, monkeypatch):
    for i in range(3):
        add(db, settings, f"r{i}", 3 * 1024 * 1024 + 7, day=i + 1)
    monkeypatch.setattr(ds, "COPY_CHUNK", 1024 * 1024)
    monkeypatch.setattr(ds, "PROGRESS_EVERY_S", 0)
    p, _ = ds.plan(db, settings, opts(target))
    cancel = threading.Event()
    seen = []

    def progress(d):
        seen.append(d)
        if d["bytes"] >= 4 * 1024 * 1024:
            cancel.set()  # in the middle of the second file

    res = ds.run(p, cancel=cancel, progress=progress)
    assert res["cancelled"] and res["copied"] == 1
    assert not list(target.rglob("*" + ds.TMP_SUFFIX))  # no half file left
    assert len(list(target.rglob("*.mp3"))) == 1
    p2, _ = ds.plan(db, settings, opts(target))
    assert len(p2.skip) == 1 and len(p2.copy) == 2
    assert ds.run(p2)["copied"] == 2


def test_sync_job_emits_events(db, settings, target):
    add(db, settings, "e1", 500)
    bus = EventBus()
    events = []
    bus.subscribe(lambda t, d: events.append((t, d)))
    job = SyncJob(bus)
    p, _ = ds.plan(db, settings, opts(target))
    assert job.start(p)
    job.join(10)
    phases = [d["phase"] for t, d in events if t == "sync"]
    assert phases[0] == "start" and phases[-1] == "done"
    assert job.state["copied"] == 1 and not job.running()


# --------------------------------------------------------------------------- review v0.14.0


def test_user_replaced_file_at_our_path_is_never_overwritten(db, settings, target):
    """M1: same name and size, other content (the user's file): new name, old entry dropped."""
    src = add(db, settings, "aaa", 300)
    ds.run(ds.plan(db, settings, opts(target))[0])
    mine = b"M" * 300  # same size as ours
    (target / "Hardstyle" / "aaa.mp3").write_bytes(mine)
    src.write_bytes(b"N" * 301)  # the library file changed too -> would be a «replace»
    p, _ = ds.plan(db, settings, opts(target))
    assert [i.rel for i in p.copy] == ["Hardstyle/aaa (2).mp3"]
    assert p.forget == ["Hardstyle/aaa.mp3"]
    ds.run(p)
    assert (target / "Hardstyle" / "aaa.mp3").read_bytes() == mine
    man = json.loads((target / ds.MANIFEST).read_text(encoding="utf-8"))
    assert set(man["files"]) == {"Hardstyle/aaa (2).mp3"}


def test_our_older_copy_is_replaced_when_the_source_changed(db, settings, target):
    src = add(db, settings, "aaa", 300)
    ds.run(ds.plan(db, settings, opts(target))[0])
    src.write_bytes(b"N" * 300)  # same size, new content
    p, _ = ds.plan(db, settings, opts(target))
    assert [(i.rel, i.action) for i in p.copy] == [("Hardstyle/aaa.mp3", "replace")]
    ds.run(p)
    assert (target / "Hardstyle" / "aaa.mp3").read_bytes() == b"N" * 300


def test_m3u_never_overwrites_a_foreign_playlist(db, settings, target):
    """M2: the user's own «HCLoader.m3u8» stays; ours gets another name."""
    add(db, settings, "aaa", 300)
    (target / "HCLoader.m3u8").write_text("#EXTM3U\nmine.mp3\n", encoding="utf-8")
    p, _ = ds.plan(db, settings, opts(target))
    assert p.m3u == "HCLoader (2).m3u8"
    ds.run(p)
    assert (target / "HCLoader.m3u8").read_text(encoding="utf-8") == "#EXTM3U\nmine.mp3\n"
    assert "aaa.mp3" in (target / "HCLoader (2).m3u8").read_text(encoding="utf-8")
    p2, _ = ds.plan(db, settings, opts(target))  # ours now: stays under its name
    assert p2.m3u == "HCLoader (2).m3u8"


def test_delete_also_checks_the_quick_hash(db, settings, target):
    """m1: same size but other content is not ours anymore: kept, plan and run agree."""
    add(db, settings, "keep", 300, day=1)
    add(db, settings, "drop", 300, genre="Hardcore", folder="Hardcore", day=2)
    ds.run(ds.plan(db, settings, opts(target))[0])
    (target / "Hardcore" / "drop.mp3").write_bytes(b"Z" * 300)  # same size
    only_hs = {"target": str(target), "sources": [{"kind": "genre", "genre": "Hardstyle"}]}
    p, _ = ds.plan(db, settings, {**only_hs, "remove": True})
    assert p.delete == [] and p.changed == ["Hardcore/drop.mp3"]
    res = ds.run(p)
    assert res["deleted"] == 0 and (target / "Hardcore" / "drop.mp3").exists()


def test_manifest_is_not_rewritten_after_every_file(db, settings, target, monkeypatch):
    """m2: thousands of files must not mean thousands of full manifest writes."""
    for i in range(30):
        add(db, settings, f"s{i:03d}", 50, day=1 + i % 28)
    writes = []
    orig = ds.write_manifest
    monkeypatch.setattr(ds, "write_manifest", lambda t, m: writes.append(1) or orig(t, m))
    monkeypatch.setattr(ds, "MANIFEST_EVERY_S", 3600)
    res = ds.run(ds.plan(db, settings, opts(target))[0])
    assert res["copied"] == 30
    assert len(writes) <= 4  # after deletions, every 25 files, at the end
    man = json.loads((target / ds.MANIFEST).read_text(encoding="utf-8"))
    assert len(man["files"]) == 30


def test_unique_name_stays_within_the_path_limit(tmp_path):
    """m3: « (2)» is appended inside the limit, not after it."""
    target = tmp_path / "usb"
    limit = len(str(target)) + 60  # Windows temp folders are long (CI: over 120 characters)
    rel = ds.fit_length(target, PurePosixPath("G", "t" * 200 + ".mp3"), limit)
    taken = {rel.as_posix().casefold()}
    placed = ds.place(target, rel, taken, limit)
    assert placed.as_posix().casefold() not in taken and placed.suffix == ".mp3"
    assert len(str(target / placed)) + len(ds.TMP_SUFFIX) <= limit


def test_leftover_temp_files_are_removed_at_the_start(db, settings, target):
    """m5: an app quit mid-copy leaves `*.hcltmp`; the next run cleans our folders."""
    add(db, settings, "aaa", 300)
    (target / "Hardstyle").mkdir()
    stale = target / "Hardstyle" / ("old.mp3" + ds.TMP_SUFFIX)
    stale.write_bytes(b"half")
    ds.run(ds.plan(db, settings, opts(target))[0])
    assert not stale.exists()


def test_only_folders_we_created_are_pruned(db, settings, target):
    """m6: an empty folder of the user above/next to our files stays."""
    add(db, settings, "keep", 300, day=1)
    add(db, settings, "drop", 300, genre="Hardcore", folder="Hardcore", day=2)
    (target / "Hardcore").mkdir()  # the user's folder (existed before the first sync)
    ds.run(ds.plan(db, settings, opts(target))[0])
    only_hs = {"target": str(target), "sources": [{"kind": "genre", "genre": "Hardstyle"}]}
    ds.run(ds.plan(db, settings, {**only_hs, "remove": True})[0])
    assert not (target / "Hardcore" / "drop.mp3").exists()
    assert (target / "Hardcore").is_dir()  # not ours: stays although empty
    # a folder we created is pruned
    add(db, settings, "deep", 300, genre="Uptempo", folder="Uptempo/Deep", day=3)
    ds.run(ds.plan(db, settings, opts(target))[0])
    ds.run(ds.plan(db, settings, {**only_hs, "remove": True})[0])
    assert not (target / "Uptempo").exists()


def test_plan_flags_space_not_freed_by_deletions(db, settings, target):
    """m7: the plan says when deletions would have made room (conservative budget)."""
    add(db, settings, "old", 300, genre="Hardcore", folder="Hardcore", day=1)
    ds.run(ds.plan(db, settings, opts(target))[0])
    add(db, settings, "new", 300, day=2)
    rows = ds.selection(db, settings, [{"kind": "genre", "genre": "Hardstyle"}])
    p = ds.build_plan(
        rows,
        target,
        music_root=settings.target_dir_path(),
        manifest=ds.read_manifest(target),
        limit_bytes=None,
        free=ds.RESERVE_BYTES + 100,
        max_path=260,
        remove=True,
    )
    s = p.summary()
    assert s["delete"] == 1 and s["left_out"] == 1 and s["space_conservative"] is True
    assert s["delete_key"] == ds.delete_key(p.delete)


def test_start_sync_deletes_only_the_confirmed_plan(env, tmp_path):  # noqa: F811
    """m4: start_sync plans again; deletions need the delete list the user confirmed."""
    a = env.make()
    a._cfg.storage.target_dir = str(tmp_path / "music")
    t = tmp_path / "stick"
    t.mkdir()
    add(a._db, a._cfg, "keep", 300, day=1)
    add(a._db, a._cfg, "drop", 300, genre="Hardcore", folder="Hardcore", day=2)
    first = {"target": str(t), "sources": ALL}
    assert a.start_sync(first)["ok"]
    a._sync.join(10)
    only = {"target": str(t), "sources": [{"kind": "genre", "genre": "Hardstyle"}], "remove": True}
    shown = a.plan_sync(only)["plan"]
    assert shown["delete"] == 1
    res = a.start_sync(only)  # no confirmation sent
    assert res["ok"] is False and res["plan"]["delete"] == 1
    assert (t / "Hardcore" / "drop.mp3").exists()
    assert a.start_sync({**only, "delete_key": shown["delete_key"]})["ok"]
    a._sync.join(10)
    assert not (t / "Hardcore" / "drop.mp3").exists()
    assert "delete_key" not in (a.get_sync_state()["last"] or {})


def test_unrecorded_copies_after_a_hard_stop_are_adopted(db, settings, target, monkeypatch):
    """re-review r1: the app dies after copying but before the manifest save -> the next run
    adopts the copies from the journal, so «remove» can clean them up later."""
    add(db, settings, "keep", 300, day=1)
    add(db, settings, "drop", 300, genre="Hardcore", folder="Hardcore", day=2)
    monkeypatch.setattr(ds, "MANIFEST_EVERY_S", 3600)
    orig = ds.write_manifest
    calls = []

    def dying(t, m):
        calls.append(1)
        if len(calls) > 1:  # journal written, then the «kill» before any later save
            raise KeyboardInterrupt
        orig(t, m)

    monkeypatch.setattr(ds, "write_manifest", dying)
    with pytest.raises(KeyboardInterrupt):
        ds.run(ds.plan(db, settings, opts(target))[0])
    monkeypatch.setattr(ds, "write_manifest", orig)
    man = json.loads((target / ds.MANIFEST).read_text(encoding="utf-8"))
    assert man["files"] == {} and len(man["pending"]) == 2  # copied, but not recorded
    p, _ = ds.plan(db, settings, opts(target))
    assert sorted(p.adopt) == ["Hardcore/drop.mp3", "Hardstyle/keep.mp3"]
    assert [i.action for i in p.skip] == ["skip", "skip"] and p.copy == []
    ds.run(p)
    man = json.loads((target / ds.MANIFEST).read_text(encoding="utf-8"))
    assert set(man["files"]) == {"Hardcore/drop.mp3", "Hardstyle/keep.mp3"}
    assert man["pending"] == {}
    only_hs = {"target": str(target), "sources": [{"kind": "genre", "genre": "Hardstyle"}]}
    p, _ = ds.plan(db, settings, {**only_hs, "remove": True})
    assert [d["rel"] for d in p.delete] == ["Hardcore/drop.mp3"]


def test_manifest_is_saved_after_an_unexpected_error(db, settings, target, monkeypatch):
    """re-review r1: a non-OSError during the copies still records what was copied."""
    add(db, settings, "aaa", 300, day=2)
    add(db, settings, "bbb", 300, day=1)
    orig = ds._copy
    n = []

    def boom(src, dest, cancel, on_bytes):
        n.append(1)
        if len(n) == 2:
            raise RuntimeError("unexpected")
        return orig(src, dest, cancel, on_bytes)

    monkeypatch.setattr(ds, "_copy", boom)
    with pytest.raises(RuntimeError):
        ds.run(ds.plan(db, settings, opts(target))[0])
    man = json.loads((target / ds.MANIFEST).read_text(encoding="utf-8"))
    assert list(man["files"]) == ["Hardstyle/aaa.mp3"]


def test_our_m3u_is_hash_checked_before_overwrite_or_delete(db, settings, target):
    """re-review r2: an M3U the user edited (same name, ours in the manifest) is never
    overwritten nor deleted when the name changes."""
    add(db, settings, "aaa", 300)
    ds.run(ds.plan(db, settings, opts(target))[0])
    man = json.loads((target / ds.MANIFEST).read_text(encoding="utf-8"))
    assert man["m3u"] == "HCLoader.m3u8" and man["m3u_meta"]["hash"]
    # untouched: rewritten in place
    p, _ = ds.plan(db, settings, opts(target))
    assert p.m3u == "HCLoader.m3u8"
    ds.run(p)
    # edited by the user: kept, ours moves to a free name
    (target / "HCLoader.m3u8").write_text("#EXTM3U\nmy edit\n", encoding="utf-8")
    p, _ = ds.plan(db, settings, opts(target))
    assert p.m3u == "HCLoader (2).m3u8"
    ds.run(p)
    assert (target / "HCLoader.m3u8").read_text(encoding="utf-8") == "#EXTM3U\nmy edit\n"
    # name change: our «(2)» is deleted, the user's file stays
    (target / "HCLoader.m3u8").write_text("#EXTM3U\nmy edit 2\n", encoding="utf-8")
    p, _ = ds.plan(db, settings, opts(target, m3u_name="Phone"))
    ds.run(p)
    assert not (target / "HCLoader (2).m3u8").exists()
    assert (target / "HCLoader.m3u8").exists() and (target / "Phone.m3u8").exists()
    # edited, then renamed in the options: the edited file is not deleted
    (target / "Phone.m3u8").write_text("#EXTM3U\nedited\n", encoding="utf-8")
    ds.run(ds.plan(db, settings, opts(target, m3u_name="Other"))[0])
    assert (target / "Phone.m3u8").read_text(encoding="utf-8") == "#EXTM3U\nedited\n"


def test_replace_is_rechecked_right_before_the_copy(db, settings, target):
    """re-review r4: the user replaces our file between plan and run -> it stays."""
    src = add(db, settings, "aaa", 300)
    ds.run(ds.plan(db, settings, opts(target))[0])
    src.write_bytes(b"N" * 300)
    p, _ = ds.plan(db, settings, opts(target))
    assert [i.action for i in p.copy] == ["replace"]
    (target / "Hardstyle" / "aaa.mp3").write_bytes(b"U" * 300)  # after the plan
    res = ds.run(p)
    assert res["copied"] == 0 and res["kept"] == 1
    assert (target / "Hardstyle" / "aaa.mp3").read_bytes() == b"U" * 300
    man = json.loads((target / ds.MANIFEST).read_text(encoding="utf-8"))
    assert "Hardstyle/aaa.mp3" not in man["files"]


def test_copy_never_overwrites_a_file_that_appeared_after_the_plan(db, settings, target):
    """re-review r4: same for a plain copy whose name got taken meanwhile."""
    add(db, settings, "aaa", 300)
    p, _ = ds.plan(db, settings, opts(target))
    (target / "Hardstyle").mkdir()
    (target / "Hardstyle" / "aaa.mp3").write_bytes(b"F" * 10)
    res = ds.run(p)
    assert res["copied"] == 0 and res["kept"] == 1
    assert (target / "Hardstyle" / "aaa.mp3").read_bytes() == b"F" * 10
