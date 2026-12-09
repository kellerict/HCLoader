"""v0.13.0 review/QA fixes for import & library care: restore keeps the live throttle state
(B1), re-tag of foreign files only explicitly (M1), bare `[xxxxxxxxxxx]` is a weak hint (M2),
sidecar names and Windows paths (M3), zip bombs and size caps (M4), atomic config (m1), one
claim for import/check/repair/restore (m2), DB first then move (m3), stale preview rows (m4),
free-text secrets in diagnostics, and a 10k-file performance smoke test (m5)."""

from __future__ import annotations

import json
import threading
import time
import zipfile
from datetime import UTC, datetime, timedelta
from pathlib import Path

import pytest

from app.core import backup, config, diagnostics, importer, librarycheck, platforms, throttle
from app.core.db import Database
from app.core.i18n import tr
from app.core.redact import redact_secrets
from tests.audio_fixtures import make_mp3
from tests.test_fingerprint import fake_decoder
from tests.test_import_care import YT, YT2, _home_files, _lib, _settings, _tag, tagging_file


@pytest.fixture
def setup(tmp_path):
    d = Database(tmp_path / "t.db")
    s = _settings(tmp_path)
    src = tmp_path / "collection"
    yield d, s, src
    d.close()


def _scan(d, s, src, **kw):
    kw.setdefault("use_fingerprint", False)
    return importer.scan(d, s, src, **kw)


def _rows(d, s):
    return {Path(r["path"]).name: r for r in importer.preview(d, s)["rows"]}


# --------------------------------------------------------------------------- B1 throttle


def _iso(delta_s: float) -> str:
    return (datetime.now(UTC) + timedelta(seconds=delta_s)).isoformat()


def test_merge_restored_state_takes_the_stricter_value():
    now = datetime.now(UTC).timestamp()
    today = datetime.now().astimezone().date().isoformat()
    live = {
        "backoff_until": _iso(3600),
        "backoff_level": "2",
        "backoff_reason": "HTTP 429",
        "search_times": json.dumps([now - 60, now - 30]),
        "downloads_day": today,
        "downloads_today": "7",
        "downloads_run": "1",
        "last_request": _iso(-5),
        "soundcloud.downloads_day": "2026-01-01",
        "soundcloud.downloads_today": "40",
        "po_token_cache": "unrelated",  # not a throttle key: untouched
    }
    restored = {
        "backoff_level": "1",
        "search_times": json.dumps([now - 90, now - 30]),
        "detail_times": json.dumps([now - 10]),
        "downloads_day": today,
        "downloads_today": "3",
        "downloads_run": "4",
        "last_request": _iso(-500),
        "soundcloud.backoff_until": _iso(7200),
        "soundcloud.backoff_reason": "bot check",
        "soundcloud.downloads_day": today,
        "soundcloud.downloads_today": "2",
    }
    out = throttle.merge_restored_state(live, restored)
    assert out["backoff_until"] == live["backoff_until"]  # never lifted
    assert out["backoff_reason"] == "HTTP 429" and out["backoff_level"] == "2"
    assert json.loads(out["search_times"]) == sorted({now - 90, now - 60, now - 30})
    assert json.loads(out["detail_times"]) == [now - 10]
    assert out["downloads_today"] == "7" and out["downloads_run"] == "4"
    assert out["last_request"] == live["last_request"]
    # SoundCloud: the backup's later backoff wins, the newer day counts
    assert out["soundcloud.backoff_until"] == restored["soundcloud.backoff_until"]
    assert out["soundcloud.backoff_reason"] == "bot check"
    assert out["soundcloud.downloads_day"] == today
    assert out["soundcloud.downloads_today"] == "2"
    assert "po_token_cache" not in out
    assert throttle.throttle_key_parts("soundcloud.backoff_until") == (
        "soundcloud.",
        "backoff_until",
    )
    assert throttle.throttle_key_parts("youtube.backoff_until") is None
    assert throttle.throttle_key_parts("backoff_untilX") is None


