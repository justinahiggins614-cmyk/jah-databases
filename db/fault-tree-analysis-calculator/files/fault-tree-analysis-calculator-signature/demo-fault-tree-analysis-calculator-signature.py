"""Demo program for the Fault Tree Analysis Calculator Database (fault-tree-analysis-calculator-signature).
Run: python3 demo-fault-tree-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# fault-tree-analysis-calculator-signature record 1: What A Fault Tree Analysis Calculator Is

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
    prob_a = inp.get("prob_a")
    if not _is_num(prob_a) or prob_a < 0 or prob_a > 1:
        return {"error": "The probability a must be a number from zero to one."}
    prob_b = inp.get("prob_b")
    if not _is_num(prob_b) or prob_b < 0 or prob_b > 1:
        return {"error": "The probability b must be a number from zero to one."}
    prob_c = inp.get("prob_c")
    if not _is_num(prob_c) or prob_c < 0 or prob_c > 1:
        return {"error": "The probability c must be a number from zero to one."}
    and_probability = _r5(prob_a * prob_b * prob_c)
    or_probability = _r5(1 - (1 - prob_a) * (1 - prob_b) * (1 - prob_c))
    reliability_and = _r5(1 - and_probability)
    reliability_or = _r5(1 - or_probability)
    return {"prob_a": prob_a, "prob_b": prob_b, "prob_c": prob_c, "and_probability": and_probability, "or_probability": or_probability, "reliability_and": reliability_and, "reliability_or": reliability_or}
def _inputs_phrase(inp):
    return f"a fault tree with branch probabilities of {_fmt(inp.get('prob_a'))}, {_fmt(inp.get('prob_b'))} and {_fmt(inp.get('prob_c'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The AND probability is {_fmt(inp.get('prob_a'))} times {_fmt(inp.get('prob_b'))} times {_fmt(inp.get('prob_c'))}, which is {_fmt(res['and_probability'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The AND probability is {_fmt(inp.get('prob_a'))} times {_fmt(inp.get('prob_b'))} times {_fmt(inp.get('prob_c'))}, which is {_fmt(res['and_probability'])}." , f"The OR probability is one minus the product of one minus each probability, which is {_fmt(res['or_probability'])}." , f"The AND reliability is one minus {_fmt(res['and_probability'])}, which is {_fmt(res['reliability_and'])}." ]
def alt_line(inp, res):
    return f"Check the OR probability the other way: one minus the OR reliability is {_fmt(_r5(1 - res['reliability_or']))}, which is the OR probability." 
def alt_agrees(inp, res):
    return abs(res["or_probability"] - _r5(1 - res["reliability_or"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"AND probability {_fmt(res['and_probability'])}", f"OR probability {_fmt(res['or_probability'])}", f"AND reliability {_fmt(res['reliability_and'])}", f"OR reliability {_fmt(res['reliability_or'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'prob_a': 0.1, 'prob_b': 0.2, 'prob_c': 0.05}
        inp2['prob_a'] = rng.randrange(0, 100 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['and_probability'] > 0.001:
            over += 1
    return f'100 seeded fault tree analysis calculators: {over} above the textbook AND probability and {100 - over} at or under it.'

inputs = {'prob_a': 0.1, 'prob_b': 0.2, 'prob_c': 0.05}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

