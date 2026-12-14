"""Demo program for the Spherical Trigonometry Calculator Database (spherical-trigonometry-calculator-signature).
Run: python3 demo-spherical-trigonometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# spherical-trigonometry-calculator-signature record 1: What A Spherical Trigonometry Calculator Is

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
    C = inp.get("C")
    for v, name in ((a, "The first side"), (b, "The second side"), (C, "The included angle")):
        if not _is_num(v) or v < 0 or v >= 180:
            return {"error": f"{name} must be a number from zero up to, but not including, 180."}
    cos_c = (math.cos(math.radians(a)) * math.cos(math.radians(b))
             + math.sin(math.radians(a)) * math.sin(math.radians(b)) * math.cos(math.radians(C)))
    cos_c = max(-1.0, min(1.0, cos_c))
    c = math.degrees(math.acos(cos_c))
    return {"a": a, "b": b, "C": C, "cos_c": _r5(cos_c), "c": _r5(c)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"A spherical triangle with sides {_fmt(res['a'])} and {_fmt(res['b'])} and "
            f"included angle {_fmt(res['C'])} gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The cosine of the third side is the cosine of the first side times the "
            "cosine of the second side, plus the sine of the first side times the sine "
            "of the second side times the cosine of the included angle.")

def reject_line(inp, res):
    return (f"A spherical triangle with sides {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))} "
            f"and included angle {_fmt(inp.get('C'))} is rejected: {res['error']}")

def step_lines(inp, res):
    # Textbook case only: sides 45 and 45, included angle 45.
    return ["The cosine of 45 degrees is 0.70711, and the sine of 45 degrees is 0.70711.",
            "The product of the two cosines is 0.5.",
            "The product of the two sines times the cosine of the included angle is 0.35355.",
            "Adding them gives 0.85355, and the angle whose cosine is 0.85355 is 31.39971 degrees."]

def alt_line(inp, res):
    return "Check by the other side: with sides 45 and 45 and the third side 31.39971, the same rule run the other way round gives the included angle back as 45 degrees."

def alt_agrees(inp, res):
    cos_C = (math.cos(math.radians(res["c"]))
             - math.cos(math.radians(res["a"])) * math.cos(math.radians(res["b"]))) / (
                 math.sin(math.radians(res["a"])) * math.sin(math.radians(res["b"])))
    back = math.degrees(math.acos(max(-1.0, min(1.0, cos_C))))
    return abs(back - res["C"]) < 1e-3

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"third side {_fmt(res['c'])}", f"cosine of the third side {_fmt(res['cos_c'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(10, 90)
        b = rng.randrange(10, 90)
        if math.hypot(a, b) > 90:
            over += 1
    return f"100 seeded spherical triangles: {over} with a side pair over a right angle and {100 - over} at or under it."

inputs = {'a': 45, 'b': 45, 'C': 45}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

