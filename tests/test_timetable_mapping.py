"""v0.12.0 «Guided column mapping» of the paste dialog (`timetable.analyze`): the 31 pastes of
the failed independent QA 2 of v0.10.2 (docs/qa/v0.10.2.md «Nachprüfung 2»: Telegram/WhatsApp/
Discord forwards, newsletters, PDF wraps, Spanish/Italian/Polish pages, time zones, TBA slots,
MC credits, emoji headings, «Label: 18:00 A, 19:00 B») as fixtures. Each paste comes with the
mapping a user picks in the dialog (global options, single-line roles, heading label edits;
None = the parser's guess is right). With it every paste must give exactly the expected rows
and nothing else; day/stage labels are compared case-insensitively (as written in the paste).

Further: mapping validation, table mode (column roles, header, delimiter), time options,
per-line choices and cell edits, equality with `parse` without a mapping, the remembered
mapping per series (collector + bridge)."""

from __future__ import annotations

import pytest

from app.core import collector, config, series
from app.core import festivals as fx
from app.core import timetable as tt
from tests.test_timetable_corpus import CORPUS, SET_TYPES, STAGES
from tests.test_timetable_corpus_qa import ALL as QA_CORPUS
from tests.test_timetable_corpus_social import SOCIAL

KEYS = ("artist", "stage", "day", "start", "end", "set_type")


def case(family, text, rows, junk=(), *, mapping=None):
    return pytest.param(text.strip("\n"), rows, junk, mapping, id=family)


