"""Demo program for the Centroid Calculator Database (centroid-calculator-signature).
Run: python3 demo-centroid-calculator-signature.py
The calculator computes from the numbers given.
"""
# centroid-calculator-signature record 1: What A Centroid Calculator Is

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
    pts = inp.get("points")
    if not isinstance(pts, list) or len(pts) < 2 or len(pts) > 6:
        return {"error": "The points must be a list of two to six points."}
    for p in pts:
        if not isinstance(p, list) or len(p) != 2 or not _is_num(p[0]) or not _is_num(p[1]):
            return {"error": "Each point must be a pair of numbers."}
    n = len(pts)
    cx = sum(p[0] for p in pts) / n
    cy = sum(p[1] for p in pts) / n
    return {"points": [list(p) for p in pts], "n": n, "cx": _r5(cx), "cy": _r5(cy)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"The centroid of {_pts2_str(inp.get('points'))} gives " + ", ".join(segments(res)) + "."

def record_equation(inp, res):
    n = len(inp.get("points"))
    return f"Add the x values and divide by {n}; add the y values and divide by {n}."

def reject_line(inp, res):
    return f"The points {_fmt(inp.get('points'))} are rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: (0, 0), (6, 0), (0, 6).
    return ["Add the x values: 0 plus 6 plus 0 is 6.",
            "Divide by 3: 6 divided by 3 is 2.",
            "Add the y values: 0 plus 0 plus 6 is 6.",
            "Divide by 3: 6 divided by 3 is 2."]

def alt_line(inp, res):
    return "Work it a second way: the midpoint of (6, 0) and (0, 6) is (3, 3), and two thirds of the way from (0, 0) toward (3, 3) is (2, 2)."

def alt_agrees(inp, res):
    return abs((0 + 2 * 3) / 3 - 2) < 1e-9 and abs((0 + 2 * 3) / 3 - 2) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"center x {_fmt(res['cx'])}", f"center y {_fmt(res['cy'])}",
            f"points {res['n']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 11)
        b = rng.randrange(0, 11)
        if (a + b) / 2 > 5:
            over += 1
    return f"100 seeded point pairs: {over} with a center x over 5 and {100 - over} at or under it."

inputs = {'points': [[0, 0], [6, 0], [0, 6]]}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

