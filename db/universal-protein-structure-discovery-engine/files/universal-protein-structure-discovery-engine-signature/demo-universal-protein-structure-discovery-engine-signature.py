"""Demo program for the Universal Protein Structure Discovery Engine Database (universal-protein-structure-discovery-engine-signature).
Run: python3 demo-universal-protein-structure-discovery-engine-signature.py
The calculator computes from the numbers given.
"""
# universal-protein-structure-discovery-engine-signature record 1: What A Universal Protein Structure Discovery Engine Is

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
    proteins = inp.get("proteins")
    folds = inp.get("folds")
    residues = inp.get("residues")
    structures = inp.get("structures")
    if not _is_whole(proteins) or proteins < 2 or proteins > 10000:
        return {"error": "The protein count must be a whole number from two to ten thousand."}
    if not _is_whole(folds) or folds < 2 or folds > 10000:
        return {"error": "The fold count must be a whole number from two to ten thousand."}
    if not _is_whole(residues) or residues < 2 or residues > 1000000:
        return {"error": "The residue count must be a whole number from two to one million."}
    if not _is_whole(structures) or structures < 2 or structures > 10000:
        return {"error": "The structure count must be a whole number from two to ten thousand."}
    residues_per_protein = _r5(inp.get("residues") / inp.get("proteins") if inp.get("proteins") > 0 else 0)
    folds_per_protein = _r5(inp.get("folds") / inp.get("proteins") if inp.get("proteins") > 0 else 0)
    structures_per_protein = _r5(inp.get("structures") / inp.get("proteins") if inp.get("proteins") > 0 else 0)
    total_chains = _r5(inp.get("residues") + inp.get("structures"))
    return {"proteins": proteins, "folds": folds, "residues": residues, "structures": structures, "residues_per_protein": residues_per_protein, "folds_per_protein": folds_per_protein, "structures_per_protein": structures_per_protein, "total_chains": total_chains}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('proteins'))}, {_fmt(inp.get('folds'))}, {_fmt(inp.get('residues'))}, and {_fmt(inp.get('structures'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The residues per protein is {_fmt(res['residues_per_protein'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The residues per protein are the residues over the proteins, which is {_fmt(res['residues_per_protein'])}." , f"The folds per protein are the folds over the proteins, which is {_fmt(res['folds_per_protein'])}." , f"The structures per protein are the structures over the proteins, which is {_fmt(res['structures_per_protein'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the residues per protein times the proteins gives {_fmt(_r5(res['residues_per_protein'] * (inp.get('proteins'))))} which is the residue count." 
def alt_agrees(inp, res):
    return abs(_r5(res['residues_per_protein'] * (inp.get('proteins'))) - (inp.get('residues'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"residues per protein {_fmt(res['residues_per_protein'])}", f"folds per protein {_fmt(res['folds_per_protein'])}", f"structures per protein {_fmt(res['structures_per_protein'])}", f"total chains {_fmt(res['total_chains'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'proteins': rng.randrange(2, 10001), 'folds': rng.randrange(2, 10001), 'residues': rng.randrange(2, 1000001), 'structures': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["residues_per_protein"] > 50.0:
            over += 1
    return f'100 seeded sets: {over} have a residues per protein above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'proteins': 20, 'folds': 40, 'residues': 1000, 'structures': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