def test_restore_never_lifts_an_active_backoff_or_resets_counters(tmp_path):
    files = _home_files(tmp_path)
    d = Database(tmp_path / "home" / "hcloader.db")
    try:
        _lib(d, tmp_path / "x.mp3", YT, "Before")
        d.set_state("downloads_today", "1")
        d.set_state("downloads_day", datetime.now().astimezone().date().isoformat())
        d.set_state("ui_flag", "old")
        bk = backup.create(tmp_path / "bk", db_path=Path(d.path), app_version="t", **files)
        # after the backup: a 429 backoff, more downloads and searches
        until = _iso(3 * 3600)
        d.set_state("backoff_until", until)
        d.set_state("backoff_level", "3")
        d.set_state("backoff_reason", "HTTP Error 429")
        d.set_state("downloads_today", "9")
        stamps = [datetime.now(UTC).timestamp() - 5]
        d.set_state("search_times", json.dumps(stamps))
        d.set_state("hearthis.backoff_until", until)
        d.set_state("ui_flag", "new")
        res = backup.restore(
            Path(bk["path"]), db=d, safety_dir=tmp_path / "bk", app_version="t", **files
        )
        assert res["ok"], res
        assert d.get_state("ui_flag") == "old"  # the rest of the state is the backup's
        assert d.get_state("backoff_until") == until
        assert d.get_state("backoff_level") == "3"
        assert d.get_state("downloads_today") == "9"
        assert json.loads(d.get_state("search_times")) == stamps
        assert d.get_state("hearthis.backoff_until") == until
        t = throttle.Throttle(d, lambda: config.defaults())
        assert t.backoff_until() is not None
    finally:
        d.close()


# --------------------------------------------------------------------------- M3 sidecar names


@pytest.mark.parametrize(
    "member",
    [
        "meta/C:x.json",
        "meta/x.json:ads.json",
        "meta/..\\x.json",
        "meta/a\\b.json",
        "meta/../x.json",
        "meta/sub/x.json",
        "meta/.json",
        "meta/.hidden.json",
        "meta/a..b.json",
        "meta/x .json",
        "meta/ x.json",
        "meta/CON.json",
        "meta/nul.1.json",
        "meta/LPT1.json",
        "meta/\\\\server\\share.json",
        "meta/C:\\Windows\\x.json",
        "meta/x.json.",
        "meta/" + "a" * 201 + ".json",
    ],
)
def test_sidecar_names_outside_the_allow_list_are_refused(member, tmp_path):
    assert backup.sidecar_name(member) is None
    with zipfile.ZipFile(tmp_path / "b.zip", "w") as zf:
        zf.writestr("manifest.json", json.dumps({"app": "HCLoader", "format": 1}))
        zf.writestr("hcloader.db", b"x")
        zf.writestr(member, b"{}")
    assert backup.inspect(tmp_path / "b.zip")["ok"] is False


@pytest.mark.parametrize(
    "name", ["dQw4w9WgXcQ.json", "sc-12345.json", "mc-dj_set-1.ab12cd34.json", "lc-0a1b.json"]
)
def test_our_sidecar_names_are_allowed(name, tmp_path):
    assert backup.sidecar_name(f"meta/{name}") == name
    meta = tmp_path / "meta"
    meta.mkdir()
    assert backup.sidecar_target(meta, name) == meta / name


def test_sidecar_target_stays_inside_the_meta_folder(tmp_path):
    meta = tmp_path / "meta"
    meta.mkdir()
    (tmp_path / "elsewhere").mkdir()
    link = meta / "evil.json"
    try:
        link.symlink_to(tmp_path / "elsewhere" / "x.json")
    except OSError:
        pytest.skip("no symlinks here")
    assert backup.sidecar_target(meta, "evil.json") is None
    assert backup.sidecar_target(meta, "C:x.json") is None


# --------------------------------------------------------------------------- M4 caps


def _zip_with(tmp_path: Path, members: dict[str, bytes], name="b.zip") -> Path:
    path = tmp_path / name
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("manifest.json", json.dumps({"app": "HCLoader", "format": 1}))
        zf.writestr("hcloader.db", b"x")
        for k, v in members.items():
            zf.writestr(k, v)
    return path


