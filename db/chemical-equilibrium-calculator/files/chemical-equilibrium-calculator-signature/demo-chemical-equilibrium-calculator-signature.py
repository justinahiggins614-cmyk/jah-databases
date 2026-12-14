"""Demo program for the Chemical Equilibrium Calculator Database (chemical-equilibrium-calculator-signature).
Run: python3 demo-chemical-equilibrium-calculator-signature.py
The calculator computes from the numbers given.
"""
# chemical-equilibrium-calculator-signature record 1: What A Chemical Equilibrium Calculator Is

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
    ca = inp.get("conc_a")
    cb = inp.get("conc_b")
    cc = inp.get("conc_c")
    cd = inp.get("conc_d")
    ka = inp.get("coeff_a")
    kb = inp.get("coeff_b")
    kc = inp.get("coeff_c")
    kd = inp.get("coeff_d")
    K = inp.get("eq_const")
    for v in (ca, cb):
        if not _is_num(v) or v <= 0:
            return {"error": "Each reactant concentration must be a number larger than zero."}
    for v in (cc, cd):
        if not _is_num(v) or v < 0:
            return {"error": "Each product concentration must be a number zero or larger."}
    for v in (ka, kb, kc, kd):
        if not _is_num(v) or v < 1 or v > 4 or int(v) != v:
            return {"error": "Each coefficient must be a whole number from one to four."}
    if not _is_num(K) or K <= 0:
        return {"error": "The equilibrium constant must be a number larger than zero."}
    q = (cc ** kc) * (cd ** kd) / ((ca ** ka) * (cb ** kb))
    if abs(q - K) <= 0.000000001 * max(1.0, abs(K)):
        direction = "at equilibrium"
    elif q < K:
        direction = "forward"
    else:
        direction = "reverse"
    return {"conc_a": ca, "conc_b": cb, "conc_c": cc, "conc_d": cd,
            "coeff_a": ka, "coeff_b": kb, "coeff_c": kc, "coeff_d": kd,
            "eq_const": K, "reaction_quotient": _r5(q), "direction": direction}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A mixture with reactant concentrations " + _fmt(res["conc_a"]) + " and " +
            _fmt(res["conc_b"]) + " mol per litre and product concentrations " +
            _fmt(res["conc_c"]) + " and " + _fmt(res["conc_d"]) +
            " mol per litre, with coefficients " + _fmt(res["coeff_a"]) + ", " +
            _fmt(res["coeff_b"]) + ", " + _fmt(res["coeff_c"]) + " and " + _fmt(res["coeff_d"]) +
            " and an equilibrium constant of " + _fmt(res["eq_const"]) +
            " gives, in quotient and direction, " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The reaction quotient for reactant concentrations " + _fmt(res["conc_a"]) + " and " +
            _fmt(res["conc_b"]) + " mol per litre, product concentrations " +
            _fmt(res["conc_c"]) + " and " + _fmt(res["conc_d"]) +
            " mol per litre and coefficients " + _fmt(res["coeff_a"]) + ", " +
            _fmt(res["coeff_b"]) + ", " + _fmt(res["coeff_c"]) + " and " + _fmt(res["coeff_d"]) +
            " is " + _fmt(res["reaction_quotient"]) + ", so the mixture runs " + res["direction"] + ".")

def reject_line(inp, res):
    return (f"A mixture with reactant concentrations {_fmt(inp.get('conc_a'))} and {_fmt(inp.get('conc_b'))} "
            f"mol per litre and product concentrations {_fmt(inp.get('conc_c'))} and {_fmt(inp.get('conc_d'))} "
            f"mol per litre, with coefficients {_fmt(inp.get('coeff_a'))}, {_fmt(inp.get('coeff_b'))}, "
            f"{_fmt(inp.get('coeff_c'))} and {_fmt(inp.get('coeff_d'))} and an equilibrium constant of "
            f"{_fmt(inp.get('eq_const'))} is rejected: {res['error']}")

def step_lines(inp, res):
    num = (inp["conc_c"] ** inp["coeff_c"]) * (inp["conc_d"] ** inp["coeff_d"])
    den = (inp["conc_a"] ** inp["coeff_a"]) * (inp["conc_b"] ** inp["coeff_b"])
    return ["The product side is the product concentrations raised to their coefficients, multiplied: " + _fmt(num) + ".",
            "The reactant side is the reactant concentrations raised to their coefficients, multiplied: " + _fmt(den) + ".",
            "The quotient is the product side over the reactant side: " + _fmt(res["reaction_quotient"]) + ".",
            "Against an equilibrium constant of " + _fmt(res["eq_const"]) + " the mixture runs " + res["direction"] + "."]

def alt_line(inp, res):
    q2 = ((inp["conc_c"] ** inp["coeff_c"]) / (inp["conc_a"] ** inp["coeff_a"])) * ((inp["conc_d"] ** inp["coeff_d"]) / (inp["conc_b"] ** inp["coeff_b"]))
    return ("Grouping the other way, the first product over the first reactant times the second product over the second reactant is " +
            _fmt(q2) + ", the same reaction quotient.")

def alt_agrees(inp, res):
    q2 = ((inp["conc_c"] ** inp["coeff_c"]) / (inp["conc_a"] ** inp["coeff_a"])) * ((inp["conc_d"] ** inp["coeff_d"]) / (inp["conc_b"] ** inp["coeff_b"]))
    return abs(q2 - res["reaction_quotient"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"reaction quotient {_fmt(res['reaction_quotient'])}",
            f"equilibrium constant {_fmt(res['eq_const'])}",
            f"direction {res['direction']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ca = rng.uniform(0.1, 3.0)
        cb = rng.uniform(0.1, 3.0)
        cc = rng.uniform(0.0, 3.0)
        cd = rng.uniform(0.0, 3.0)
        K = rng.uniform(0.5, 4.0)
        if (cc * cd) / (ca * cb) < K:
            over += 1
    return f"100 seeded mixtures: {over} run forward and {100 - over} run back or rest at equilibrium."

inputs = {'conc_a': 1, 'conc_b': 1, 'conc_c': 1, 'conc_d': 1, 'coeff_a': 2, 'coeff_b': 2, 'coeff_c': 2, 'coeff_d': 2, 'eq_const': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

