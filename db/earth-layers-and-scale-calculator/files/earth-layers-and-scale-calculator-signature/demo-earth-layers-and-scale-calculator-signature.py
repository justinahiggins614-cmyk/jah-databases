"""Demo program for the Earth Layers and Scale Calculator Database (earth-layers-and-scale-calculator-signature).
Run: python3 demo-earth-layers-and-scale-calculator-signature.py
The calculator computes from the numbers given.
"""
# earth-layers-and-scale-calculator-signature record 1: What An Earth Layers and Scale Calculator Is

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
    radius = inp.get("radius")
    depth = inp.get("depth")
    if not _is_whole(radius) or radius < 1000 or radius > 7000:
        return {"error": "The radius must be a whole number from 1000 to 7000."}
    if not _is_whole(depth) or depth < 0 or depth > 6999:
        return {"error": "The depth must be a whole number from 0 to 6999."}
    remaining = _r5(radius - depth)
    depth_pct = _r5(depth / radius * 100)
    scale = _r5(depth / radius)
    circumference = _r5(2 * math.pi * (radius - depth))
    return {"radius": radius, "depth": depth, "remaining": remaining, "depth_pct": depth_pct, "scale": scale, "circumference": circumference}
def _inputs_phrase(inp):
    return f"a earth layers and scale calculator with radius {_fmt(inp.get('radius'))} and depth {_fmt(inp.get('depth'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The remaining radius is {_fmt(res['remaining'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The remaining radius is {_fmt(res['remaining'])}.", f"The depth percent is {_fmt(res['depth_pct'])}.", f"The scale is {_fmt(res['scale'])}."]
def alt_line(inp, res):
    return f"Check the radius the other way: the remaining radius plus the depth is {_fmt(_r5(res['remaining'] + res['depth']))}, which is the radius."
def alt_agrees(inp, res):
    return abs(res["remaining"] + res["depth"] - res["radius"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"remaining radius {_fmt(res['remaining'])}", f"depth percent {_fmt(res['depth_pct'])}", f"scale {_fmt(res['scale'])}", f"circumference at depth {_fmt(res['circumference'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['radius'] = rng.randrange(1000, 7000 + 1)
        inp['depth'] = rng.randrange(0, inp['radius'])
        res = calc_compute(inp)
        if "error" not in res and res['remaining'] > 2900:
            over += 1
    return f'100 seeded earth layers and scale calculators: {over} with remaining radius over 2900 and {100 - over} at or under it.'

inputs = {'radius': 3000, 'depth': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

