"""v0.16.0 «Recognise tracks in a mix» end to end through the bridge (app/api.py ->
app/worker.py RecognitionJob -> core/recognize.py, core/recogservice.py): index of own tracks,
background scan with `recognition` events, review (edit/accept/reject/add), accept writes CUE +
protected tracklist, the optional service for gaps with a fake transport, and the API key never
leaving the credential store (status, events, log). No ffmpeg, no network: decoders, snippet
cutter and HTTP transport are replaced. Waits for every background pass (analysis,
fingerprint, tempo, recognition) before asserting."""

from __future__ import annotations

import json
import logging
import threading
import time
from pathlib import Path

import numpy as np
import pytest
from test_api import env  # noqa: F401  (fixture)

from app.core import landmarks, recognize, recogservice
from tests.audio_fixtures import make_mp3
from tests.synth_audio import mix, resample, track

R = landmarks.RATE
KEY = "audd-test-key-7f3a9c"


@pytest.fixture(scope="module")
def tracks():
    return {i: track(i, 70) for i in (1, 5, 9)}


def settle(api, timeout=60.0):
    """All background passes idle (Windows CI: no tight budgets, explicit states)."""
    end = time.monotonic() + timeout
    while time.monotonic() < end:
        if (
            api._recog.idle()
            and api._analysis.idle()
            and api._fp.idle()
            and api._tempo.idle()
            and api._bus.flush(5)
        ):
            return
        time.sleep(0.02)
    raise AssertionError("background passes did not finish")


def wait_event(window, pred, timeout=60.0):
    end = time.monotonic() + timeout
    while time.monotonic() < end:
        hits = [e for e in window.events_of("recognition") if pred(e)]
        if hits:
            return hits[-1]
        time.sleep(0.02)
    raise AssertionError("no matching recognition event")


class Audio:
    def __init__(self, tmp_path):
        self.tmp = tmp_path
        self.by_path: dict[str, np.ndarray] = {}

    def add(self, api, vid, samples, *, title, channel):
        p = self.tmp / "lib" / f"{vid}.mp3"
        make_mp3(p)
        self.by_path[str(p)] = samples
        api._db.upsert_video(
            {
                "id": vid,
                "title": title,
                "channel_name": channel,
                "duration": round(len(samples) / R),
                "status": "done",
                "file_path": str(p),
            }
        )
        api._db.execute("UPDATE videos SET status='done', file_path=? WHERE id=?", (str(p), vid))

    def track_decoder(self, path, *, cancel=None):
        return self.by_path[str(path)].astype(np.float32)

    def stream(self, path, on_block, *, start=0.0, cancel=None):
        pcm = np.clip(self.by_path[str(path)] * 32767, -32768, 32767).astype(np.int16)
        pos = int(start * R)
        while pos < len(pcm):
            if cancel is not None and cancel.is_set():
                return False
            on_block(pcm[pos : pos + 4 * R])
            pos += 4 * R
        return True


@pytest.fixture
def setup(env, tmp_path, tracks, monkeypatch):  # noqa: F811
    monkeypatch.setattr("app.api.binaries.ffmpeg_path", lambda: tmp_path)
    recognize.clear_cache()
    api = env.make()
    vals = api.get_settings()["values"]
    vals["recognition"].update({"max_track_minutes": 3})
    assert api.save_settings(vals)["ok"]
    audio = Audio(tmp_path)
    api._recog.track_decoder = audio.track_decoder
    api._recog.decoder = audio.stream
    api._recog.quota = recogservice.Quota(api._db, lambda: 20, sleeper=lambda s, c=None: None)
    for i in (1, 5, 9):
        audio.add(api, f"trk{i}", tracks[i], title=f"Artist {i} - Track {i}", channel="Label")
    m, _spans = mix(
        [
            (tracks[1], 10, 60),
            (resample(tracks[5], 1.04), 5, 60),
            (track(77, 70), 0, 60),  # unknown: a gap for the service
            (tracks[9], 0, 60),
        ],
        noise=0.1,
    )
    audio.add(api, "mix1", m, title="DJ X @ Festival 2026", channel="DJ X")
    settle(api)
    return api, env.window, audio


def _names(view):
    return [(s["artist"], s["title"], s["source"]) for s in view["segments"]]


