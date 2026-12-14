"""Demo program for the Public Policy Impact Calculator Database (public-policy-impact-calculator-signature).
Run: python3 demo-public-policy-impact-calculator-signature.py
The calculator computes from the numbers given.
"""
# public-policy-impact-calculator-signature record 1: What A Public Policy Impact Calculator Is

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
    budget = inp.get("budget")
    cost_per_beneficiary = inp.get("cost_per_beneficiary")
    effectiveness_pct = inp.get("effectiveness_pct")
    if not _is_num(budget) or budget < 1 or budget > 1000000000000:
        return {"error": "The budget must be a number from one to one trillion."}
    if not _is_num(cost_per_beneficiary) or cost_per_beneficiary < 0.01 or cost_per_beneficiary > 1000000:
        return {"error": "The cost per person must be a number greater than zero and no more than one million."}
    if not _is_num(effectiveness_pct) or effectiveness_pct < 0.01 or effectiveness_pct > 100:
        return {"error": "The effectiveness must be a number greater than zero and no more than one hundred."}
    people_reached = _r5(budget / cost_per_beneficiary)
    total_impact = _r5(people_reached * effectiveness_pct / 100)
    cost_per_impact = _r5(budget / total_impact)
    impact_per_million = _r5(total_impact / budget * 1000000)
    return {"budget": budget, "cost_per_beneficiary": cost_per_beneficiary, "effectiveness_pct": effectiveness_pct, "people_reached": people_reached, "total_impact": total_impact, "cost_per_impact": cost_per_impact, "impact_per_million": impact_per_million}
def _inputs_phrase(inp):
    return f"a policy with a budget of {_fmt(inp.get('budget'))} at {_fmt(inp.get('cost_per_beneficiary'))} a person and effectiveness of {_fmt(inp.get('effectiveness_pct'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The people reached are {_fmt(inp.get('budget'))} over {_fmt(inp.get('cost_per_beneficiary'))}, which is {_fmt(res['people_reached'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The people reached is the budget over the cost per person, which is {_fmt(res['people_reached'])}." , f"The total impact is the people reached times the effectiveness over one hundred, which is {_fmt(res['total_impact'])}." , f"The cost per impact is the budget over the total impact, which is {_fmt(res['cost_per_impact'])}." ]
def alt_line(inp, res):
    return f"Check the impact the other way: the people reached times the effectiveness over one hundred is {_fmt(_r5(res['people_reached'] * res['effectiveness_pct'] / 100))}, which is the total impact." 
def alt_agrees(inp, res):
    return abs(_r5(res["people_reached"] * res["effectiveness_pct"] / 100) - res["total_impact"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"people reached {_fmt(res['people_reached'])}", f"total impact {_fmt(res['total_impact'])}", f"cost per impact {_fmt(res['cost_per_impact'])}", f"impact per million {_fmt(res['impact_per_million'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "budget": rng.randrange(100, 100000000000001) / 100.0,
        "cost_per_beneficiary": rng.randrange(1, 100000001) / 100.0,
        "effectiveness_pct": rng.randrange(1, 10001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["people_reached"] > 10000:
            over += 1
    return f'100 seeded public policy impact calculators: {over} with people reached over ten thousand and {100 - over} at or under it.'

inputs = {'budget': 10000000, 'cost_per_beneficiary': 500, 'effectiveness_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

