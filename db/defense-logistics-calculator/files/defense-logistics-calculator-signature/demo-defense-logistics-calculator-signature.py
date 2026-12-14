"""Demo program for the Defense Logistics Calculator Database (defense-logistics-calculator-signature).
Run: python3 demo-defense-logistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# defense-logistics-calculator-signature record 1: What A Defense Logistics Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    u = inp.get("units")
    d = inp.get("distance")
    c = inp.get("consumption")
    T = inp.get("capacity")
    dt = inp.get("days_per_trip")
    if not _is_whole(u) or u < 1 or u > 1000:
        return {"error": "The units must be a whole number from one to one thousand."}
    if not _is_num(d) or d <= 0 or d > 5000:
        return {"error": "The distance must be a number greater than zero and no more than five thousand."}
    if not _is_num(c) or c <= 0 or c > 100:
        return {"error": "The consumption must be a number greater than zero and no more than one hundred."}
    if not _is_num(T) or T <= 0 or T > 10000:
        return {"error": "The capacity per trip must be a number greater than zero and no more than ten thousand."}
    if not _is_whole(dt) or dt < 1 or dt > 30:
        return {"error": "The days per trip must be a whole number from one to thirty."}
    tot = _r5(u * d * c)
    trips = math.ceil(tot / T)
    per = _r5(tot / trips)
    days = _r5(trips * dt)
    return {"units": int(u), "distance": d, "consumption": c, "capacity": T, "days_per_trip": int(dt),
            "total": tot, "trips": trips,
            "per_trip": per, "days": days}
def _inputs_phrase(inp):
    return f"a move of {_fmt(inp.get('units'))} units over {_fmt(inp.get('distance'))} at a consumption of {_fmt(inp.get('consumption'))} with a capacity of {_fmt(inp.get('capacity'))} per trip and {_fmt(inp.get('days_per_trip'))} days per trip" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total is {_fmt(inp.get('units'))} times {_fmt(inp.get('distance'))} times {_fmt(inp.get('consumption'))}, which is {_fmt(res['total'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is {_fmt(inp.get('units'))} times {_fmt(inp.get('distance'))} times {_fmt(inp.get('consumption'))}, which is {_fmt(res['total'])}." , f"The trips are {_fmt(res['total'])} over {_fmt(inp.get('capacity'))} rounded up, which is {_fmt(res['trips'])}." , f"The days are {_fmt(res['trips'])} times {_fmt(inp.get('days_per_trip'))}, which is {_fmt(res['days'])}." ]
def alt_line(inp, res):
    return f"Check the days the other way: the trips times the days per trip is {_fmt(_r5(res['trips'] * res['days_per_trip']))}, which is the days." 
def alt_agrees(inp, res):
    return abs(res["days"] - res["trips"] * res["days_per_trip"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total {_fmt(res['total'])}", f"trips {_fmt(res['trips'])}", f"per trip {_fmt(res['per_trip'])}", f"days {_fmt(res['days'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        u = rng.randrange(1, 1001)
        d = rng.randrange(1, 5001)
        c = rng.randrange(10, 10001) / 100
        if u * d * c > 100000:
            over += 1
    return f'100 seeded moves: {over} with a total over one hundred thousand and {100 - over} at or under it.'

inputs = {'units': 10, 'distance': 100, 'consumption': 2, 'capacity': 500, 'days_per_trip': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

