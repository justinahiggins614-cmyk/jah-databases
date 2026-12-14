"""Demo program for the Organic Chemistry Calculator Database (organic-chemistry-calculator-signature).
Run: python3 demo-organic-chemistry-calculator-signature.py
The calculator computes from the numbers given.
"""
# organic-chemistry-calculator-signature record 1: What An Organic Chemistry Calculator Is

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
    # recomputable from its printed inputs (needed for solubility-product
    # constants and beam inertias, where 5-decimal printing loses precision).
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    c = inp.get("carbon")
    h = inp.get("hydrogen")
    n = inp.get("nitrogen")
    o = inp.get("oxygen")
    x = inp.get("halogen")
    for key, v in (("carbon", c), ("hydrogen", h), ("nitrogen", n),
                   ("oxygen", o), ("halogen", x)):
        if not _is_whole(v) or v < 0:
            return {"error": f"The {key} count must be a whole number zero or larger."}
    if c < 1:
        return {"error": "The carbon count must be a whole number of one or more."}
    dbe = c - h / 2.0 - x / 2.0 + n / 2.0 + 1.0
    mass = 12.011 * c + 1.008 * h + 14.007 * n + 15.999 * o + 35.45 * x
    sat = 2 * c + 2 + n - x
    return {"carbon": int(c), "hydrogen": int(h), "nitrogen": int(n),
            "oxygen": int(o), "halogen": int(x),
            "degree_of_unsaturation": _r5(dbe), "molar_mass": _r5(mass),
            "saturated_hydrogen": int(sat)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("An organic formula with " + _fmt(res["carbon"]) + " carbons, " +
            _fmt(res["hydrogen"]) + " hydrogens, " + _fmt(res["nitrogen"]) +
            " nitrogens, " + _fmt(res["oxygen"]) + " oxygens, and " +
            _fmt(res["halogen"]) + " halogens gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The degree of unsaturation is the carbon count minus half the "
            "hydrogen count minus half the halogen count plus half the nitrogen "
            "count plus one: for this formula that is " +
            _fmt(res["degree_of_unsaturation"]) + ".")

def reject_line(inp, res):
    return (f"An organic formula with {_fmt(inp.get('carbon'))} carbons, "
            f"{_fmt(inp.get('hydrogen'))} hydrogens, {_fmt(inp.get('nitrogen'))} "
            f"nitrogens, {_fmt(inp.get('oxygen'))} oxygens, and "
            f"{_fmt(inp.get('halogen'))} halogens is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Benzene has six carbons and six hydrogens, with no nitrogen, oxygen, or halogen.",
            "The degree of unsaturation is six minus three plus one, which is four.",
            "The molar mass is six times 12.011 plus six times 1.008, which is 78.114 grams per mole.",
            "The saturated hydrogen count is fourteen, so benzene is short by eight hydrogens, which is four pairs."]

def alt_line(inp, res):
    return ("The saturated hydrogen count minus the hydrogen count, halved, is " +
            _fmt((res["saturated_hydrogen"] - res["hydrogen"]) / 2.0) +
            ", the same degree of unsaturation.")

def alt_agrees(inp, res):
    return abs((res["saturated_hydrogen"] - res["hydrogen"]) / 2.0 - res["degree_of_unsaturation"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"degree of unsaturation {_fmt(res['degree_of_unsaturation'])}",
            f"molar mass {_fmt(res['molar_mass'])}",
            f"saturated hydrogen {_fmt(res['saturated_hydrogen'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 11)
        h = rng.randrange(0, 23)
        if c - h / 2.0 + 1.0 >= 4.0:
            over += 1
    return f"100 seeded formulas: {over} with a degree of unsaturation of four or more and {100 - over} under four."

inputs = {'carbon': 6, 'hydrogen': 6, 'nitrogen': 0, 'oxygen': 0, 'halogen': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

