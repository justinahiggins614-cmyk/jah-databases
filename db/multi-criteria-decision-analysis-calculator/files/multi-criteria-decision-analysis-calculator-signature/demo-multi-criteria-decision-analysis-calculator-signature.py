"""Demo program for the Multi-Criteria Decision Analysis Calculator Database (multi-criteria-decision-analysis-calculator-signature).
Run: python3 demo-multi-criteria-decision-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# multi-criteria-decision-analysis-calculator-signature record 1: What A Multi-Criteria Decision Analysis Calculator Is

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
    criteria = inp.get('criteria')
    if not _is_whole(criteria) or criteria < 2 or criteria > 100:
        return {"error": 'The criteria must be a whole number from two to one hundred.'}
    alternatives = inp.get('alternatives')
    if not _is_whole(alternatives) or alternatives < 2 or alternatives > 1000:
        return {"error": 'The alternatives must be a whole number from two to one thousand.'}
    weight = inp.get('weight')
    if not _is_num(weight) or weight < 0.1 or weight > 10:
        return {"error": 'The weight must be a number from one tenth to ten.'}
    comps = criteria * (criteria - 1) // 2
    scores = criteria * alternatives
    weighted = _r5(criteria * alternatives * weight)
    norm = _r5(weight / criteria)
    return {"criteria": int(criteria), "alternatives": int(alternatives),
            "weight": weight, "comparisons": comps,
            "scores": scores, "weighted_score": weighted,
            "normalized_weight": norm}
def _inputs_phrase(inp):
    return f"a multi-criteria decision analysis of {_fmt(inp.get('criteria'))} criteria, {_fmt(inp.get('alternatives'))} alternatives, and weight {_fmt(inp.get('weight'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The comparisons are {_fmt(inp.get('criteria'))} times {_fmt(inp.get('criteria') - 1)} over two, which is {_fmt(res['comparisons'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The comparisons are {_fmt(inp.get('criteria'))} times {_fmt(inp.get('criteria') - 1)} over two, which is {_fmt(res['comparisons'])}." , f"The scores are {_fmt(inp.get('criteria'))} times {_fmt(inp.get('alternatives'))}, which is {_fmt(res['scores'])}." , f"The normalized weight is {_fmt(inp.get('weight'))} over {_fmt(inp.get('criteria'))}, which is {_fmt(res['normalized_weight'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the weighted score over the weight is {_fmt(_r5(res['weighted_score'] / res['weight']))}, which is the scores." 
def alt_agrees(inp, res):
    return abs(res["weighted_score"] / res["weight"] - res["scores"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"comparisons {_fmt(res['comparisons'])}", f"scores {_fmt(res['scores'])}", f"weighted score {_fmt(res['weighted_score'])}", f"normalized weight {_fmt(res['normalized_weight'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        criteria = rng.randrange(2, 101)
        alternatives = rng.randrange(2, 1001)
        weight = rng.randrange(10, 1001) / 100
        r = calc_compute(dict(criteria=criteria, alternatives=alternatives, weight=weight))
        if r.get('comparisons', 0) > 6:
            over += 1
    return f'100 seeded multi-Criteria Decision Analysis Calculators: {over} with a comparisons over {_fmt(6)} and {100 - over} at or under it.'

inputs = {'criteria': 4, 'alternatives': 10, 'weight': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

