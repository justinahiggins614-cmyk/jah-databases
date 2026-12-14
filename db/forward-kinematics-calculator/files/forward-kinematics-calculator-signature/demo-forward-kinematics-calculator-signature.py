"""Demo program for the Forward Kinematics Calculator Database (forward-kinematics-calculator-signature).
Run: python3 demo-forward-kinematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# forward-kinematics-calculator-signature record 1: What A Forward Kinematics Calculator Is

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
    l3 = inp.get("l3")
    t1 = inp.get("theta1")
    t2 = inp.get("theta2")
    t3 = inp.get("theta3")
    for key, val in (("l1", l1), ("l2", l2), ("l3", l3)):
        if not _is_num(val) or val <= 0:
            return {"error": "Each link length must be a number greater than zero."}
    for key, val in (("theta1", t1), ("theta2", t2), ("theta3", t3)):
        if not _is_num(val) or val < 0 or val > 360:
            return {"error": "Each angle must be a number from zero to three hundred and sixty."}
    a1 = math.radians(t1)
    a2 = math.radians(t1 + t2)
    a3 = math.radians(t1 + t2 + t3)
    x = _r5(l1 * math.cos(a1) + l2 * math.cos(a2) + l3 * math.cos(a3))
    y = _r5(l1 * math.sin(a1) + l2 * math.sin(a2) + l3 * math.sin(a3))
    return {"l1": l1, "l2": l2, "l3": l3, "theta1": t1, "theta2": t2, "theta3": t3,
            "x": x, "y": y, "reach": _r5(math.sqrt(x * x + y * y))}

def _inputs_phrase(inp):
    return (f"Links of {_fmt(inp.get('l1'))}, {_fmt(inp.get('l2'))}, and {_fmt(inp.get('l3'))} "
            f"at angles {_fmt(inp.get('theta1'))}, {_fmt(inp.get('theta2'))}, and {_fmt(inp.get('theta3'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The x is the sum of each link times the cosine of its cumulative angle, "
            f"which is {_fmt(res['x'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The x is the sum of each link times the cosine of its cumulative angle, which is {_fmt(res['x'])}.",
            f"The y is the sum of each link times the sine of its cumulative angle, which is {_fmt(res['y'])}.",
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
        l3 = rng.randrange(1, 10)
        if l1 + l2 + l3 > 15:
            over += 1
    return f"100 seeded arms: {over} with a total length above fifteen and {100 - over} at or under it."

inputs = {'l1': 6, 'l2': 2, 'l3': 6, 'theta1': 0, 'theta2': 180, 'theta3': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

