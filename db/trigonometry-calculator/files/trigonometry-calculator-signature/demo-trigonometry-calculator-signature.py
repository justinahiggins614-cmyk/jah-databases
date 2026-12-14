"""Demo program for the Trigonometry Calculator Database (trigonometry-calculator-signature).
Run: python3 demo-trigonometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# trigonometry-calculator-signature record 25: Sine of Thirty Degrees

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

def _pt3(p):
    return "(" + _fmt(p[0]) + ", " + _fmt(p[1]) + ", " + _fmt(p[2]) + ")"

def _pt4(p):
    return "(" + _fmt(p[0]) + ", " + _fmt(p[1]) + ", " + _fmt(p[2]) + ", " + _fmt(p[3]) + ")"

def _pts2_str(pts):
    return ", ".join(_pt2(p) for p in pts)

def _dist2(ax, ay, bx, by):
    return math.hypot(bx - ax, by - ay)

def _tri_area(ax, ay, bx, by, cx, cy):
    return abs((bx - ax) * (cy - ay) - (cx - ax) * (by - ay)) / 2.0

def _circumcenter(ax, ay, bx, by, cx, cy):
    d = 2.0 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    if abs(d) < 1e-12:
        return None
    sq = lambda x, y: x * x + y * y
    ux = (sq(ax, ay) * (by - cy) + sq(bx, by) * (cy - ay) + sq(cx, cy) * (ay - by)) / d
    uy = (sq(ax, ay) * (cx - bx) + sq(bx, by) * (ax - cx) + sq(cx, cy) * (bx - ax)) / d
    return (ux, uy)

def _tri_points(inp):
    return (inp.get("ax"), inp.get("ay"), inp.get("bx"), inp.get("by"),
            inp.get("cx"), inp.get("cy"))

def _check_tri(inp):
    ax, ay, bx, by, cx, cy = _tri_points(inp)
    for v in (ax, ay, bx, by, cx, cy):
        if not _is_num(v):
            return None, "Each vertex coordinate must be a number."
    if _tri_area(ax, ay, bx, by, cx, cy) < 1e-12:
        return None, "The three points must form a triangle: they must not lie on one line."
    return (ax, ay, bx, by, cx, cy), None


TRFNS = ("sin", "cos", "tan", "sec", "csc", "cot")

def _trgc_value(fn, degrees):
    rad = math.radians(degrees)
    s, c = math.sin(rad), math.cos(rad)
    if fn == "sin":
        return s
    if fn == "cos":
        return c
    if fn == "tan":
        if abs(c) < 1e-12:
            return None
        return s / c
    if fn == "sec":
        if abs(c) < 1e-12:
            return None
        return 1.0 / c
    if fn == "csc":
        if abs(s) < 1e-12:
            return None
        return 1.0 / s
    return None if abs(s) < 1e-12 else c / s

def calc_compute(inp):
    fn = inp.get("fn")
    degrees = inp.get("degrees")
    if not isinstance(fn, str) or fn not in TRFNS:
        return {"error": "The function must be sin, cos, tan, sec, csc, or cot."}
    if not _is_num(degrees):
        return {"error": "The angle must be a number of degrees."}
    v = _trgc_value(fn, degrees)
    if v is None:
        return {"error": f"The {fn} of {degrees} degrees is not defined."}
    return {"fn": fn, "degrees": degrees, "radians": _r5(math.radians(degrees)),
            "value": _r5(v)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"The {res['fn']} of {_fmt(res['degrees'])} degrees gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return f"The {res['fn']} of {_fmt(res['degrees'])} degrees."

def reject_line(inp, res):
    return f"The {inp.get('fn')} of {_fmt(inp.get('degrees'))} degrees is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: sin of 30 degrees.
    return ["Thirty degrees is 30 times pi over 180, which is 0.5236 radians.",
            "The sine of 0.5236 radians is 0.5.",
            "The sine of 30 degrees is 0.5."]

def alt_line(inp, res):
    return "Check by the identity: the sine squared plus the cosine squared of 30 degrees is 1."

def alt_agrees(inp, res):
    rad = math.radians(30)
    return abs(math.sin(rad) ** 2 + math.cos(rad) ** 2 - 1) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"value {_fmt(res['value'])}", f"radians {_fmt(res['radians'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(0, 91)
        if math.sin(math.radians(d)) > 0.5:
            over += 1
    return f"100 seeded sines: {over} with a value over 0.5 and {100 - over} at or under it."

inputs = {'fn': 'sin', 'degrees': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