def test_scan_review_accept_flow(setup):
    api, win, _audio = setup
    st = api.get_recognition_status()
    assert st["ok"] and st["index"]["tracks"] == 0 and st["running"] is None

    res = api.recognise_mix("mix1", {})
    assert res["ok"] and res["started"] and res["estimate"]["offline_s"] > 0
    done = wait_event(win, lambda e: e.get("kind") == "mix" and e["phase"] in ("done", "error"))
    settle(api)
    assert done["phase"] == "done" and done["ok"] and not done.get("cancelled")
    steps = {e.get("step") for e in win.events_of("recognition") if e["phase"] == "progress"}
    assert {"index", "scan"} <= steps
    assert all("eta_s" in e for e in win.events_of("recognition") if e.get("step") == "scan")

    view = api.get_recognition("mix1")
    assert view["state"] == "done"
    names = _names(view)
    for i in (1, 5, 9):
        assert ("Artist " + str(i), "Track " + str(i), "own") in names
    assert api.get_recognition_status()["index"]["tracks"] == 3  # mix itself is not a track

    segs = view["segments"]
    a, b = segs[0], segs[1]
    r = api.update_recognition_segment("mix1", a["id"], {"title": "Track 1 (Edit)"})
    assert r["ok"] and r["segment"]["edited"]
    assert api.update_recognition_segment("mix1", b["id"], {"state": "rejected"})["ok"]
    assert not api.update_recognition_segment("mix1", 999999, {"state": "accepted"})["ok"]
    gap_start = int(max(s["end"] for s in segs if s["source"] == "own" and s["start"] < 140))
    add = api.add_recognition_segment(
        "mix1",
        {"start": gap_start + 5, "end": gap_start + 60, "artist": "Someone", "title": "Live ID"},
    )
    assert add["ok"] and add["segment"]["source"] == "manual"

    out = api.accept_recognition("mix1", {"accept_open": True})
    assert out["ok"] and out["count"] == len(segs) - 1 + 1
    assert out["cue"] is True
    settle(api)
    assert win.events_of("tracklist_changed")[-1] == {"id": "mix1"}
    tl = api.get_tracklist("mix1")
    assert tl["source"] == "recognised"
    titles = [t["title"] for t in tl["tracks"]]
    assert any(t["title"] == "Track 1" and t["version"] == "Edit" for t in tl["tracks"])
    assert b["title"] not in titles and "Live ID" in titles
    assert recognize.accepted_chapters(api._db, "mix1")

    # a new scan keeps the decisions; discarding hands the tracklist back to other sources
    api.recognise_mix("mix1", {"restart": True})
    wait_event(
        win,
        lambda e: (
            e.get("kind") == "mix"
            and e["phase"] == "done"
            and len(
                [
                    x
                    for x in win.events_of("recognition")
                    if x.get("kind") == "mix" and x["phase"] == "done"
                ]
            )
            >= 2
        ),
    )
    settle(api)
    again = api.get_recognition("mix1")
    rej = [s for s in again["segments"] if s["id"] == b["id"]]
    assert rej and rej[0]["state"] == "rejected"
    assert api.discard_recognition("mix1")["ok"]
    settle(api)
    assert api.get_recognition("mix1")["state"] == "none"
    assert api.get_tracklist("mix1")["source"] != "recognised"


def test_cancel_then_resume(setup):
    api, win, audio = setup
    slow = audio.stream

    def stream(path, on_block, *, start=0.0, cancel=None):
        def block(pcm):
            on_block(pcm)
            stream.blocks = getattr(stream, "blocks", 0) + 1
            if stream.blocks >= 25 and not getattr(stream, "cancelled", False):  # ~100 s
                stream.cancelled = True
                api.cancel_recognition("mix1")

        return slow(path, block, start=start, cancel=cancel)

    api._recog.decoder = stream
    api.recognise_mix("mix1", {})
    done = wait_event(win, lambda e: e.get("kind") == "mix" and e["phase"] == "done")
    settle(api)
    assert done.get("cancelled")
    view = api.get_recognition("mix1")
    assert view["state"] == "running" and 0 < view["scanned"] < view["duration"]
    api._recog.decoder = slow
    api.recognise_mix("mix1", {})
    wait_event(
        win, lambda e: e.get("kind") == "mix" and e["phase"] == "done" and not e.get("cancelled")
    )
    settle(api)
    assert api.get_recognition("mix1")["state"] == "done"