QA2 = [
    # 01
    case(
        "Telegram forward",
        """
Forwarded from Hard Dance Alerts
🔥🔥 TIMETABLE DROPPED 🔥🔥
Friday
20:00 - 21:00 Sefa
21:00 - 22:00 Rebelion
22:00 - 23:30 Sub Zero Project
Join our channel @harddancealerts
""",
        [
            ("Sefa", None, "Friday", "20:00", "21:00"),
            ("Rebelion", None, "Friday", "21:00", "22:00"),
            ("Sub Zero Project", None, "Friday", "22:00", "23:30"),
        ],
        ("Forwarded", "Join"),
        mapping=None,
    ),
    # 02
    case(
        "WhatsApp forward",
        """
[12/06/2026, 18:42] Marco: ragazzi ecco gli orari
[12/06/2026, 18:42] Marco: Sabato
[12/06/2026, 18:43] Marco: 19:00 Dimitri K
[12/06/2026, 18:43] Marco: 20:00 Dither
""",
        [("Dimitri K", None, "Sabato", "19:00", None), ("Dither", None, "Sabato", "20:00", None)],
        ("ragazzi", "Marco"),
        mapping={"timed_only": True, "lines": {"1": "day"}},
    ),
    # 03
    case(
        "Discord announcement",
        """
@everyone **SUMMER OPEN AIR – RUNNING ORDER**
> **Main Stage**
> `14:00` Frequencerz
> `15:00` Rooler
> `16:00` Vertile
> **Bunker**
> `14:30` Gancher & Mc Torpedo
> `16:00` Mutilator
React with ✅ if you are coming!
""",
        [
            ("Frequencerz", "Main Stage", None, "14:00", None),
            ("Rooler", "Main Stage", None, "15:00", None),
            ("Vertile", "Main Stage", None, "16:00", None),
            ("Gancher", "Bunker", None, "14:30", None),
            ("Mutilator", "Bunker", None, "16:00", None),
        ],
        ("everyone", "React", "SUMMER OPEN"),
        mapping={"credits": "strip"},
    ),
    # 04
    case(
        "Newsletter email w/ footer",
        """
Subject: Your timetable is here!

Hi hardcore family,

the wait is over. Here is the line-up for Saturday:

BLACK STAGE
18:00 – 19:00 Angerfist
19:00 – 20:00 Miss K8
20:00 – 21:00 Sedução

See you on the dancefloor,
The Team

You are receiving this email because you subscribed. Unsubscribe | View in browser
© 2026 Gabber Events B.V.
""",
        [
            ("Angerfist", "BLACK STAGE", "Saturday", "18:00", "19:00"),
            ("Miss K8", "BLACK STAGE", "Saturday", "19:00", "20:00"),
            ("Sedução", "BLACK STAGE", "Saturday", "20:00", "21:00"),
        ],
        ("Hi hardcore", "wait is over", "Unsubscribe", "©", "See you", "Subject", "The Team"),
        mapping={
            "timed_only": True,
            "lines": {"4": "day"},
            "edits": {"4:0": {"label": "Saturday"}},
        },
    ),
    # 05
    case(
        "Google Sheets paste TSV header",
        "Stage\tStart\tEnd\tArtist\nRED\t13:00\t14:00\tToneshifterz\n"
        "RED\t14:00\t15:30\tD-Block & S-te-Fan\nBLUE\t13:30\t14:30\tCyber\n",
        [
            ("Toneshifterz", "RED", None, "13:00", "14:00"),
            ("D-Block & S-te-Fan", "RED", None, "14:00", "15:30"),
            ("Cyber", "BLUE", None, "13:30", "14:30"),
        ],
        mapping=None,
    ),
    # 06
    case(
        "PDF broken wraps",
        """
SATURDAY 18 JULY
MAINSTAGE
13:00 - 14:00 Dr. Peacock
14:00 - 15:00 Technoboy &
Tuneboy
15:00 - 16:00 Vini Vici
""",
        [
            ("Dr. Peacock", "MAINSTAGE", "Saturday 18 July", "13:00", "14:00"),
            ("Technoboy & Tuneboy", "MAINSTAGE", "Saturday 18 July", "14:00", "15:00"),
            ("Vini Vici", "MAINSTAGE", "Saturday 18 July", "15:00", "16:00"),
        ],
        mapping=None,
    ),
    # 07
    case(
        "Spanish page",
        """
Horarios – Sábado 5 de julio
Escenario Principal
17:00 - 18:00 Zatox
18:00 - 19:30 Brennan Heart
Entradas disponibles en nuestra web
Escenario Underground
17:30 - 18:30 Ophidian
""",
        [
            ("Zatox", "Escenario Principal", "Sábado 5 de julio", "17:00", "18:00"),
            ("Brennan Heart", "Escenario Principal", "Sábado 5 de julio", "18:00", "19:30"),
            ("Ophidian", "Escenario Underground", "Sábado 5 de julio", "17:30", "18:30"),
        ],
        ("Entradas",),
        mapping={"timed_only": True},
    ),
    # 08
    case(
        "Italian page",
        """
PROGRAMMA DOMENICA
Palco Hardstyle
15:00 – 16:00 Wasted Penguinz
16:00 – 17:00 Crypsis
Biglietti in vendita su ticketone.it
Palco Raw
15:30 – 16:30 Phuture Noize
""",
        [
            ("Wasted Penguinz", "Palco Hardstyle", "Domenica", "15:00", "16:00"),
            ("Crypsis", "Palco Hardstyle", "Domenica", "16:00", "17:00"),
            ("Phuture Noize", "Palco Raw", "Domenica", "15:30", "16:30"),
        ],
        ("Biglietti", "PROGRAMMA"),
        mapping={
            "timed_only": True,
            "lines": {"0": "day"},
            "edits": {"0:0": {"label": "Domenica"}},
        },
    ),
    # 09
    case(
        "Polish page",
        """
Harmonogram – sobota
Scena główna
20:00-21:00 Dope D.O.D.
21:00-22:00 Rebelion
Wstęp od 18 lat. Dokument obowiązkowy.
Scena Hardcore
20:30-21:30 Partyraiser
""",
        [
            ("Dope D.O.D.", "Scena główna", "sobota", "20:00", "21:00"),
            ("Rebelion", "Scena główna", "sobota", "21:00", "22:00"),
            ("Partyraiser", "Scena Hardcore", "sobota", "20:30", "21:30"),
        ],
        ("Wstęp", "Harmonogram"),
        mapping={"lines": {"0": "day"}, "edits": {"0:0": {"label": "sobota"}}},
    ),
    # 10
    case(
        "Multi-day date range",
        """
HARD BASS FESTIVAL 10-12 JULY 2026
Fri 10 Jul
Warehouse
22:00 Lil Texas
23:00 Hellsystem
Sat 11 Jul
Warehouse
22:00 Ruffneck
23:30 Tha Playah
""",
        [
            ("Lil Texas", "Warehouse", "Fri 10 Jul", "22:00", None),
            ("Hellsystem", "Warehouse", "Fri 10 Jul", "23:00", None),
            ("Ruffneck", "Warehouse", "Sat 11 Jul", "22:00", None),
            ("Tha Playah", "Warehouse", "Sat 11 Jul", "23:30", None),
        ],
        ("HARD BASS FESTIVAL",),
        mapping=None,
    ),
    # 11
    case(
        "Livestream time zones",
        """
LIVESTREAM SCHEDULE
20:00 CET / 14:00 EST – Psyko Punkz
21:00 CET / 15:00 EST – Villain
22:00 CET / 16:00 EST – Rejecta
Watch live on YouTube and Twitch
""",
        [
            ("Psyko Punkz", None, None, "20:00", None),
            ("Villain", None, None, "21:00", None),
            ("Rejecta", None, None, "22:00", None),
        ],
        ("Watch live", "LIVESTREAM"),
        mapping=None,
    ),
    # 12
    case(
        "Crossing midnight",
        """
Saturday
23:00 - 00:00 Radical Redemption
00:00 - 01:30 Dimitri K
01:30 - 03:00 Billx
""",
        [
            ("Radical Redemption", None, "Saturday", "23:00", "00:00"),
            ("Dimitri K", None, "Saturday", "00:00", "01:30"),
            ("Billx", None, "Saturday", "01:30", "03:00"),
        ],
        mapping=None,
    ),
    # 13
    case(
        "TBA slots",
        """
Main Stage
18:00 - 19:00 Wildstylez
19:00 - 20:00 TBA
20:00 - 21:30 Headhunterz
21:30 - 23:00 To be announced
""",
        [
            ("Wildstylez", "Main Stage", None, "18:00", "19:00"),
            ("Headhunterz", "Main Stage", None, "20:00", "21:30"),
        ],
        ("TBA", "announced"),
        mapping=None,
    ),
    # 14
    case(
        "MC credits",
        """
Hardstyle Arena
19:00 Headhunterz ft. MC Tha Watcher
20:00 Atmozfears feat. MC Stretch
21:00 Coone w/ MC Villain
""",
        [
            ("Headhunterz", "Hardstyle Arena", None, "19:00", None),
            ("Atmozfears", "Hardstyle Arena", None, "20:00", None),
            ("Coone", "Hardstyle Arena", None, "21:00", None),
        ],
        mapping={"credits": "strip"},
    ),
    # 15
    case(
        "Stage host line",
        """
Q-BASE hosted by Q-dance
12:00 - 13:00 Sickmode
13:00 - 14:00 Digital Punk
14:00 - 15:00 Act of Rage
""",
        [
            ("Sickmode", "Q-BASE", None, "12:00", "13:00"),
            ("Digital Punk", "Q-BASE", None, "13:00", "14:00"),
            ("Act of Rage", "Q-BASE", None, "14:00", "15:00"),
        ],
        ("hosted",),
        mapping={"lines": {"0": "stage"}, "edits": {"0:0": {"label": "Q-BASE"}}},
    ),
    # 16
    case(
        "Numbered list no times",
        """
Headliners 2026
1. Angerfist
2. Mad Dog
3. Partyraiser
4. Dr. Peacock
5. Rebelion
""",
        [
            ("Angerfist", None, None, None, None),
            ("Mad Dog", None, None, None, None),
            ("Partyraiser", None, None, None, None),
            ("Dr. Peacock", None, None, None, None),
            ("Rebelion", None, None, None, None),
        ],
        ("Headliners",),
        mapping=None,
    ),
    # 17
    case(
        "Emoji-only headings",
        """
🔴
15:00 Rooler
16:00 Sefa
🔵
15:30 Ran-D
16:30 Digital Punk
""",
        [
            ("Rooler", "🔴", None, "15:00", None),
            ("Sefa", "🔴", None, "16:00", None),
            ("Ran-D", "🔵", None, "15:30", None),
            ("Digital Punk", "🔵", None, "16:30", None),
        ],
        mapping={"lines": {"0": "stage", "3": "stage"}},
    ),
    # 18
    case(
        "Discord markdown table",
        """
| Time | Artist | Floor |
|------|--------|-------|
| 21:00 | Mark with a K | Floor 1 |
| 22:00 | Stormerz | Floor 1 |
| 21:30 | Sound Rush | Floor 2 |
""",
        [
            ("Mark with a K", "Floor 1", None, "21:00", None),
            ("Stormerz", "Floor 1", None, "22:00", None),
            ("Sound Rush", "Floor 2", None, "21:30", None),
        ],
        mapping=None,
    ),
    # 19
    case(
        "Newsletter early-bird junk",
        """
EARLY BIRD SOLD OUT! Last 200 tickets at €59.
Sunday schedule
13:00 Cyber
14:00 Rooler
Follow us on Instagram, TikTok and Spotify.
Terms & conditions apply. No refunds.
""",
        [("Cyber", None, "Sunday", "13:00", None), ("Rooler", None, "Sunday", "14:00", None)],
        ("EARLY", "Follow", "Terms", "tickets"),
        mapping={"lines": {"1": "day"}, "edits": {"1:0": {"label": "Sunday"}}},
    ),
    # 20
    case(
        "Day abbreviations arrows",
        """
FRI → 19:00 Warface
FRI → 20:00 Sub Sonik
SAT → 19:00 Frontliner
SAT → 20:00 Noisecontrollers
""",
        [
            ("Warface", None, "FRI", "19:00", None),
            ("Sub Sonik", None, "FRI", "20:00", None),
            ("Frontliner", None, "SAT", "19:00", None),
            ("Noisecontrollers", None, "SAT", "20:00", None),
        ],
        mapping=None,
    ),
    # 21
    case(
        "12-hour with am",
        """
Saturday – Warehouse
10:00pm Lenny Dee
11:30pm Delta 9
12:30am Tieum
""",
        [
            ("Lenny Dee", "Warehouse", "Saturday", "22:00", None),
            ("Delta 9", "Warehouse", "Saturday", "23:30", None),
            ("Tieum", "Warehouse", "Saturday", "00:30", None),
        ],
        mapping=None,
    ),
    # 22
    case(
        "Artist time end-of-line",
        """
THUNDERDOME STAGE
Angerfist 18:00-19:00
Panic 19:00-20:00
DJ Mad Dog 20:00-21:30
Gates open 16:00
""",
        [
            ("Angerfist", "THUNDERDOME STAGE", None, "18:00", "19:00"),
            ("Panic", "THUNDERDOME STAGE", None, "19:00", "20:00"),
            ("DJ Mad Dog", "THUNDERDOME STAGE", None, "20:00", "21:30"),
        ],
        ("Gates",),
        mapping={"lines": {"4": "ignore"}},
    ),
    # 23
    case(
        "German Doku style",
        """
Zeitplan Freitag, 04.07.
Halle 1
20:00 Uhr: Zany
21:00 Uhr: Spitnoise
Halle 2
20:30 Uhr: DJ Isaac
Garderobe und Bar bis 05:00 geöffnet.
""",
        [
            ("Zany", "Halle 1", "Freitag 04.07", "20:00", None),
            ("Spitnoise", "Halle 1", "Freitag 04.07", "21:00", None),
            ("DJ Isaac", "Halle 2", "Freitag 04.07", "20:30", None),
        ],
        ("Garderobe",),
        mapping={"lines": {"0": "day"}, "edits": {"0:0": {"label": "Freitag 04.07"}}},
    ),
    # 24
    case(
        "Comma separated one-line",
        "Saturday main stage: 12:00 Sefa, 13:00 Rooler, 14:00 Rebelion",
        [
            ("Sefa", "main stage", "Saturday", "12:00", None),
            ("Rooler", "main stage", "Saturday", "13:00", None),
            ("Rebelion", "main stage", "Saturday", "14:00", None),
        ],
        mapping=None,
    ),
    # 25
    case(
        "Dutch newsletter",
        """
Beste ravers,
Hier is de tijdlijn voor zaterdag.
Hoofdpodium
16:00 - 17:00 Rebelion
17:00 - 18:00 Frequencerz
Tickets zijn nog beperkt beschikbaar via onze website.
Tot zaterdag!
""",
        [
            ("Rebelion", "Hoofdpodium", "zaterdag", "16:00", "17:00"),
            ("Frequencerz", "Hoofdpodium", "zaterdag", "17:00", "18:00"),
        ],
        ("Beste", "Hier is", "Tickets", "Tot zaterdag"),
        mapping={
            "timed_only": True,
            "lines": {"1": "day"},
            "edits": {"1:0": {"label": "zaterdag"}},
        },
    ),
    # 26
    case(
        "Slack-style set labelled",
        """
Stage A (Hardstyle)
- Sefa (13:00-14:00)
- Wildstylez (14:00-15:30)
Stage B (Uptempo)
- Ncrypta (13:30-14:30)
""",
        [
            ("Sefa", "Stage A", None, "13:00", "14:00"),
            ("Wildstylez", "Stage A", None, "14:00", "15:30"),
            ("Ncrypta", "Stage B", None, "13:30", "14:30"),
        ],
        mapping={
            "lines": {"0": "stage", "3": "stage"},
            "edits": {"0:0": {"label": "Stage A"}, "3:0": {"label": "Stage B"}},
        },
    ),
    # 27
    case(
        "Instagram carousel text",
        """
SWIPE ➡️ for Sunday
SUNDAY 🔥
💥 15:00 Furyan
💥 16:00 Deadly Guns
💥 17:00 Drokz
📍 Rotterdam Ahoy
🎟 link in bio
""",
        [
            ("Furyan", None, "Sunday", "15:00", None),
            ("Deadly Guns", None, "Sunday", "16:00", None),
            ("Drokz", None, "Sunday", "17:00", None),
        ],
        ("Rotterdam", "link", "SWIPE"),
        mapping={"timed_only": True},
    ),
    # 28
    case(
        "Time-first with dash separator spaced",
        """
Main Stage
18.00 - 19.00 | Ran-D
19.00 - 20.00 | Brennan Heart
20.00 - 21.00 | Project One
""",
        [
            ("Ran-D", "Main Stage", None, "18:00", "19:00"),
            ("Brennan Heart", "Main Stage", None, "19:00", "20:00"),
            ("Project One", "Main Stage", None, "20:00", "21:00"),
        ],
        mapping=None,
    ),
    # 29 «A & B» stays one row on purpose: a duo («D-Block & S-te-Fan») looks the same; the
    # matcher searches both parts of a b2b row (collector.artist_parts)
    case(
        "Line-up only comma list",
        """
Line-up: Angerfist, Dr. Peacock, Sefa, Rooler, Partyraiser & Sub Zero Project
""",
        [
            ("Angerfist", None, None, None, None),
            ("Dr. Peacock", None, None, None, None),
            ("Sefa", None, None, None, None),
            ("Rooler", None, None, None, None),
            ("Partyraiser & Sub Zero Project", None, None, None, None),
        ],
        ("Line-up",),
        mapping=None,
    ),
    # 30
    case(
        "Info-heavy with prices",
        """
SATURDAY 25 OCTOBER
Doors 19:00 | Curfew 04:00
Tickets from €35 – presale ends Friday 12:00
RED ROOM
20:00 Hellsystem
21:00 Chain Reaction
BLACK ROOM
20:30 Evil Activities
No re-entry. Over 18s only.
""",
        [
            ("Hellsystem", "RED ROOM", "Saturday 25 October", "20:00", None),
            ("Chain Reaction", "RED ROOM", "Saturday 25 October", "21:00", None),
            ("Evil Activities", "BLACK ROOM", "Saturday 25 October", "20:30", None),
        ],
        ("Doors", "Tickets", "No re-entry", "Curfew"),
        mapping=None,
    ),
    # 31
    case(
        "Two days side by side blocks",
        """
DAY 1
Main: 18:00 Aversion, 19:00 Rejecta
DAY 2
Main: 18:00 Hard Driver, 19:00 Phuture Noize
""",
        [
            ("Aversion", "Main", "DAY 1", "18:00", None),
            ("Rejecta", "Main", "DAY 1", "19:00", None),
            ("Hard Driver", "Main", "DAY 2", "18:00", None),
            ("Phuture Noize", "Main", "DAY 2", "19:00", None),
        ],
        mapping={"stage": "prefix"},
    ),
]


