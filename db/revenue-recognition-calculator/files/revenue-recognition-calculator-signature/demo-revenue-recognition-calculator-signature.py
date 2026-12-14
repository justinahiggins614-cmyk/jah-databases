"""Demo program for the Revenue Recognition Calculator Database (revenue-recognition-calculator-signature).
Run: python3 demo-revenue-recognition-calculator-signature.py
The calculator computes from the numbers given.
"""
# revenue-recognition-calculator-signature record 1: What A Revenue Recognition Calculator Is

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
    total_contract = inp.get("total_contract")
    if not _is_num(total_contract) or total_contract < 1 or total_contract > 100000000:
        return {"error": "The total contract must be a number from one to one hundred million."}
    percent_complete = inp.get("percent_complete")
    if not _is_num(percent_complete) or percent_complete < 0 or percent_complete > 100:
        return {"error": "The percent complete must be a number from zero to one hundred."}
    costs_incurred = inp.get("costs_incurred")
    if not _is_num(costs_incurred) or costs_incurred < 0 or costs_incurred > 100000000:
        return {"error": "The costs incurred must be a number from zero to one hundred million."}
    total_estimated_costs = inp.get("total_estimated_costs")
    if not _is_num(total_estimated_costs) or total_estimated_costs < 1 or total_estimated_costs > 100000000:
        return {"error": "The total estimated costs must be a number from one to one hundred million."}
    revenue_recognized = _r5(total_contract * percent_complete / 100)
    cost_ratio = _r5(costs_incurred / total_estimated_costs * 100)
    remaining_revenue = _r5(total_contract - revenue_recognized)
    gross_profit = _r5(revenue_recognized - costs_incurred)
    return {"total_contract": total_contract, "percent_complete": percent_complete, "costs_incurred": costs_incurred, "total_estimated_costs": total_estimated_costs, "revenue_recognized": revenue_recognized, "cost_ratio": cost_ratio, "remaining_revenue": remaining_revenue, "gross_profit": gross_profit}
def _inputs_phrase(inp):
    return f"a contract of {_fmt(inp.get('total_contract'))} with {_fmt(inp.get('percent_complete'))} percent complete, costs incurred of {_fmt(inp.get('costs_incurred'))} and total estimated costs of {_fmt(inp.get('total_estimated_costs'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The revenue recognized is {_fmt(inp.get('total_contract'))} times {_fmt(inp.get('percent_complete'))} over one hundred, which is {_fmt(res['revenue_recognized'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The revenue recognized is {_fmt(inp.get('total_contract'))} times {_fmt(inp.get('percent_complete'))} over one hundred, which is {_fmt(res['revenue_recognized'])}." , f"The cost ratio is {_fmt(inp.get('costs_incurred'))} over {_fmt(inp.get('total_estimated_costs'))} times one hundred, which is {_fmt(res['cost_ratio'])}." , f"The remaining revenue is {_fmt(inp.get('total_contract'))} minus {_fmt(res['revenue_recognized'])}, which is {_fmt(res['remaining_revenue'])}." ]
def alt_line(inp, res):
    return f"Check the revenue recognized the other way: the total contract minus the remaining revenue is {_fmt(_r5(res['total_contract'] - res['remaining_revenue']))}, which is the revenue recognized." 
def alt_agrees(inp, res):
    return abs(res["revenue_recognized"] - _r5(res["total_contract"] - res["remaining_revenue"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"revenue recognized {_fmt(res['revenue_recognized'])}", f"cost ratio {_fmt(res['cost_ratio'])}", f"remaining revenue {_fmt(res['remaining_revenue'])}", f"gross profit {_fmt(res['gross_profit'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'total_contract': 100000, 'percent_complete': 40, 'costs_incurred': 30000, 'total_estimated_costs': 75000}
        inp2['total_contract'] = rng.randrange(100, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['revenue_recognized'] > 40000.0:
            over += 1
    return f'100 seeded revenue recognition calculators: {over} above the textbook revenue recognized and {100 - over} at or under it.'

inputs = {'total_contract': 100000, 'percent_complete': 40, 'costs_incurred': 30000, 'total_estimated_costs': 75000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

