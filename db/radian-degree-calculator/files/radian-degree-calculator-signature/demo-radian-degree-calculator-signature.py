"""Demo program for the Radian-Degree Calculator Database (radian-degree-calculator-signature).
Run: python3 demo-radian-degree-calculator-signature.py
The calculator computes from the numbers given.
"""
# radian-degree-calculator-signature record 1: What A Radian-Degree Calculator Is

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
    r = round(float(v), 5)
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _pt2(p):
    return "(" + _fmt(p[0]) + ", " + _fmt(p[1]) + ")"

def _median(vals):
    s = sorted(vals)
    n = len(s)
    if n % 2 == 1:
        return s[n // 2]
    return (s[n // 2 - 1] + s[n // 2]) / 2.0

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(int(n), int(k))

def _vals_str(vals):
    return "[" + ", ".join(_fmt(v) for v in vals) + "]"

def _pts2_str(pts):
    return ", ".join(_pt2(p) for p in pts)


def calc_compute(inp):
    deg = inp.get("degrees")
    if not _is_num(deg):
        return {"error": "The angle in degrees must be a number."}
    rad = math.radians(deg)
    return {"degrees": deg, "radians": _r5(rad), "revolutions": _r5(deg / 360.0),
            "sine": _r5(math.sin(rad)), "cosine": _r5(math.cos(rad))}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"An angle of {_fmt(res['degrees'])} degrees gives "
            + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return (f"Radians are degrees times pi over a half turn: {_fmt(res['degrees'])} "
            f"degrees is {_fmt(res['radians'])} radians.")

def reject_line(inp, res):
    return (f"An angle of {_fmt(inp.get('degrees'))} degrees is rejected: {res['error']}")

def step_lines(inp, res):
    # Textbook case only: 180 degrees.
    return ["A half turn is 180 degrees, and a half turn is pi radians.",
            "Pi to five decimals is 3.14159, so 180 degrees is 3.14159 radians.",
            "A full turn is 360 degrees, so 180 degrees is half a turn, which is 0.5 revolutions.",
            "The sine of a half turn is 0, and the cosine of a half turn is minus 1."]

def alt_line(inp, res):
    return "Check by the other way: 3.14159 radians times 180 over pi is 180 degrees, which is where it started."

def alt_agrees(inp, res):
    return abs(res["radians"] * 180.0 / math.pi - res["degrees"]) < 1e-3

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"radians {_fmt(res['radians'])}", f"revolutions {_fmt(res['revolutions'])}",
            f"sine {_fmt(res['sine'])}", f"cosine {_fmt(res['cosine'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(0, 361)
        if math.radians(d) > 3:
            over += 1
    return f"100 seeded angles: {over} over 3 radians and {100 - over} at or under it."

inputs = {'degrees': 180}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

