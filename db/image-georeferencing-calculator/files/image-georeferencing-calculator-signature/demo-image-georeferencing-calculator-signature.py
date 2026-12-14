"""Demo program for the Image Georeferencing Calculator Database (image-georeferencing-calculator-signature).
Run: python3 demo-image-georeferencing-calculator-signature.py
The calculator computes from the numbers given.
"""
# image-georeferencing-calculator-signature record 1: What An Image Georeferencing Calculator Is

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
    X0 = inp.get("origin_x")
    Y0 = inp.get("origin_y")
    c = inp.get("col")
    r = inp.get("row")
    res = inp.get("resolution")
    for k, v, lo, hi in (("origin east", X0, -10000000, 10000000), ("origin north", Y0, -10000000, 10000000), ("column", c, 0, 1000000), ("row", r, 0, 1000000), ("resolution", res, 0.01, 10000)):
        if not _is_num(v) or v < lo or v > hi:
            return {"error": "The " + k + " must be a number in its allowed range."}
    if not _is_whole(c) or not _is_whole(r):
        return {"error": "The column and the row must be whole numbers."}
    X = _r5(X0 + c * res)
    Y = _r5(Y0 - r * res)
    dist = _r5(math.sqrt((X - X0) * (X - X0) + (Y - Y0) * (Y - Y0)))
    area = _r5(res * res)
    return {"origin_x": X0, "origin_y": Y0, "col": int(c), "row": int(r), "resolution": res,
            "easting": X, "northing": Y, "distance_from_origin": dist, "pixel_area": area}
def _inputs_phrase(inp):
    return f"a picture whose origin is {_fmt(inp.get('origin_x'))} east and {_fmt(inp.get('origin_y'))} north, at column {_fmt(inp.get('col'))} and row {_fmt(inp.get('row'))} with resolution {_fmt(inp.get('resolution'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The easting is the origin east plus the column times the resolution, which is {_fmt(res['easting'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The easting is the origin east plus the column times the resolution, which is {_fmt(res['easting'])}." , f"The northing is the origin north less the row times the resolution, which is {_fmt(res['northing'])}." , f"The distance from the origin is the root of the east shift squared plus the north shift squared, which is {_fmt(res['distance_from_origin'])}." ]
def alt_line(inp, res):
    return f"Check the pixel area the other way: the resolution squared is {_fmt(_r5(res['resolution'] * res['resolution']))}, which is the pixel area." 
def alt_agrees(inp, res):
    return abs(res["pixel_area"] - _r5(res["resolution"] * res["resolution"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"easting {_fmt(res['easting'])}", f"northing {_fmt(res['northing'])}", f"distance from origin {_fmt(res['distance_from_origin'])}", f"pixel area {_fmt(res['pixel_area'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(0, 1000001)
        if c * 10 > 1000000:
            over += 1
    return f'100 seeded pixels: {over} sit more than a million east of the origin and {100 - over} sit closer.'

inputs = {'origin_x': 500000, 'origin_y': 4000000, 'col': 100, 'row': 50, 'resolution': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