def test_zip_bomb_and_size_caps_are_refused_before_anything_changes(tmp_path, monkeypatch):
    files = _home_files(tmp_path)
    d = Database(tmp_path / "home" / "hcloader.db")
    try:
        bomb = _zip_with(tmp_path, {"meta/AAAAAAAAAAA.json": b"\0" * (8 * 1024 * 1024)})
        info = zipfile.ZipFile(bomb).getinfo("meta/AAAAAAAAAAA.json")
        assert info.file_size > backup.MAX_RATIO * info.compress_size  # really a bomb
        res = backup.inspect(bomb)
        assert res["ok"] is False and res["error"] == backup.tr("backup.too_big")
        res = backup.restore(bomb, db=d, safety_dir=tmp_path / "bk", app_version="t", **files)
        assert res["ok"] is False and not (tmp_path / "bk").exists()
        # total cap over many harmless members
        monkeypatch.setattr(backup, "MAX_TOTAL_BYTES", 3000)
        many = _zip_with(
            tmp_path, {f"meta/id{i}.json": bytes(range(256)) * 4 for i in range(5)}, "many.zip"
        )
        assert backup.inspect(many)["ok"] is False
        monkeypatch.setattr(backup, "MAX_TOTAL_BYTES", 10**9)
        # per-member cap
        monkeypatch.setattr(backup, "MAX_SIDECAR_BYTES", 100)
        assert backup.inspect(many)["ok"] is False
        # the same name twice (zip slip by case on Windows)
        twice = _zip_with(tmp_path, {"meta/a.json": b"{}", "meta/A.json": b"{}"}, "twice.zip")
        assert backup.inspect(twice)["ok"] is False
    finally:
        d.close()


def test_copy_member_stops_at_the_limit_even_if_the_header_lies(tmp_path):
    path = _zip_with(tmp_path, {"meta/x.json": b"y" * 5000})
    with zipfile.ZipFile(path) as zf, pytest.raises(backup.BackupError):
        backup._copy_member(zf, "meta/x.json", tmp_path / "out", 1000)  # noqa: SLF001


def test_restore_streams_sidecars_into_the_meta_folder(tmp_path):
    files = _home_files(tmp_path)
    d = Database(tmp_path / "home" / "hcloader.db")
    try:
        files["meta_dir"].mkdir(parents=True)
        (files["meta_dir"] / "AAAAAAAAAAA.json").write_text('{"id": "AAAAAAAAAAA"}')
        bk = backup.create(tmp_path / "bk", db_path=Path(d.path), app_version="t", **files)
        (files["meta_dir"] / "AAAAAAAAAAA.json").unlink()
        res = backup.restore(
            Path(bk["path"]), db=d, safety_dir=tmp_path / "bk", app_version="t", **files
        )
        assert res["ok"] and res["sidecars"] == 1
        assert json.loads((files["meta_dir"] / "AAAAAAAAAAA.json").read_text())["id"]
        assert not list(files["meta_dir"].glob("*.tmp"))
    finally:
        d.close()


# --------------------------------------------------------------------------- m1 atomic config


def test_failed_config_step_changes_nothing(tmp_path, monkeypatch):
    files = _home_files(tmp_path)
    d = Database(tmp_path / "home" / "hcloader.db")
    try:
        s = config.defaults()
        config.save(s, files["config_file"])
        _lib(d, tmp_path / "x.mp3", YT, "In backup")
        bk = backup.create(tmp_path / "bk", db_path=Path(d.path), app_version="t", **files)
        _lib(d, tmp_path / "y.mp3", YT2, "After")
        s.general.language = "de"
        config.save(s, files["config_file"])
        before = files["config_file"].read_bytes()

        def boom(*_a, **_k):
            raise OSError("disk full")

        monkeypatch.setattr(config, "save", boom)
        res = backup.restore(
            Path(bk["path"]), db=d, safety_dir=tmp_path / "bk", app_version="t", **files
        )
        assert res["ok"] is False and "disk full" in res["error"]
        assert files["config_file"].read_bytes() == before  # old file kept
        assert d.get_video(YT2) is not None  # database untouched
        assert not list(files["config_file"].parent.glob("config.yaml.restore*"))
        assert not list((tmp_path / "bk").glob("HCLoader-before-restore-*"))
    finally:
        d.close()


# --------------------------------------------------------------------------- M1 re-tag


