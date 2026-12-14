"""Demo program for the Lie Group Calculator Database (lie-group-calculator-signature).
Run: python3 demo-lie-group-calculator-signature.py
The calculator computes from the numbers given.
"""
# lie-group-calculator-signature record 1: What A Lie Group Calculator Is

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
    angle = inp.get("angle")
    radius = inp.get("radius")
    if not _is_num(angle) or angle < 0 or angle > 360:
        return {"error": "The angle must be a number from 0 to 360."}
    if not _is_num(radius) or radius < 0.1 or radius > 100000:
        return {"error": "The radius must be a number from 0.1 to 100000."}
    trace = _r5(2 * math.cos(math.radians(angle)))
    determinant = 1.0
    rotated_x = _r5(radius * math.cos(math.radians(angle)))
    rotated_y = _r5(radius * math.sin(math.radians(angle)))
    return {"angle": angle, "radius": radius, "trace": trace, "determinant": determinant, "rotated_x": rotated_x, "rotated_y": rotated_y}
def _inputs_phrase(inp):
    return f"a lie group calculator with angle {_fmt(inp.get('angle'))} and radius {_fmt(inp.get('radius'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The rotation trace is {_fmt(res['trace'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The rotation trace is {_fmt(res['trace'])}.", f"The determinant is {_fmt(res['determinant'])}.", f"The rotated x is {_fmt(res['rotated_x'])}."]
def alt_line(inp, res):
    return f"Check the rotation the other way: the rotated x squared plus the rotated y squared is {_fmt(_r5(res['rotated_x'] * res['rotated_x'] + res['rotated_y'] * res['rotated_y']))}, which is the radius squared."
def alt_agrees(inp, res):
    return abs(res["rotated_x"] ** 2 + res["rotated_y"] ** 2 - res["radius"] ** 2) <= 0.01 * max(1.0, res["radius"] ** 2)
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"rotation trace {_fmt(res['trace'])}", f"determinant {_fmt(res['determinant'])}", f"rotated x {_fmt(res['rotated_x'])}", f"rotated y {_fmt(res['rotated_y'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['angle'] = rng.randrange(0, 36000 + 1) / 100
        inp['radius'] = rng.randrange(10, 10000000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['trace'] > 1:
            over += 1
    return f'100 seeded lie group calculators: {over} with rotation trace over 1 and {100 - over} at or under it.'

inputs = {'angle': 60, 'radius': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

