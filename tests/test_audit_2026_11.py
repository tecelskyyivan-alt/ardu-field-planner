#!/usr/bin/env python3
"""Regressions from the repo audit of 2026-11-29 (route engine + local server).

Run: python tests/test_audit_2026_11.py
"""
import itertools
import math
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
from backend.api import Api  # noqa: E402
from backend.coverage import route_off_field_m  # noqa: E402

failed = 0


def check(name, cond):
    global failed
    print(("  OK  " if cond else " FAIL ") + name)
    failed += 0 if cond else 1


LAT0, LON0 = 50.0, 30.0


def ll(x, y):
    return {"lat": LAT0 + y / 111320.0, "lng": LON0 + x / (111320.0 * math.cos(math.radians(LAT0)))}


def ring(*xy):
    return [ll(x, y) for x, y in xy]


SQ = ring((0, 0), (400, 0), (400, 400), (0, 400))
CUTS = [ring((100, 120), (160, 120), (160, 200), (100, 200)),
        ring((240, 220), (300, 220), (300, 300), (240, 300))]

# 1. No leg cuts through a cut-out: declustering used to delete the detour corners.
worst = 0.0
for sp, ang in itertools.product([10, 20, 30, 40], [0, 30, 60, 90, 120, 150]):
    r = Api().build_route({"boundary": SQ, "exclusions": CUTS, "spacing": sp, "angle": ang})
    assert r["ok"], r
    worst = max(worst, r["off_field_m"])
check("legs stay out of cut-outs on 24 spacing/angle pairs (worst %.1f m)" % worst, worst <= 2.0)

# 2. A cut-out that splits the field is reported, not hidden.
r = Api().build_route({"boundary": ring((0, 0), (300, 0), (300, 300), (0, 300)), "spacing": 20,
                       "exclusions": [ring((-10, 140), (310, 140), (310, 160), (-10, 160))]})
check("route over a field-splitting cut-out is measured (%.0f m)" % r["off_field_m"], r["ok"] and r["off_field_m"] > 5)

# 3. A bow-tie contour is refused instead of silently losing half the field.
r = Api().build_route({"boundary": ring((0, 0), (300, 300), (300, 0), (0, 300)), "spacing": 20})
check("self-crossing contour refused", not r["ok"] and "перетинає сам себе" in r["error"])

# 4. Altitude must be a number >= 1 m.
for bad in (-50, 0, float("nan"), float("inf")):
    r = Api().build_route({"boundary": SQ, "spacing": 20, "alt": bad})
    check("alt %r refused" % bad, not r["ok"])

# 5. Home of a U-shaped field is inside it.
U = ring((0, 0), (300, 0), (300, 300), (200, 300), (200, 100), (100, 100), (100, 300), (0, 300))
r = Api().build_route({"boundary": U, "spacing": 20})
home = [(r["home"]["lat"], r["home"]["lng"])] * 2
check("home of a U-shaped field lies inside it",
      r["ok"] and route_off_field_m(home[:1] + [(home[0][0] + 1e-7, home[0][1])], [(p["lat"], p["lng"]) for p in U]) == 0.0)

# 6. serve.py hands out every module the browser engine fetches.
import re  # noqa: E402
worker = open(os.path.join(ROOT, "web-stable", "engine-worker.js"), encoding="utf-8").read()
serve = open(os.path.join(ROOT, "serve.py"), encoding="utf-8").read()
sync = open(os.path.join(ROOT, "scripts", "sync_engine.sh"), encoding="utf-8").read()
mods = set(re.search(r'MODS="([^"]+)"', sync).group(1).split())
allowed = set(re.findall(r'"(\w+)\.py"', serve[serve.index("ENGINE_MODULES"):serve.index("ENGINE_MODULES") + 300]))
check("serve.py serves all engine modules (missing: %s)" % sorted(mods - allowed), mods <= allowed)
check("engine-worker.js fetches all engine modules", all(m in worker for m in mods))

# 7. The two engine copies are identical (sync_engine.sh was run).
drift = [m for m in mods if open(os.path.join(ROOT, "backend", m + ".py"), "rb").read()
         != open(os.path.join(ROOT, "web-stable", "engine", m + ".py"), "rb").read()]
check("web-stable/engine == backend (drift: %s)" % drift, not drift)

print("\nRESULT: " + ("%d FAILURE(S)" % failed if failed else "ALL CHECKS PASSED"))
sys.exit(1 if failed else 0)
