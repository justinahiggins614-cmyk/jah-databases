"""Demo program for the Thermochemistry Calculator Database (thermochemistry-calculator-signature).
Run: python3 demo-thermochemistry-calculator-signature.py
The calculator computes from the numbers given.
"""
# thermochemistry-calculator-signature record 1: What A Thermochemistry Calculator Is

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
    m = inp.get("mass_g")
    c = inp.get("specific_heat")
    ti = inp.get("temp_initial")
    tf = inp.get("temp_final")
    if not _is_num(m) or m <= 0:
        return {"error": "The mass must be a number larger than zero."}
    if not _is_num(c) or c <= 0:
        return {"error": "The specific heat must be a number larger than zero."}
    if not _is_num(ti):
        return {"error": "The starting temperature must be a number."}
    if not _is_num(tf):
        return {"error": "The final temperature must be a number."}
    dt = tf - ti
    q = m * c * dt
    return {"mass_g": m, "specific_heat": c, "temp_initial": ti, "temp_final": tf,
            "delta_t": _r5(dt), "heat_j": _r5(q), "heat_kj": _r5(q / 1000.0)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A mass of " + _fmt(res["mass_g"]) + " g with a specific heat of " +
            _fmt(res["specific_heat"]) + " joules per gram kelvin, warmed from " +
            _fmt(res["temp_initial"]) + " to " + _fmt(res["temp_final"]) +
            " degrees, gives, in degrees and joules, " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The heat for a mass of " + _fmt(res["mass_g"]) + " g, a specific heat of " +
            _fmt(res["specific_heat"]) + " joules per gram kelvin and a change from " +
            _fmt(res["temp_initial"]) + " to " + _fmt(res["temp_final"]) + " degrees is " +
            _fmt(res["heat_j"]) + " joules.")

def reject_line(inp, res):
    return (f"A mass of {_fmt(inp.get('mass_g'))} g with a specific heat of {_fmt(inp.get('specific_heat'))} "
            f"joules per gram kelvin, warmed from {_fmt(inp.get('temp_initial'))} to {_fmt(inp.get('temp_final'))} "
            f"degrees is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The temperature change is the final temperature minus the starting temperature: " + _fmt(res["delta_t"]) + " degrees.",
            "The mass times the specific heat is " + _fmt(inp["mass_g"] * inp["specific_heat"]) + " joules per kelvin.",
            "The heat is that number times the temperature change: " + _fmt(res["heat_j"]) + " joules."]

def alt_line(inp, res):
    return ("Grouping the other way, the mass times the temperature change is " +
            _fmt(inp["mass_g"] * res["delta_t"]) +
            " gram degrees, times the specific heat is " + _fmt(res["heat_j"]) + " joules, the same heat.")

def alt_agrees(inp, res):
    return abs(inp["mass_g"] * res["delta_t"] * inp["specific_heat"] - res["heat_j"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"temperature change {_fmt(res['delta_t'])} degrees",
            f"heat {_fmt(res['heat_j'])} joules",
            f"heat {_fmt(res['heat_kj'])} kilojoules"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.uniform(10.0, 500.0)
        c = rng.uniform(0.4, 4.2)
        dt = rng.uniform(10.0, 90.0)
        if m * c * dt > 10000.0:
            over += 1
    return f"100 seeded heatings: {over} with a heat over 10000 and {100 - over} at or under it."

inputs = {'mass_g': 100, 'specific_heat': 4.184, 'temp_initial': 20, 'temp_final': 80}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

