"""Demo program for the Magnetic Field Calculator Database (magnetic-field-calculator-signature).
Run: python3 demo-magnetic-field-calculator-signature.py
The calculator computes from the numbers given.
"""
# magnetic-field-calculator-signature record 1: What A Magnetic Field Calculator Is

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


MU0 = 4.0 * math.pi * 1e-7

def calc_compute(inp):
    current = inp.get("current_a")
    dist = inp.get("distance_m")
    turns = inp.get("turns_per_m")
    if not _is_num(current) or current < 0:
        return {"error": "The current must be a number zero or larger."}
    if not _is_num(dist) or dist <= 0:
        return {"error": "The distance must be a number larger than zero."}
    if not _is_num(turns) or turns <= 0:
        return {"error": "The turns per metre must be a number larger than zero."}
    wire_ut = MU0 * current / (2.0 * math.pi * dist) * 1e6
    sol_mt = MU0 * turns * current * 1000.0
    return {"current_a": current, "distance_m": dist, "turns_per_m": turns,
            "wire_field_ut": _r5(wire_ut), "solenoid_field_mt": _r5(sol_mt)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A current of " + _fmt(res["current_a"]) + " A gives a wire field of " +
            _fmt(res["wire_field_ut"]) + " micro-T at " + _fmt(res["distance_m"]) +
            " m, and a solenoid field of " + _fmt(res["solenoid_field_mt"]) + " milli-T.")

def record_equation(inp, res):
    return ("The wire field for a current of " + _fmt(res["current_a"]) + " A at " +
            _fmt(res["distance_m"]) + " m is " + _fmt(res["wire_field_ut"]) + " micro-T.")

def reject_line(inp, res):
    return ("A current of " + _fmt(inp.get("current_a")) + " A at " +
            _fmt(inp.get("distance_m")) + " m is rejected: " + res["error"])

def step_lines(inp, res):
    return ["The current is " + _fmt(inp["current_a"]) + " A and the distance is " +
            _fmt(inp["distance_m"]) + " m.",
            "The wire field is the permeability times the current over twice pi times the distance: " +
            _fmt(res["wire_field_ut"]) + " micro-T.",
            "The turns per metre are " + _fmt(inp["turns_per_m"]) + ", so the solenoid field is the permeability times the turns times the current: " +
            _fmt(res["solenoid_field_mt"]) + " milli-T.",
            "The wire field is " + _fmt(res["wire_field_ut"]) + " micro-T and the solenoid field is " +
            _fmt(res["solenoid_field_mt"]) + " milli-T."]

def alt_line(inp, res):
    return ("The wire field at twice the distance is " +
            _fmt(res["wire_field_ut"] / 2.0) + " micro-T, half the wire field.")

def alt_agrees(inp, res):
    other = MU0 * inp["current_a"] / (2.0 * math.pi * (2.0 * inp["distance_m"])) * 1e6
    return abs(_r5(other) - _r5(res["wire_field_ut"] / 2.0)) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"wire field {_fmt(res['wire_field_ut'])} micro-T",
            f"solenoid field {_fmt(res['solenoid_field_mt'])} milli-T"]

def seeded_hundred():
    rng = random.Random(236)
    over = 0
    for _ in range(100):
        cur = rng.uniform(1.0, 20.0)
        d = rng.uniform(0.01, 0.5)
        if 4.0 * math.pi * 1e-7 * cur / (2.0 * math.pi * d) * 1e6 > 50.0:
            over += 1
    return f"100 seeded wires: {over} with a wire field over 50 and {100 - over} at or under it."

inputs = {'current_a': 10, 'distance_m': 0.1, 'turns_per_m': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

