"""Demo program for the 4D Geometry Calculator Database (4d-geometry-calculator-signature).
Run: python3 demo-4d-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# 4d-geometry-calculator-signature record 1: What A 4D Geometry Calculator Is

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
    vs = [inp.get(k) for k in ("x1", "y1", "z1", "w1", "x2", "y2", "z2", "w2")]
    for v in vs:
        if not _is_num(v):
            return {"error": "Each coordinate must be a number."}
    x1, y1, z1, w1, x2, y2, z2, w2 = vs
    d = math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2 + (z2 - z1) ** 2 + (w2 - w1) ** 2)
    return {"x1": x1, "y1": y1, "z1": z1, "w1": w1, "x2": x2, "y2": y2, "z2": z2, "w2": w2,
            "distance": _r5(d), "mx": _r5((x1 + x2) / 2), "my": _r5((y1 + y2) / 2),
            "mz": _r5((z1 + z2) / 2), "mw": _r5((w1 + w2) / 2)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"The distance from {_pt4((res['x1'], res['y1'], res['z1'], res['w1']))} to "
            f"{_pt4((res['x2'], res['y2'], res['z2'], res['w2']))} gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return (f"Distance is the square root of ({_fmt(res['x2'])} minus {_fmt(res['x1'])}) squared "
            f"plus ({_fmt(res['y2'])} minus {_fmt(res['y1'])}) squared "
            f"plus ({_fmt(res['z2'])} minus {_fmt(res['z1'])}) squared "
            f"plus ({_fmt(res['w2'])} minus {_fmt(res['w1'])}) squared.")

def reject_line(inp, res):
    return (f"The points ({_fmt(inp.get('x1'))}, {_fmt(inp.get('y1'))}, {_fmt(inp.get('z1'))}, {_fmt(inp.get('w1'))}) to "
            f"({_fmt(inp.get('x2'))}, {_fmt(inp.get('y2'))}, {_fmt(inp.get('z2'))}, {_fmt(inp.get('w2'))}) are rejected: {res['error']}")

def step_lines(inp, res):
    # Textbook case only: (1, 2, 3, 4) to (4, 6, 3, 4).
    return ["The differences are 3, 4, 0, and 0.",
            "The squares are 9, 16, 0, and 0, adding to 25.",
            "The square root of 25 is 5.",
            "The midpoint averages each pair: 2.5, 4, 3, and 4."]

def alt_line(inp, res):
    return "Check by the midpoint: the distance from (1, 2, 3, 4) to (2.5, 4, 3, 4) is 2.5, and twice 2.5 is 5."

def alt_agrees(inp, res):
    mid = (res["mx"], res["my"], res["mz"], res["mw"])
    half = math.sqrt((mid[0] - res["x1"]) ** 2 + (mid[1] - res["y1"]) ** 2 + (mid[2] - res["z1"]) ** 2 + (mid[3] - res["w1"]) ** 2)
    return abs(half * 2 - res["distance"]) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"distance {_fmt(res['distance'])}",
            f"midpoint ({_fmt(res['mx'])}, {_fmt(res['my'])}, {_fmt(res['mz'])}, {_fmt(res['mw'])})"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 11)
        b = rng.randrange(0, 11)
        if math.hypot(a, b) > 5:
            over += 1
    return f"100 seeded points in 4 dimensions: {over} with a distance over 5 and {100 - over} at or under it."

inputs = {'x1': 1, 'y1': 2, 'z1': 3, 'w1': 4, 'x2': 4, 'y2': 6, 'z2': 3, 'w2': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

