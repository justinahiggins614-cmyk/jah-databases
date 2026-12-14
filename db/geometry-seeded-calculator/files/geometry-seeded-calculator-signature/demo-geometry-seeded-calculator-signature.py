"""Demo program for the Geometry Seeded Calculator Database (geometry-seeded-calculator-signature).
Run: python3 demo-geometry-seeded-calculator-signature.py
The calculator computes from the numbers given.
"""
# geometry-seeded-calculator-signature record 1: What A Geometry Seeded Calculator Is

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
    sid = inp.get("sides")
    len_ = inp.get("length")
    pts = inp.get("points")
    if not _is_whole(sid) or sid < 3 or sid > 12:
        return {"error": "The sides must be a whole number from three to twelve."}
    if not _is_num(len_) or len_ < 1 or len_ > 100:
        return {"error": "The length must be a number from one to one hundred."}
    if not _is_whole(pts) or pts < 10 or pts > 1000:
        return {"error": "The points must be a whole number from ten to one thousand."}
    perim = _r5(sid * len_)
    area = _r5(sid * len_ * len_ / (4 * math.tan(math.pi / sid)))
    per_side = _r5(pts / sid)
    angle = _r5((sid - 2) * 180 / sid)
    return {"sides": sid, "length": len_, "points": pts,
            "perimeter": perim, "polygon_area": area,
            "points_per_side": per_side, "interior_angle": angle}
def _inputs_phrase(inp):
    return f"a polygon of {_fmt(inp.get('sides'))} sides with length {_fmt(inp.get('length'))} and {_fmt(inp.get('points'))} points" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The perimeter is {_fmt(inp.get('sides'))} times {_fmt(inp.get('length'))}, which is {_fmt(res['perimeter'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The perimeter is {_fmt(inp.get('sides'))} times {_fmt(inp.get('length'))}, which is {_fmt(res['perimeter'])}." , f"The polygon area is {_fmt(inp.get('sides'))} times {_fmt(inp.get('length'))} times {_fmt(inp.get('length'))} over four times the tangent of pi over {_fmt(inp.get('sides'))}, which is {_fmt(res['polygon_area'])}." , f"The points per side are {_fmt(inp.get('points'))} over {_fmt(inp.get('sides'))}, which is {_fmt(res['points_per_side'])}." ]
def alt_line(inp, res):
    return f"Check the length the other way: the perimeter over the sides is {_fmt(_r5(res['perimeter'] / res['sides']))}, which is the length." 
def alt_agrees(inp, res):
    return abs(res["length"] - res["perimeter"] / res["sides"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"perimeter {_fmt(res['perimeter'])}", f"polygon area {_fmt(res['polygon_area'])}", f"points per side {_fmt(res['points_per_side'])}", f"interior angle {_fmt(res['interior_angle'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"sides": rng.randrange(3, 13), "length": rng.randrange(100, 10001) / 100, "points": rng.randrange(10, 1001)}
        res = calc_compute(inp)
        if res["perimeter"] > 100:
            over += 1
    return f'100 seeded geometry seeded calculators: {over} over one hundred length units in perimeter and {100 - over} at or under one hundred length units in perimeter.'

inputs = {'sides': 6, 'length': 10, 'points': 60}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

