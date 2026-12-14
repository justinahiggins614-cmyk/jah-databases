"""Demo program for the Transportation Infrastructure Calculator Database (transportation-infrastructure-calculator-signature).
Run: python3 demo-transportation-infrastructure-calculator-signature.py
The calculator computes from the numbers given.
"""
# transportation-infrastructure-calculator-signature record 1: What A Transportation Infrastructure Calculator Is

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
    leng = inp.get("length_km")
    lanes = inp.get("lanes")
    veh = inp.get("vehicles")
    if not _is_num(leng) or leng < 10 or leng > 5000:
        return {"error": "The length must be a number from ten to five thousand."}
    if not _is_whole(lanes) or lanes < 1 or lanes > 12:
        return {"error": "The lanes must be a whole number from one to twelve."}
    if not _is_whole(veh) or veh < 100 or veh > 1000000:
        return {"error": "The daily vehicles must be a whole number from one hundred to one million."}
    lane_km = _r5(leng * lanes)
    per_lane = _r5(veh / lanes)
    per_lane_km = _r5(veh / lane_km)
    util = _r5(veh / (lanes * 48000) * 100)
    return {"length_km": leng, "lanes": lanes, "vehicles": veh,
            "lane_km": lane_km, "vehicles_per_lane": per_lane,
            "vehicles_per_lane_km": per_lane_km, "utilization_pct": util}
def _inputs_phrase(inp):
    return f"a road {_fmt(inp.get('length_km'))} kilometres long with {_fmt(inp.get('lanes'))} lanes and {_fmt(inp.get('vehicles'))} vehicles a day" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The lane kilometres are {_fmt(inp.get('length_km'))} times {_fmt(inp.get('lanes'))}, which is {_fmt(res['lane_km'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The lane kilometres are {_fmt(inp.get('length_km'))} times {_fmt(inp.get('lanes'))}, which is {_fmt(res['lane_km'])}." , f"The vehicles per lane are {_fmt(inp.get('vehicles'))} over {_fmt(inp.get('lanes'))}, which is {_fmt(res['vehicles_per_lane'])}." , f"The vehicles per lane kilometre are {_fmt(inp.get('vehicles'))} over {_fmt(res['lane_km'])}, which is {_fmt(res['vehicles_per_lane_km'])}." ]
def alt_line(inp, res):
    return f"Check the lanes the other way: the lane kilometres over the length is {_fmt(_r5(res['lane_km'] / res['length_km']))}, which is the lanes." 
def alt_agrees(inp, res):
    return abs(res["lanes"] - res["lane_km"] / res["length_km"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"lane kilometres {_fmt(res['lane_km'])}", f"vehicles per lane {_fmt(res['vehicles_per_lane'])}", f"vehicles per lane kilometre {_fmt(res['vehicles_per_lane_km'])}", f"utilisation percent {_fmt(res['utilization_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"length_km": rng.randrange(1000, 500001) / 100, "lanes": rng.randrange(1, 13), "vehicles": rng.randrange(100, 1000001)}
        res = calc_compute(inp)
        if res["utilization_pct"] > 100:
            over += 1
    return f'100 seeded transportation infrastructure calculators: {over} over one hundred percent utilisation and {100 - over} at or under one hundred percent utilisation.'

inputs = {'length_km': 200, 'lanes': 4, 'vehicles': 80000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

