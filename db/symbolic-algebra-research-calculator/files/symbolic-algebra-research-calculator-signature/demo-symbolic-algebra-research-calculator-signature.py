"""Demo program for the Symbolic Algebra Research Calculator Database (symbolic-algebra-research-calculator-signature).
Run: python3 demo-symbolic-algebra-research-calculator-signature.py
The calculator computes from the numbers given.
"""
# symbolic-algebra-research-calculator-signature record 1: What A Symbolic Algebra Research Calculator Is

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
    expressions = inp.get("expressions")
    simplifications = inp.get("simplifications")
    variables = inp.get("variables")
    if not _is_whole(expressions) or expressions < 1 or expressions > 10000:
        return {"error": "The expressions must be a whole number from one to ten thousand."}
    if not _is_whole(simplifications) or simplifications < 1 or simplifications > 100000:
        return {"error": "The simplifications must be a whole number from one to one hundred thousand."}
    if not _is_whole(variables) or variables < 1 or variables > 100:
        return {"error": "The variables must be a whole number from one to one hundred."}
    simp_per_expr = _r5(simplifications / expressions)
    complexity = _r5(expressions * variables)
    reduction_pct = _r5(simplifications / (expressions * 10) * 100)
    total_ops = _r5(expressions + simplifications)
    return {"expressions": int(expressions), "simplifications": int(simplifications), "variables": int(variables), "simp_per_expr": simp_per_expr, "complexity": complexity, "reduction_pct": reduction_pct, "total_ops": total_ops}
def _inputs_phrase(inp):
    return f"A symbolic algebra research calculator with expressions {_fmt(inp.get('expressions'))}, simplifications {_fmt(inp.get('simplifications'))}, variables {_fmt(inp.get('variables'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The simplifications per expression are {_fmt(inp.get('simplifications'))} over {_fmt(inp.get('expressions'))}, which is {_fmt(res['simp_per_expr'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The simplifications per expression are {_fmt(inp.get('simplifications'))} over {_fmt(inp.get('expressions'))}, which is {_fmt(res['simp_per_expr'])}.", f"The complexity is {_fmt(inp.get('expressions'))} times {_fmt(inp.get('variables'))}, which is {_fmt(res['complexity'])}.", f"The reduction is {_fmt(inp.get('simplifications'))} over {_fmt(inp.get('expressions'))} times ten times one hundred, which is {_fmt(res['reduction_pct'])}."]
def alt_line(inp, res):
    return f"Check the simplifications per expression the other way: the simplifications over the expressions is {_fmt(_r5(res['simplifications'] / res['expressions']))}, which is the simplifications per expression."
def alt_agrees(inp, res):
    return abs(res['simp_per_expr'] - (res['simplifications'] / res['expressions'])) <= 0.00001 * max(1, abs(res['simp_per_expr']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"simplifications per expression {_fmt(res['simp_per_expr'])}", f"complexity {_fmt(res['complexity'])}", f"reduction {_fmt(res['reduction_pct'])}", f"total operations {_fmt(res['total_ops'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"expressions": rng.randrange(1, 10001), "simplifications": rng.randrange(1, 100001), "variables": rng.randrange(1, 101)}
        res = calc_compute(inp)
        if "error" not in res and res['simp_per_expr'] > 5:
            over += 1
    return f'100 seeded symbolic algebra research calculators: {over} with simplifications per expression over 5 and {100 - over} at or under it.'

inputs = {'expressions': 200, 'simplifications': 1000, 'variables': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

