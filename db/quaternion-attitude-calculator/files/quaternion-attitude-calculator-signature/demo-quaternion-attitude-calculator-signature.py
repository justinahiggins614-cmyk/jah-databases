"""Demo program for the Quaternion Attitude Calculator Database (quaternion-attitude-calculator-signature).
Run: python3 demo-quaternion-attitude-calculator-signature.py
The calculator computes from the numbers given.
"""
# quaternion-attitude-calculator-signature record 1: What A Quaternion Attitude Calculator Is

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
    angle_deg = inp.get("angle_deg")
    axis_x = inp.get("axis_x")
    axis_y = inp.get("axis_y")
    axis_z = inp.get("axis_z")
    if not _is_num(angle_deg) or angle_deg < 0 or angle_deg > 360:
        return {"error": "The angle must be a number from zero to three hundred and sixty."}
    if not _is_num(axis_x) or axis_x < -1 or axis_x > 1:
        return {"error": "The axis x must be a number from minus one to one."}
    if not _is_num(axis_y) or axis_y < -1 or axis_y > 1:
        return {"error": "The axis y must be a number from minus one to one."}
    if not _is_num(axis_z) or axis_z < -1 or axis_z > 1:
        return {"error": "The axis z must be a number from minus one to one."}
    _norm = math.sqrt(axis_x * axis_x + axis_y * axis_y + axis_z * axis_z)
    if _norm == 0:
        return {"error": "The axis must have a nonzero length."}
    qw = _r5(math.cos(angle_deg * math.pi / 360))
    qx = _r5(axis_x / math.sqrt(axis_x * axis_x + axis_y * axis_y + axis_z * axis_z) * math.sin(angle_deg * math.pi / 360))
    qy = _r5(axis_y / math.sqrt(axis_x * axis_x + axis_y * axis_y + axis_z * axis_z) * math.sin(angle_deg * math.pi / 360))
    qz = _r5(axis_z / math.sqrt(axis_x * axis_x + axis_y * axis_y + axis_z * axis_z) * math.sin(angle_deg * math.pi / 360))
    return {"angle_deg": angle_deg, "axis_x": axis_x, "axis_y": axis_y, "axis_z": axis_z, "qw": qw, "qx": qx, "qy": qy, "qz": qz}
def _inputs_phrase(inp):
    return f"a quaternion attitude calculator with angle {_fmt(inp.get('angle_deg'))} degrees, axis x {_fmt(inp.get('axis_x'))}, axis y {_fmt(inp.get('axis_y'))} and axis z {_fmt(inp.get('axis_z'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From angle {_fmt(inp.get('angle_deg'))} degrees, axis x {_fmt(inp.get('axis_x'))}, axis y {_fmt(inp.get('axis_y'))} and axis z {_fmt(inp.get('axis_z'))}, the quaternion scalar is {_fmt(res['qw'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Quaternion scalar is the cosine of half the angle, which is {_fmt(res['qw'])}." , f"Quaternion x is the x axis share times the sine of half the angle, which is {_fmt(res['qx'])}." , f"Quaternion y is the y axis share times the sine of half the angle, which is {_fmt(res['qy'])}." ]
def alt_line(inp, res):
    return f"Check the quaternion scalar the other way: the cosine of half the angle, which is {_fmt(math.cos(res['angle_deg'] * math.pi / 360))}." 
def alt_agrees(inp, res):
    return abs(res["qw"] - (math.cos(res['angle_deg'] * math.pi / 360))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"quaternion scalar {_fmt(res['qw'])}", f"quaternion x {_fmt(res['qx'])}", f"quaternion y {_fmt(res['qy'])}", f"quaternion z {_fmt(res['qz'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(0, 361) / 1
        if s > 90:
            over += 1
    return f'100 seeded quaternion attitude calculators: {over} above 90 and {100 - over} at or under it.'

inputs = {'angle_deg': 90, 'axis_x': 0, 'axis_y': 0, 'axis_z': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

