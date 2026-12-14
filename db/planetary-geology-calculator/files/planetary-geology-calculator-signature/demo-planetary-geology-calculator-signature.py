"""Demo program for the Planetary Geology Calculator Database (planetary-geology-calculator-signature).
Run: python3 demo-planetary-geology-calculator-signature.py
The calculator computes from the numbers given.
"""
# planetary-geology-calculator-signature record 1: What A Planetary Geology Calculator Is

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
    d = inp.get("crater_diameter_km")
    ratio = inp.get("depth_ratio")
    region = inp.get("region_area_km2")
    if not _is_num(d) or d <= 0 or d > 1000:
        return {"error": "The crater diameter must be a number greater than zero and no more than one thousand."}
    if not _is_num(ratio) or ratio <= 0 or ratio > 0.5:
        return {"error": "The depth ratio must be a number greater than zero and no more than one half."}
    if not _is_num(region) or region <= 0 or region > 1000000:
        return {"error": "The region area must be a number greater than zero and no more than one million."}
    depth = _r5(d * ratio)
    radius = _r5(d / 2)
    area = _r5(math.pi * radius * radius)
    area_ratio = _r5(area / region * 100)
    return {"crater_diameter_km": d, "depth_ratio": ratio, "region_area_km2": region,
            "depth_km": depth, "radius_km": radius, "crater_area_km2": area,
            "area_ratio_pct": area_ratio}
def _inputs_phrase(inp):
    return f"a crater {_fmt(inp.get('crater_diameter_km'))} kilometres across with a depth ratio of {_fmt(inp.get('depth_ratio'))} in a region of {_fmt(inp.get('region_area_km2'))} square kilometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The depth is {_fmt(inp.get('crater_diameter_km'))} times {_fmt(inp.get('depth_ratio'))}, which is {_fmt(res['depth_km'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The depth is {_fmt(inp.get('crater_diameter_km'))} times {_fmt(inp.get('depth_ratio'))}, which is {_fmt(res['depth_km'])}." , f"The radius is {_fmt(inp.get('crater_diameter_km'))} over two, which is {_fmt(res['radius_km'])}." , f"The crater area is pi times {_fmt(res['radius_km'])} times {_fmt(res['radius_km'])}, which is {_fmt(res['crater_area_km2'])}." ]
def alt_line(inp, res):
    return f"Check the depth the other way: the depth over the diameter is {_fmt(_r5(res['depth_km'] / res['crater_diameter_km']))}, which is the depth ratio." 
def alt_agrees(inp, res):
    return abs(res["depth_km"] / res["crater_diameter_km"] - res["depth_ratio"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"depth {_fmt(res['depth_km'])}", f"radius {_fmt(res['radius_km'])}", f"crater area {_fmt(res['crater_area_km2'])}", f"area share {_fmt(res['area_ratio_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(1, 10001) / 10
        if d > 100:
            over += 1
    return f'100 seeded craters: {over} over one hundred kilometres across and {100 - over} at or under it.'

inputs = {'crater_diameter_km': 10, 'depth_ratio': 0.2, 'region_area_km2': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