def test_retag_of_foreign_files_needs_explicit_confirmation(setup, tmp_path):
    d, s, _src = setup
    music = tmp_path / "music"
    archive = tmp_path / "archive.txt"
    foreign = _tag(make_mp3(music / "Foreign.mp3"), title="Their title", artist="Them")
    _lib(d, foreign, YT, "Foreign")
    ours = make_mp3(music / "ours.mp3")
    # our id tag but no title: the one kind of tag problem that is a safe fix
    from app.core import tagging

    tagging.write_tags(ours, {"title": "", "artist": "a", "id": YT2, "platform": "youtube"})
    _lib(d, ours, YT2, "Ours")
    rep = librarycheck.check(d, s, archive=archive)
    tags = {e["id"]: e for e in rep["items"]["tags"]}
    assert tags[YT]["ours"] is False and tags[YT]["problem"] == "no_id"
    assert tags[YT]["moves"] is True
    assert tags[YT2]["ours"] is True
    safe = librarycheck.safe_actions(rep)
    assert [a["id"] for a in safe if a["action"] == "retag"] == [YT2]
    called = []

    def retag(vid):
        called.append(vid)
        return {"ok": True}

    res = librarycheck.repair(
        d, s, [{"kind": "tags", "action": "retag", "id": YT}], archive=archive, retag=retag
    )
    assert res["failed"] == 1 and called == []
    assert res["errors"][0]["error"] == librarycheck.tr("check.retag_needs_confirm")
    res = librarycheck.repair(
        d,
        s,
        [{"kind": "tags", "action": "retag", "id": YT, "confirmed": True}],
        archive=archive,
        retag=retag,
    )
    assert res["done"] == 1 and called == [YT]
    assert foreign.is_file()


def test_tagged_own_file_needs_no_confirmation(setup, tmp_path):
    d, s, _src = setup
    own = tagging_file(tmp_path / "music" / "own.mp3", YT)
    _lib(d, own, YT, "Own")
    assert librarycheck.has_our_id(own, YT)
    res = librarycheck.repair(
        d,
        s,
        [{"kind": "tags", "action": "retag", "id": YT}],
        archive=tmp_path / "a.txt",
        retag=lambda v: {"ok": True},
    )
    assert res["done"] == 1


# --------------------------------------------------------------------------- M2 weak ids


def test_bare_bracket_name_is_only_a_weak_hint(setup, tmp_path):
    d, s, src = setup
    weak = make_mp3(src / "Qlimax 2019 [Hardstyle12].mp3")
    make_mp3(src / f"Set [yt-{YT}].mp3")
    _tag(make_mp3(src / f"Linked [{YT2}].mp3"), comment=f"https://youtu.be/{YT2}")
    _scan(d, s, src)
    rows = _rows(d, s)
    w = rows["Qlimax 2019 [Hardstyle12].mp3"]
    assert w["id"] == "Hardstyle12" and w["via"] == importer.WEAK_VIA
    assert w["category"] == "new" and w["reason"] == "weak_id"
    assert w["confidence"] == "medium" and w["include"] is False and w["can_include"] is True
    assert w["weak_id"] is True
    strong = rows[f"Set [yt-{YT}].mp3"]
    assert strong["include"] and strong["confidence"] == "strong" and not strong["weak_id"]
    # the link in the comment tag confirms a bare id
    linked = rows[f"Linked [{YT2}].mp3"]
    assert linked["via"] == "url" and linked["include"] and not linked["weak_id"]
    # ticked anyway: added, but no archive line and no watch link
    archive = tmp_path / "archive.txt"
    res = importer.commit(d, s, [str(weak)], archive=archive)
    assert res["added"] == 1 and res["weak"] == ["Hardstyle12"] and res["archived"] == 0
    assert not archive.exists() or "Hardstyle12" not in archive.read_text()
    assert d.get_video("Hardstyle12")["url"] is None


def test_fingerprint_confirms_a_bare_bracket_id(setup, tmp_path):
    d, s, src = setup
    dec = fake_decoder(
        {f"first [{YT}].mp3": {"seed": 5}, f"second [{YT}].mp3": {"seed": 5, "shift": 0.5}}
    )
    reader = lambda p: {**importer.read_file(p), "duration": 600.0}  # noqa: E731
    first = make_mp3(src / "a" / f"first [{YT}].mp3")
    _scan(d, s, src / "a", use_fingerprint=True, decoder=dec, reader=reader)
    importer.commit(d, s, [str(first)], archive=tmp_path / "a.txt")
    first.unlink()  # the library file is gone
    make_mp3(src / "b" / f"second [{YT}].mp3")
    _scan(d, s, src / "b", use_fingerprint=True, decoder=dec, reader=reader)
    row = _rows(d, s)[f"second [{YT}].mp3"]
    assert row["reason"] == "file_missing" and row["confidence"] == "strong"
    assert row["include"] is True and row["via"] == "fingerprint" and not row["weak_id"]


