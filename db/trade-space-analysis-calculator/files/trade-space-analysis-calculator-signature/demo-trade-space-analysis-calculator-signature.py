"""Demo program for the Trade Space Analysis Calculator Database (trade-space-analysis-calculator-signature).
Run: python3 demo-trade-space-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# trade-space-analysis-calculator-signature record 1: What A Trade Space Analysis Calculator Is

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
    cost_score = inp.get("cost_score")
    if not _is_num(cost_score) or cost_score < 0 or cost_score > 100:
        return {"error": "The cost score must be a number from zero to one hundred."}
    performance_score = inp.get("performance_score")
    if not _is_num(performance_score) or performance_score < 0 or performance_score > 100:
        return {"error": "The performance score must be a number from zero to one hundred."}
    weight_cost = inp.get("weight_cost")
    if not _is_num(weight_cost) or weight_cost < 0 or weight_cost > 1:
        return {"error": "The cost weight must be a number from zero to one."}
    weight_performance = _r5(1 - weight_cost)
    weighted_score = _r5(cost_score * weight_cost + performance_score * weight_performance)
    cost_share = _r5(cost_score * weight_cost)
    performance_share = _r5(performance_score * weight_performance)
    return {"cost_score": cost_score, "performance_score": performance_score, "weight_cost": weight_cost, "weight_performance": weight_performance, "weighted_score": weighted_score, "cost_share": cost_share, "performance_share": performance_share}
def _inputs_phrase(inp):
    return f"a trade space with a cost score of {_fmt(inp.get('cost_score'))} and a performance score of {_fmt(inp.get('performance_score'))} with a cost weight of {_fmt(inp.get('weight_cost'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The weighted score is the cost score times the cost weight plus the performance score times the performance weight, which is {_fmt(res['weighted_score'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The performance weight is one minus {_fmt(inp.get('weight_cost'))}, which is {_fmt(res['weight_performance'])}." , f"The cost share is {_fmt(inp.get('cost_score'))} times {_fmt(inp.get('weight_cost'))}, which is {_fmt(res['cost_share'])}." , f"The performance share is {_fmt(inp.get('performance_score'))} times {_fmt(res['weight_performance'])}, which is {_fmt(res['performance_share'])}." ]
def alt_line(inp, res):
    return f"Check the weighted score the other way: the cost share plus the performance share is {_fmt(_r5(res['cost_share'] + res['performance_share']))}, which is the weighted score." 
def alt_agrees(inp, res):
    return abs(res["weighted_score"] - _r5(res["cost_share"] + res["performance_share"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"performance weight {_fmt(res['weight_performance'])}", f"weighted score {_fmt(res['weighted_score'])}", f"cost share {_fmt(res['cost_share'])}", f"performance share {_fmt(res['performance_share'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'cost_score': 40, 'performance_score': 45, 'weight_cost': 0.4}
        inp2['cost_score'] = rng.randrange(0, 10000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['weight_performance'] > 0.6:
            over += 1
    return f'100 seeded trade space analysis calculators: {over} above the textbook performance weight and {100 - over} at or under it.'

inputs = {'cost_score': 40, 'performance_score': 45, 'weight_cost': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

