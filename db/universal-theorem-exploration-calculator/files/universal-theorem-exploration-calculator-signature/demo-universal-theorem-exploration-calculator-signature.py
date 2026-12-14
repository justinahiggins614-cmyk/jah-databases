"""Demo program for the Universal Theorem Exploration Calculator Database (universal-theorem-exploration-calculator-signature).
Run: python3 demo-universal-theorem-exploration-calculator-signature.py
The calculator computes from the numbers given.
"""
# universal-theorem-exploration-calculator-signature record 1: What An Universal Theorem Exploration Calculator Is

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
    theorems = inp.get("theorems")
    lemmas = inp.get("lemmas")
    conjectures = inp.get("conjectures")
    proofs = inp.get("proofs")
    if not _is_whole(theorems) or theorems < 1 or theorems > 10000:
        return {"error": "The theorem count must be a whole number from one to ten thousand."}
    if not _is_whole(lemmas) or lemmas < 1 or lemmas > 100000:
        return {"error": "The lemma count must be a whole number from one to one hundred thousand."}
    if not _is_whole(conjectures) or conjectures < 0 or conjectures > 10000:
        return {"error": "The conjecture count must be a whole number from zero to ten thousand."}
    if not _is_whole(proofs) or proofs < 0 or proofs > 10000:
        return {"error": "The proof count must be a whole number from zero to ten thousand."}
    lemmas_per_theorem = _r5(inp.get("lemmas") / inp.get("theorems") if inp.get("theorems") > 0 else 0)
    proofs_per_theorem = _r5(inp.get("proofs") / inp.get("theorems") if inp.get("theorems") > 0 else 0)
    proof_rate = _r5(inp.get("proofs") / inp.get("conjectures") * 100 if inp.get("conjectures") > 0 else 0)
    total_results = _r5(inp.get("theorems") + inp.get("lemmas"))
    return {"theorems": theorems, "lemmas": lemmas, "conjectures": conjectures, "proofs": proofs, "lemmas_per_theorem": lemmas_per_theorem, "proofs_per_theorem": proofs_per_theorem, "proof_rate": proof_rate, "total_results": total_results}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('theorems'))}, {_fmt(inp.get('lemmas'))}, {_fmt(inp.get('conjectures'))}, and {_fmt(inp.get('proofs'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The lemmas per theorem is {_fmt(res['lemmas_per_theorem'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The lemmas per theorem are the lemmas over the theorems, which is {_fmt(res['lemmas_per_theorem'])}." , f"The proofs per theorem are the proofs over the theorems, which is {_fmt(res['proofs_per_theorem'])}." , f"The proof rate is the proofs over the conjectures, times one hundred, which is {_fmt(res['proof_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the lemmas per theorem times the theorems gives {_fmt(_r5(res['lemmas_per_theorem'] * (inp.get('theorems'))))} which is the lemma count." 
def alt_agrees(inp, res):
    return abs(_r5(res['lemmas_per_theorem'] * (inp.get('theorems'))) - (inp.get('lemmas'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"lemmas per theorem {_fmt(res['lemmas_per_theorem'])}", f"proofs per theorem {_fmt(res['proofs_per_theorem'])}", f"proof rate {_fmt(res['proof_rate'])}", f"total results {_fmt(res['total_results'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'theorems': rng.randrange(1, 10001), 'lemmas': rng.randrange(1, 100001), 'conjectures': rng.randrange(0, 10001), 'proofs': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["lemmas_per_theorem"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a lemmas per theorem above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'theorems': 10, 'lemmas': 100, 'conjectures': 20, 'proofs': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

