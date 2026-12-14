"""Demo program for the Entropy Chemistry Calculator Database (entropy-chemistry-calculator-signature).
Run: python3 demo-entropy-chemistry-calculator-signature.py
The calculator computes from the numbers given.
"""
# entropy-chemistry-calculator-signature record 1: What An Entropy Chemistry Calculator Is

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
    sp = inp.get("entropy_products")
    sr = inp.get("entropy_reactants")
    q = inp.get("heat_j")
    T = inp.get("temp_K")
    if not _is_num(sp) or sp < 0:
        return {"error": "The products entropy must be a number zero or larger."}
    if not _is_num(sr) or sr < 0:
        return {"error": "The reactants entropy must be a number zero or larger."}
    if not _is_num(q):
        return {"error": "The heat must be a number."}
    if not _is_num(T) or T <= 0:
        return {"error": "The temperature must be a number larger than zero."}
    dsr = sp - sr
    dsh = q / T
    return {"entropy_products": sp, "entropy_reactants": sr, "heat_j": q, "temp_K": T,
            "delta_s_reaction": _r5(dsr), "delta_s_heat": _r5(dsh),
            "delta_s_total": _r5(dsr + dsh)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A reaction with a products entropy of " + _fmt(res["entropy_products"]) +
            " and a reactants entropy of " + _fmt(res["entropy_reactants"]) +
            " joules per mole kelvin, with a heat of " + _fmt(res["heat_j"]) +
            " joules at " + _fmt(res["temp_K"]) +
            " kelvin, gives, in joules per mole kelvin, " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The entropy change for a products entropy of " + _fmt(res["entropy_products"]) +
            " and a reactants entropy of " + _fmt(res["entropy_reactants"]) +
            " joules per mole kelvin is " + _fmt(res["delta_s_reaction"]) +
            " joules per mole kelvin, and with a heat of " + _fmt(res["heat_j"]) +
            " joules at " + _fmt(res["temp_K"]) + " kelvin the total is " +
            _fmt(res["delta_s_total"]) + " joules per mole kelvin.")

def reject_line(inp, res):
    return (f"A reaction with a products entropy of {_fmt(inp.get('entropy_products'))} and a reactants entropy of "
            f"{_fmt(inp.get('entropy_reactants'))} joules per mole kelvin, with a heat of {_fmt(inp.get('heat_j'))} "
            f"joules at {_fmt(inp.get('temp_K'))} kelvin is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The reaction entropy change is the products entropy minus the reactants entropy: " + _fmt(res["delta_s_reaction"]) + " joules per mole kelvin.",
            "The heat entropy change is the heat over the temperature: " + _fmt(res["delta_s_heat"]) + " joules per mole kelvin.",
            "The total entropy change is the sum of the two: " + _fmt(res["delta_s_total"]) + " joules per mole kelvin."]

def alt_line(inp, res):
    return ("The other way, the products entropy plus the heat over the temperature is " +
            _fmt(inp["entropy_products"] + inp["heat_j"] / inp["temp_K"]) +
            ", minus the reactants entropy is " + _fmt(res["delta_s_total"]) +
            " joules per mole kelvin, the same total entropy change.")

def alt_agrees(inp, res):
    return abs(inp["entropy_products"] + inp["heat_j"] / inp["temp_K"] - inp["entropy_reactants"] - res["delta_s_total"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"reaction entropy change {_fmt(res['delta_s_reaction'])} joules per mole kelvin",
            f"heat entropy change {_fmt(res['delta_s_heat'])} joules per mole kelvin",
            f"total entropy change {_fmt(res['delta_s_total'])} joules per mole kelvin"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sp = rng.uniform(100.0, 900.0)
        sr = rng.uniform(100.0, 900.0)
        q = rng.uniform(0.0, 90000.0)
        T = rng.uniform(250.0, 375.0)
        if (sp - sr) + q / T > 100.0:
            over += 1
    return f"100 seeded reactions: {over} with a total entropy change over 100 and {100 - over} at or under it."

inputs = {'entropy_products': 300, 'entropy_reactants': 200, 'heat_j': 29800, 'temp_K': 298}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

