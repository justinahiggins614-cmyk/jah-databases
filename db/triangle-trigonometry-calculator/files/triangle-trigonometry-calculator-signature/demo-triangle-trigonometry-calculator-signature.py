"""Demo program for the Triangle Trigonometry Calculator Database (triangle-trigonometry-calculator-signature).
Run: python3 demo-triangle-trigonometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# triangle-trigonometry-calculator-signature record 1: What A Triangle Trigonometry Calculator Is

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
    a = inp.get("a")
    b = inp.get("b")
    if not _is_num(a) or a < 0:
        return {"error": "The first leg must be a number zero or larger."}
    if not _is_num(b) or b < 0:
        return {"error": "The second leg must be a number zero or larger."}
    if a == 0 and b == 0:
        return {"error": "At least one leg must be more than zero."}
    hyp = math.hypot(a, b)
    angle = math.degrees(math.atan2(b, a))
    angle2 = 90.0 - angle
    return {"a": a, "b": b, "hyp": _r5(hyp), "angle": _r5(angle),
            "angle2": _r5(angle2), "area": _r5(a * b / 2.0),
            "perimeter": _r5(a + b + hyp)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"A right triangle with legs {_fmt(res['a'])} and {_fmt(res['b'])} gives "
            + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return (f"The hypotenuse is the square root of {_fmt(res['a'])} squared plus "
            f"{_fmt(res['b'])} squared.")

def reject_line(inp, res):
    return (f"A right triangle with legs {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))} "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    # Textbook case only: legs 3 and 4.
    return ["The squares of the legs are 9 and 16, adding to 25.",
            "The square root of 25 is 5, so the hypotenuse is 5.",
            "The angle opposite the leg of 4 is the inverse tangent of 4 over 3, which is 53.13010 degrees.",
            "The other angle is 90 minus 53.13010, which is 36.86990 degrees.",
            "The area is half of 3 times 4, which is 6."]

def alt_line(inp, res):
    return "Check by sine and cosine: the sine of the angle is 4 over 5, which is 0.8, and the cosine is 3 over 5, which is 0.6, and 0.8 squared plus 0.6 squared is 1."

def alt_agrees(inp, res):
    return abs((res["b"] / res["hyp"]) ** 2 + (res["a"] / res["hyp"]) ** 2 - 1) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"hypotenuse {_fmt(res['hyp'])}", f"angle {_fmt(res['angle'])}",
            f"second angle {_fmt(res['angle2'])}", f"area {_fmt(res['area'])}",
            f"perimeter {_fmt(res['perimeter'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 11)
        b = rng.randrange(1, 11)
        if math.hypot(a, b) > 5:
            over += 1
    return f"100 seeded right triangles: {over} with a hypotenuse over 5 and {100 - over} at or under it."

inputs = {'a': 3, 'b': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

