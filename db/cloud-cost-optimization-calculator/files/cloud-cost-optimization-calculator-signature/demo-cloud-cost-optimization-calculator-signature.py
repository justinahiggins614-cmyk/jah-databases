"""Demo program for the Cloud Cost Optimization Calculator Database (cloud-cost-optimization-calculator-signature).
Run: python3 demo-cloud-cost-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# cloud-cost-optimization-calculator-signature record 1: What A Cloud Cost Optimization Calculator Is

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
    instances = inp.get("instances")
    hours_per_month = inp.get("hours_per_month")
    hourly_cost = inp.get("hourly_cost")
    discount_pct = inp.get("discount_pct")
    if not _is_whole(instances) or instances < 1 or instances > 100000:
        return {"error": "The instances must be a whole number from one to one hundred thousand."}
    if not _is_num(hours_per_month) or hours_per_month < 1 or hours_per_month > 744:
        return {"error": "The hours per month must be a number from one to seven hundred forty-four."}
    if not _is_num(hourly_cost) or hourly_cost < 0.01 or hourly_cost > 10000:
        return {"error": "The hourly cost must be a number greater than zero and no more than ten thousand."}
    if not _is_num(discount_pct) or discount_pct < 0 or discount_pct > 90:
        return {"error": "The discount must be a number from zero to ninety."}
    monthly_cost = _r5(instances * hours_per_month * hourly_cost)
    discounted_cost = _r5(monthly_cost * (1 - discount_pct / 100))
    savings = _r5(monthly_cost - discounted_cost)
    cost_per_instance = _r5(monthly_cost / instances)
    return {"instances": int(instances), "hours_per_month": hours_per_month, "hourly_cost": hourly_cost, "discount_pct": discount_pct, "monthly_cost": monthly_cost, "discounted_cost": discounted_cost, "savings": savings, "cost_per_instance": cost_per_instance}
def _inputs_phrase(inp):
    return f"a cloud of {_fmt(inp.get('instances'))} instances running {_fmt(inp.get('hours_per_month'))} hours a month at {_fmt(inp.get('hourly_cost'))} an hour with a discount of {_fmt(inp.get('discount_pct'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The monthly cost is {_fmt(inp.get('instances'))} times {_fmt(inp.get('hours_per_month'))} times {_fmt(inp.get('hourly_cost'))}, which is {_fmt(res['monthly_cost'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The monthly cost is the instances times the hours times the hourly cost, which is {_fmt(res['monthly_cost'])}." , f"The discounted cost is the monthly cost times one minus the discount over one hundred, which is {_fmt(res['discounted_cost'])}." , f"The savings is the monthly cost minus the discounted cost, which is {_fmt(res['savings'])}." ]
def alt_line(inp, res):
    return f"Check the savings the other way: the monthly cost minus the discounted cost is {_fmt(_r5(res['monthly_cost'] - res['discounted_cost']))}, which is the savings." 
def alt_agrees(inp, res):
    return abs(_r5(res["monthly_cost"] - res["discounted_cost"]) - res["savings"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"monthly cost {_fmt(res['monthly_cost'])}", f"discounted cost {_fmt(res['discounted_cost'])}", f"savings {_fmt(res['savings'])}", f"cost per instance {_fmt(res['cost_per_instance'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "instances": rng.randrange(1, 100001),
        "hours_per_month": rng.randrange(100, 74401) / 100.0,
        "hourly_cost": rng.randrange(1, 1000001) / 100.0,
        "discount_pct": rng.randrange(0, 9001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["monthly_cost"] > 10000:
            over += 1
    return f'100 seeded cloud cost optimization calculators: {over} with a monthly cost over ten thousand and {100 - over} at or under it.'

inputs = {'instances': 100, 'hours_per_month': 360, 'hourly_cost': 0.5, 'discount_pct': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