def _rows(res):
    return [(r["artist"], r["stage"], r["day"], r["start"], r["end"]) for r in res["rows"]]


def _loose(rows):
    return [(a, fx.norm(st), fx.norm(d), s, e) for a, st, d, s, e in rows]


def test_qa2_corpus_size():
    assert len(QA2) == 31


@pytest.mark.parametrize(("text", "expected", "junk", "mapping"), QA2)
def test_qa2_with_mapping(text, expected, junk, mapping):
    res = tt.analyze(text, mapping)
    assert _loose(_rows(res)) == _loose(expected)
    for word in junk:
        assert not any(word.lower() in r["artist"].lower() for r in res["rows"]), word
    # every non-blank line is accounted for: a set, a heading, ignored, skipped or used info
    lines = [ln for ln in text.split("\n") if ln.strip()]
    assert len(res["lines"]) == len(lines)
    assert {v["kind"] for v in res["lines"]} <= {
        "set",
        "stage",
        "day",
        "ignore",
        "skip",
        "info",
        "header",
        "joined",
    }


@pytest.mark.parametrize(("text", "expected", "junk", "mapping"), QA2)
def test_qa2_with_catalog_and_mapping(text, expected, junk, mapping):
    res = tt.analyze(text, mapping, STAGES, SET_TYPES)
    assert [r[0] for r in _rows(res)] == [r[0] for r in expected]


