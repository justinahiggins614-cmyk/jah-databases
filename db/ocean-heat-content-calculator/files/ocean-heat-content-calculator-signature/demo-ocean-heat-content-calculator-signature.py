"""Demo program for the Ocean Heat Content Calculator Database (ocean-heat-content-calculator-signature).
Run: python3 demo-ocean-heat-content-calculator-signature.py
The calculator computes from the numbers given.
"""
# ocean-heat-content-calculator-signature record 1: What A Ocean Heat Content Calculator Is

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
    temp = inp.get("temperature_c")
    depth = inp.get("depth_m")
    area = inp.get("area_km2")
    if not _is_num(temp) or temp < -10 or temp > 100:
        return {"error": "The temperature must be a number from minus ten to one hundred."}
    if not _is_num(depth) or depth <= 0 or depth > 10000:
        return {"error": "The depth must be a number greater than zero and no more than ten thousand."}
    if not _is_num(area) or area <= 0 or area > 100000:
        return {"error": "The area must be a number greater than zero and no more than one hundred thousand."}
    vol = _r5(area * 1000000 * depth)
    mass = _r5(vol * 1025)
    heat = _r5(mass * 3850 * temp)
    per_m2 = _r5(heat / (area * 1000000))
    return {"temperature_c": temp, "depth_m": depth, "area_km2": area,
            "volume_m3": vol, "mass_kg": mass,
            "heat_content_j": heat, "heat_per_m2_j": per_m2}
def _inputs_phrase(inp):
    return f"a sea at {_fmt(inp.get('temperature_c'))} degrees, {_fmt(inp.get('depth_m'))} metres deep, over {_fmt(inp.get('area_km2'))} square kilometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The volume is {_fmt(inp.get('area_km2'))} times one million times {_fmt(inp.get('depth_m'))}, which is {_fmt(res['volume_m3'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The volume is {_fmt(inp.get('area_km2'))} times one million times {_fmt(inp.get('depth_m'))}, which is {_fmt(res['volume_m3'])}." , f"The mass is {_fmt(res['volume_m3'])} times one thousand and twenty-five, which is {_fmt(res['mass_kg'])}." , f"The heat content is {_fmt(res['mass_kg'])} times three thousand eight hundred and fifty times {_fmt(inp.get('temperature_c'))}, which is {_fmt(res['heat_content_j'])}." ]
def alt_line(inp, res):
    return f"Check the heat per square metre the other way: the heat over the area times one million is {_fmt(_r5(res['heat_content_j'] / (res['area_km2'] * 1000000)))}, which is the heat per square metre." 
def alt_agrees(inp, res):
    return abs(res["heat_content_j"] / (res["area_km2"] * 1000000) - res["heat_per_m2_j"]) <= 0.01 * abs(res["heat_per_m2_j"]) if res["heat_per_m2_j"] != 0 else res["heat_per_m2_j"] == 0
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"volume {_fmt(res['volume_m3'])}", f"mass {_fmt(res['mass_kg'])}", f"heat content {_fmt(res['heat_content_j'])}", f"heat per square metre {_fmt(res['heat_per_m2_j'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        temp = rng.randrange(-1000, 10001) / 100
        depth = rng.randrange(1, 1000001) / 100
        if temp * depth > 1000:
            over += 1
    return f'100 seeded seas: {over} with temperature times depth over one thousand and {100 - over} at or under it.'

inputs = {'temperature_c': 20, 'depth_m': 100, 'area_km2': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

