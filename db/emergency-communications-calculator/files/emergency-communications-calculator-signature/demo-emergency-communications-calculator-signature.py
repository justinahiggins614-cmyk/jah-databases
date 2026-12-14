"""Demo program for the Emergency Communications Calculator Database (emergency-communications-calculator-signature).
Run: python3 demo-emergency-communications-calculator-signature.py
The calculator computes from the numbers given.
"""
# emergency-communications-calculator-signature record 1: What An Emergency Communications Calculator Is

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
    pop = inp.get("population")
    tow = inp.get("towers")
    rad = inp.get("radius_km")
    if not _is_whole(pop) or pop < 100 or pop > 10000000:
        return {"error": "The population must be a whole number from one hundred to ten million."}
    if not _is_whole(tow) or tow < 1 or tow > 500:
        return {"error": "The towers must be a whole number from one to five hundred."}
    if not _is_num(rad) or rad < 0.1 or rad > 50:
        return {"error": "The radius must be a number from one tenth to fifty."}
    area = _r5(math.pi * rad * rad)
    total = _r5(tow * area)
    per_tower = _r5(pop / tow)
    per_100k = _r5(tow / pop * 100000)
    return {"population": pop, "towers": tow, "radius_km": rad,
            "area_per_tower": area, "total_area": total,
            "people_per_tower": per_tower, "towers_per_100k": per_100k}
def _inputs_phrase(inp):
    return f"a network of {_fmt(inp.get('towers'))} towers covering {_fmt(inp.get('population'))} people with a radius of {_fmt(inp.get('radius_km'))} kilometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The area per tower is pi times {_fmt(inp.get('radius_km'))} squared, which is {_fmt(res['area_per_tower'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The area per tower is pi times {_fmt(inp.get('radius_km'))} squared, which is {_fmt(res['area_per_tower'])}." , f"The total area is {_fmt(inp.get('towers'))} times {_fmt(res['area_per_tower'])}, which is {_fmt(res['total_area'])}." , f"The people per tower are {_fmt(inp.get('population'))} over {_fmt(inp.get('towers'))}, which is {_fmt(res['people_per_tower'])}." ]
def alt_line(inp, res):
    return f"Check the area per tower the other way: the total area over the towers is {_fmt(_r5(res['total_area'] / res['towers']))}, which is the area per tower." 
def alt_agrees(inp, res):
    return abs(res["area_per_tower"] - res["total_area"] / res["towers"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"area per tower {_fmt(res['area_per_tower'])}", f"total area {_fmt(res['total_area'])}", f"people per tower {_fmt(res['people_per_tower'])}", f"towers per hundred thousand {_fmt(res['towers_per_100k'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"population": rng.randrange(100, 10000001), "towers": rng.randrange(1, 501), "radius_km": rng.randrange(10, 5001) / 100}
        res = calc_compute(inp)
        if res["total_area"] > 1000:
            over += 1
    return f'100 seeded emergency communications calculators: {over} over one thousand square kilometres in total and {100 - over} at or under one thousand square kilometres in total.'

inputs = {'population': 50000, 'towers': 10, 'radius_km': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