def test_qa2_most_pastes_need_no_mapping():
    """The guess alone is right for the clear cases (the mapping is for the exotic rest)."""
    good = sum(_loose(_rows(tt.analyze(p.values[0]))) == _loose(p.values[1]) for p in QA2)
    assert good >= 14


ALL_CORPORA = [(t, s) for t, _r, s in CORPUS + QA_CORPUS + SOCIAL]


@pytest.mark.parametrize(("text", "skipped"), ALL_CORPORA)
def test_without_mapping_equals_parse(text, skipped):
    for cat in ((STAGES, SET_TYPES), ((), ())):
        p, a = tt.parse(text, *cat), tt.analyze(text, None, *cat)
        assert [tuple(r[k] for k in KEYS) for r in a["rows"]] == [
            tuple(r[k] for k in KEYS) for r in p["rows"]
        ]
        assert a["skipped"] == p["skipped"]
        assert a["csv"] == p["csv"]


# --------------------------------------------------------------------------- mapping model


def test_clean_mapping_defaults_and_garbage():
    assert tt.clean_mapping(None) == {**tt.MAPPING_DEFAULTS, "lines": {}, "edits": {}}
    m = tt.clean_mapping(
        {
            "mode": "nope",
            "delimiter": "x",
            "header": "yes",
            "columns": ["artist", "bogus", 3],
            "stage": "everywhere",
            "times": "range",
            "timed_only": "true",
            "tz": "-330",
            "join": False,
            "credits": "strip",
            "lines": {"3": "set", "x": "set", "4": "wat", 5: "ignore"},
            "edits": {"3:0": {"artist": "  A  ", "start": "9.30", "end": "zz", "evil": 1}, "q": {}},
        }
    )
    assert m["mode"] == "auto" and m["delimiter"] is None and m["header"] is None
    assert m["columns"] == ["artist", "ignore", "ignore"]
    assert m["stage"] == "auto" and m["times"] == "range" and m["timed_only"] is False
    assert m["tz"] == -330 and m["join"] is False and m["credits"] == "strip"
    assert m["lines"] == {"3": "set", "5": "ignore"}
    assert m["edits"] == {"3:0": {"artist": "A", "start": "09:30", "end": None}}
    assert tt.clean_mapping({"tz": 10**9})["tz"] == 14 * 60
    assert tt.clean_mapping({"tz": float("nan")})["tz"] == 0


