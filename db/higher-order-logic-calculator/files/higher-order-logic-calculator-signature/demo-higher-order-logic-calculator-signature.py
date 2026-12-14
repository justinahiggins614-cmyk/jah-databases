"""Demo program for the Higher-Order Logic Calculator Database (higher-order-logic-calculator-signature).
Run: python3 demo-higher-order-logic-calculator-signature.py
The calculator computes from the numbers given.
"""
# higher-order-logic-calculator-signature record 1: What A Higher-Order Logic Calculator Is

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
    formulas = inp.get("formulas")
    quantifiers = inp.get("quantifiers")
    types = inp.get("types")
    proofs = inp.get("proofs")
    if not _is_whole(formulas) or formulas < 1 or formulas > 10000:
        return {"error": "The formula count must be a whole number from one to ten thousand."}
    if not _is_whole(quantifiers) or quantifiers < 1 or quantifiers > 100000:
        return {"error": "The quantifier count must be a whole number from one to one hundred thousand."}
    if not _is_whole(types) or types < 1 or types > 1000:
        return {"error": "The type count must be a whole number from one to one thousand."}
    if not _is_whole(proofs) or proofs < 0 or proofs > 10000:
        return {"error": "The proof count must be a whole number from zero to ten thousand."}
    quantifiers_per_formula = _r5(inp.get("quantifiers") / inp.get("formulas") if inp.get("formulas") > 0 else 0)
    types_per_formula = _r5(inp.get("types") / inp.get("formulas") if inp.get("formulas") > 0 else 0)
    proof_rate = _r5(inp.get("proofs") / inp.get("formulas") * 100 if inp.get("formulas") > 0 else 0)
    total_symbols = _r5(inp.get("formulas") + inp.get("quantifiers"))
    return {"formulas": formulas, "quantifiers": quantifiers, "types": types, "proofs": proofs, "quantifiers_per_formula": quantifiers_per_formula, "types_per_formula": types_per_formula, "proof_rate": proof_rate, "total_symbols": total_symbols}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('formulas'))}, {_fmt(inp.get('quantifiers'))}, {_fmt(inp.get('types'))}, and {_fmt(inp.get('proofs'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The quantifiers per formula is {_fmt(res['quantifiers_per_formula'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The quantifiers per formula are the quantifiers over the formulas, which is {_fmt(res['quantifiers_per_formula'])}." , f"The types per formula are the types over the formulas, which is {_fmt(res['types_per_formula'])}." , f"The proof rate is the proofs over the formulas, times one hundred, which is {_fmt(res['proof_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the quantifiers per formula times the formulas gives {_fmt(_r5(res['quantifiers_per_formula'] * (inp.get('formulas'))))} which is the quantifier count." 
def alt_agrees(inp, res):
    return abs(_r5(res['quantifiers_per_formula'] * (inp.get('formulas'))) - (inp.get('quantifiers'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"quantifiers per formula {_fmt(res['quantifiers_per_formula'])}", f"types per formula {_fmt(res['types_per_formula'])}", f"proof rate {_fmt(res['proof_rate'])}", f"total symbols {_fmt(res['total_symbols'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'formulas': rng.randrange(1, 10001), 'quantifiers': rng.randrange(1, 100001), 'types': rng.randrange(1, 1001), 'proofs': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["quantifiers_per_formula"] > 5.0:
            over += 1
    return f'100 seeded sets: {over} have a quantifiers per formula above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'formulas': 100, 'quantifiers': 500, 'types': 20, 'proofs': 80}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

