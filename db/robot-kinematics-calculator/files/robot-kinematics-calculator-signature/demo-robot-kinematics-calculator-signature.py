"""Demo program for the Robot Kinematics Calculator Database (robot-kinematics-calculator-signature).
Run: python3 demo-robot-kinematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# robot-kinematics-calculator-signature record 1: What A Robot Kinematics Calculator Is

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
    l1 = inp.get("l1")
    l2 = inp.get("l2")
    t1 = inp.get("theta1")
    t2 = inp.get("theta2")
    if not _is_num(l1) or l1 <= 0:
        return {"error": "Each link length must be a number greater than zero."}
    if not _is_num(l2) or l2 <= 0:
        return {"error": "Each link length must be a number greater than zero."}
    if not _is_num(t1) or t1 < 0 or t1 > 360:
        return {"error": "Each angle must be a number from zero to three hundred and sixty."}
    if not _is_num(t2) or t2 < 0 or t2 > 360:
        return {"error": "Each angle must be a number from zero to three hundred and sixty."}
    x = _r5(l1 * math.cos(math.radians(t1)) + l2 * math.cos(math.radians(t1 + t2)))
    y = _r5(l1 * math.sin(math.radians(t1)) + l2 * math.sin(math.radians(t1 + t2)))
    return {"l1": l1, "l2": l2, "theta1": t1, "theta2": t2,
            "x": x, "y": y, "reach": _r5(math.sqrt(x * x + y * y))}

def _inputs_phrase(inp):
    return (f"Links of {_fmt(inp.get('l1'))} and {_fmt(inp.get('l2'))} at angles "
            f"{_fmt(inp.get('theta1'))} and {_fmt(inp.get('theta2'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The x is {_fmt(inp.get('l1'))} times the cosine of {_fmt(inp.get('theta1'))} plus "
            f"{_fmt(inp.get('l2'))} times the cosine of the sum, which is {_fmt(res['x'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The x is {_fmt(inp.get('l1'))} times the cosine of {_fmt(inp.get('theta1'))} plus {_fmt(inp.get('l2'))} times the cosine of the sum, which is {_fmt(res['x'])}.",
            f"The y is {_fmt(inp.get('l1'))} times the sine of {_fmt(inp.get('theta1'))} plus {_fmt(inp.get('l2'))} times the sine of the sum, which is {_fmt(res['y'])}.",
            f"The reach is the square root of x squared plus y squared, which is {_fmt(res['reach'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the reach squared is {_fmt(_r5(res['reach'] * res['reach']))} "
            f"against x squared plus y squared, {_fmt(_r5(res['x'] * res['x'] + res['y'] * res['y']))}.")

def alt_agrees(inp, res):
    return _r5(res["reach"] * res["reach"]) == _r5(res["x"] * res["x"] + res["y"] * res["y"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"x {_fmt(res['x'])}",
            f"y {_fmt(res['y'])}",
            f"reach {_fmt(res['reach'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        l1 = rng.randrange(1, 10)
        l2 = rng.randrange(1, 10)
        if l1 + l2 > 10:
            over += 1
    return f"100 seeded arms: {over} with a total length above ten and {100 - over} at or under it."

inputs = {'l1': 3, 'l2': 4, 'theta1': 0, 'theta2': 90}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