def test_remembered_has_no_single_line_choices():
    kept = tt.remembered(
        {"stage": "none", "lines": {"1": "set"}, "edits": {"1:0": {"artist": "X"}}}
    )
    assert set(kept) == set(tt.MAPPING_DEFAULTS)
    assert kept["stage"] == "none"


def test_analyze_never_raises_on_odd_input():
    for text in ("", "\n\n", "|||", "a\tb", ";;;;", "x" * 5000, "\x00\ufeff"):
        for mapping in (
            None,
            {"mode": "table"},
            {"mode": "table", "delimiter": ";"},
            {"lines": {"0": "set"}},
        ):
            res = tt.analyze(text, mapping)
            assert isinstance(res["rows"], list)


# --------------------------------------------------------------------------- text options


def test_time_zone_offset_and_alternate_zones():
    text = "20:00 CET / 14:00 EST – Psyko Punkz\n23:30 CET – Villain"
    assert _rows(tt.analyze(text)) == [
        ("Psyko Punkz", None, None, "20:00", None),
        ("Villain", None, None, "23:30", None),
    ]
    res = tt.analyze(text, {"tz": 60})
    assert [r["start"] for r in res["rows"]] == ["21:00", "00:30"]  # crosses midnight
    assert [r["start"] for r in tt.analyze(text, {"tz": -90})["rows"]] == ["18:30", "22:00"]


