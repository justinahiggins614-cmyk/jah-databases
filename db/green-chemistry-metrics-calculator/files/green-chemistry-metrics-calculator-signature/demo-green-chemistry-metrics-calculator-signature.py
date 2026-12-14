"""Demo program for the Green Chemistry Metrics Calculator Database (green-chemistry-metrics-calculator-signature).
Run: python3 demo-green-chemistry-metrics-calculator-signature.py
The calculator computes from the numbers given.
"""
# green-chemistry-metrics-calculator-signature record 1: What A Green Chemistry Metrics Calculator Is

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
    product_mass_g = inp.get("product_mass_g")
    waste_mass_g = inp.get("waste_mass_g")
    reactant_mass_g = inp.get("reactant_mass_g")
    if not _is_num(product_mass_g) or product_mass_g < 1 or product_mass_g > 1000:
        return {"error": "The product mass must be a number in its working range."}
    if not _is_num(waste_mass_g) or waste_mass_g < 0 or waste_mass_g > 1000:
        return {"error": "The waste mass must be a number in its working range."}
    if not _is_num(reactant_mass_g) or reactant_mass_g < 1 or reactant_mass_g > 1000:
        return {"error": "The reactant mass must be a number in its working range."}
    atom_economy_pct = _r5(product_mass_g / reactant_mass_g * 100)
    e_factor = _r5(waste_mass_g / product_mass_g)
    reaction_mass_efficiency = _r5(product_mass_g / (reactant_mass_g + waste_mass_g) * 100)
    waste_pct = _r5(waste_mass_g / (reactant_mass_g + waste_mass_g) * 100)
    return {"product_mass_g": product_mass_g, "waste_mass_g": waste_mass_g, "reactant_mass_g": reactant_mass_g, "atom_economy_pct": atom_economy_pct, "e_factor": e_factor, "reaction_mass_efficiency": reaction_mass_efficiency, "waste_pct": waste_pct}
def _inputs_phrase(inp):
    return f"a green chemistry metrics of {_fmt(inp.get('product_mass_g'))} grams, {_fmt(inp.get('waste_mass_g'))} grams and {_fmt(inp.get('reactant_mass_g'))} grams" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The waste share from these inputs is {_fmt(res['waste_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The atom economy is {_fmt(inp.get('product_mass_g'))} over {_fmt(inp.get('reactant_mass_g'))} times one hundred, which is {_fmt(res['atom_economy_pct'])}." , f"The e-factor is {_fmt(inp.get('waste_mass_g'))} over {_fmt(inp.get('product_mass_g'))}, which is {_fmt(res['e_factor'])}." , f"The reaction mass efficiency is {_fmt(inp.get('product_mass_g'))} over the sum of {_fmt(inp.get('reactant_mass_g'))} and {_fmt(inp.get('waste_mass_g'))} times one hundred, which is {_fmt(res['reaction_mass_efficiency'])}." ]
def alt_line(inp, res):
    return f"Check the waste share the other way: {_fmt(_r5(res['waste_mass_g'] / (res['reactant_mass_g'] + res['waste_mass_g']) * 100))} from the rounded measures, which is the waste share." 
def alt_agrees(inp, res):
    return abs(res["waste_pct"] - _r5(res['waste_mass_g'] / (res['reactant_mass_g'] + res['waste_mass_g']) * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"atom economy {_fmt(res['atom_economy_pct'])}", f"e-factor {_fmt(res['e_factor'])}", f"reaction mass efficiency {_fmt(res['reaction_mass_efficiency'])}", f"waste share {_fmt(res['waste_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(100, 100001) / 100
        v1 = rng.randrange(0, 100001) / 100
        v2 = rng.randrange(100, 100001) / 100
        r = calc_compute({"product_mass_g": v0, "waste_mass_g": v1, "reactant_mass_g": v2})
        if 'atom_economy_pct' in r and r['atom_economy_pct'] > 50:
            over += 1
    return f'100 seeded green chemistry metrics calculators: {over} with an atom economy over fifty and {100 - over} at or under it.'

inputs = {'product_mass_g': 80, 'waste_mass_g': 20, 'reactant_mass_g': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

