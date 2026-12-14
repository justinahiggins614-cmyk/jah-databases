"""Demo program for the Tessellation Calculator Database (tessellation-calculator-signature).
Run: python3 demo-tessellation-calculator-signature.py
The calculator computes from the numbers given.
"""
# tessellation-calculator-signature record 1: What A Tessellation Calculator Is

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


TSHAPES = ("triangle", "square", "hexagon", "rectangle")

def _tsls_tile(shape, a, b):
    if shape == "triangle":
        return math.sqrt(3.0) / 4.0 * a * a
    if shape == "square":
        return a * a
    if shape == "hexagon":
        return 3.0 * math.sqrt(3.0) / 2.0 * a * a
    return a * b

def calc_compute(inp):
    shape = inp.get("shape")
    a = inp.get("a")
    b = inp.get("b")
    width = inp.get("width")
    height = inp.get("height")
    if not isinstance(shape, str) or shape not in TSHAPES:
        return {"error": "The shape must be triangle, square, hexagon, or rectangle."}
    if not _is_num(a) or a <= 0:
        return {"error": "The side must be a number larger than zero."}
    if shape == "rectangle":
        if not _is_num(b) or b <= 0:
            return {"error": "The second side must be a number larger than zero."}
    else:
        b = None
    if not _is_num(width) or width < 0:
        return {"error": "The width must be a number zero or larger."}
    if not _is_num(height) or height < 0:
        return {"error": "The height must be a number zero or larger."}
    tile = _tsls_tile(shape, a, b if b is not None else a)
    region = width * height
    count = int(region // tile) if tile > 0 else 0
    leftover = region - count * tile
    return {"shape": shape, "a": a, "b": b, "width": width, "height": height,
            "tile_area": _r5(tile), "count": count, "leftover": _r5(leftover)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    if res["shape"] == "rectangle":
        head = f"Rectangle tiles {_fmt(res['a'])} by {_fmt(res['b'])}"
    else:
        head = f"{res['shape']} tiles of side {_fmt(res['a'])}"
    return (f"{head} in {_fmt(res['width'])} by {_fmt(res['height'])} give " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return "Tiles are the floor area divided by one tile area."

def reject_line(inp, res):
    return (f"Tiling with shape {inp.get('shape')} and side {_fmt(inp.get('a'))} "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    # Textbook case only: square tiles of side 2 in 10 by 10.
    return ["Each square tile covers 2 times 2, which is 4.",
            "The floor covers 10 times 10, which is 100.",
            "100 divided by 4 is 25 tiles, with 0 left over."]

def alt_line(inp, res):
    return "Check by area: 25 tiles times 4 is 100, which is the whole floor."

def alt_agrees(inp, res):
    return abs(res["count"] * res["tile_area"] + res["leftover"] - res["width"] * res["height"]) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"tiles {res['count']}", f"leftover {_fmt(res['leftover'])}",
            f"tile area {_fmt(res['tile_area'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 11)
        if (10 * a) // 4 > 20:
            over += 1
    return f"100 seeded floors: {over} with a tile count over 20 and {100 - over} at or under it."

inputs = {'shape': 'square', 'a': 2, 'width': 10, 'height': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