def test_times_start_range_none():
    text = "RED\n18:00 Sefa\n19:00 - 20:30 Rooler\n20:30 Ran-D\nBLUE\n18:00 Cyber"
    rng = tt.analyze(text, {"times": "range"})
    assert [(r["start"], r["end"]) for r in rng["rows"]] == [
        ("18:00", "19:00"),
        ("19:00", "20:30"),
        ("20:30", None),  # last set of its stage: no end to borrow
        ("18:00", None),
    ]
    start = tt.analyze(text, {"times": "start"})
    assert all(r["end"] is None for r in start["rows"])
    none = tt.analyze(text, {"times": "none"})
    assert all(r["start"] is None and r["end"] is None for r in none["rows"])
    assert [r["artist"] for r in none["rows"]] == ["Sefa", "Rooler", "Ran-D", "Cyber"]


def test_timed_only_reports_untimed_lines():
    text = "18:00 Sefa\nThe Team"
    assert len(tt.analyze(text)["rows"]) == 2
    res = tt.analyze(text, {"timed_only": True})
    assert _rows(res) == [("Sefa", None, None, "18:00", None)]
    kinds = {v["text"]: v["kind"] for v in res["lines"]}
    assert kinds["The Team"] == "skip"
    # a line the user marks as a set stays, even without a time
    res = tt.analyze(text, {"timed_only": True, "lines": {"1": "set"}})
    assert [r["artist"] for r in res["rows"]] == ["Sefa", "The Team"]


def test_stage_modes():
    text = "RED\n18:00 Sefa\nMain: 19:00 Rooler, 20:00 Cyber"
    auto = tt.analyze(text)
    none = tt.analyze(text, {"stage": "none"})
    assert all(r["stage"] is None for r in none["rows"])
    prefix = tt.analyze(text, {"stage": "prefix"})
    assert _rows(prefix)[1:] == [
        ("Rooler", "Main", None, "19:00", None),
        ("Cyber", "Main", None, "20:00", None),
    ]
    assert _rows(auto) != _rows(prefix)
    heads = tt.analyze("RED: 18:00 A, 19:00 B", {"stage": "headings"})
    assert all(r["stage"] is None for r in heads["rows"])
    assert tt.analyze("RED: 18:00 A, 19:00 B")["rows"][0]["stage"] == "RED"


def test_join_wrapped_lines_toggle():
    text = "14:00 Technoboy &\nTuneboy\n15:00 Vini Vici"
    on = tt.analyze(text)
    assert [r["artist"] for r in on["rows"]] == ["Technoboy & Tuneboy", "Vini Vici"]
    assert [v["kind"] for v in on["lines"]] == ["set", "joined", "set"]
    assert on["lines"][1]["into"] == 0
    off = tt.analyze(text, {"join": False})
    assert "Technoboy &" in [r["artist"] for r in off["rows"]]
    # a greeting ending with a comma is no wrapped list
    greet = tt.analyze("Hi hardcore family,\nSee you there\n18:00 Sefa")
    assert all(v["kind"] != "joined" for v in greet["lines"])


def test_chat_and_noise_lines():
    text = (
        "Forwarded from Hard Dance Alerts\n"
        "[12/06/2026, 18:43] Marco: 19:00 Dimitri K\n"
        "12/06/2026, 18:44 - Marco: 20:00 Dither\n"
        "> `21:00` Mutilator"
    )
    res = tt.analyze(text)
    assert [r["artist"] for r in res["rows"]] == ["Dimitri K", "Dither", "Mutilator"]
    assert res["skipped"] == ["Forwarded from Hard Dance Alerts"]
    assert res["lines"][0]["kind"] == "skip"


