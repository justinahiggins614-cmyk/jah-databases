"""Demo program for the Polymer Chemistry Calculator Database (polymer-chemistry-calculator-signature).
Run: python3 demo-polymer-chemistry-calculator-signature.py
The calculator computes from the numbers given.
"""
# polymer-chemistry-calculator-signature record 1: What A Polymer Chemistry Calculator Is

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
    m0 = inp.get("monomer_molar_mass")
    mn = inp.get("number_average_molar_mass")
    mw = inp.get("weight_average_molar_mass")
    if not _is_num(m0) or m0 <= 0:
        return {"error": "The monomer molar mass must be a number larger than zero."}
    if not _is_num(mn) or mn < 0:
        return {"error": "The number average molar mass must be a number zero or larger."}
    if not _is_num(mw) or mw < 0:
        return {"error": "The weight average molar mass must be a number zero or larger."}
    if mw < mn:
        return {"error": "The weight average molar mass must be at least the number average molar mass."}
    dpn = mn / m0
    dpw = mw / m0
    pdi = (mw / mn) if mn > 0 else None
    return {"monomer_molar_mass": m0, "number_average_molar_mass": mn,
            "weight_average_molar_mass": mw,
            "degree_of_polymerization_n": _r5(dpn),
            "degree_of_polymerization_w": _r5(dpw),
            "polydispersity_index": _r5(pdi) if pdi is not None else None}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A polymer from a monomer of " + _fmt(res["monomer_molar_mass"]) +
            " grams per mole, with a number average mass of " +
            _fmt(res["number_average_molar_mass"]) + " and a weight average mass of " +
            _fmt(res["weight_average_molar_mass"]) + ", gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The degree of polymerization is the number average mass over the "
            "monomer mass: " + _fmt(res["number_average_molar_mass"]) + " over " +
            _fmt(res["monomer_molar_mass"]) + " is " +
            _fmt(res["degree_of_polymerization_n"]) + ".")

def reject_line(inp, res):
    return (f"A polymer from a monomer of {_fmt(inp.get('monomer_molar_mass'))} "
            f"grams per mole, with a number average mass of "
            f"{_fmt(inp.get('number_average_molar_mass'))} and a weight average mass of "
            f"{_fmt(inp.get('weight_average_molar_mass'))}, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Styrene has a monomer mass of 104.15 grams per mole, and the sample has a number average mass of 104150.",
            "The degree of polymerization is 104150 over 104.15, which is 1000.",
            "The weight average mass is 208300, so the weight degree is 208300 over 104.15, which is 2000.",
            "The polydispersity index is 208300 over 104150, which is 2."]

def alt_line(inp, res):
    return ("The weight degree over the number degree is " +
            _fmt(res["degree_of_polymerization_w"] / res["degree_of_polymerization_n"]) +
            ", the same polydispersity index.")

def alt_agrees(inp, res):
    if res["degree_of_polymerization_n"] == 0:
        return res["polydispersity_index"] is None
    return abs(res["degree_of_polymerization_w"] / res["degree_of_polymerization_n"] - res["polydispersity_index"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"degree of polymerization {_fmt(res['degree_of_polymerization_n'])}",
            f"weight degree of polymerization {_fmt(res['degree_of_polymerization_w'])}",
            f"polydispersity index {_fmt(res['polydispersity_index'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m0 = rng.choice([28.05, 42.08, 62.50, 104.15])
        mn = m0 * rng.randrange(100, 2001, 100)
        mw = mn * rng.uniform(1.0, 3.0)
        if mw / mn > 2.0:
            over += 1
    return f"100 seeded polymers: {over} with a polydispersity index over 2 and {100 - over} at or under it."

inputs = {'monomer_molar_mass': 104.15, 'number_average_molar_mass': 104150, 'weight_average_molar_mass': 208300}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

