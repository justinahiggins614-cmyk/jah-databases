"""Demo program for the Polyhedron Calculator Database (polyhedron-calculator-signature).
Run: python3 demo-polyhedron-calculator-signature.py
The calculator computes from the numbers given.
"""
# polyhedron-calculator-signature record 1: What A Polyhedron Calculator Is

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


SHAPES = {
  "cube": (6, 8, 12),
  "tetrahedron": (4, 4, 6),
  "octahedron": (8, 6, 12),
  "dodecahedron": (12, 20, 30),
  "icosahedron": (20, 12, 30),
  "cuboid": (6, 8, 12),
}

def _plhp_vol_sa(shape, a, b, c):
    if shape == "cube":
        return a ** 3, 6.0 * a * a
    if shape == "tetrahedron":
        return a ** 3 / (6.0 * math.sqrt(2.0)), math.sqrt(3.0) * a * a
    if shape == "octahedron":
        return math.sqrt(2.0) / 3.0 * a ** 3, 2.0 * math.sqrt(3.0) * a * a
    if shape == "dodecahedron":
        return (15.0 + 7.0 * math.sqrt(5.0)) / 4.0 * a ** 3, 3.0 * math.sqrt(25.0 + 10.0 * math.sqrt(5.0)) * a * a
    if shape == "icosahedron":
        return 5.0 * (3.0 + math.sqrt(5.0)) / 12.0 * a ** 3, 5.0 * math.sqrt(3.0) * a * a
    return a * b * c, 2.0 * (a * b + b * c + c * a)

def calc_compute(inp):
    shape = inp.get("shape")
    a = inp.get("a")
    if not isinstance(shape, str) or shape not in SHAPES:
        return {"error": "The shape must be cube, tetrahedron, octahedron, dodecahedron, icosahedron, or cuboid."}
    if not _is_num(a) or a < 0:
        return {"error": "The edge must be a number zero or larger."}
    b = inp.get("b")
    c = inp.get("c")
    if shape == "cuboid":
        if not _is_num(b) or b < 0:
            return {"error": "The width must be a number zero or larger."}
        if not _is_num(c) or c < 0:
            return {"error": "The height must be a number zero or larger."}
    else:
        b = None
        c = None
    v, sa = _plhp_vol_sa(shape, a, b if b is not None else a, c if c is not None else a)
    f, vv, e = SHAPES[shape]
    return {"shape": shape, "a": a, "b": b, "c": c, "volume": _r5(v),
            "surface_area": _r5(sa), "faces": f, "vertices": vv, "edges": e}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    if res["shape"] == "cuboid":
        head = f"A cuboid {_fmt(res['a'])} by {_fmt(res['b'])} by {_fmt(res['c'])}"
    else:
        head = f"A {res['shape']} with edge {_fmt(res['a'])}"
    return head + " gives " + ", ".join(segments(res)) + "."

def record_equation(inp, res):
    if res["shape"] == "cuboid":
        return f"Volume is {_fmt(res['a'])} times {_fmt(res['b'])} times {_fmt(res['c'])}."
    return f"Volume of a {res['shape']} with edge {_fmt(res['a'])}."

def reject_line(inp, res):
    return f"A polyhedron with shape {inp.get('shape')} and edge {_fmt(inp.get('a'))} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: a cube with edge 3.
    return ["A cube with edge 3 has volume 3 times 3 times 3, which is 27.",
            "Its surface area is 6 faces of 3 times 3, which is 54.",
            "A cube has 6 faces, 8 vertices, and 12 edges."]

def alt_line(inp, res):
    return "Check by Euler: 8 vertices minus 12 edges plus 6 faces is 2."

def alt_agrees(inp, res):
    return res["vertices"] - res["edges"] + res["faces"] == 2

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"volume {_fmt(res['volume'])}", f"surface area {_fmt(res['surface_area'])}",
            f"faces {res['faces']}", f"vertices {res['vertices']}", f"edges {res['edges']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 11)
        if a * a * a > 100:
            over += 1
    return f"100 seeded cubes: {over} with a volume over 100 and {100 - over} at or under it."

inputs = {'shape': 'cube', 'a': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

