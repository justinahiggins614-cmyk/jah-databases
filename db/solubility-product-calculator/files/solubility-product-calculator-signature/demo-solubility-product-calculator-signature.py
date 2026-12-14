"""Demo program for the Solubility Product Calculator Database (solubility-product-calculator-signature).
Run: python3 demo-solubility-product-calculator-signature.py
The calculator computes from the numbers given.
"""
# solubility-product-calculator-signature record 1: What A Solubility Product Calculator Is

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
    ksp = inp.get("ksp")
    a = inp.get("cations")
    b = inp.get("anions")
    if not _is_num(ksp) or ksp < 0:
        return {"error": "The solubility product must be a number zero or larger."}
    if not _is_whole(a) or a < 1 or a > 4:
        return {"error": "The cation count must be a whole number from one to four."}
    if not _is_whole(b) or b < 1 or b > 4:
        return {"error": "The anion count must be a whole number from one to four."}
    if ksp == 0:
        s = 0.0
    else:
        s = (ksp / ((a ** a) * (b ** b))) ** (1.0 / (a + b))
    return {"ksp": ksp, "cations": int(a), "anions": int(b),
            "molar_solubility_umol_per_L": _r5(s * 1e6),
            "cation_umol_per_L": _r5(a * s * 1e6),
            "anion_umol_per_L": _r5(b * s * 1e6)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A salt with " + _fmt(res["cations"]) + " cations and " +
            _fmt(res["anions"]) + " anions, with a solubility product of " +
            _sci(res["ksp"]) + ", gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The molar solubility is the solubility product over the "
            "stoichiometry factor, raised to one over the ion count: for this "
            "salt that is " + _fmt(res["molar_solubility_umol_per_L"]) +
            " micromoles per litre.")

def reject_line(inp, res):
    return (f"A salt with {_fmt(inp.get('cations'))} cations and "
            f"{_fmt(inp.get('anions'))} anions, with a solubility product of "
            f"{_sci(inp.get('ksp')) if _is_num(inp.get('ksp')) else 'none'}, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Silver chloride has one cation and one anion, with a solubility product of 1.8 times ten to the minus ten.",
            "The molar solubility is the square root of the solubility product, which is 1.34164 times ten to the minus five moles per litre.",
            "In micromoles per litre that is 13.41641.",
            "One cation and one anion each, so both ion concentrations are 13.41641 micromoles per litre."]

def alt_line(inp, res):
    if res["molar_solubility_umol_per_L"] == 0:
        return ("With a solubility product of zero nothing dissolves, so the "
                "solubility product from the molar solubility is zero too.")
    s_mol = res["molar_solubility_umol_per_L"] / 1e6
    ksp_back = (res["cations"] ** res["cations"]) * (res["anions"] ** res["anions"]) * s_mol ** (res["cations"] + res["anions"])
    return ("The solubility product worked back from the molar solubility is " +
            _sci(ksp_back) + ", the same solubility product.")

def alt_agrees(inp, res):
    if res["molar_solubility_umol_per_L"] == 0:
        return res["ksp"] == 0
    s_mol = res["molar_solubility_umol_per_L"] / 1e6
    ksp_back = (res["cations"] ** res["cations"]) * (res["anions"] ** res["anions"]) * s_mol ** (res["cations"] + res["anions"])
    return abs(ksp_back - res["ksp"]) <= 0.001 * max(res["ksp"], 1e-30)

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"molar solubility {_fmt(res['molar_solubility_umol_per_L'])} micromol per L",
            f"cation {_fmt(res['cation_umol_per_L'])} micromol per L",
            f"anion {_fmt(res['anion_umol_per_L'])} micromol per L"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ksp = 10.0 ** rng.uniform(-13.0, -7.0)
        a = rng.randrange(1, 3)
        b = rng.randrange(1, 3)
        s = (ksp / ((a ** a) * (b ** b))) ** (1.0 / (a + b)) * 1e6
        if s > 100.0:
            over += 1
    return f"100 seeded salts: {over} with a molar solubility over 100 and {100 - over} at or under it."

inputs = {'ksp': 1.8e-10, 'cations': 2, 'anions': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

