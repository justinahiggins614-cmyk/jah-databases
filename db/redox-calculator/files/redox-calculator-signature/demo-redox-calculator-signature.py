"""Demo program for the Redox Calculator Database (redox-calculator-signature).
Run: python3 demo-redox-calculator-signature.py
The calculator computes from the numbers given.
"""
# redox-calculator-signature record 1: What A Redox Calculator Is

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


RT_OVER_F = 0.025693
FARADAY = 96485.0

def calc_compute(inp):
    n = inp.get("electrons")
    e0 = inp.get("standard_potential_V")
    q = inp.get("reaction_quotient")
    if not _is_whole(n) or n < 1 or n > 6:
        return {"error": "The electron count must be a whole number from one to six."}
    if not _is_num(e0):
        return {"error": "The standard potential must be a number."}
    if not _is_num(q) or q <= 0:
        return {"error": "The reaction quotient must be a number larger than zero."}
    term = (RT_OVER_F / n) * math.log(q)
    e = e0 - term
    dg = -n * FARADAY * e / 1000.0
    return {"electrons": int(n), "standard_potential_V": e0,
            "reaction_quotient": q, "cell_potential": _r5(e),
            "nernst_term": _r5(term), "delta_g_kj_per_mol": _r5(dg)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A redox pair moving " + _fmt(res["electrons"]) + " electrons, with a "
            "standard potential of " + _fmt(res["standard_potential_V"]) + " volts and a "
            "reaction quotient of " + _fmt(res["reaction_quotient"]) + ", gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The cell potential is the standard potential minus the Nernst term: " +
            _fmt(res["standard_potential_V"]) + " minus " +
            _fmt(res["nernst_term"]) + " is " + _fmt(res["cell_potential"]) + " volts.")

def reject_line(inp, res):
    return (f"A redox pair moving {_fmt(inp.get('electrons'))} electrons, with a "
            f"standard potential of {_fmt(inp.get('standard_potential_V'))} volts and a "
            f"reaction quotient of {_fmt(inp.get('reaction_quotient'))} is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A Daniell cell moves two electrons, with a standard potential of 1.1 volts and a reaction quotient of one.",
            "The Nernst term is zero when the quotient is one, since the logarithm of one is zero.",
            "The cell potential is 1.1 minus zero, which is 1.1 volts.",
            "The free energy change is minus two times the Faraday constant times 1.1 volts, which is minus 212.267 kilojoules per mole."]

def alt_line(inp, res):
    return ("The cell potential plus the Nernst term is " +
            _fmt(res["cell_potential"] + res["nernst_term"]) +
            " volts, the same standard potential.")

def alt_agrees(inp, res):
    return abs((res["cell_potential"] + res["nernst_term"]) - res["standard_potential_V"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"cell potential {_fmt(res['cell_potential'])} V",
            f"nernst term {_fmt(res['nernst_term'])} V",
            f"free energy change {_fmt(res['delta_g_kj_per_mol'])} kJ per mol"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 7)
        e0 = rng.uniform(-0.5, 1.5)
        q = 10.0 ** rng.uniform(-2.0, 2.0)
        if e0 - (0.025693 / n) * math.log(q) > 1.0:
            over += 1
    return f"100 seeded redox pairs: {over} with a cell potential over 1 and {100 - over} at or under it."

inputs = {'electrons': 2, 'standard_potential_V': 1.1, 'reaction_quotient': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

