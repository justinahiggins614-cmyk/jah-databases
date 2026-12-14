"""Demo program for the Viscosity Calculator Database (viscosity-calculator-signature).
Run: python3 demo-viscosity-calculator-signature.py
The calculator computes from the numbers given.
"""
# viscosity-calculator-signature record 1: What A Viscosity Calculator Is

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


def calc_compute(inp):
    tau = inp.get("shear_stress")
    v = inp.get("velocity")
    gap = inp.get("gap_mm")
    rho = inp.get("density")
    if not _is_num(tau) or tau < 0:
        return {"error": "The shear stress must be a number zero or larger."}
    if not _is_num(v) or v <= 0:
        return {"error": "The velocity must be a number larger than zero."}
    if not _is_num(gap) or gap <= 0:
        return {"error": "The gap must be a number larger than zero."}
    if not _is_num(rho) or rho <= 0:
        return {"error": "The density must be a number larger than zero."}
    mu = tau * (gap / 1000.0) / v
    nu = mu / rho
    return {"shear_stress": tau, "velocity": v, "gap_mm": gap, "density": rho,
            "dynamic_viscosity": _r5(mu), "kinematic_viscosity": _r5(nu)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A fluid with a shear stress of " + _fmt(res["shear_stress"]) +
            " Pa across a gap of " + _fmt(res["gap_mm"]) +
            " mm at a velocity of " + _fmt(res["velocity"]) +
            " m/s gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The dynamic viscosity is the shear stress times the gap over the "
            "velocity: " + _fmt(res["shear_stress"]) + " times " +
            _fmt(res["gap_mm"] / 1000.0) + " over " + _fmt(res["velocity"]) +
            " is " + _fmt(res["dynamic_viscosity"]) + ".")

def reject_line(inp, res):
    return (f"A fluid with a shear stress of {_fmt(inp.get('shear_stress'))} Pa "
            f"across a gap of {_fmt(inp.get('gap_mm'))} mm at a velocity of "
            f"{_fmt(inp.get('velocity'))} m/s is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A fluid has a shear stress of 2 Pa across a gap of 10 mm at a velocity of 1 m/s.",
            "The gap in metres is 10 over 1000, which is 0.01 m.",
            "The dynamic viscosity is 2 times 0.01 over 1, which is 0.02.",
            "The density is 1000, so the kinematic viscosity is 0.02 over 1000, which is 0.00002."]

def alt_line(inp, res):
    return ("The shear stress over the velocity gradient is " +
            _fmt(res["shear_stress"] / (res["velocity"] / (res["gap_mm"] / 1000.0))) +
            ", the same dynamic viscosity.")

def alt_agrees(inp, res):
    grad = res["velocity"] / (res["gap_mm"] / 1000.0)
    return abs(res["shear_stress"] / grad - res["dynamic_viscosity"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"dynamic viscosity {_fmt(res['dynamic_viscosity'])}",
            f"kinematic viscosity {_fmt(res['kinematic_viscosity'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        tau = rng.uniform(0.0, 10.0)
        v = rng.uniform(0.5, 5.0)
        gap = rng.uniform(1.0, 20.0)
        if tau * (gap / 1000.0) / v > 0.01:
            over += 1
    return f"100 seeded fluids: {over} with a dynamic viscosity over 0.01 and {100 - over} at or under it."

inputs = {'shear_stress': 2, 'velocity': 1, 'gap_mm': 10, 'density': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

