"""Demo program for the Protein Interaction Network Calculator Database (protein-interaction-network-calculator-signature).
Run: python3 demo-protein-interaction-network-calculator-signature.py
The calculator computes from the numbers given.
"""
# protein-interaction-network-calculator-signature record 1: What A Protein Interaction Network Calculator Is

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
    interactions = inp.get("interactions")
    complexes = inp.get("complexes")
    pathways = inp.get("pathways")
    if not _is_whole(proteins) or proteins < 2 or proteins > 10000:
        return {"error": "The protein count must be a whole number from two to ten thousand."}
    if not _is_whole(interactions) or interactions < 2 or interactions > 100000:
        return {"error": "The interaction count must be a whole number from two to one hundred thousand."}
    if not _is_whole(complexes) or complexes < 2 or complexes > 10000:
        return {"error": "The complex count must be a whole number from two to ten thousand."}
    if not _is_whole(pathways) or pathways < 2 or pathways > 1000:
        return {"error": "The pathway count must be a whole number from two to one thousand."}
    interactions_per_protein = _r5(inp.get("interactions") / inp.get("proteins") if inp.get("proteins") > 0 else 0)
    complexes_per_protein = _r5(inp.get("complexes") / inp.get("proteins") if inp.get("proteins") > 0 else 0)
    pathways_per_complex = _r5(inp.get("pathways") / inp.get("complexes") if inp.get("complexes") > 0 else 0)
    total_bonds = _r5(inp.get("interactions") + inp.get("complexes"))
    return {"proteins": proteins, "interactions": interactions, "complexes": complexes, "pathways": pathways, "interactions_per_protein": interactions_per_protein, "complexes_per_protein": complexes_per_protein, "pathways_per_complex": pathways_per_complex, "total_bonds": total_bonds}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('proteins'))}, {_fmt(inp.get('interactions'))}, {_fmt(inp.get('complexes'))}, and {_fmt(inp.get('pathways'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The interactions per protein is {_fmt(res['interactions_per_protein'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The interactions per protein are the interactions over the proteins, which is {_fmt(res['interactions_per_protein'])}." , f"The complexes per protein are the complexes over the proteins, which is {_fmt(res['complexes_per_protein'])}." , f"The pathways per complex are the pathways over the complexes, which is {_fmt(res['pathways_per_complex'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the interactions per protein times the proteins gives {_fmt(_r5(res['interactions_per_protein'] * (inp.get('proteins'))))} which is the interaction count." 
def alt_agrees(inp, res):
    return abs(_r5(res['interactions_per_protein'] * (inp.get('proteins'))) - (inp.get('interactions'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"interactions per protein {_fmt(res['interactions_per_protein'])}", f"complexes per protein {_fmt(res['complexes_per_protein'])}", f"pathways per complex {_fmt(res['pathways_per_complex'])}", f"total bonds {_fmt(res['total_bonds'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'proteins': rng.randrange(2, 10001), 'interactions': rng.randrange(2, 100001), 'complexes': rng.randrange(2, 10001), 'pathways': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["interactions_per_protein"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a interactions per protein above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'proteins': 20, 'interactions': 200, 'complexes': 40, 'pathways': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

