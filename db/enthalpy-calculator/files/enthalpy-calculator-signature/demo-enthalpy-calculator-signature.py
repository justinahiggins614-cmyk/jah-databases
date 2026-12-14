"""Demo program for the Enthalpy Calculator Database (enthalpy-calculator-signature).
Run: python3 demo-enthalpy-calculator-signature.py
The calculator computes from the numbers given.
"""
# enthalpy-calculator-signature record 1: What An Enthalpy Calculator Is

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
    sp = inp.get("sum_products")
    sr = inp.get("sum_reactants")
    moles = inp.get("moles")
    if not _is_num(sp):
        return {"error": "The products sum must be a number."}
    if not _is_num(sr):
        return {"error": "The reactants sum must be a number."}
    if not _is_num(moles) or moles <= 0:
        return {"error": "The moles must be a number larger than zero."}
    per = sp - sr
    total = _r5(per * moles)
    if total < 0:
        label = "exothermic"
    elif total > 0:
        label = "endothermic"
    else:
        label = "no heat change"
    return {"sum_products": sp, "sum_reactants": sr, "moles": moles,
            "delta_h_per_mole": _r5(per), "delta_h_kj": total, "label": label}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A reaction with a products sum of " + _fmt(res["sum_products"]) +
            " kilojoules per mole and a reactants sum of " + _fmt(res["sum_reactants"]) +
            " kilojoules per mole for " + _fmt(res["moles"]) +
            " moles gives, in kilojoules, " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The enthalpy change for a products sum of " + _fmt(res["sum_products"]) +
            " kilojoules per mole, a reactants sum of " + _fmt(res["sum_reactants"]) +
            " kilojoules per mole and " + _fmt(res["moles"]) + " moles is " +
            _fmt(res["delta_h_kj"]) + " kilojoules.")

def reject_line(inp, res):
    return (f"A reaction with a products sum of {_fmt(inp.get('sum_products'))} kilojoules per mole "
            f"and a reactants sum of {_fmt(inp.get('sum_reactants'))} kilojoules per mole for "
            f"{_fmt(inp.get('moles'))} moles is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The enthalpy change per mole is the products sum minus the reactants sum: " + _fmt(res["delta_h_per_mole"]) + " kilojoules per mole.",
            "The total enthalpy change is the per-mole change times the moles: " + _fmt(res["delta_h_kj"]) + " kilojoules.",
            "A negative change gives out heat and a positive change takes heat in: this reaction is " + res["label"] + "."]

def alt_line(inp, res):
    return ("The other way, the products total is " + _fmt(inp["sum_products"] * inp["moles"]) +
            " kilojoules and the reactants total is " + _fmt(inp["sum_reactants"] * inp["moles"]) +
            " kilojoules, and the difference is " + _fmt(res["delta_h_kj"]) + " kilojoules, the same enthalpy change.")

def alt_agrees(inp, res):
    return abs(inp["sum_products"] * inp["moles"] - inp["sum_reactants"] * inp["moles"] - res["delta_h_kj"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"enthalpy change per mole {_fmt(res['delta_h_per_mole'])} kilojoules per mole",
            f"enthalpy change {_fmt(res['delta_h_kj'])} kilojoules",
            f"reaction {res['label']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sp = rng.uniform(-1000.0, 500.0)
        sr = rng.uniform(-1000.0, 500.0)
        if sp - sr < 0:
            over += 1
    return f"100 seeded reactions: {over} give out heat and {100 - over} take heat in or break even."

inputs = {'sum_products': -393.5, 'sum_reactants': -110.5, 'moles': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

