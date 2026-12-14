"""Demo program for the Electrochemistry Calculator Database (electrochemistry-calculator-signature).
Run: python3 demo-electrochemistry-calculator-signature.py
The calculator computes from the numbers given.
"""
# electrochemistry-calculator-signature record 1: What An Electrochemistry Calculator Is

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


R_GAS = 8.314
FARADAY = 96485.0

def calc_compute(inp):
    e0 = inp.get("standard_potential_V")
    n = inp.get("electrons")
    T = inp.get("temp_K")
    q = inp.get("reaction_quotient")
    if not _is_num(e0):
        return {"error": "The standard potential must be a number."}
    if not _is_num(n) or n <= 0:
        return {"error": "The electrons must be a number larger than zero."}
    if not _is_num(T) or T <= 0:
        return {"error": "The temperature must be a number larger than zero."}
    if not _is_num(q) or q <= 0:
        return {"error": "The reaction quotient must be a number larger than zero."}
    rt_nf = R_GAS * T / (n * FARADAY)
    e = e0 - rt_nf * math.log(q)
    return {"standard_potential_V": e0, "electrons": n, "temp_K": T,
            "reaction_quotient": q, "rt_nf_term": _r5(rt_nf),
            "cell_potential_V": _r5(e)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A cell with a standard potential of " + _fmt(res["standard_potential_V"]) +
            " volts, " + _fmt(res["electrons"]) + " electrons, at " + _fmt(res["temp_K"]) +
            " kelvin with a reaction quotient of " + _fmt(res["reaction_quotient"]) +
            ", with the gas constant 8.314 and the Faraday constant 96485, gives, in volts, " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The cell potential for a standard potential of " + _fmt(res["standard_potential_V"]) +
            " volts, " + _fmt(res["electrons"]) + " electrons, a temperature of " +
            _fmt(res["temp_K"]) + " kelvin and a reaction quotient of " +
            _fmt(res["reaction_quotient"]) + " is " + _fmt(res["cell_potential_V"]) + " volts.")

def reject_line(inp, res):
    return (f"A cell with a standard potential of {_fmt(inp.get('standard_potential_V'))} volts, "
            f"{_fmt(inp.get('electrons'))} electrons, at {_fmt(inp.get('temp_K'))} kelvin with a reaction quotient of "
            f"{_fmt(inp.get('reaction_quotient'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The gas constant times the temperature over the electrons times the Faraday constant is " + _fmt(res["rt_nf_term"]) + " volts.",
            "The natural logarithm of the reaction quotient is " + _fmt(math.log(inp["reaction_quotient"])) + ".",
            "The cell potential is the standard potential minus the product of the two: " + _fmt(res["cell_potential_V"]) + " volts."]

def alt_line(inp, res):
    return ("The other way, with the base-ten logarithm, the standard potential minus two point three zero three times the term times the base-ten logarithm of the quotient is " +
            _fmt(inp["standard_potential_V"] - 2.303 * res["rt_nf_term"] * math.log10(inp["reaction_quotient"])) +
            " volts, the same cell potential.")

def alt_agrees(inp, res):
    return abs(inp["standard_potential_V"] - 2.303 * res["rt_nf_term"] * math.log10(inp["reaction_quotient"]) - res["cell_potential_V"]) <= 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"term {_fmt(res['rt_nf_term'])} volts",
            f"cell potential {_fmt(res['cell_potential_V'])} volts"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        e0 = rng.uniform(0.5, 2.25)
        n = rng.choice([1, 2, 3, 4])
        T = rng.uniform(273.0, 323.0)
        q = 10.0 ** rng.uniform(-2.0, 2.0)
        if e0 - (8.314 * T / (n * 96485.0)) * math.log(q) > 1.0:
            over += 1
    return f"100 seeded cells: {over} with a cell potential over 1 and {100 - over} at or under it."

inputs = {'standard_potential_V': 1.1, 'electrons': 2, 'temp_K': 298, 'reaction_quotient': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

