"""Demo program for the Satellite Image Registration Calculator Database (satellite-image-registration-calculator-signature).
Run: python3 demo-satellite-image-registration-calculator-signature.py
The calculator computes from the numbers given.
"""
# satellite-image-registration-calculator-signature record 1: What A Satellite Image Registration Calculator Is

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
    x = inp.get("x_coord")
    y = inp.get("y_coord")
    th = inp.get("angle")
    tx = inp.get("shift_x")
    ty = inp.get("shift_y")
    for k, v, lo, hi in (("first coordinate", x, -100000, 100000), ("second coordinate", y, -100000, 100000), ("angle", th, -180, 180), ("shift east", tx, -10000, 10000), ("shift north", ty, -10000, 10000)):
        if not _is_num(v) or v < lo or v > hi:
            return {"error": "The " + k + " must be a number in its allowed range."}
    rad = _r5(math.radians(th))
    x2 = _r5(math.cos(rad) * x - math.sin(rad) * y + tx)
    y2 = _r5(math.sin(rad) * x + math.cos(rad) * y + ty)
    disp = _r5(math.sqrt(tx * tx + ty * ty))
    return {"x_coord": x, "y_coord": y, "angle": th, "shift_x": tx, "shift_y": ty,
            "new_x": x2, "new_y": y2, "shift_distance": disp, "angle_rad": rad}
def _inputs_phrase(inp):
    return f"a pixel at {_fmt(inp.get('x_coord'))} and {_fmt(inp.get('y_coord'))} turned by {_fmt(inp.get('angle'))} and shifted by {_fmt(inp.get('shift_x'))} east and {_fmt(inp.get('shift_y'))} north" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The new first coordinate is the cosine times the first coordinate less the sine times the second coordinate plus the shift east, which is {_fmt(res['new_x'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The angle in radians is the angle times pi over one hundred and eighty, which is {_fmt(res['angle_rad'])}." , f"The new first coordinate is the cosine times the first coordinate less the sine times the second coordinate plus the shift east, which is {_fmt(res['new_x'])}." , f"The new second coordinate is the sine times the first coordinate plus the cosine times the second coordinate plus the shift north, which is {_fmt(res['new_y'])}." ]
def alt_line(inp, res):
    return f"Check the shift distance the other way: the root of the shift east squared plus the shift north squared is {_fmt(_r5(math.sqrt(res['shift_x'] * res['shift_x'] + res['shift_y'] * res['shift_y'])))}, which is the shift distance." 
def alt_agrees(inp, res):
    return abs(res["shift_distance"] - _r5(math.sqrt(res["shift_x"] * res["shift_x"] + res["shift_y"] * res["shift_y"]))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"new first coordinate {_fmt(res['new_x'])}", f"new second coordinate {_fmt(res['new_y'])}", f"shift distance {_fmt(res['shift_distance'])}", f"angle in radians {_fmt(res['angle_rad'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        tx = rng.randrange(-1000000, 1000001) / 100
        if tx > 0:
            over += 1
    return f'100 seeded pixels: {over} shift east and {100 - over} shift west or stay level.'

inputs = {'x_coord': 10, 'y_coord': 20, 'angle': 90, 'shift_x': 5, 'shift_y': -3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

