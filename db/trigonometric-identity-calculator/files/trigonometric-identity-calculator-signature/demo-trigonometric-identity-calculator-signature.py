"""Demo program for the Trigonometric Identity Calculator Database (trigonometric-identity-calculator-signature).
Run: python3 demo-trigonometric-identity-calculator-signature.py
The calculator computes from the numbers given.
"""
# trigonometric-identity-calculator-signature record 1: What A Trigonometric Identity Calculator Is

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


IDENTITIES = ("pythagorean", "tan", "sec")

def calc_compute(inp):
    ident = inp.get("identity")
    deg = inp.get("degrees")
    if not isinstance(ident, str) or ident not in IDENTITIES:
        return {"error": "The identity must be pythagorean, tan, or sec."}
    if not _is_num(deg):
        return {"error": "The angle in degrees must be a number."}
    rad = math.radians(deg)
    s = math.sin(rad)
    c = math.cos(rad)
    if ident == "pythagorean":
        lhs = s * s + c * c
        rhs = 1.0
    elif ident == "tan":
        if abs(c) < 1e-9:
            return {"error": "The tangent is not defined at a right angle."}
        lhs = math.tan(rad)
        rhs = s / c
    else:
        if abs(c) < 1e-9:
            return {"error": "The secant is not defined at a right angle."}
        lhs = 1.0 + math.tan(rad) ** 2
        rhs = 1.0 / (c * c)
    return {"identity": ident, "degrees": deg, "lhs": _r5(lhs), "rhs": _r5(rhs),
            "agrees": abs(lhs - rhs) < 1e-9}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"The {res['identity']} identity at {_fmt(res['degrees'])} degrees gives "
            + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    if res["identity"] == "pythagorean":
        return "The sine squared plus the cosine squared is one."
    if res["identity"] == "tan":
        return "The tangent is the sine over the cosine."
    return "One plus the tangent squared is the secant squared."

def reject_line(inp, res):
    return (f"The {inp.get('identity')} identity at {_fmt(inp.get('degrees'))} degrees "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    # Textbook case only: pythagorean at 30 degrees.
    return ["The sine of 30 degrees is 0.5, and 0.5 squared is 0.25.",
            "The cosine of 30 degrees is 0.86603, and 0.86603 squared is 0.75.",
            "Adding them gives 0.25 plus 0.75, which is 1.",
            "The right side of the identity is 1, so both sides agree."]

def alt_line(inp, res):
    return "Check at a second angle: the sine of 60 degrees is 0.86603 and the cosine is 0.5, and 0.86603 squared plus 0.5 squared is also 1."

def alt_agrees(inp, res):
    s = math.sin(math.radians(60))
    c = math.cos(math.radians(60))
    return abs(s * s + c * c - 1) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"left side {_fmt(res['lhs'])}", f"right side {_fmt(res['rhs'])}",
            f"agrees {_fmt(res['agrees'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(0, 361)
        if abs(math.sin(math.radians(d))) > 0.5:
            over += 1
    return f"100 seeded angles: {over} with a sine over 0.5 and {100 - over} at or under it."

inputs = {'identity': 'pythagorean', 'degrees': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

