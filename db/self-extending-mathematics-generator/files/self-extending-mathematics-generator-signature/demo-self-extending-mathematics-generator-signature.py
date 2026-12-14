"""Demo program for the Self-Extending Mathematics Generator Database (self-extending-mathematics-generator-signature).
Run: python3 demo-self-extending-mathematics-generator-signature.py
The calculator computes from the numbers given.
"""
# self-extending-mathematics-generator-signature record 1: What A Self-Extending Mathematics Generator Is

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
    axioms = inp.get("axioms")
    theorems = inp.get("theorems")
    extensions = inp.get("extensions")
    proofs = inp.get("proofs")
    if not _is_whole(axioms) or axioms < 2 or axioms > 100:
        return {"error": "The axiom count must be a whole number from two to one hundred."}
    if not _is_whole(theorems) or theorems < 2 or theorems > 10000:
        return {"error": "The theorem count must be a whole number from two to ten thousand."}
    if not _is_whole(extensions) or extensions < 0 or extensions > 1000:
        return {"error": "The extension count must be a whole number from zero to one thousand."}
    if not _is_whole(proofs) or proofs < 0 or proofs > 10000:
        return {"error": "The proof count must be a whole number from zero to ten thousand."}
    theorems_per_axiom = _r5(inp.get("theorems") / inp.get("axioms") if inp.get("axioms") > 0 else 0)
    extensions_per_theorem = _r5(inp.get("extensions") / inp.get("theorems") if inp.get("theorems") > 0 else 0)
    proof_rate = _r5(inp.get("proofs") / inp.get("theorems") * 100 if inp.get("theorems") > 0 else 0)
    total_claims = _r5(inp.get("axioms") + inp.get("theorems"))
    return {"axioms": axioms, "theorems": theorems, "extensions": extensions, "proofs": proofs, "theorems_per_axiom": theorems_per_axiom, "extensions_per_theorem": extensions_per_theorem, "proof_rate": proof_rate, "total_claims": total_claims}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('axioms'))}, {_fmt(inp.get('theorems'))}, {_fmt(inp.get('extensions'))}, and {_fmt(inp.get('proofs'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The theorems per axiom is {_fmt(res['theorems_per_axiom'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The theorems per axiom are the theorems over the axioms, which is {_fmt(res['theorems_per_axiom'])}." , f"The extensions per theorem are the extensions over the theorems, which is {_fmt(res['extensions_per_theorem'])}." , f"The proof rate is the proofs over the theorems, times one hundred, which is {_fmt(res['proof_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the theorems per axiom times the axioms gives {_fmt(_r5(res['theorems_per_axiom'] * (inp.get('axioms'))))} which is the theorem count." 
def alt_agrees(inp, res):
    return abs(_r5(res['theorems_per_axiom'] * (inp.get('axioms'))) - (inp.get('theorems'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"theorems per axiom {_fmt(res['theorems_per_axiom'])}", f"extensions per theorem {_fmt(res['extensions_per_theorem'])}", f"proof rate {_fmt(res['proof_rate'])}", f"total claims {_fmt(res['total_claims'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'axioms': rng.randrange(2, 101), 'theorems': rng.randrange(2, 10001), 'extensions': rng.randrange(0, 1001), 'proofs': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["theorems_per_axiom"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a theorems per axiom above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'axioms': 10, 'theorems': 1000, 'extensions': 100, 'proofs': 800}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

