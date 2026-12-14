"""Demo program for the SLAM Calculator Database (slam-calculator-signature).
Run: python3 demo-slam-calculator-signature.py
The calculator computes from the numbers given.
"""
# slam-calculator-signature record 1: What A SLAM Calculator Is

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
    width = inp.get("map_width")
    height = inp.get("map_height")
    res = inp.get("resolution")
    feats = inp.get("features")
    if not _is_whole(width) or width < 1 or width > 1000:
        return {"error": "The map width must be a whole number from one to one thousand."}
    if not _is_whole(height) or height < 1 or height > 1000:
        return {"error": "The map height must be a whole number from one to one thousand."}
    if not _is_num(res) or res <= 0 or res > 10:
        return {"error": "The resolution must be a number greater than zero and no more than ten."}
    if not _is_whole(feats) or feats < 0 or feats > 100000:
        return {"error": "The features must be a whole number from zero to one hundred thousand."}
    cells = width * height
    width_m = _r5(width * res)
    height_m = _r5(height * res)
    area = _r5(width_m * height_m)
    density = _r5(feats / area) if area > 0 else 0.0
    return {"map_width": int(width), "map_height": int(height), "resolution": res,
            "features": int(feats), "total_cells": cells, "map_width_m": width_m,
            "map_height_m": height_m, "map_area": area, "feature_density": density}
def _inputs_phrase(inp):
    return f"a map of {_fmt(inp.get('map_width'))} by {_fmt(inp.get('map_height'))} cells at {_fmt(inp.get('resolution'))} metres per cell with {_fmt(inp.get('features'))} features" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total cells are {_fmt(inp.get('map_width'))} times {_fmt(inp.get('map_height'))}, which is {_fmt(res['total_cells'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total cells are {_fmt(inp.get('map_width'))} times {_fmt(inp.get('map_height'))}, which is {_fmt(res['total_cells'])}." , f"The map width is {_fmt(inp.get('map_width'))} times {_fmt(inp.get('resolution'))}, which is {_fmt(res['map_width_m'])}." , f"The map area is {_fmt(res['map_width_m'])} times {_fmt(res['map_height_m'])}, which is {_fmt(res['map_area'])}." ]
def alt_line(inp, res):
    return f"Check the area the other way: the total cells times the resolution squared is {_fmt(_r5(res['total_cells'] * res['resolution'] * res['resolution']))}, the map area." 
def alt_agrees(inp, res):
    return abs(res["map_area"] - res["total_cells"] * res["resolution"] * res["resolution"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total cells {_fmt(res['total_cells'])}", f"map width {_fmt(res['map_width_m'])}", f"map height {_fmt(res['map_height_m'])}", f"map area {_fmt(res['map_area'])}", f"feature density {_fmt(res['feature_density'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(1, 101)
        h = rng.randrange(1, 101)
        r = rng.randrange(1, 101) / 100
        if w * h * r * r > 1000:
            over += 1
    return f'100 seeded maps: {over} with more than a thousand square metres of area and {100 - over} at or under it.'

inputs = {'map_width': 100, 'map_height': 80, 'resolution': 0.5, 'features': 400}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