def test_service_for_gaps_and_the_key_never_leaks(setup, caplog):
    api, win, _audio = setup
    caplog.set_level(logging.DEBUG)
    # off by default: refused without network
    assert not api.recognise_mix("mix1", {"service": True})["ok"]
    vals = api.get_settings()["values"]
    vals["recognition"].update(
        {"service": "audd", "service_consent": True, "service_max_per_mix": 3}
    )
    assert api.save_settings(vals)["ok"]
    assert "config" not in json.dumps(vals) or KEY not in json.dumps(vals)
    no_key = api.recognise_mix("mix1", {"service": True})
    assert not no_key["ok"]

    assert not api.set_recognition_key("bad\nkey")["ok"]
    assert api.set_recognition_key(KEY)["ok"]
    st = api.get_recognition_status()
    assert st["service"]["has_key"] is True and KEY not in json.dumps(st)

    sent = []

    def transport(req, timeout):
        sent.append(req)
        if len(sent) == 1:
            body = {
                "status": "success",
                "result": {
                    "artist": "Svc Artist",
                    "title": "Svc Title",
                    "song_link": "https://lis.tn/x",
                },
            }
        else:
            body = {"status": "success", "result": None}
        return 200, json.dumps(body).encode()

    api._recog.transport = transport
    api._recog.snippet = lambda path, start, length, *, cancel=None: b"ID3fake-mp3"
    assert api.recognise_mix("mix1", {"service": True})["ok"]
    done = wait_event(win, lambda e: e.get("kind") == "mix" and e["phase"] in ("done", "error"))
    settle(api)
    assert done["phase"] == "done" and done["service"]["ok"]
    assert 1 <= len(sent) <= 3  # budget per mix, sequential
    assert all(
        KEY.encode() in r.body and KEY not in r.url and KEY not in json.dumps(dict(r.headers))
        for r in sent
    )
    view = api.get_recognition("mix1")
    svc = [s for s in view["segments"] if s["source"] == "service"]
    assert svc and svc[0]["artist"] == "Svc Artist" and view["service"]["requests"] == len(sent)
    st = api.get_recognition_status()["service"]
    assert st["requests_hour"] == len(sent) and st["backoff_until"] is None

    # 429: backoff, no retry, the run still finishes with the offline result
    def limited(req, timeout):
        sent.append(req)
        return 429, b"Too Many Requests api_token=" + KEY.encode()

    api._recog.transport = limited
    assert api.discard_recognition("mix1")["ok"]  # fresh gaps: earlier probes are forgotten
    settle(api)
    n = len(sent)
    vals["recognition"]["service_max_per_mix"] = 8
    assert api.save_settings(vals)["ok"]
    api.recognise_mix("mix1", {"service": True})
    wait_event(
        win,
        lambda e: (
            e.get("kind") == "mix"
            and e["phase"] == "done"
            and e.get("service", {}).get("ok") is False
        ),
    )
    settle(api)
    assert len(sent) == n + 1
    assert api.get_recognition_status()["service"]["backoff_until"]

    # the key is nowhere: events, log stream, log records
    everything = json.dumps(win.scripts) + caplog.text
    assert KEY not in everything
    assert api.forget_recognition_key()["ok"]
    assert api.get_recognition_status()["service"]["has_key"] is False


def test_discard_while_scanning_waits_for_the_job_and_sticks(setup):
    api, win, audio = setup
    slow = audio.stream
    gate = {"n": 0}

    # the UI discards from another thread while the job thread is scanning
    def stream_ui(path, on_block, *, start=0.0, cancel=None):
        def block(pcm):
            on_block(pcm)
            gate["n"] += 1
            if gate["n"] == 25:
                t = threading.Thread(
                    target=lambda: gate.update(res=api.discard_recognition("mix1"))
                )
                t.start()
                gate["t"] = t

        return slow(path, block, start=start, cancel=cancel)

    api._recog.decoder = stream_ui
    api.recognise_mix("mix1", {})
    end = time.monotonic() + 60
    while "t" not in gate and time.monotonic() < end:
        time.sleep(0.02)
    gate["t"].join(30)
    settle(api)
    assert gate["res"]["ok"]
    view = api.get_recognition("mix1")
    assert view["state"] == "none" and view["segments"] == []


def test_accept_over_existing_chapters_needs_confirm_and_cache_is_freed(setup):
    api, win, _audio = setup
    api.recognise_mix("mix1", {})
    wait_event(win, lambda e: e.get("kind") == "mix" and e["phase"] == "done")
    settle(api)
    assert recognize._CACHE["index"] is None  # freed once the queue is idle
    path = Path(api._db.get_video("mix1")["file_path"])
    path.with_suffix(".cue").write_text("REM mine\n", encoding="utf-8-sig")
    seg = api.get_recognition("mix1")["segments"][0]
    api.update_recognition_segment("mix1", seg["id"], {"state": "accepted"})
    res = api.accept_recognition("mix1", {})
    assert not res["ok"] and res["confirm"]["cue"] is True
    assert path.with_suffix(".cue").read_text(encoding="utf-8-sig") == "REM mine\n"
    assert api.accept_recognition("mix1", {"confirmed": True})["ok"]
    out = api.discard_recognition("mix1")
    assert out["ok"] and out["restored"]
    assert path.with_suffix(".cue").read_text(encoding="utf-8-sig") == "REM mine\n"
