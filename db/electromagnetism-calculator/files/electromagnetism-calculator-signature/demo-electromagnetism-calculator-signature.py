"""Demo program for the Electromagnetism Calculator Database (electromagnetism-calculator-signature).
Run: python3 demo-electromagnetism-calculator-signature.py
The calculator computes from the numbers given.
"""
# electromagnetism-calculator-signature record 1: What An Electromagnetism Calculator Is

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
    charge = inp.get("charge_uc")
    vel = inp.get("velocity")
    field_b = inp.get("magnetic_field_t")
    field_e = inp.get("electric_field")
    if not _is_num(charge) or charge < 0:
        return {"error": "The charge must be a number zero or larger."}
    if not _is_num(vel) or vel < 0:
        return {"error": "The velocity must be a number zero or larger."}
    if not _is_num(field_b) or field_b < 0:
        return {"error": "The magnetic field must be a number zero or larger."}
    if not _is_num(field_e) or field_e < 0:
        return {"error": "The electric field must be a number zero or larger."}
    fe = charge * field_e
    fm = charge * vel * field_b
    return {"charge_uc": charge, "velocity": vel, "magnetic_field_t": field_b,
            "electric_field": field_e, "electric_force_un": _r5(fe),
            "magnetic_force_un": _r5(fm), "total_force_un": _r5(fe + fm)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A charge of " + _fmt(res["charge_uc"]) + " microcoulombs moving at " +
            _fmt(res["velocity"]) + " m/s gives, in micronewtons, " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The total Lorentz force on a charge of " + _fmt(res["charge_uc"]) +
            " microcoulombs is " + _fmt(res["total_force_un"]) + " micronewtons.")

def reject_line(inp, res):
    return ("A charge of " + _fmt(inp.get("charge_uc")) + " microcoulombs is rejected: " +
            res["error"])

def step_lines(inp, res):
    return ["The charge is " + _fmt(inp["charge_uc"]) + " microcoulombs and the electric field is " +
            _fmt(inp["electric_field"]) + " volts per metre.",
            "The electric force is the charge times the electric field: " +
            _fmt(res["electric_force_un"]) + " micronewtons.",
            "The magnetic force is the charge times the velocity times the magnetic field: " +
            _fmt(res["magnetic_force_un"]) + " micronewtons.",
            "The total force is the sum of the two: " + _fmt(res["total_force_un"]) + " micronewtons."]

def alt_line(inp, res):
    return ("The charge times the electric field plus the velocity times the magnetic field is " +
            _fmt(inp["charge_uc"] * (inp["electric_field"] + inp["velocity"] * inp["magnetic_field_t"])) +
            " micronewtons, the same total force.")

def alt_agrees(inp, res):
    return abs(inp["charge_uc"] * (inp["electric_field"] + inp["velocity"] * inp["magnetic_field_t"]) - res["total_force_un"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"electric force {_fmt(res['electric_force_un'])} micronewtons",
            f"magnetic force {_fmt(res['magnetic_force_un'])} micronewtons",
            f"total force {_fmt(res['total_force_un'])} micronewtons"]

def seeded_hundred():
    rng = random.Random(234)
    over = 0
    for _ in range(100):
        q = rng.uniform(1.0, 10.0)
        v = rng.uniform(1.0, 50.0)
        b = rng.uniform(0.1, 1.0)
        e = rng.uniform(10.0, 500.0)
        if q * (e + v * b) > 1000.0:
            over += 1
    return f"100 seeded charges: {over} with a total force over 1000 and {100 - over} at or under it."

inputs = {'charge_uc': 2, 'velocity': 10, 'magnetic_field_t': 0.5, 'electric_field': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

