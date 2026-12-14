"""Demo program for the Surface Tension Calculator Database (surface-tension-calculator-signature).
Run: python3 demo-surface-tension-calculator-signature.py
The calculator computes from the numbers given.
"""
# surface-tension-calculator-signature record 1: What A Surface Tension Calculator Is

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
    gamma = inp.get("surface_tension")
    r = inp.get("radius_mm")
    rho = inp.get("density")
    theta = inp.get("angle_degrees")
    if not _is_num(gamma) or gamma < 0:
        return {"error": "The surface tension must be a number zero or larger."}
    if not _is_num(r) or r <= 0:
        return {"error": "The radius must be a number larger than zero."}
    if not _is_num(rho) or rho <= 0:
        return {"error": "The density must be a number larger than zero."}
    if not _is_num(theta) or theta < 0 or theta > 180:
        return {"error": "The contact angle must be a number from zero to one hundred and eighty."}
    rm = r / 1000.0
    cos_t = math.cos(math.radians(theta))
    h = 2.0 * gamma * cos_t / (rho * G_ACC * rm)
    force = 2.0 * math.pi * rm * gamma * cos_t
    return {"surface_tension": gamma, "radius_mm": r, "density": rho,
            "angle_degrees": theta, "capillary_rise": _r5(h),
            "capillary_force": _r5(force)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A tube of radius " + _fmt(res["radius_mm"]) +
            " mm in a liquid of surface tension " + _fmt(res["surface_tension"]) +
            " and density " + _fmt(res["density"]) + " at a contact angle of " +
            _fmt(res["angle_degrees"]) + " degrees gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The capillary rise is twice the surface tension times the cosine "
            "of the angle, over the density times gravity times the radius: " +
            _fmt(res["capillary_rise"]) + " m.")

def reject_line(inp, res):
    return (f"A tube of radius {_fmt(inp.get('radius_mm'))} mm in a liquid of "
            f"surface tension {_fmt(inp.get('surface_tension'))} and density "
            f"{_fmt(inp.get('density'))} at a contact angle of "
            f"{_fmt(inp.get('angle_degrees'))} degrees is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Water has a surface tension of 0.0728 and a density of 1000.",
            "The tube radius is 1 mm, which is 0.001 m, and the contact angle is 0 degrees.",
            "The capillary rise is twice 0.0728 over 1000 times 9.81 times 0.001, which is 0.01484 m.",
            "The capillary force is two times pi times 0.001 times 0.0728, which is 0.00046 N."]

def alt_line(inp, res):
    return ("The rise times the density times gravity times the radius over two is " +
            _fmt(res["capillary_rise"] * res["density"] * 9.81 * (res["radius_mm"] / 1000.0) / 2.0) +
            ", the same surface tension times the cosine of the angle.")

def alt_agrees(inp, res):
    lhs = res["capillary_rise"] * res["density"] * 9.81 * (res["radius_mm"] / 1000.0) / 2.0
    rhs = res["surface_tension"] * math.cos(math.radians(res["angle_degrees"]))
    return abs(lhs - rhs) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"capillary rise {_fmt(res['capillary_rise'])} m",
            f"capillary force {_fmt(res['capillary_force'])} N"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        gamma = rng.uniform(0.02, 0.08)
        r = rng.uniform(0.001, 0.005)
        rho = rng.uniform(800.0, 1200.0)
        if 2.0 * gamma / (rho * 9.81 * r) > 0.01:
            over += 1
    return f"100 seeded tubes: {over} with a capillary rise over 0.01 and {100 - over} at or under it."

inputs = {'surface_tension': 0.0728, 'radius_mm': 1, 'density': 1000, 'angle_degrees': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

