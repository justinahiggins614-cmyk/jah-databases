"""Demo program for the Spatial Statistics Calculator Database (spatial-statistics-calculator-signature).
Run: python3 demo-spatial-statistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# spatial-statistics-calculator-signature record 1: What A Spatial Statistics Calculator Is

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
    points = inp.get("points")
    area = inp.get("area")
    distance = inp.get("distance")
    if not _is_whole(points) or points < 10 or points > 10000:
        return {"error": "The points must be a whole number in its working range."}
    if not _is_num(area) or area < 1 or area > 10000:
        return {"error": "The area must be a number in its working range."}
    if not _is_num(distance) or distance < 0.1 or distance > 1000:
        return {"error": "The distance must be a number in its working range."}
    intensity = _r5(points / area)
    mean_spacing = _r5(1 / (2 * math.sqrt(intensity)))
    expected_nn = _r5(0.5 / math.sqrt(intensity))
    clustering = _r5(distance * intensity)
    return {"points": int(points), "area": area, "distance": distance, "intensity": intensity, "mean_spacing": mean_spacing, "expected_nn": expected_nn, "clustering": clustering}
def _inputs_phrase(inp):
    return f"a spatial statistics of {_fmt(inp.get('points'))} points, {_fmt(inp.get('area'))} square units and {_fmt(inp.get('distance'))} units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The clustering from these inputs is {_fmt(res['clustering'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The intensity is {_fmt(inp.get('points'))} over {_fmt(inp.get('area'))}, which is {_fmt(res['intensity'])}." , f"The mean spacing is one over twice the square root of {_fmt(res['intensity'])}, which is {_fmt(res['mean_spacing'])}." , f"The expected nearest neighbour is one half over the square root of {_fmt(res['intensity'])}, which is {_fmt(res['expected_nn'])}." ]
def alt_line(inp, res):
    return f"Check the clustering the other way: {_fmt(_r5(res['distance'] * res['intensity']))} from the rounded measures, which is the clustering." 
def alt_agrees(inp, res):
    return abs(res["clustering"] - _r5(res['distance'] * res['intensity'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"intensity {_fmt(res['intensity'])}", f"mean spacing {_fmt(res['mean_spacing'])}", f"expected nearest neighbour {_fmt(res['expected_nn'])}", f"clustering {_fmt(res['clustering'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10, 10001)
        v1 = rng.randrange(100, 1000001) / 100
        v2 = rng.randrange(10, 100001) / 100
        r = calc_compute({"points": v0, "area": v1, "distance": v2})
        if 'intensity' in r and r['intensity'] > 1:
            over += 1
    return f'100 seeded spatial statistics calculators: {over} with an intensity over one and {100 - over} at or under it.'

inputs = {'points': 400, 'area': 100, 'distance': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