def test_name_ids_strength():
    assert importer.name_ids(f"x [{YT}].mp3") == [(YT, False)]
    assert importer.name_ids(f"x [yt-{YT}] [sc-1].mp3") == [("sc:1", True), (YT, True)]
    assert importer.ids_from_name(f"x [{YT}].mp3") == [YT]


# --------------------------------------------------------------------------- m3 DB first


def test_failed_move_rolls_the_new_row_back(setup, tmp_path):
    d, s, src = setup
    f = make_mp3(src / f"Set [yt-{YT}].mp3")
    _scan(d, s, src)

    def mover(a, b):
        raise OSError("target drive gone")

    res = importer.commit(d, s, [str(f)], archive=tmp_path / "a.txt", move=True, mover=mover)
    assert res["failed"] == 1 and res["added"] == 0 and res["moved"] == 0
    assert d.get_video(YT) is None and f.is_file()
    assert not (tmp_path / "a.txt").exists()


def test_failed_move_restores_an_existing_row(setup, tmp_path):
    d, s, src = setup
    _lib(d, tmp_path / "music" / "gone.mp3", YT, "Gone set")
    before = d.get_video(YT)
    f = make_mp3(src / f"relink [yt-{YT}].mp3")
    _scan(d, s, src)
    seen = []

    def mover(a, b):
        seen.append(d.get_video(YT)["file_path"])  # DB already points to the target
        raise OSError("nope")

    res = importer.commit(d, s, [str(f)], archive=tmp_path / "a.txt", move=True, mover=mover)
    assert res["failed"] == 1 and seen and seen[0].startswith(str(tmp_path / "music"))
    assert d.get_video(YT) == before and f.is_file()


def test_downloading_row_fails_before_any_move(setup, tmp_path):
    d, s, src = setup
    d.upsert_video({"id": YT, "title": "x"})
    f = make_mp3(src / f"Set [yt-{YT}].mp3")
    _scan(d, s, src)
    d.set_status(YT, "downloading")
    moved = []
    res = importer.commit(
        d, s, [str(f)], archive=tmp_path / "a.txt", move=True, mover=lambda a, b: moved.append(a)
    )
    # the preview itself refuses a downloading row; force it through the helper as well
    assert res["added"] == 0 and moved == []
    with pytest.raises(importer.ImportFailed):
        importer._commit_one(  # noqa: SLF001
            d,
            s,
            {"id": YT, "action": "add"},
            {},
            {"title": "x", "genre": "x"},
            f,
            False,
            False,
            s.target_dir_path(),
            True,
            lambda a, b: moved.append(a),
        )
    assert moved == [] and f.is_file()


# --------------------------------------------------------------------------- m4 stale rows


def test_new_file_list_scan_drops_rows_of_the_previous_one(setup, tmp_path):
    d, s, src = setup
    a = make_mp3(src / f"a [yt-{YT}].mp3")
    b = make_mp3(src / f"b [yt-{YT2}].mp3")
    importer.scan(d, s, src, files=[str(a)], use_fingerprint=False)
    assert set(_rows(d, s)) == {a.name}
    importer.scan(d, s, src, files=[str(b)], use_fingerprint=False)
    assert set(_rows(d, s)) == {b.name}
    # the same list again resumes (nothing read twice)
    res = importer.scan(d, s, src, files=[str(b)], use_fingerprint=False)
    assert res["skipped"] == 1 and set(_rows(d, s)) == {b.name}


def test_folder_rescan_drops_files_that_are_gone(setup):
    d, s, src = setup
    a = make_mp3(src / f"a [yt-{YT}].mp3")
    make_mp3(src / f"b [yt-{YT2}].mp3")
    _scan(d, s, src)
    a.unlink()
    _scan(d, s, src)
    assert set(_rows(d, s)) == {f"b [yt-{YT2}].mp3"}


