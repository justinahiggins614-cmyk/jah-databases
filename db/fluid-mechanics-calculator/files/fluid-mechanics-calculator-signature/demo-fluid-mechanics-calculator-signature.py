"""Demo program for the Fluid Mechanics Calculator Database (fluid-mechanics-calculator-signature).
Run: python3 demo-fluid-mechanics-calculator-signature.py
The calculator computes from the numbers given.
"""
# fluid-mechanics-calculator-signature record 1: What A Fluid Mechanics Calculator Is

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
    v1 = inp.get("velocity1")
    a1 = inp.get("area1_cm2")
    a2 = inp.get("area2_cm2")
    p1 = inp.get("pressure1")
    dh = inp.get("height_change")
    if not _is_num(rho) or rho <= 0:
        return {"error": "The density must be a number larger than zero."}
    if not _is_num(v1) or v1 < 0:
        return {"error": "The first velocity must be a number zero or larger."}
    if not _is_num(a1) or a1 <= 0:
        return {"error": "The first area must be a number larger than zero."}
    if not _is_num(a2) or a2 <= 0:
        return {"error": "The second area must be a number larger than zero."}
    if not _is_num(p1) or p1 < 0:
        return {"error": "The first pressure must be a number zero or larger."}
    if not _is_num(dh):
        return {"error": "The height change must be a number."}
    v2 = v1 * a1 / a2
    p2 = p1 + 0.5 * rho * (v1 * v1 - v2 * v2) - rho * G_ACC * dh
    return {"density": rho, "velocity1": v1, "area1_cm2": a1, "area2_cm2": a2,
            "pressure1": p1, "height_change": dh,
            "velocity2": _r5(v2), "pressure2": _r5(p2)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("Water of density " + _fmt(res["density"]) + " moving at " +
            _fmt(res["velocity1"]) + " m/s through " + _fmt(res["area1_cm2"]) +
            " square centimetres into " + _fmt(res["area2_cm2"]) +
            " square centimetres gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The second velocity is the first velocity times the first area over "
            "the second area: " + _fmt(res["velocity1"]) + " times " +
            _fmt(res["area1_cm2"]) + " over " + _fmt(res["area2_cm2"]) +
            " is " + _fmt(res["velocity2"]) + " m/s.")

def reject_line(inp, res):
    return (f"Water of density {_fmt(inp.get('density'))} moving at "
            f"{_fmt(inp.get('velocity1'))} m/s through "
            f"{_fmt(inp.get('area1_cm2'))} square centimetres into "
            f"{_fmt(inp.get('area2_cm2'))} square centimetres is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Water of density 1000 moves at 2 m/s through 200 square centimetres into 100 square centimetres.",
            "The second velocity is 2 times 200 over 100, which is 4 m/s.",
            "The second pressure is 101325 plus half of 1000 times 4 minus 16, which is 95325.",
            "The height change is zero, so height adds nothing to the pressure."]

def alt_line(inp, res):
    return ("The flow rate is the first velocity times the first area: " +
            _fmt(res["velocity1"] * res["area1_cm2"] / 10000.0) +
            " cubic metres per second, and the second velocity times the second area gives the same flow rate.")

def alt_agrees(inp, res):
    return abs(res["velocity1"] * res["area1_cm2"] - res["velocity2"] * res["area2_cm2"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"second velocity {_fmt(res['velocity2'])} m/s",
            f"second pressure {_fmt(res['pressure2'])} Pa"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v1 = rng.uniform(0.0, 5.0)
        a1 = rng.uniform(50.0, 300.0)
        a2 = rng.uniform(50.0, 300.0)
        if v1 * a1 / a2 > 5.0:
            over += 1
    return f"100 seeded flows: {over} with a second velocity over 5 and {100 - over} at or under it."

inputs = {'density': 1000, 'velocity1': 2, 'area1_cm2': 200, 'area2_cm2': 100, 'pressure1': 101325, 'height_change': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

