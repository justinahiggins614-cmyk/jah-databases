"""Demo program for the Protein Molecular Weight Calculator Database (protein-molecular-weight-calculator-signature).
Run: python3 demo-protein-molecular-weight-calculator-signature.py
The calculator computes from the numbers given.
"""
# protein-molecular-weight-calculator-signature record 1: What A Protein Molecular Weight Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    n = inp.get("residues")
    avg = inp.get("avg_residue_weight")
    if not _is_whole(n) or n < 1 or n > 10000:
        return {"error": "The residues must be a whole number from one to ten thousand."}
    if not _is_num(avg) or avg < 50 or avg > 200:
        return {"error": "The average residue weight must be a number from fifty to two hundred."}
    n = int(n)
    residue_mass = _r5(n * avg)
    return {"residues": n, "avg_residue_weight": avg,
            "residue_mass": residue_mass, "water_mass": 18,
            "molecular_weight": _r5(residue_mass + 18)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('residues'))} residues at an average weight of "
            f"{_fmt(inp.get('avg_residue_weight'))} daltons")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The residue mass is {_fmt(inp.get('residues'))} times "
            f"{_fmt(inp.get('avg_residue_weight'))}, which is {_fmt(res['residue_mass'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The residue mass is {_fmt(inp.get('residues'))} times {_fmt(inp.get('avg_residue_weight'))}, which is {_fmt(res['residue_mass'])}.",
            f"The water mass is {_fmt(res['water_mass'])} daltons, one water molecule for the chain.",
            f"The molecular weight is {_fmt(res['residue_mass'])} plus {_fmt(res['water_mass'])}, which is {_fmt(res['molecular_weight'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the residue mass plus the water mass is "
            f"{_fmt(res['residue_mass'])} plus {_fmt(res['water_mass'])}, which is "
            f"{_fmt(_r5(res['residue_mass'] + res['water_mass']))}, the molecular weight.")

def alt_agrees(inp, res):
    return _r5(res["residue_mass"] + res["water_mass"]) == res["molecular_weight"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"residue mass {_fmt(res['residue_mass'])}",
            f"water mass {_fmt(res['water_mass'])}",
            f"molecular weight {_fmt(res['molecular_weight'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(50, 500)
        avg = rng.randrange(90, 140)
        if n * avg + 18 > 20000:
            over += 1
    return f"100 seeded proteins: {over} with a molecular weight above twenty thousand daltons and {100 - over} at or under it."

inputs = {'residues': 100, 'avg_residue_weight': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