# --------------------------------------------------------------------------- m2 one claim


def _api(tmp_path):
    from app.api import Api
    from app.worker import EventBus
    from tests.test_api import FakeWindow, NullClient

    window = FakeWindow()
    bus = EventBus()
    a = Api(bus=bus, client_factory=NullClient, configure_logging=False, opener=lambda p: None)
    bus.attach(window, ready=True)
    s = a.get_settings()["values"]
    s["storage"]["target_dir"] = str(tmp_path / "music")
    s["maintenance"]["import_fingerprint"] = False
    assert a.save_settings(s)["ok"]
    return a


def test_import_check_repair_and_restore_exclude_each_other(tmp_path, monkeypatch):
    a = _api(tmp_path)
    gate = threading.Event()
    entered = threading.Event()
    real_check = librarycheck.check

    def slow_check(*args, **kw):
        entered.set()
        gate.wait(10)
        return real_check(*args, **kw)

    monkeypatch.setattr(librarycheck, "check", slow_check)
    try:
        src = tmp_path / "collection"
        make_mp3(src / f"x [yt-{YT}].mp3")
        bk = a.create_backup()
        assert bk["ok"]
        assert a.start_library_check()["ok"]
        assert entered.wait(5)
        busy_check = a.start_library_check()
        assert busy_check["ok"] is False
        assert a.start_import({"folder": str(src)})["ok"] is False
        assert a.commit_import({"include": ["x"]})["ok"] is False
        assert a.discard_import()["ok"] is False
        assert a.repair_library({"actions": [{"action": "archive_add", "id": YT}]})["ok"] is False
        res = a.restore_backup(bk["path"])
        assert res["ok"] is False and res["error"] == busy_check["error"]
        assert a._queue.paused is False  # noqa: SLF001 - a refused restore pauses nothing
        gate.set()
        deadline = time.time() + 10
        while a._care_job is not None and time.time() < deadline:  # noqa: SLF001
            time.sleep(0.02)
        assert a._care_job is None  # noqa: SLF001
        assert a.start_import({"folder": str(src)})["ok"]
        deadline = time.time() + 10
        while a._care_job is not None and time.time() < deadline:  # noqa: SLF001
            time.sleep(0.02)
        res = a.restore_backup(bk["path"])
        assert res["ok"], res
        assert a._care_job is None and a._queue.paused is False  # noqa: SLF001
    finally:
        gate.set()
        a.shutdown()


def test_restore_refused_while_a_download_runs_leaves_the_queue_as_it_was(tmp_path, monkeypatch):
    a = _api(tmp_path)
    try:
        bk = a.create_backup()
        snap = a._queue.snapshot  # noqa: SLF001
        monkeypatch.setattr(
            a._queue,  # noqa: SLF001
            "snapshot",
            lambda: {**snap(), "items": [{"state": "active"}]},
        )
        res = a.restore_backup(bk["path"])
        assert res["ok"] is False and res["error"] == tr("backup.busy_queue")
        assert a._queue.paused is False and a._care_job is None  # noqa: SLF001
    finally:
        a.shutdown()


# --------------------------------------------------------------------------- diagnostics


@pytest.mark.parametrize(
    ("text", "secret"),
    [
        ("GET http://plex:32400/library?X-Plex-Token=abcDEF123&type=1 failed", "abcDEF123"),
        ("headers={'Cookie': 'SID=abc; HSID=def', 'Authorization': 'Bearer eyJh.x'}", "eyJh"),
        ("Cookie: VISITOR_INFO1_LIVE=xyz123; YSC=qq", "xyz123"),
        ("token=tok-123 rest", "tok-123"),
        ("TOKEN: tok-456", "tok-456"),
        ("API_KEY = s3cr3t-key, next", "s3cr3t-key"),
        ('{"password": "hunter2"}', "hunter2"),
        ("jellyfin?api_key=0123456789abcdef&x=1", "0123456789abcdef"),
        ("X-Emby-Token: zzz-999", "zzz-999"),
        ("authorization: Basic dXNlcjpwYXNz", "dXNlcjpwYXNz"),
        ("using Bearer abcdefghijkl now", "abcdefghijkl"),
        ("cookie=VALUE42;", "VALUE42"),
        ("PassWord=Geheim99", "Geheim99"),
    ],
)
def test_free_text_secrets_are_redacted(text, secret):
    assert secret not in redact_secrets(text)


