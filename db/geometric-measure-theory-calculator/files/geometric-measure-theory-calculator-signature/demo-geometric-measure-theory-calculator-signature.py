"""Demo program for the Geometric Measure Theory Calculator Database (geometric-measure-theory-calculator-signature).
Run: python3 demo-geometric-measure-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# geometric-measure-theory-calculator-signature record 1: What A Geometric Measure Theory Calculator Is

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
    if not _is_num(radius) or radius < 0.1 or radius > 100000:
        return {"error": "The radius must be a number from 0.1 to 100000."}
    area_u = 4 * math.pi * radius * radius
    vol_u = 4 / 3 * math.pi * radius * radius * radius
    surface_area = _r5(area_u)
    volume = _r5(vol_u)
    area_volume_ratio = _r5(area_u / vol_u)
    circumference = _r5(2 * math.pi * radius)
    return {"radius": radius, "surface_area": surface_area, "volume": volume, "area_volume_ratio": area_volume_ratio, "circumference": circumference}
def _inputs_phrase(inp):
    return f"a geometric measure theory calculator with radius {_fmt(inp.get('radius'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The surface area is {_fmt(res['surface_area'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The surface area is {_fmt(res['surface_area'])}.", f"The volume is {_fmt(res['volume'])}.", f"The area to volume ratio is {_fmt(res['area_volume_ratio'])}."]
def alt_line(inp, res):
    return f"Check the area the other way: the volume times three over the radius is {_fmt(_r5(res['volume'] * 3 / res['radius']))}, which is the surface area."
def alt_agrees(inp, res):
    return abs(res["volume"] * 3 / res["radius"] - res["surface_area"]) <= 0.01 * max(1.0, abs(res["surface_area"]))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"surface area {_fmt(res['surface_area'])}", f"volume {_fmt(res['volume'])}", f"area to volume ratio {_fmt(res['area_volume_ratio'])}", f"circumference {_fmt(res['circumference'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['radius'] = rng.randrange(10, 10000000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['surface_area'] > 113.09734:
            over += 1
    return f'100 seeded geometric measure theory calculators: {over} with surface area over 113.09734 and {100 - over} at or under it.'

inputs = {'radius': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

