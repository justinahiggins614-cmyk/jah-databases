"""Demo program for the Electrostatics Calculator Database (electrostatics-calculator-signature).
Run: python3 demo-electrostatics-calculator-signature.py
The calculator computes from the numbers given.
"""
# electrostatics-calculator-signature record 1: What An Electrostatics Calculator Is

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


K_COULOMB = 8.987551787e9

def calc_compute(inp):
    q1 = inp.get("charge1_uc")
    q2 = inp.get("charge2_uc")
    r = inp.get("distance_m")
    if not _is_num(q1) or q1 < 0:
        return {"error": "The first charge must be a number zero or larger."}
    if not _is_num(q2) or q2 < 0:
        return {"error": "The second charge must be a number zero or larger."}
    if not _is_num(r) or r <= 0:
        return {"error": "The distance must be a number larger than zero."}
    f_mn = K_COULOMB * q1 * 1e-6 * q2 * 1e-6 / (r * r) * 1000.0
    u_mj = K_COULOMB * q1 * 1e-6 * q2 * 1e-6 / r * 1000.0
    e_kv = K_COULOMB * q1 * 1e-6 / (r * r) / 1000.0
    return {"charge1_uc": q1, "charge2_uc": q2, "distance_m": r,
            "force_mn": _r5(f_mn), "potential_energy_mj": _r5(u_mj),
            "electric_field_kv_m": _r5(e_kv)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("Two charges of " + _fmt(res["charge1_uc"]) + " and " + _fmt(res["charge2_uc"]) +
            " microcoulombs, " + _fmt(res["distance_m"]) + " m apart, give " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The force between charges of " + _fmt(res["charge1_uc"]) + " and " +
            _fmt(res["charge2_uc"]) + " microcoulombs at " + _fmt(res["distance_m"]) +
            " m is " + _fmt(res["force_mn"]) + " millinewtons.")

def reject_line(inp, res):
    return ("Charges of " + _fmt(inp.get("charge1_uc")) + " and " + _fmt(inp.get("charge2_uc")) +
            " microcoulombs at " + _fmt(inp.get("distance_m")) + " m are rejected: " + res["error"])

def step_lines(inp, res):
    return ["The charges are " + _fmt(inp["charge1_uc"]) + " and " + _fmt(inp["charge2_uc"]) +
            " microcoulombs, and the distance is " + _fmt(inp["distance_m"]) + " m.",
            "The Coulomb constant times the two charges over the distance squared is the force: " +
            _fmt(res["force_mn"]) + " millinewtons.",
            "The same constant times the two charges over the distance is the potential energy: " +
            _fmt(res["potential_energy_mj"]) + " millijoules.",
            "The field of the first charge at that distance is " +
            _fmt(res["electric_field_kv_m"]) + " kilovolts per metre."]

def alt_line(inp, res):
    return ("The field times the second charge is " +
            _fmt(res["electric_field_kv_m"] * inp["charge2_uc"]) +
            " millinewtons, the same force.")

def alt_agrees(inp, res):
    return abs(res["electric_field_kv_m"] * inp["charge2_uc"] - res["force_mn"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"force {_fmt(res['force_mn'])} millinewtons",
            f"potential energy {_fmt(res['potential_energy_mj'])} millijoules",
            f"electric field {_fmt(res['electric_field_kv_m'])} kilovolts per metre"]

def seeded_hundred():
    rng = random.Random(235)
    over = 0
    for _ in range(100):
        q1 = rng.uniform(1.0, 5.0)
        q2 = rng.uniform(1.0, 5.0)
        r = rng.uniform(0.05, 0.5)
        if 8.987551787e9 * q1 * 1e-6 * q2 * 1e-6 / (r * r) * 1000.0 > 500.0:
            over += 1
    return f"100 seeded charge pairs: {over} with a force over 500 and {100 - over} at or under it."

inputs = {'charge1_uc': 1, 'charge2_uc': 1, 'distance_m': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

