"""Demo program for the Soil Bearing Capacity Calculator Database (soil-bearing-capacity-calculator-signature).
Run: python3 demo-soil-bearing-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# soil-bearing-capacity-calculator-signature record 1: What A Soil Bearing Capacity Calculator Is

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
    c = inp.get("cohesion_psf")
    q = inp.get("surcharge_psf")
    g = inp.get("unit_weight_pcf")
    b = inp.get("footing_width_ft")
    if not _is_num(c) or c < 0 or c > 10000:
        return {"error": "The cohesion must be a number from zero to ten thousand."}
    if not _is_num(q) or q < 0 or q > 10000:
        return {"error": "The surcharge must be a number from zero to ten thousand."}
    if not _is_num(g) or g < 25 or g > 150:
        return {"error": "The unit weight must be a number from twenty-five to one hundred fifty."}
    if not _is_num(b) or b < 1 or b > 50:
        return {"error": "The footing width must be a number from one to fifty."}
    t1 = _r5(c * 30.14)
    t2 = _r5(q * 18.4)
    t3 = _r5(0.5 * g * b * 15.67)
    qu = _r5(t1 + t2 + t3)
    qa = _r5(qu / 3)
    return {"cohesion_psf": c, "surcharge_psf": q, "unit_weight_pcf": g,
            "footing_width_ft": b, "term1_psf": t1, "term2_psf": t2, "term3_psf": t3,
            "ultimate_capacity_psf": qu, "allowable_capacity_psf": qa}
def _inputs_phrase(inp):
    return f"a cohesion of {_fmt(inp.get('cohesion_psf'))} psf, a surcharge of {_fmt(inp.get('surcharge_psf'))} psf, a unit weight of {_fmt(inp.get('unit_weight_pcf'))} pcf, and a footing width of {_fmt(inp.get('footing_width_ft'))} feet" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The ultimate capacity is {_fmt(res['ultimate_capacity_psf'])} psf." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cohesion term is {_fmt(inp.get('cohesion_psf'))} times thirty point one four, which is {_fmt(res['term1_psf'])} psf." , f"The surcharge term is {_fmt(inp.get('surcharge_psf'))} times eighteen point four, which is {_fmt(res['term2_psf'])} psf." , f"The width term is one half times {_fmt(inp.get('unit_weight_pcf'))} times {_fmt(inp.get('footing_width_ft'))} times fifteen point six seven, which is {_fmt(res['term3_psf'])} psf, so the ultimate capacity is {_fmt(res['ultimate_capacity_psf'])} psf and the allowable capacity is {_fmt(res['allowable_capacity_psf'])} psf." ]
def alt_line(inp, res):
    return f"Check the ultimate capacity the other way: the cohesion term plus the surcharge term plus the width term is {_fmt(_r5(res['term1_psf'] + res['term2_psf'] + res['term3_psf']))}, which is the ultimate capacity." 
def alt_agrees(inp, res):
    return abs(res["ultimate_capacity_psf"] - (res["term1_psf"] + res["term2_psf"] + res["term3_psf"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"ultimate capacity {_fmt(res['ultimate_capacity_psf'])}", f"allowable capacity {_fmt(res['allowable_capacity_psf'])}", f"cohesion term {_fmt(res['term1_psf'])}", f"width term {_fmt(res['term3_psf'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(0, 10001)
        q = rng.randrange(0, 10001)
        g = rng.randrange(25, 151)
        b = rng.randrange(1, 51)
        qu = c * 30.14 + q * 18.4 + 0.5 * g * b * 15.67
        if qu > 10000:
            over += 1
    return f'100 seeded soils: {over} bear more than ten thousand psf and {100 - over} bear less.'

inputs = {'cohesion_psf': 100, 'surcharge_psf': 500, 'unit_weight_pcf': 60, 'footing_width_ft': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

