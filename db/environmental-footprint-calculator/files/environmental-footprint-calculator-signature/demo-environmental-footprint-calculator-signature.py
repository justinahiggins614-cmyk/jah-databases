"""Demo program for the Environmental Footprint Calculator Database (environmental-footprint-calculator-signature).
Run: python3 demo-environmental-footprint-calculator-signature.py
The calculator computes from the numbers given.
"""
# environmental-footprint-calculator-signature record 1: What An Environmental Footprint Calculator Is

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
    e = inp.get("energy_gha")
    t = inp.get("transport_gha")
    f = inp.get("food_gha")
    g = inp.get("goods_gha")
    bio = inp.get("biocapacity_gha")
    if not _is_num(e) or e < 0 or e > 100:
        return {"error": "The energy footprint must be a number from zero to one hundred."}
    if not _is_num(t) or t < 0 or t > 100:
        return {"error": "The transport footprint must be a number from zero to one hundred."}
    if not _is_num(f) or f < 0 or f > 100:
        return {"error": "The food footprint must be a number from zero to one hundred."}
    if not _is_num(g) or g < 0 or g > 100:
        return {"error": "The goods footprint must be a number from zero to one hundred."}
    if not _is_num(bio) or bio < 0.1 or bio > 100:
        return {"error": "The biocapacity must be a number from one tenth to one hundred."}
    tot = _r5(e + t + f + g)
    ratio = _r5(tot / bio)
    day = _r5(365 / ratio) if ratio > 0 else 0.0
    return {"energy_gha": e, "transport_gha": t, "food_gha": f, "goods_gha": g,
            "biocapacity_gha": bio, "total_footprint": tot, "overshoot_ratio": ratio,
            "overshoot_day": day}
def _inputs_phrase(inp):
    return f"a place with energy {_fmt(inp.get('energy_gha'))}, transport {_fmt(inp.get('transport_gha'))}, food {_fmt(inp.get('food_gha'))}, and goods {_fmt(inp.get('goods_gha'))} footprints and biocapacity {_fmt(inp.get('biocapacity_gha'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The overshoot day is three hundred sixty-five over the overshoot ratio, which is {_fmt(res['overshoot_day'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total footprint is the four footprints added, {_fmt(res['energy_gha'])} plus {_fmt(res['transport_gha'])} plus {_fmt(res['food_gha'])} plus {_fmt(res['goods_gha'])}, which is {_fmt(res['total_footprint'])}." , f"The overshoot ratio is the total footprint {_fmt(res['total_footprint'])} over the biocapacity {_fmt(inp.get('biocapacity_gha'))}, which is {_fmt(res['overshoot_ratio'])}." , f"The overshoot day is three hundred sixty-five over the overshoot ratio {_fmt(res['overshoot_ratio'])}, which is {_fmt(res['overshoot_day'])}." ]
def alt_line(inp, res):
    return f"Check the total footprint the other way: the four footprints added are {_fmt(_r5(res['energy_gha'] + res['transport_gha'] + res['food_gha'] + res['goods_gha']))}, which is the total footprint." 
def alt_agrees(inp, res):
    return abs(res["total_footprint"] - _r5(res["energy_gha"] + res["transport_gha"] + res["food_gha"] + res["goods_gha"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total footprint {_fmt(res['total_footprint'])}", f"overshoot ratio {_fmt(res['overshoot_ratio'])}", f"overshoot day {_fmt(res['overshoot_day'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        e = rng.randrange(0, 10001) / 100
        t = rng.randrange(0, 10001) / 100
        f = rng.randrange(0, 10001) / 100
        g = rng.randrange(0, 10001) / 100
        bio = rng.randrange(10, 10001) / 100
        tot = _r5(e + t + f + g)
        ratio = _r5(tot / bio)
        day = _r5(365 / ratio) if ratio > 0 else 0.0
        if day < 200:
            over += 1
    return f'100 seeded places: {over} with an overshoot day before two hundred and {100 - over} at or after it.'

inputs = {'energy_gha': 1.2, 'transport_gha': 0.5, 'food_gha': 0.8, 'goods_gha': 0.6, 'biocapacity_gha': 1.6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

