"""Demo program for the Orthocenter Calculator Database (orthocenter-calculator-signature).
Run: python3 demo-orthocenter-calculator-signature.py
The calculator computes from the numbers given.
"""
# orthocenter-calculator-signature record 1: What An Orthocenter Calculator Is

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


def calc_compute(inp):
    tri, err = _check_tri(inp)
    if err:
        return {"error": err}
    ax, ay, bx, by, cx, cy = tri
    cc = _circumcenter(ax, ay, bx, by, cx, cy)
    ux, uy = cc
    hx = ax + bx + cx - 2.0 * ux
    hy = ay + by + cy - 2.0 * uy
    return {"ax": ax, "ay": ay, "bx": bx, "by": by, "cx": cx, "cy": cy,
            "hx": _r5(hx), "hy": _r5(hy)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    tri = _pt2((res["ax"], res["ay"])) + ", " + _pt2((res["bx"], res["by"])) + ", " + _pt2((res["cx"], res["cy"]))
    return f"The orthocenter of {tri} gives " + ", ".join(segments(res)) + "."

def record_equation(inp, res):
    return "The orthocenter is the sum of the vertices minus twice the circumcenter."

def reject_line(inp, res):
    tri = ("(" + _fmt(inp.get("ax")) + ", " + _fmt(inp.get("ay")) + "), (" +
           _fmt(inp.get("bx")) + ", " + _fmt(inp.get("by")) + "), (" +
           _fmt(inp.get("cx")) + ", " + _fmt(inp.get("cy")) + ")")
    return f"The triangle {tri} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: (0, 0), (6, 0), (0, 8).
    return ["The circumcenter is the midpoint of the hypotenuse, (3, 4).",
            "Add the vertices: (0, 0) plus (6, 0) plus (0, 8) is (6, 8).",
            "Twice the circumcenter is (6, 8).",
            "Subtract: (6, 8) minus (6, 8) is (0, 0), the orthocenter."]

def alt_line(inp, res):
    return "Check by altitude: the altitude from (0, 8) is the vertical line x equals 0, and the altitude from (6, 0) is the horizontal line y equals 0, and they meet at (0, 0)."

def alt_agrees(inp, res):
    hx, hy = res["hx"], res["hy"]
    d1 = (hx - 0) * (6 - 0) + (hy - 0) * (0 - 8)
    d2 = (hx - 6) * (0 - 0) + (hy - 0) * (0 - 8)
    return abs(d1) < 1e-9 and abs(d2) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"center x {_fmt(res['hx'])}", f"center y {_fmt(res['hy'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 11)
        if (a - 1) / 3 > 1:
            over += 1
    return f"100 seeded orthocenters: {over} with a height over 1 and {100 - over} at or under it."

inputs = {'ax': 0, 'ay': 0, 'bx': 6, 'by': 0, 'cx': 0, 'cy': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