def test_mc_credits():
    text = (
        "19:00 Headhunterz ft. MC Tha Watcher\n"
        "20:00 Gancher & Mc Torpedo\n"
        "21:00 Coone (w/ MC Villain)"
    )
    keep = tt.analyze(text)
    assert keep["rows"][0]["artist"] == "Headhunterz ft. MC Tha Watcher"
    strip = tt.analyze(text, {"credits": "strip"})
    assert [r["artist"] for r in strip["rows"]] == ["Headhunterz", "Gancher", "Coone"]
    # a real b2b stays
    assert tt.analyze("20:00 Sefa & Rooler", {"credits": "strip"})["rows"][0]["artist"] == (
        "Sefa & Rooler"
    )


def test_placeholders_are_reported():
    res = tt.analyze("18:00 Sefa\n19:00 TBA\n20:00 - 21:00 t.b.a.")
    assert [r["artist"] for r in res["rows"]] == ["Sefa"]
    assert [v["kind"] for v in res["lines"]] == ["set", "skip", "skip"]
    forced = tt.analyze("18:00 Sefa\n19:00 TBA", {"lines": {"1": "set"}})
    assert [r["artist"] for r in forced["rows"]] == ["Sefa", "TBA"]


# --------------------------------------------------------------------------- lines and edits


def test_line_roles_and_heading_labels():
    text = "Q-BASE hosted by Q-dance\n12:00 Sickmode\nGates open 16:00\n🔵\n13:00 Ran-D"
    res = tt.analyze(
        text,
        {
            "lines": {"0": "stage", "2": "ignore", "3": "stage"},
            "edits": {"0:0": {"label": "Q-BASE"}},
        },
    )
    assert _rows(res) == [
        ("Sickmode", "Q-BASE", None, "12:00", None),
        ("Ran-D", "🔵", None, "13:00", None),
    ]
    kinds = [(v["kind"], v["forced"], v["label"]) for v in res["lines"]]
    assert kinds[0] == ("stage", True, "Q-BASE")
    assert kinds[2] == ("ignore", True, None)
    assert kinds[3] == ("stage", True, "🔵")
    assert res["lines"][0]["text"] == "Q-BASE hosted by Q-dance"  # the paste stays visible


def test_auto_heading_lines_carry_their_label():
    res = tt.analyze("Saturday\nRED\n18:00 Sefa\nTickets via link in bio")
    assert [(v["kind"], v["label"]) for v in res["lines"]] == [
        ("day", "Saturday"),
        ("stage", "RED"),
        ("set", None),
        ("skip", None),
    ]


def test_cell_edits_by_line_and_part():
    text = "RED: 18:00 A, 19:00 B\n20:00 C"
    res = tt.analyze(
        text,
        {"edits": {"0:1": {"artist": "Bee", "start": "19.15", "stage": ""}, "1:0": {"day": "Sun"}}},
    )
    assert _rows(res) == [
        ("A", "RED", None, "18:00", None),
        ("Bee", None, None, "19:15", None),
        ("C", None, "Sun", "20:00", None),
    ]
    assert [(r["line"], r["part"]) for r in res["rows"]] == [(0, 0), (0, 1), (1, 0)]


def test_line_numbers_count_blank_lines():
    res = tt.analyze("\nRED\n\n18:00 Sefa\n")
    assert [v["n"] for v in res["lines"]] == [1, 3]
    assert res["rows"][0]["line"] == 3


def test_duplicates_are_flagged_not_imported():
    res = tt.analyze("18:00 Sefa\n18:00 Sefa")
    assert len(res["rows"]) == 1
    assert [r["dup"] for v in res["lines"] for r in v["rows"]] == [False, True]


def test_ignore_a_set_line():
    res = tt.analyze("18:00 Sefa\n19:00 Rooler", {"lines": {"0": "ignore"}})
    assert [r["artist"] for r in res["rows"]] == ["Rooler"]


# --------------------------------------------------------------------------- table mode


def test_table_guess_and_column_roles():
    text = "Sefa\tRED\t18:00\nRooler\tRED\t19:00\nCyber\tBLUE\t18:30"
    res = tt.analyze(text)
    assert res["mode"] == "text"  # tabs without header: the line parser reads it ...
    assert res["table"] is None and res["delimiters"] == ["\t"]
    tab = tt.analyze(text, {"mode": "table"})  # ... the user can read it as a table
    assert tab["mode"] == "table" and tab["csv"]
    assert tab["table"]["delimiter"] == "\t" and tab["table"]["width"] == 3
    assert [c["role"] for c in tab["table"]["columns"]] == ["artist", "stage", "start"]
    assert tab["table"]["columns"][0]["samples"] == ["Sefa", "Rooler", "Cyber"]
    assert _rows(tab)[0] == ("Sefa", "RED", None, "18:00", None)
    swapped = tt.analyze(text, {"mode": "table", "columns": ["stage", "artist", "start"]})
    assert _rows(swapped)[0] == ("RED", "Sefa", None, "18:00", None)
    ignored = tt.analyze(text, {"mode": "table", "columns": ["artist", "ignore", "ignore"]})
    assert _rows(ignored)[0] == ("Sefa", None, None, None, None)
    # a column list of another width is ignored (another paste of the series)
    other = tt.analyze(text, {"mode": "table", "columns": ["artist", "stage"]})
    assert [c["role"] for c in other["table"]["columns"]] == ["artist", "stage", "start"]


