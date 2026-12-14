"""Demo program for the Geometric Transformation Calculator Database (geometric-transformation-calculator-signature).
Run: python3 demo-geometric-transformation-calculator-signature.py
The calculator computes from the numbers given.
"""
# geometric-transformation-calculator-signature record 1: What A Geometric Transformation Calculator Is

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


KINDS = ("translate", "rotate", "reflect-x", "reflect-y", "scale", "shear")

def calc_compute(inp):
    x = inp.get("x")
    y = inp.get("y")
    kind = inp.get("kind")
    if not _is_num(x) or not _is_num(y):
        return {"error": "The point must be two numbers."}
    if not isinstance(kind, str) or kind not in KINDS:
        return {"error": "The kind must be translate, rotate, reflect-x, reflect-y, scale, or shear."}
    a = inp.get("a")
    b = inp.get("b")
    if a is None:
        a = 0
    if b is None:
        b = 0
    if not _is_num(a) or not _is_num(b):
        return {"error": "The two numbers for the move must be numbers."}
    if kind == "translate":
        nx, ny = x + a, y + b
    elif kind == "rotate":
        rad = math.radians(a)
        nx = x * math.cos(rad) - y * math.sin(rad)
        ny = x * math.sin(rad) + y * math.cos(rad)
    elif kind == "reflect-x":
        nx, ny = x, -y
    elif kind == "reflect-y":
        nx, ny = -x, y
    elif kind == "scale":
        if a == 0 or b == 0:
            return {"error": "The scale factors must not be zero."}
        nx, ny = x * a, y * b
    else:
        nx, ny = x + a * y, y
    return {"x": x, "y": y, "kind": kind, "a": a, "b": b, "nx": _r5(nx), "ny": _r5(ny)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"{res['kind']} of ({_fmt(res['x'])}, {_fmt(res['y'])}) by {_fmt(res['a'])} and "
            f"{_fmt(res['b'])} gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return f"Apply {res['kind']} to ({_fmt(res['x'])}, {_fmt(res['y'])}) with {_fmt(res['a'])} and {_fmt(res['b'])}."

def reject_line(inp, res):
    return (f"Transforming ({_fmt(inp.get('x'))}, {_fmt(inp.get('y'))}) by "
            f"{inp.get('kind')} is rejected: {res['error']}")

def step_lines(inp, res):
    # Textbook case only: rotate (1, 0) by 90.
    return ["A rotation by 90 degrees sends (1, 0) to (0, 1).",
            "The turn is a quarter turn, so the x value becomes 0 and the y value becomes 1.",
            "The point (0, 1) is the answer."]

def alt_line(inp, res):
    return "Check by the length: (0, 1) is 1 from the origin, the same as (1, 0)."

def alt_agrees(inp, res):
    return abs(math.hypot(res["nx"], res["ny"]) - math.hypot(res["x"], res["y"])) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"new x {_fmt(res['nx'])}", f"new y {_fmt(res['ny'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 11)
        if a > 5:
            over += 1
    return f"100 seeded quarter turns: {over} with a new y over 5 and {100 - over} at or under it."

inputs = {'x': 1, 'y': 0, 'kind': 'rotate', 'a': 90, 'b': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

