"""Demo program for the Spatial Mapping Calculator Database (spatial-mapping-calculator-signature).
Run: python3 demo-spatial-mapping-calculator-signature.py
The calculator computes from the numbers given.
"""
# spatial-mapping-calculator-signature record 1: What A Spatial Mapping Calculator Is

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
    x = inp.get("x")
    y = inp.get("y")
    scale = inp.get("scale")
    angle = inp.get("angle")
    dx = inp.get("dx")
    dy = inp.get("dy")
    for v in (x, y, scale, angle, dx, dy):
        if not _is_num(v):
            return {"error": "Each mapping number must be a number."}
    if scale <= 0:
        return {"error": "The scale must be larger than zero."}
    rad = math.radians(angle)
    co, si = math.cos(rad), math.sin(rad)
    mx = scale * (x * co - y * si) + dx
    my = scale * (x * si + y * co) + dy
    return {"x": x, "y": y, "scale": scale, "angle": angle, "dx": dx, "dy": dy,
            "mx": _r5(mx), "my": _r5(my)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"Mapping ({_fmt(res['x'])}, {_fmt(res['y'])}) with scale {_fmt(res['scale'])}, "
            f"angle {_fmt(res['angle'])}, and shift ({_fmt(res['dx'])}, {_fmt(res['dy'])}) gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return (f"Rotate ({_fmt(res['x'])}, {_fmt(res['y'])}) by {_fmt(res['angle'])} degrees, "
            f"scale by {_fmt(res['scale'])}, then add ({_fmt(res['dx'])}, {_fmt(res['dy'])}).")

def reject_line(inp, res):
    return (f"Mapping ({_fmt(inp.get('x'))}, {_fmt(inp.get('y'))}) with scale "
            f"{_fmt(inp.get('scale'))} is rejected: {res['error']}")

def step_lines(inp, res):
    # Textbook case only: (1, 0), scale 2, angle 90, shift (1, 1).
    return ["Rotate (1, 0) by 90 degrees: the turn sends (1, 0) to (0, 1).",
            "Scale by 2: (0, 1) becomes (0, 2).",
            "Translate by (1, 1): (0, 2) becomes (1, 3)."]

def alt_line(inp, res):
    return "Check by the length: the mapped point is the same distance from (1, 1) as the scaled point is from the origin, which is 2."

def alt_agrees(inp, res):
    d1 = math.hypot(res["mx"] - res["dx"], res["my"] - res["dy"])
    d2 = res["scale"] * math.hypot(res["x"], res["y"])
    return abs(d1 - d2) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"mapped x {_fmt(res['mx'])}", f"mapped y {_fmt(res['my'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 11)
        if 2 * a > 10:
            over += 1
    return f"100 seeded mappings: {over} with a mapped y over 10 and {100 - over} at or under it."

inputs = {'x': 1, 'y': 0, 'scale': 2, 'angle': 90, 'dx': 1, 'dy': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