def test_harmless_text_stays_readable():
    for text in ("po_token_mode=auto", "cookies_from_browser=edge", "token bucket refilled"):
        assert redact_secrets(text) == text


def test_diagnostics_bundle_redacts_free_text_secrets(tmp_path, db):
    logs = tmp_path / "logs"
    logs.mkdir()
    (logs / "hcloader.log").write_text(
        "2026-12-09 10:00:00,001 ERROR   app.media: Plex scan failed: "
        "http://nas:32400/library/sections?X-Plex-Token=PLEXSECRET1\n"
        "2026-12-09 10:00:01,001 WARNING app.yt: request headers {'Cookie': 'SAPISID=COOKIE2'}\n"
        "2026-12-09 10:00:02,001 ERROR   app.x: Authorization: Bearer BEARER3abc\n"
        "2026-12-09 10:00:03,001 INFO    app.x: api_key=KEY4; password=PW5\n"
    )
    path = diagnostics.build(
        tmp_path / "out",
        settings=config.defaults().to_dict(),
        logs_dir=logs,
        versions={"app": "0.13.0"},
        db=db,
        home=str(tmp_path / "nohome"),
    )
    with zipfile.ZipFile(path) as zf:
        everything = "\n".join(zf.read(n).decode() for n in zf.namelist())
    for secret in ("PLEXSECRET1", "COOKIE2", "BEARER3abc", "KEY4", "PW5"):
        assert secret not in everything
    assert "Plex scan failed" in everything


# --------------------------------------------------------------------------- performance


def test_ten_thousand_files_scan_preview_and_check_stay_fast(setup, tmp_path):
    """Synthetic 10k-file collection (tiny files, fake tag reader, no ffmpeg) against a 5k-item
    library: scan, preview and the library check finish well within the budget."""
    d, s, src = setup
    src.mkdir(parents=True)
    n = 10_000
    paths = []
    for i in range(n):
        sub = src / f"d{i % 50:02d}"
        sub.mkdir(exist_ok=True)
        if i % 4 == 0:
            name = f"set {i} [yt-{i:011d}].mp3"
        elif i % 4 == 1:
            name = f"rip {i} [{i:011d}].mp3"
        else:
            name = f"mix {i}.mp3"
        p = sub / name
        p.write_bytes(b"x")
        paths.append(p)
    with d.transaction():
        for i in range(0, n, 2):
            vid = f"{i:011d}"
            d.execute(
                "INSERT INTO videos(id, title, channel_name, duration, status, file_path, "
                "platform) VALUES (?,?,?,?,?,?,?)",
                (
                    vid,
                    f"mix {i} title",
                    f"DJ {i % 97}",
                    3000 + i,
                    "done",
                    str(tmp_path / "music" / f"{vid}.mp3"),
                    "youtube",
                ),
            )

    def reader(p):
        i = int(Path(p).stem.split()[1])
        return {
            "readable": True,
            "has_tags": True,
            "title": f"mix {i} title",
            "artist": f"DJ {i % 97}",
            "duration": 3000 + i,
            "tag_ids": {},
            "urls": [],
        }

    t0 = time.perf_counter()
    res = importer.scan(d, s, src, use_fingerprint=False, reader=reader)
    t_scan = time.perf_counter() - t0
    assert res["ok"] and res["total"] == n
    t0 = time.perf_counter()
    pv = importer.preview(d, s)
    t_preview = time.perf_counter() - t0
    assert pv["total"] == n and sum(pv["counts"].values()) == n
    weak = [r for r in pv["rows"] if r["weak_id"]]
    assert weak and not any(r["include"] for r in weak)
    t0 = time.perf_counter()
    rep = librarycheck.check(d, s, archive=tmp_path / "a.txt", check_tags=False)
    t_check = time.perf_counter() - t0
    assert rep["counts"]["missing"] == n // 2
    # catches quadratic behaviour, not slow disks: ~2 s on Linux, but the portable build's
    # embedded Python on windows-latest took 81 s for the scan (virus scanner on 10k new files)
    assert t_scan < 240 and t_preview < 60 and t_check < 30, (t_scan, t_preview, t_check)
    assert platforms.is_valid_db_id(pv["rows"][0]["id"] or YT)


