"""Demo program for the Molecular Structure Optimization Engine Database (molecular-structure-optimization-engine-signature).
Run: python3 demo-molecular-structure-optimization-engine-signature.py
The calculator computes from the numbers given.
"""
# molecular-structure-optimization-engine-signature record 1: What A Molecular Structure Optimization Engine Is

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
    molecules = inp.get("molecules")
    atoms = inp.get("atoms")
    bonds = inp.get("bonds")
    optimized = inp.get("optimized")
    if not _is_whole(molecules) or molecules < 2 or molecules > 1000:
        return {"error": "The molecule count must be a whole number from two to one thousand."}
    if not _is_whole(atoms) or atoms < 2 or atoms > 100000:
        return {"error": "The atom count must be a whole number from two to one hundred thousand."}
    if not _is_whole(bonds) or bonds < 0 or bonds > 100000:
        return {"error": "The bond count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(optimized) or optimized < 0 or optimized > 1000:
        return {"error": "The optimized count must be a whole number from zero to one thousand."}
    atoms_per_molecule = _r5(inp.get("atoms") / inp.get("molecules") if inp.get("molecules") > 0 else 0)
    bonds_per_atom = _r5(inp.get("bonds") / inp.get("atoms") if inp.get("atoms") > 0 else 0)
    optimized_share = _r5(inp.get("optimized") / inp.get("molecules") * 100 if inp.get("molecules") > 0 else 0)
    total_parts = _r5(inp.get("molecules") + inp.get("atoms"))
    return {"molecules": molecules, "atoms": atoms, "bonds": bonds, "optimized": optimized, "atoms_per_molecule": atoms_per_molecule, "bonds_per_atom": bonds_per_atom, "optimized_share": optimized_share, "total_parts": total_parts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('molecules'))}, {_fmt(inp.get('atoms'))}, {_fmt(inp.get('bonds'))}, and {_fmt(inp.get('optimized'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The atoms per molecule is {_fmt(res['atoms_per_molecule'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The atoms per molecule are the atoms over the molecules, which is {_fmt(res['atoms_per_molecule'])}." , f"The bonds per atom are the bonds over the atoms, which is {_fmt(res['bonds_per_atom'])}." , f"The optimized share is the optimized over the molecules, times one hundred, which is {_fmt(res['optimized_share'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the atoms per molecule times the molecules gives {_fmt(_r5(res['atoms_per_molecule'] * (inp.get('molecules'))))} which is the atom count." 
def alt_agrees(inp, res):
    return abs(_r5(res['atoms_per_molecule'] * (inp.get('molecules'))) - (inp.get('atoms'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"atoms per molecule {_fmt(res['atoms_per_molecule'])}", f"bonds per atom {_fmt(res['bonds_per_atom'])}", f"optimized share {_fmt(res['optimized_share'])}", f"total parts {_fmt(res['total_parts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'molecules': rng.randrange(2, 1001), 'atoms': rng.randrange(2, 100001), 'bonds': rng.randrange(0, 100001), 'optimized': rng.randrange(0, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["atoms_per_molecule"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a atoms per molecule above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'molecules': 100, 'atoms': 10000, 'bonds': 20000, 'optimized': 80}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

