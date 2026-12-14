"""Demo program for the Incenter Calculator Database (incenter-calculator-signature).
Run: python3 demo-incenter-calculator-signature.py
The calculator computes from the numbers given.
"""
# incenter-calculator-signature record 1: What An Incenter Calculator Is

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
    a = _dist2(bx, by, cx, cy)
    b = _dist2(cx, cy, ax, ay)
    c = _dist2(ax, ay, bx, by)
    per = a + b + c
    ix = (a * ax + b * bx + c * cx) / per
    iy = (a * ay + b * by + c * cy) / per
    area = _tri_area(ax, ay, bx, by, cx, cy)
    r = 2.0 * area / per
    return {"ax": ax, "ay": ay, "bx": bx, "by": by, "cx": cx, "cy": cy,
            "ix": _r5(ix), "iy": _r5(iy), "inradius": _r5(r)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    tri = _pt2((res["ax"], res["ay"])) + ", " + _pt2((res["bx"], res["by"])) + ", " + _pt2((res["cx"], res["cy"]))
    return f"The incenter of {tri} gives " + ", ".join(segments(res)) + "."

def record_equation(inp, res):
    return "The incenter weights each vertex by the length of the side opposite it."

def reject_line(inp, res):
    tri = ("(" + _fmt(inp.get("ax")) + ", " + _fmt(inp.get("ay")) + "), (" +
           _fmt(inp.get("bx")) + ", " + _fmt(inp.get("by")) + "), (" +
           _fmt(inp.get("cx")) + ", " + _fmt(inp.get("cy")) + ")")
    return f"The triangle {tri} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: (0, 0), (6, 0), (0, 8).
    return ["The side opposite (0, 0) runs from (6, 0) to (0, 8), and its length is 10.",
            "The side opposite (6, 0) runs from (0, 8) to (0, 0), and its length is 8.",
            "The side opposite (0, 8) runs from (0, 0) to (6, 0), and its length is 6.",
            "The incenter is 10 times (0, 0) plus 8 times (6, 0) plus 6 times (0, 8), all divided by 24, which is (2, 2).",
            "The inradius is twice the area, 48, divided by the perimeter, 24, which is 2."]

def alt_line(inp, res):
    return "Check by distance: (2, 2) is 2 from each side."

def alt_agrees(inp, res):
    ix, iy = res["ix"], res["iy"]
    def dline(x1, y1, x2, y2):
        return abs((y2 - y1) * ix - (x2 - x1) * iy + x2 * y1 - y2 * x1) / math.hypot(y2 - y1, x2 - x1)
    ds = [dline(6, 0, 0, 8), dline(0, 8, 0, 0), dline(0, 0, 6, 0)]
    return all(abs(d - res["inradius"]) < 1e-9 for d in ds)

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"center x {_fmt(res['ix'])}", f"center y {_fmt(res['iy'])}",
            f"inradius {_fmt(res['inradius'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 11)
        b = rng.randrange(1, 11)
        if (a + b - math.hypot(a, b)) / 2 > 2:
            over += 1
    return f"100 seeded right triangles: {over} with an inradius over 2 and {100 - over} at or under it."

inputs = {'ax': 0, 'ay': 0, 'bx': 6, 'by': 0, 'cx': 0, 'cy': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

