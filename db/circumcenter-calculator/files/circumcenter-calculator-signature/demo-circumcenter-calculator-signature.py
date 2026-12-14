"""Demo program for the Circumcenter Calculator Database (circumcenter-calculator-signature).
Run: python3 demo-circumcenter-calculator-signature.py
The calculator computes from the numbers given.
"""
# circumcenter-calculator-signature record 1: What A Circumcenter Calculator Is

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
    r = _dist2(ux, uy, ax, ay)
    return {"ax": ax, "ay": ay, "bx": bx, "by": by, "cx": cx, "cy": cy,
            "ux": _r5(ux), "uy": _r5(uy), "radius": _r5(r)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    tri = _pt2((res["ax"], res["ay"])) + ", " + _pt2((res["bx"], res["by"])) + ", " + _pt2((res["cx"], res["cy"]))
    return f"The circumcenter of {tri} gives " + ", ".join(segments(res)) + "."

def record_equation(inp, res):
    return "The circumcenter is the point the same distance from all three vertices."

def reject_line(inp, res):
    tri = ("(" + _fmt(inp.get("ax")) + ", " + _fmt(inp.get("ay")) + "), (" +
           _fmt(inp.get("bx")) + ", " + _fmt(inp.get("by")) + "), (" +
           _fmt(inp.get("cx")) + ", " + _fmt(inp.get("cy")) + ")")
    return f"The triangle {tri} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: (0, 0), (6, 0), (0, 8).
    return ["The hypotenuse of the right triangle runs from (6, 0) to (0, 8).",
            "Its midpoint is (3, 4).",
            "For a right triangle the circumcenter is the midpoint of the hypotenuse, so the circumcenter is (3, 4).",
            "The radius is the distance from (3, 4) to (0, 0), which is 5."]

def alt_line(inp, res):
    return "Check by distance: (3, 4) is 5 from (0, 0), 5 from (6, 0), and 5 from (0, 8)."

def alt_agrees(inp, res):
    ux, uy, r = res["ux"], res["uy"], res["radius"]
    for (x, y) in ((0, 0), (6, 0), (0, 8)):
        if abs(_dist2(ux, uy, x, y) - r) > 1e-9:
            return False
    return True

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"center x {_fmt(res['ux'])}", f"center y {_fmt(res['uy'])}",
            f"radius {_fmt(res['radius'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 11)
        b = rng.randrange(1, 11)
        if math.hypot(a, b) / 2 > 5:
            over += 1
    return f"100 seeded right triangles: {over} with a circumradius over 5 and {100 - over} at or under it."

inputs = {'ax': 0, 'ay': 0, 'bx': 6, 'by': 0, 'cx': 0, 'cy': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

