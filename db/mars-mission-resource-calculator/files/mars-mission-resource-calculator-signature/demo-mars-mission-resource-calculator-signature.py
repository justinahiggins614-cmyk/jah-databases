"""Demo program for the Mars Mission Resource Calculator Database (mars-mission-resource-calculator-signature).
Run: python3 demo-mars-mission-resource-calculator-signature.py
The calculator computes from the numbers given.
"""
# mars-mission-resource-calculator-signature record 1: What A Mars Mission Resource Calculator Is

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
    crew = inp.get("crew")
    tr = inp.get("transit_days")
    sf = inp.get("surface_days")
    wpp = inp.get("water_per_person")
    for k, val, lo, hi in (("crew", crew, 1, 100), ("transit days", tr, 1, 500), ("surface days", sf, 1, 1000), ("water per person", wpp, 1, 20)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    tw = _r5(crew * tr * wpp)
    sw = _r5(crew * sf * wpp)
    tot = _r5(tw + sw)
    food = _r5(crew * (tr + sf) * 2)
    return {"crew": crew, "transit_days": tr, "surface_days": sf, "water_per_person": wpp,
            "transit_water": tw, "surface_water": sw, "total_water": tot, "total_food": food}
def _inputs_phrase(inp):
    return f"crew {_fmt(inp.get('crew'))}, transit {_fmt(inp.get('transit_days'))}, surface {_fmt(inp.get('surface_days'))}, and water {_fmt(inp.get('water_per_person'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The transit water is the crew times the transit days times the water per person, which is {_fmt(res['transit_water'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The transit water is the crew times the transit days times the water per person, which is {_fmt(res['transit_water'])}." , f"The surface water is the crew times the surface days times the water per person, which is {_fmt(res['surface_water'])}." , f"The whole water is the transit water plus the surface water, which is {_fmt(res['total_water'])}." ]
def alt_line(inp, res):
    return f"Check the whole water the other way: the transit water plus the surface water is {_fmt(res['total_water'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["transit_water"] + res["surface_water"]) - res["total_water"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"transit water {_fmt(res['transit_water'])}", f"surface water {_fmt(res['surface_water'])}", f"whole water {_fmt(res['total_water'])}", f"food {_fmt(res['total_food'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        crew = rng.randrange(1, 101)
        tr = rng.randrange(1, 501)
        sf = rng.randrange(1, 1001)
        wpp = rng.randrange(100, 2001) / 100
        if crew * (tr + sf) * wpp > 10000:
            over += 1
    return f'100 seeded trips: {over} need more than ten thousand of water and {100 - over} need ten thousand or less.'

inputs = {'crew': 6, 'transit_days': 180, 'surface_days': 500, 'water_per_person': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

