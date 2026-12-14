"""Demo program for the Orbital Industry Optimization Engine Database (orbital-industry-optimization-engine-signature).
Run: python3 demo-orbital-industry-optimization-engine-signature.py
The calculator computes from the numbers given.
"""
# orbital-industry-optimization-engine-signature record 1: What An Orbital Industry Optimization Engine Is

import math, re, random
from fractions import Fraction

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        if v == 0:
            v = 0.0
        if v == int(v):
            return str(int(v))
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v) if v else "none"
    return str(v)

def _r5(v):
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    stations = inp.get("stations")
    docks = inp.get("docks")
    cargo = inp.get("cargo")
    trips = inp.get("trips")
    if not _is_whole(stations) or stations < 2 or stations > 1000:
        return {"error": "The station count must be a whole number from two to one thousand."}
    if not _is_whole(docks) or docks < 2 or docks > 1000:
        return {"error": "The dock count must be a whole number from two to one thousand."}
    if not _is_whole(cargo) or cargo < 2 or cargo > 1000000:
        return {"error": "The cargo count must be a whole number from two to one million."}
    if not _is_whole(trips) or trips < 2 or trips > 10000:
        return {"error": "The trip count must be a whole number from two to ten thousand."}
    cargo_per_trip = _r5(inp.get("cargo") / inp.get("trips") if inp.get("trips") > 0 else 0)
    docks_per_station = _r5(inp.get("docks") / inp.get("stations") if inp.get("stations") > 0 else 0)
    trips_per_station = _r5(inp.get("trips") / inp.get("stations") if inp.get("stations") > 0 else 0)
    total_moves = _r5(inp.get("cargo") + inp.get("trips"))
    return {"stations": stations, "docks": docks, "cargo": cargo, "trips": trips, "cargo_per_trip": cargo_per_trip, "docks_per_station": docks_per_station, "trips_per_station": trips_per_station, "total_moves": total_moves}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('stations'))}, {_fmt(inp.get('docks'))}, {_fmt(inp.get('cargo'))}, and {_fmt(inp.get('trips'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cargo per trip is {_fmt(res['cargo_per_trip'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cargo per trip are the cargo over the trips, which is {_fmt(res['cargo_per_trip'])}." , f"The docks per station are the docks over the stations, which is {_fmt(res['docks_per_station'])}." , f"The trips per station are the trips over the stations, which is {_fmt(res['trips_per_station'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the cargo per trip times the trips gives {_fmt(_r5(res['cargo_per_trip'] * (inp.get('trips'))))} which is the cargo count." 
def alt_agrees(inp, res):
    return abs(_r5(res['cargo_per_trip'] * (inp.get('trips'))) - (inp.get('cargo'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cargo per trip {_fmt(res['cargo_per_trip'])}", f"docks per station {_fmt(res['docks_per_station'])}", f"trips per station {_fmt(res['trips_per_station'])}", f"total moves {_fmt(res['total_moves'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'stations': rng.randrange(2, 1001), 'docks': rng.randrange(2, 1001), 'cargo': rng.randrange(2, 1000001), 'trips': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["cargo_per_trip"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a cargo per trip above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'stations': 10, 'docks': 20, 'cargo': 1000, 'trips': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