# --------------------------------------------------------------------------- re-review r1-r3


def _weak_import(d, s, src, tmp_path):
    music = tmp_path / "music"
    f = make_mp3(music / "Qlimax 2019 [Hardstyle12].mp3")
    importer.scan(d, s, music, use_fingerprint=False)
    res = importer.commit(d, s, [str(f)], archive=tmp_path / "archive.txt")
    assert res["added"] == 1 and res["weak"] == ["Hardstyle12"]
    assert d.get_video("Hardstyle12")["id_weak"] == 1
    return f


def test_fix_all_safe_writes_no_archive_line_for_a_weak_id(setup, tmp_path):
    d, s, src = setup
    _weak_import(d, s, src, tmp_path)
    archive = tmp_path / "archive.txt"
    rep = librarycheck.check(d, s, archive=archive)
    assert rep["counts"]["archive_missing"] == 0
    assert all(not e["ours"] for e in rep["items"]["tags"])
    assert not [a for a in librarycheck.safe_actions(rep) if a["id"] == "Hardstyle12"]
    res = librarycheck.repair(
        d,
        s,
        [{"kind": "archive_missing", "action": "archive_add", "id": "Hardstyle12"}],
        archive=archive,
    )
    assert res["failed"] == 1 and res["errors"][0]["error"] == tr("check.weak_id")
    assert not archive.exists() or "Hardstyle12" not in archive.read_text()


def test_retag_of_a_weak_row_writes_no_id_tag_and_stays_weak(setup, tmp_path):
    from app.core import library

    d, s, src = setup
    _weak_import(d, s, src, tmp_path)
    res = library.retag(d, s, "Hardstyle12")
    assert res["ok"], res
    path = Path(d.get_video("Hardstyle12")["file_path"])
    info = importer.read_file(path)
    assert not info.get("tag_ids") and not info.get("urls")
    assert info.get("title")  # the tags themselves were written
    # a later import still sees only the guess from the name
    assert importer.identify(path, info)[1] == importer.WEAK_VIA


def test_confirmed_import_clears_the_weak_flag(setup, tmp_path):
    d, s, src = setup
    f = _weak_import(d, s, src, tmp_path)
    f.unlink()
    g = _tag(
        make_mp3(src / "Qlimax 2019 [Hardstyle12].mp3"), comment="https://youtu.be/Hardstyle12"
    )
    _scan(d, s, src)
    row = _rows(d, s)[g.name]
    assert row["via"] == "url" and row["reason"] == "file_missing" and row["include"]
    importer.commit(d, s, [str(g)], archive=tmp_path / "archive.txt")
    assert d.get_video("Hardstyle12")["id_weak"] == 0


def test_restore_waits_for_watchlist_and_passes(tmp_path, monkeypatch):
    a = _api(tmp_path)
    gate = threading.Event()
    try:
        bk = a.create_backup()
        a._wl_worker.submit("watchlist:all", lambda: gate.wait(10))  # noqa: SLF001
        res = a.restore_backup(bk["path"])
        assert res["ok"] is False and res["error"] == tr("backup.busy_watchlist")
        gate.set()
        deadline = time.time() + 5
        while a._wl_worker.other_job("") and time.time() < deadline:  # noqa: SLF001
            time.sleep(0.02)
        monkeypatch.setattr(a._fp, "idle", lambda: False)  # noqa: SLF001
        res = a.restore_backup(bk["path"])
        assert res["ok"] is False and res["error"] == tr("backup.busy_passes")
        assert a._care_job is None and a._queue.paused is False  # noqa: SLF001
        monkeypatch.undo()
        # while a restore runs, no watchlist check or pass starts
        a._care_job = "restore"  # noqa: SLF001
        assert a._watchlist_refusal() == tr("backup.restore_busy")  # noqa: SLF001
        monkeypatch.setattr("app.api.binaries.ffmpeg_path", lambda: tmp_path)
        assert a.analyse_library()["error"] == tr("backup.restore_busy")
        a._care_job = None  # noqa: SLF001
        assert a.restore_backup(bk["path"])["ok"]
    finally:
        gate.set()
        a.shutdown()
