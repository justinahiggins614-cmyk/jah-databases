"""Demo program for the Hydrostatics Calculator Database (hydrostatics-calculator-signature).
Run: python3 demo-hydrostatics-calculator-signature.py
The calculator computes from the numbers given.
"""
# hydrostatics-calculator-signature record 1: What A Hydrostatics Calculator Is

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
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries (e.g. 0.015625
    # -> 0.01562 in Python, 0.01563 in JS).
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs (needed for escape-velocity
    # masses/radii, where 3-decimal scientific loses precision).
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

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


G_ACC = 9.81

def calc_compute(inp):
    rho = inp.get("density")
    depth = inp.get("depth")
    p0 = inp.get("surface_pressure")
    if not _is_num(rho) or rho <= 0:
        return {"error": "The density must be a number larger than zero."}
    if not _is_num(depth) or depth < 0:
        return {"error": "The depth must be a number zero or larger."}
    if not _is_num(p0) or p0 < 0:
        return {"error": "The surface pressure must be a number zero or larger."}
    gauge = rho * G_ACC * depth
    return {"density": rho, "depth": depth, "surface_pressure": p0,
            "gauge_pressure": _r5(gauge), "pressure": _r5(p0 + gauge)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("Water of density " + _fmt(res["density"]) + " at a depth of " +
            _fmt(res["depth"]) + " m under a surface pressure of " +
            _fmt(res["surface_pressure"]) + " Pa gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The gauge pressure is the density times gravity times the depth: " +
            _fmt(res["density"]) + " times 9.81 times " + _fmt(res["depth"]) +
            " is " + _fmt(res["gauge_pressure"]) + " Pa.")

def reject_line(inp, res):
    return (f"Water of density {_fmt(inp.get('density'))} at a depth of "
            f"{_fmt(inp.get('depth'))} m under a surface pressure of "
            f"{_fmt(inp.get('surface_pressure'))} Pa is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Water of density 1000 sits at a depth of 10 m.",
            "The gauge pressure is 1000 times 9.81 times 10, which is 98100 Pa.",
            "The surface pressure is 101325 Pa.",
            "The total pressure is 101325 plus 98100, which is 199425 Pa."]

def alt_line(inp, res):
    return ("The total pressure minus the gauge pressure is " +
            _fmt(res["pressure"] - res["gauge_pressure"]) +
            " Pa, the same surface pressure.")

def alt_agrees(inp, res):
    return abs((res["pressure"] - res["gauge_pressure"]) - res["surface_pressure"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"gauge pressure {_fmt(res['gauge_pressure'])} Pa",
            f"total pressure {_fmt(res['pressure'])} Pa"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rho = rng.uniform(800.0, 1200.0)
        depth = rng.uniform(0.0, 20.0)
        if rho * 9.81 * depth > 100000.0:
            over += 1
    return f"100 seeded depths: {over} with a gauge pressure over 100000 and {100 - over} at or under it."

inputs = {'density': 1000, 'depth': 10, 'surface_pressure': 101325}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

