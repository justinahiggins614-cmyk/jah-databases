"""Demo program for the Inverse Kinematics Calculator Database (inverse-kinematics-calculator-signature).
Run: python3 demo-inverse-kinematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# inverse-kinematics-calculator-signature record 1: What An Inverse Kinematics Calculator Is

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
    x = inp.get("x")
    y = inp.get("y")
    if not _is_num(l1) or l1 <= 0:
        return {"error": "Each link length must be a number greater than zero."}
    if not _is_num(l2) or l2 <= 0:
        return {"error": "Each link length must be a number greater than zero."}
    if not _is_num(x):
        return {"error": "Each target coordinate must be a number."}
    if not _is_num(y):
        return {"error": "Each target coordinate must be a number."}
    d_raw = math.sqrt(x * x + y * y)
    if d_raw < abs(l1 - l2) or d_raw > l1 + l2:
        return {"error": "The target must be within reach of the arm."}
    c = (x * x + y * y - l1 * l1 - l2 * l2) / (2 * l1 * l2)
    c = max(-1.0, min(1.0, c))
    elbow = _r5(math.degrees(math.acos(c)))
    shoulder = _r5(math.degrees(math.atan2(y, x) - math.atan2(l2 * math.sin(math.radians(elbow)), l1 + l2 * math.cos(math.radians(elbow)))))
    return {"l1": l1, "l2": l2, "x": x, "y": y,
            "elbow_angle": elbow, "shoulder_angle": shoulder,
            "distance": _r5(d_raw)}

def _inputs_phrase(inp):
    return (f"Links of {_fmt(inp.get('l1'))} and {_fmt(inp.get('l2'))} reaching for "
            f"({_fmt(inp.get('x'))}, {_fmt(inp.get('y'))})")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The elbow angle is the angle whose cosine is the distance squared minus the link "
            f"squares over twice the link product, which is {_fmt(res['elbow_angle'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The distance is the square root of {_fmt(inp.get('x'))} squared plus {_fmt(inp.get('y'))} squared, which is {_fmt(res['distance'])}.",
            f"The elbow angle is the angle whose cosine is the distance squared minus the link squares over twice the link product, which is {_fmt(res['elbow_angle'])}.",
            f"The shoulder angle is the target angle minus the elbow offset, which is {_fmt(res['shoulder_angle'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the cosine of the elbow angle is "
            f"{_fmt(_r5(math.cos(math.radians(res['elbow_angle']))))} against the distance squared "
            f"minus the link squares over twice the link product, "
            f"{_fmt(_r5((res['distance'] * res['distance'] - inp.get('l1') * inp.get('l1') - inp.get('l2') * inp.get('l2')) / (2 * inp.get('l1') * inp.get('l2'))))}.")

def alt_agrees(inp, res):
    return _r5(math.cos(math.radians(res["elbow_angle"]))) == _r5((res["distance"] * res["distance"] - inp.get("l1") * inp.get("l1") - inp.get("l2") * inp.get("l2")) / (2 * inp.get("l1") * inp.get("l2")))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"elbow angle {_fmt(res['elbow_angle'])}",
            f"shoulder angle {_fmt(res['shoulder_angle'])}",
            f"distance {_fmt(res['distance'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        l1 = rng.randrange(1, 10)
        l2 = rng.randrange(1, 10)
        if l1 + l2 > 10:
            over += 1
    return f"100 seeded targets: {over} with a reach above ten and {100 - over} at or under it."

inputs = {'l1': 3, 'l2': 4, 'x': 3, 'y': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

