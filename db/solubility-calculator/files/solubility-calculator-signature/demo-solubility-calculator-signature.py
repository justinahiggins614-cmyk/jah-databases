"""Demo program for the Solubility Calculator Database (solubility-calculator-signature).
Run: python3 demo-solubility-calculator-signature.py
The calculator computes from the numbers given.
"""
# solubility-calculator-signature record 1: What A Solubility Calculator Is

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
    sol = inp.get("solubility_g_per_100ml")
    vol = inp.get("volume_ml")
    mm = inp.get("molar_mass")
    if not _is_num(sol) or sol < 0:
        return {"error": "The solubility must be a number zero or larger."}
    if not _is_num(vol) or vol <= 0:
        return {"error": "The volume must be a number larger than zero."}
    if not _is_num(mm) or mm <= 0:
        return {"error": "The molar mass must be a number larger than zero."}
    mass = sol * vol / 100.0
    moles = mass / mm
    molarity = moles / (vol / 1000.0)
    return {"solubility_g_per_100ml": sol, "volume_ml": vol, "molar_mass": mm,
            "dissolved_mass_g": _r5(mass), "moles": _r5(moles),
            "molarity_mol_per_L": _r5(molarity)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A solute of solubility " + _fmt(res["solubility_g_per_100ml"]) +
            " grams per 100 ml, in " + _fmt(res["volume_ml"]) +
            " ml of water, with a molar mass of " + _fmt(res["molar_mass"]) +
            " grams per mole, gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The dissolved mass is the solubility times the volume over one "
            "hundred: " + _fmt(res["solubility_g_per_100ml"]) + " times " +
            _fmt(res["volume_ml"]) + " over 100 is " +
            _fmt(res["dissolved_mass_g"]) + " grams.")

def reject_line(inp, res):
    return (f"A solute of solubility {_fmt(inp.get('solubility_g_per_100ml'))} "
            f"grams per 100 ml, in {_fmt(inp.get('volume_ml'))} ml of water, with a "
            f"molar mass of {_fmt(inp.get('molar_mass'))} grams per mole, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Common salt dissolves 36 grams in 100 ml of water, and 250 ml of water is used.",
            "The dissolved mass is 36 times 250 over 100, which is 90 grams.",
            "The moles are 90 over 58.44, which is 1.54004 moles.",
            "The molarity is 1.54004 over a quarter of a litre, which is 6.16016 moles per litre."]

def alt_line(inp, res):
    return ("The molarity times the volume in litres is " +
            _fmt(res["molarity_mol_per_L"] * res["volume_ml"] / 1000.0) +
            " moles, the same moles.")

def alt_agrees(inp, res):
    return abs(res["molarity_mol_per_L"] * res["volume_ml"] / 1000.0 - res["moles"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"dissolved mass {_fmt(res['dissolved_mass_g'])} g",
            f"moles {_fmt(res['moles'])}",
            f"molarity {_fmt(res['molarity_mol_per_L'])} mol per L"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sol = rng.uniform(0.0, 50.0)
        vol = rng.uniform(50.0, 1000.0)
        if sol * vol / 100.0 > 100.0:
            over += 1
    return f"100 seeded solutions: {over} with more than 100 grams dissolved and {100 - over} at or under it."

inputs = {'solubility_g_per_100ml': 36, 'volume_ml': 250, 'molar_mass': 58.44}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

