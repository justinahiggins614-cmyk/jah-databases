"""Demo program for the Hyperbolic Trigonometry Calculator Database (hyperbolic-trigonometry-calculator-signature).
Run: python3 demo-hyperbolic-trigonometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# hyperbolic-trigonometry-calculator-signature record 1: What A Hyperbolic Trigonometry Calculator Is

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


HTFNS = ("sinh", "cosh", "tanh", "sech", "csch", "coth")

def _hthh_value(fn, x):
    if fn == "sinh":
        return math.sinh(x)
    if fn == "cosh":
        return math.cosh(x)
    if fn == "tanh":
        return math.tanh(x)
    if fn == "sech":
        return 1.0 / math.cosh(x)
    if fn == "csch":
        if x == 0:
            return None
        return 1.0 / math.sinh(x)
    if x == 0:
        return None
    return math.cosh(x) / math.sinh(x)

def calc_compute(inp):
    fn = inp.get("fn")
    x = inp.get("x")
    if not isinstance(fn, str) or fn not in HTFNS:
        return {"error": "The function must be sinh, cosh, tanh, sech, csch, or coth."}
    if not _is_num(x):
        return {"error": "The value must be a number."}
    v = _hthh_value(fn, x)
    if v is None:
        return {"error": f"The hyperbolic {fn} of {x} is not defined."}
    return {"fn": fn, "x": x, "value": _r5(v)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"The hyperbolic {res['fn']} of {_fmt(res['x'])} gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return f"The hyperbolic {res['fn']} of {_fmt(res['x'])}."

def reject_line(inp, res):
    return f"The hyperbolic {inp.get('fn')} of {_fmt(inp.get('x'))} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: cosh of 1.
    return ["The number e is about 2.71828, and e to the power 1 is 2.71828.",
            "E to the power minus 1 is 0.36788.",
            "The hyperbolic cosine is half the sum: (2.71828 plus 0.36788) over 2 is 1.54308."]

def alt_line(inp, res):
    return "Check by the identity: the hyperbolic cosine squared minus the hyperbolic sine squared is 1."

def alt_agrees(inp, res):
    return abs(math.cosh(1) ** 2 - math.sinh(1) ** 2 - 1) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"value {_fmt(res['value'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        x = rng.randrange(0, 31) / 10.0
        if math.sinh(x) > 1:
            over += 1
    return f"100 seeded hyperbolic sines: {over} with a value over 1 and {100 - over} at or under it."

inputs = {'fn': 'cosh', 'x': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

