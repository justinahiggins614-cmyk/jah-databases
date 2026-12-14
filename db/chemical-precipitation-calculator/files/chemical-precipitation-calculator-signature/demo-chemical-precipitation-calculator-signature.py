"""Demo program for the Chemical Precipitation Calculator Database (chemical-precipitation-calculator-signature).
Run: python3 demo-chemical-precipitation-calculator-signature.py
The calculator computes from the numbers given.
"""
# chemical-precipitation-calculator-signature record 1: What A Chemical Precipitation Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    A = inp.get("conc_a_mol_per_l")
    B = inp.get("conc_b_mol_per_l")
    pK = inp.get("pksp")
    if not _is_num(A) or A < 0.01 or A > 1:
        return {"error": "The first concentration must be a number from one hundredth to one."}
    if not _is_num(B) or B < 0.01 or B > 1:
        return {"error": "The second concentration must be a number from one hundredth to one."}
    if not _is_num(pK) or pK < 0 or pK > 5:
        return {"error": "The solubility constant must be a number from zero to five."}
    Q = _r5(A * B)
    Ksp = _r5(10 ** (-pK))
    ratio = _r5(Q / Ksp)
    si = _r5(math.log10(Q) + pK)
    precip = 1 if Q > Ksp else 0
    return {"conc_a_mol_per_l": A, "conc_b_mol_per_l": B, "pksp": pK,
            "ion_product": Q, "ksp": Ksp, "ratio": ratio,
            "saturation_index": si, "precipitates": precip}
def _inputs_phrase(inp):
    return f"a first concentration of {_fmt(inp.get('conc_a_mol_per_l'))} moles per liter, a second concentration of {_fmt(inp.get('conc_b_mol_per_l'))} moles per liter, and a solubility constant of {_fmt(inp.get('pksp'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The ion product is {_fmt(res['ion_product'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The ion product is the first concentration times the second concentration, which is {_fmt(res['ion_product'])}." , f"The solubility product is {_fmt(res['ksp'])}, so the ratio is {_fmt(res['ratio'])} and the saturation index is {_fmt(res['saturation_index'])}." , f"The solid forms {_fmt(res['precipitates'])}." ]
def alt_line(inp, res):
    return f"Check the ratio the other way: the ion product over the solubility product is {_fmt(_r5(res['ion_product'] / res['ksp']))}, which is the ratio." 
def alt_agrees(inp, res):
    return abs(res["ratio"] - res["ion_product"] / res["ksp"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"ion product {_fmt(res['ion_product'])}", f"ratio {_fmt(res['ratio'])}", f"saturation index {_fmt(res['saturation_index'])}", f"precipitates {_fmt(res['precipitates'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        A = rng.randrange(1, 101) / 100
        B = rng.randrange(1, 101) / 100
        pK = rng.randrange(0, 51) / 10
        Q = A * B
        Ksp = 10 ** (-pK)
        if Q > Ksp:
            over += 1
    return f'100 seeded mixtures: {over} form a solid and {100 - over} stay dissolved.'

inputs = {'conc_a_mol_per_l': 0.02, 'conc_b_mol_per_l': 0.02, 'pksp': 2.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

