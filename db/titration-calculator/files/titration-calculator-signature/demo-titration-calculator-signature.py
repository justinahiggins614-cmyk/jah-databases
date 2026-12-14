"""Demo program for the Titration Calculator Database (titration-calculator-signature).
Run: python3 demo-titration-calculator-signature.py
The calculator computes from the numbers given.
"""
# titration-calculator-signature record 1: What A Titration Calculator Is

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
    va = inp.get("analyte_vol_mL")
    cb = inp.get("titrant_conc_M")
    vb = inp.get("titrant_vol_mL")
    s = inp.get("stoichiometry")
    if not _is_num(va) or va <= 0:
        return {"error": "The analyte volume must be a number larger than zero."}
    if not _is_num(cb) or cb <= 0:
        return {"error": "The titrant concentration must be a number larger than zero."}
    if not _is_num(vb) or vb < 0:
        return {"error": "The titrant volume must be a number zero or larger."}
    if not _is_num(s) or s <= 0:
        return {"error": "The ratio must be a number larger than zero."}
    tm = cb * vb / 1000.0
    am = tm / s
    return {"analyte_vol_mL": va, "titrant_conc_M": cb, "titrant_vol_mL": vb,
            "stoichiometry": s, "titrant_moles": _r5(tm), "analyte_moles": _r5(am),
            "analyte_conc_M": _r5(am / (va / 1000.0))}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("An analyte volume of " + _fmt(res["analyte_vol_mL"]) + " mL with a titrant concentration of " +
            _fmt(res["titrant_conc_M"]) + " mol per litre and a titrant volume of " +
            _fmt(res["titrant_vol_mL"]) + " mL at a ratio of " + _fmt(res["stoichiometry"]) +
            " gives, in moles and moles per litre, " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The analyte concentration for an analyte volume of " + _fmt(res["analyte_vol_mL"]) +
            " mL, a titrant concentration of " + _fmt(res["titrant_conc_M"]) +
            " mol per litre, a titrant volume of " + _fmt(res["titrant_vol_mL"]) +
            " mL and a ratio of " + _fmt(res["stoichiometry"]) + " is " +
            _fmt(res["analyte_conc_M"]) + " mol per litre.")

def reject_line(inp, res):
    return (f"An analyte volume of {_fmt(inp.get('analyte_vol_mL'))} mL, a titrant concentration of "
            f"{_fmt(inp.get('titrant_conc_M'))} mol per litre, a titrant volume of "
            f"{_fmt(inp.get('titrant_vol_mL'))} mL and a ratio of {_fmt(inp.get('stoichiometry'))} "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    tm = inp["titrant_conc_M"] * inp["titrant_vol_mL"] / 1000.0
    am = tm / inp["stoichiometry"]
    return ["The titrant moles are the titrant concentration times the titrant volume in litres: " + _fmt(tm) + ".",
            "The analyte moles are the titrant moles over the ratio: " + _fmt(am) + ".",
            "The analyte concentration is the analyte moles over the analyte volume in litres: " + _fmt(res["analyte_conc_M"]) + " mol per litre."]

def alt_line(inp, res):
    return ("The direct route multiplies the titrant concentration by the titrant volume and divides by the ratio times the analyte volume: " +
            _fmt(inp["titrant_conc_M"] * inp["titrant_vol_mL"] / (inp["stoichiometry"] * inp["analyte_vol_mL"])) +
            " mol per litre, the same analyte concentration.")

def alt_agrees(inp, res):
    direct = inp["titrant_conc_M"] * inp["titrant_vol_mL"] / (inp["stoichiometry"] * inp["analyte_vol_mL"])
    return abs(direct - res["analyte_conc_M"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"titrant moles {_fmt(res['titrant_moles'])}",
            f"analyte moles {_fmt(res['analyte_moles'])}",
            f"analyte concentration {_fmt(res['analyte_conc_M'])} mol per litre"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        va = rng.uniform(10.0, 50.0)
        cb = rng.uniform(0.05, 0.5)
        vb = rng.uniform(5.0, 40.0)
        if cb * vb / va > 0.1:
            over += 1
    return f"100 seeded titrations: {over} with an analyte concentration over 0.1 and {100 - over} at or under it."

inputs = {'analyte_vol_mL': 25, 'titrant_conc_M': 0.1, 'titrant_vol_mL': 20, 'stoichiometry': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

