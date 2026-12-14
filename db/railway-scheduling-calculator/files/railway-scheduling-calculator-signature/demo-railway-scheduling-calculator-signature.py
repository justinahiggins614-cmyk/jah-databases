"""Demo program for the Railway Scheduling Calculator Database (railway-scheduling-calculator-signature).
Run: python3 demo-railway-scheduling-calculator-signature.py
The calculator computes from the numbers given.
"""
# railway-scheduling-calculator-signature record 1: What A Railway Scheduling Calculator Is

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
    trains = inp.get("trains")
    trips = inp.get("trips")
    late_trips = inp.get("late_trips")
    stations = inp.get("stations")
    if not _is_whole(trains) or trains < 1 or trains > 1000:
        return {"error": "The train count must be a whole number from one to one thousand."}
    if not _is_whole(trips) or trips < 1 or trips > 10000:
        return {"error": "The trip count must be a whole number from one to ten thousand."}
    if not _is_whole(late_trips) or late_trips < 0 or late_trips > 10000:
        return {"error": "The late trip count must be a whole number from zero to ten thousand."}
    if not _is_whole(stations) or stations < 2 or stations > 200:
        return {"error": "The station count must be a whole number from two to two hundred."}
    trips_per_train = _r5(inp.get("trips") / inp.get("trains") if inp.get("trains") > 0 else 0)
    late_pct = _r5(inp.get("late_trips") / inp.get("trips") * 100 if inp.get("trips") > 0 else 0)
    on_time = _r5(max(0, inp.get("trips") - inp.get("late_trips")))
    trips_per_station = _r5(inp.get("trips") / inp.get("stations") if inp.get("stations") > 0 else 0)
    return {"trains": trains, "trips": trips, "late_trips": late_trips, "stations": stations, "trips_per_train": trips_per_train, "late_pct": late_pct, "on_time": on_time, "trips_per_station": trips_per_station}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('trains'))}, {_fmt(inp.get('trips'))}, {_fmt(inp.get('late_trips'))}, and {_fmt(inp.get('stations'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The trips per train is {_fmt(res['trips_per_train'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The trips per train are the trips over the trains, which is {_fmt(res['trips_per_train'])}." , f"The late share is the late trips over the trips, times one hundred, which is {_fmt(res['late_pct'])}." , f"The on-time trips are the trips less the late trips, never below zero, which is {_fmt(res['on_time'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the trips per train times the trains gives {_fmt(_r5(res['trips_per_train'] * (inp.get('trains'))))} which is the trip count." 
def alt_agrees(inp, res):
    return abs(_r5(res['trips_per_train'] * (inp.get('trains'))) - (inp.get('trips'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"trips per train {_fmt(res['trips_per_train'])}", f"late share {_fmt(res['late_pct'])}", f"on-time trips {_fmt(res['on_time'])}", f"trips per station {_fmt(res['trips_per_station'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'trains': rng.randrange(1, 1001), 'trips': rng.randrange(1, 10001), 'late_trips': rng.randrange(0, 10001), 'stations': rng.randrange(2, 201)}
        res = calc_compute(vs)
        if "error" not in res and res["trips_per_train"] > 20.0:
            over += 1
    return f'100 seeded sets: {over} have a trips per train above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'trains': 10, 'trips': 200, 'late_trips': 10, 'stations': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