def test_table_header_and_delimiter():
    text = "Stage;Start;Artist\nRED;18:00;Sefa\nBLUE;19:00;Cyber"
    res = tt.analyze(text)
    assert res["mode"] == "table" and res["table"]["header"] is True
    assert res["lines"][0]["kind"] == "header"
    assert [c["head"] for c in res["table"]["columns"]] == ["Stage", "Start", "Artist"]
    no_head = tt.analyze(text, {"header": False, "columns": ["stage", "start", "artist"]})
    assert [r["artist"] for r in no_head["rows"]] == ["Artist", "Sefa", "Cyber"]
    as_text = tt.analyze(text, {"mode": "text"})
    assert as_text["mode"] == "text" and as_text["table"] is None
    csv = "Sefa,RED,18:00\nCyber,BLUE,19:00"
    forced = tt.analyze(csv, {"mode": "table", "delimiter": ",", "header": True})
    assert forced["table"]["header"] is True and len(forced["rows"]) == 1


def test_table_mode_line_roles_and_day_rows():
    text = (
        "| Time | Artist |\n|---|---|\nSaturday\n"
        "| 21:00 | Stormerz |\nFLOOR 2\n| 22:00 | Sound Rush |"
    )
    res = tt.analyze(text, {"lines": {"4": "stage"}})
    assert _rows(res) == [
        ("Stormerz", None, "Saturday", "21:00", None),
        ("Sound Rush", "FLOOR 2", "Saturday", "22:00", None),
    ]
    assert res["table"]["delimiter"] == "|"
    assert [v["kind"] for v in res["lines"]] == ["header", "info", "day", "set", "stage", "set"]


def test_table_offers_only_real_tables():
    assert tt.analyze("18:00 Sefa\n19:00 Rooler")["delimiters"] == []
    assert tt.analyze("18:00 Sefa\n19:00 Rooler", {"mode": "table"})["mode"] == "text"


# --------------------------------------------------------------------------- remembered per series


def _edition(db, settings):
    series.sync_builtin(db)
    s = db.query_one("SELECT id, key FROM series WHERE key='defqon1'")
    return collector.open_edition(db, {"series_id": s["id"], "year": 2026}), s["key"]


def test_mapping_is_remembered_per_series(db):
    settings = config.defaults()
    eid, key = _edition(db, settings)
    first = collector.analyze_text(db, settings, "18:00 Sefa", None, eid)
    assert first["remembered"] is False and first["mapping"]["stage"] == "auto"
    m = {"stage": "none", "tz": 60, "lines": {"0": "set"}, "edits": {"0:0": {"artist": "X"}}}
    res = collector.import_timetable(db, settings, eid, [{"artist": "Sefa"}], mapping=m)
    assert res["added"] == 1
    assert collector.load_mapping(db, key) == tt.remembered(m)
    again = collector.analyze_text(db, settings, "18:00 Sefa", None, eid)
    assert again["remembered"] is True
    assert again["mapping"]["stage"] == "none" and again["mapping"]["tz"] == 60
    assert again["rows"][0]["start"] == "19:00"
    assert again["rows"][0]["artist"] == "Sefa"  # edits are never remembered
    # an explicit mapping wins over the remembered one
    explicit = collector.analyze_text(db, settings, "18:00 Sefa", {}, eid)
    assert explicit["remembered"] is False and explicit["rows"][0]["start"] == "18:00"


def test_broken_remembered_mapping_is_ignored(db):
    settings = config.defaults()
    eid, key = _edition(db, settings)
    db.set_state(collector.MAPPING_STATE + key, "{not json")
    assert collector.analyze_text(db, settings, "18:00 Sefa", None, eid)["remembered"] is False


def test_clean_mapping_rejects_non_ascii_digits():
    """Review v0.12.0 m1: "²" is str.isdigit() but int() fails – must be dropped, not raise."""
    m = tt.clean_mapping(
        {
            "lines": {"²": "set", "٣": "ignore", "3": "ignore"},
            "edits": {"²:0": {"label": "x"}, "1:٠": {"label": "y"}},
        }
    )
    assert m["lines"] == {"3": "ignore"}
    assert m["edits"] == {}
    tt.analyze("A", {"lines": {"²": "set"}})  # no exception
