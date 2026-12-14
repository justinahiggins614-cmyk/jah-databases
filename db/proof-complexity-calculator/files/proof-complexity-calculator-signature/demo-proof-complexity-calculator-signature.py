"""Demo program for the Proof Complexity Calculator Database (proof-complexity-calculator-signature).
Run: python3 demo-proof-complexity-calculator-signature.py
The calculator computes from the numbers given.
"""
# proof-complexity-calculator-signature record 1: What A Proof Complexity Calculator Is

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
    formula_vars = inp.get("formula_vars")
    proof_steps = inp.get("proof_steps")
    clauses = inp.get("clauses")
    if not _is_whole(formula_vars) or formula_vars < 1 or formula_vars > 1000:
        return {"error": "The formula variables must be a whole number from one to one thousand."}
    if not _is_whole(proof_steps) or proof_steps < 1 or proof_steps > 100000:
        return {"error": "The proof steps must be a whole number from one to one hundred thousand."}
    if not _is_whole(clauses) or clauses < 1 or clauses > 10000:
        return {"error": "The clauses must be a whole number from one to ten thousand."}
    steps_per_var = _r5(proof_steps / formula_vars)
    steps_per_clause = _r5(proof_steps / clauses)
    size_ratio = _r5(proof_steps / (formula_vars * clauses))
    lower_bound = _r5(math.sqrt(proof_steps))
    return {"formula_vars": int(formula_vars), "proof_steps": int(proof_steps), "clauses": int(clauses), "steps_per_var": steps_per_var, "steps_per_clause": steps_per_clause, "size_ratio": size_ratio, "lower_bound": lower_bound}
def _inputs_phrase(inp):
    return f"A proof complexity calculator with formula variables {_fmt(inp.get('formula_vars'))}, proof steps {_fmt(inp.get('proof_steps'))}, clauses {_fmt(inp.get('clauses'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The steps per variable are {_fmt(inp.get('proof_steps'))} over {_fmt(inp.get('formula_vars'))}, which is {_fmt(res['steps_per_var'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The steps per variable are {_fmt(inp.get('proof_steps'))} over {_fmt(inp.get('formula_vars'))}, which is {_fmt(res['steps_per_var'])}.", f"The steps per clause are {_fmt(inp.get('proof_steps'))} over {_fmt(inp.get('clauses'))}, which is {_fmt(res['steps_per_clause'])}.", f"The lower bound is the square root of {_fmt(inp.get('proof_steps'))}, which is {_fmt(res['lower_bound'])}."]
def alt_line(inp, res):
    return f"Check the steps per variable the other way: the proof steps over the formula variables is {_fmt(_r5(res['proof_steps'] / res['formula_vars']))}, which is the steps per variable."
def alt_agrees(inp, res):
    return abs(res['steps_per_var'] - (res['proof_steps'] / res['formula_vars'])) <= 0.00001 * max(1, abs(res['steps_per_var']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"steps per variable {_fmt(res['steps_per_var'])}", f"steps per clause {_fmt(res['steps_per_clause'])}", f"size ratio {_fmt(res['size_ratio'])}", f"lower bound {_fmt(res['lower_bound'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"formula_vars": rng.randrange(1, 1001), "proof_steps": rng.randrange(1, 100001), "clauses": rng.randrange(1, 10001)}
        res = calc_compute(inp)
        if "error" not in res and res['steps_per_var'] > 10:
            over += 1
    return f'100 seeded proof complexity calculators: {over} with steps per variable over 10 and {100 - over} at or under it.'

inputs = {'formula_vars': 100, 'proof_steps': 1000, 'clauses': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

