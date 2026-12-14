"""Demo program for the Spacetime Geometry Simulation Engine Database (spacetime-geometry-simulation-engine-signature).
Run: python3 demo-spacetime-geometry-simulation-engine-signature.py
The calculator computes from the numbers given.
"""
# spacetime-geometry-simulation-engine-signature record 1: What A Spacetime Geometry Simulation Engine Is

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
    regions = inp.get("regions")
    geodesics = inp.get("geodesics")
    curves = inp.get("curves")
    points = inp.get("points")
    if not _is_whole(regions) or regions < 2 or regions > 1000:
        return {"error": "The region count must be a whole number from two to one thousand."}
    if not _is_whole(geodesics) or geodesics < 2 or geodesics > 100000:
        return {"error": "The geodesic count must be a whole number from two to one hundred thousand."}
    if not _is_whole(curves) or curves < 0 or curves > 10000:
        return {"error": "The curve count must be a whole number from zero to ten thousand."}
    if not _is_whole(points) or points < 2 or points > 1000000:
        return {"error": "The point count must be a whole number from two to one million."}
    geodesics_per_region = _r5(inp.get("geodesics") / inp.get("regions") if inp.get("regions") > 0 else 0)
    curves_per_geodesic = _r5(inp.get("curves") / inp.get("geodesics") if inp.get("geodesics") > 0 else 0)
    points_per_curve = _r5(inp.get("points") / inp.get("curves") if inp.get("curves") > 0 else 0)
    total_parts = _r5(inp.get("regions") + inp.get("geodesics"))
    return {"regions": regions, "geodesics": geodesics, "curves": curves, "points": points, "geodesics_per_region": geodesics_per_region, "curves_per_geodesic": curves_per_geodesic, "points_per_curve": points_per_curve, "total_parts": total_parts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('regions'))}, {_fmt(inp.get('geodesics'))}, {_fmt(inp.get('curves'))}, and {_fmt(inp.get('points'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The geodesics per region is {_fmt(res['geodesics_per_region'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The geodesics per region are the geodesics over the regions, which is {_fmt(res['geodesics_per_region'])}." , f"The curves per geodesic are the curves over the geodesics, which is {_fmt(res['curves_per_geodesic'])}." , f"The points per curve are the points over the curves, which is {_fmt(res['points_per_curve'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the geodesics per region times the regions gives {_fmt(_r5(res['geodesics_per_region'] * (inp.get('regions'))))} which is the geodesic count." 
def alt_agrees(inp, res):
    return abs(_r5(res['geodesics_per_region'] * (inp.get('regions'))) - (inp.get('geodesics'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"geodesics per region {_fmt(res['geodesics_per_region'])}", f"curves per geodesic {_fmt(res['curves_per_geodesic'])}", f"points per curve {_fmt(res['points_per_curve'])}", f"total parts {_fmt(res['total_parts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'regions': rng.randrange(2, 1001), 'geodesics': rng.randrange(2, 100001), 'curves': rng.randrange(0, 10001), 'points': rng.randrange(2, 1000001)}
        res = calc_compute(vs)
        if "error" not in res and res["geodesics_per_region"] > 1000.0:
            over += 1
    return f'100 seeded sets: {over} have a geodesics per region above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'regions': 20, 'geodesics': 20000, 'curves': 2000, 'points': 100000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

