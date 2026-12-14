"""Demo program for the Terrain Analysis Calculator Database (terrain-analysis-calculator-signature).
Run: python3 demo-terrain-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# terrain-analysis-calculator-signature record 1: What A Terrain Analysis Calculator Is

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
    area = inp.get("area_km2")
    points = inp.get("elevation_points")
    lo = inp.get("min_elevation_m")
    hi = inp.get("max_elevation_m")
    if not _is_num(area) or area <= 0 or area > 1000000:
        return {"error": "The area must be a number greater than zero and no more than one million."}
    if not _is_whole(points) or points < 1 or points > 10000000:
        return {"error": "The elevation points must be a whole number from one to ten million."}
    if not _is_num(lo) or lo < -500 or lo > 9000:
        return {"error": "The lowest elevation must be a number from minus five hundred to nine thousand."}
    if not _is_num(hi) or hi < -500 or hi > 9000:
        return {"error": "The highest elevation must be a number from minus five hundred to nine thousand."}
    if hi < lo:
        return {"error": "The highest elevation cannot be below the lowest elevation."}
    relief = _r5(hi - lo)
    density = _r5(points / area)
    mean = _r5((lo + hi) / 2)
    ratio = _r5(relief / mean) if mean != 0 else 0.0
    return {"area_km2": area, "elevation_points": int(points),
            "min_elevation_m": lo, "max_elevation_m": hi,
            "relief_m": relief, "points_per_km2": density,
            "mean_elevation_m": mean, "relief_ratio": ratio}
def _inputs_phrase(inp):
    return f"a terrain of {_fmt(inp.get('area_km2'))} square kilometres with {_fmt(inp.get('elevation_points'))} points from {_fmt(inp.get('min_elevation_m'))} to {_fmt(inp.get('max_elevation_m'))} metres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The relief is {_fmt(inp.get('max_elevation_m'))} minus {_fmt(inp.get('min_elevation_m'))}, which is {_fmt(res['relief_m'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The relief is {_fmt(inp.get('max_elevation_m'))} minus {_fmt(inp.get('min_elevation_m'))}, which is {_fmt(res['relief_m'])}." , f"The point density is {_fmt(inp.get('elevation_points'))} over {_fmt(inp.get('area_km2'))}, which is {_fmt(res['points_per_km2'])}." , f"The mean elevation is {_fmt(inp.get('min_elevation_m'))} plus {_fmt(inp.get('max_elevation_m'))} over two, which is {_fmt(res['mean_elevation_m'])}." ]
def alt_line(inp, res):
    return f"Check the relief the other way: the relief plus the lowest elevation is {_fmt(_r5(res['relief_m'] + res['min_elevation_m']))}, which is the highest elevation." 
def alt_agrees(inp, res):
    return abs(_r5(res["relief_m"] + res["min_elevation_m"]) - res["max_elevation_m"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"relief {_fmt(res['relief_m'])}", f"points per square kilometre {_fmt(res['points_per_km2'])}", f"mean elevation {_fmt(res['mean_elevation_m'])}", f"relief ratio {_fmt(res['relief_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        lo = rng.randrange(-5000, 90001) / 10
        hi = lo + rng.randrange(0, 9001) / 10
        if hi - lo > 1000:
            over += 1
    return f'100 seeded terrains: {over} with a relief over one thousand metres and {100 - over} at or under it.'

inputs = {'area_km2': 100, 'elevation_points': 10000, 'min_elevation_m': 200, 'max_elevation_m': 800}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

