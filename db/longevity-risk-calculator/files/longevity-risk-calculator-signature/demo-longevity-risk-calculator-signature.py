"""Demo program for the Longevity Risk Calculator Database (longevity-risk-calculator-signature).
Run: python3 demo-longevity-risk-calculator-signature.py
The calculator computes from the numbers given.
"""
# longevity-risk-calculator-signature record 1: What A Longevity Risk Calculator Is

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
    annual_pension = inp.get("annual_pension")
    if not _is_num(annual_pension) or annual_pension < 1 or annual_pension > 100000000:
        return {"error": "The annual pension must be a number from one to one hundred million."}
    extra_years = inp.get("extra_years")
    if not _is_whole(extra_years) or extra_years < 1 or extra_years > 30:
        return {"error": "The extra years must be a whole number from one to thirty."}
    discount_rate_pct = inp.get("discount_rate_pct")
    if not _is_num(discount_rate_pct) or discount_rate_pct < 0.1 or discount_rate_pct > 20:
        return {"error": "The discount rate in percent must be a number from one tenth to twenty."}
    undiscounted_extra_cost = _r5(annual_pension * extra_years)
    annuity_factor = _r5((1 - (1 + discount_rate_pct / 100) ** (-extra_years)) / (discount_rate_pct / 100))
    pv_extra_cost = _r5(annual_pension * annuity_factor)
    cost_per_extra_year = _r5(pv_extra_cost / extra_years)
    return {"annual_pension": annual_pension, "extra_years": int(extra_years), "discount_rate_pct": discount_rate_pct, "undiscounted_extra_cost": undiscounted_extra_cost, "annuity_factor": annuity_factor, "pv_extra_cost": pv_extra_cost, "cost_per_extra_year": cost_per_extra_year}
def _inputs_phrase(inp):
    return f"a longevity risk with an annual pension of {_fmt(inp.get('annual_pension'))}, {_fmt(inp.get('extra_years'))} extra years and a discount rate of {_fmt(inp.get('discount_rate_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The present value extra cost is {_fmt(inp.get('annual_pension'))} times the annuity factor, which is {_fmt(res['pv_extra_cost'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The undiscounted extra cost is {_fmt(inp.get('annual_pension'))} times {_fmt(inp.get('extra_years'))}, which is {_fmt(res['undiscounted_extra_cost'])}." , f"The annuity factor is one minus one plus the rate to the power of minus the extra years, over the rate, which is {_fmt(res['annuity_factor'])}." , f"The present value extra cost is {_fmt(inp.get('annual_pension'))} times {_fmt(res['annuity_factor'])}, which is {_fmt(res['pv_extra_cost'])}." ]
def alt_line(inp, res):
    return f"Check the present value extra cost the other way: the cost per extra year times the extra years is {_fmt(_r5(res['cost_per_extra_year'] * inp['extra_years']))}, which is the present value extra cost." 
def alt_agrees(inp, res):
    return abs(res["pv_extra_cost"] - _r5(res["cost_per_extra_year"] * inp["extra_years"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"undiscounted extra cost {_fmt(res['undiscounted_extra_cost'])}", f"annuity factor {_fmt(res['annuity_factor'])}", f"present value extra cost {_fmt(res['pv_extra_cost'])}", f"cost per extra year {_fmt(res['cost_per_extra_year'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'annual_pension': 30000, 'extra_years': 6, 'discount_rate_pct': 3}
        inp2['annual_pension'] = rng.randrange(100, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['undiscounted_extra_cost'] > 180000.0:
            over += 1
    return f'100 seeded longevity risk calculators: {over} above the textbook undiscounted extra cost and {100 - over} at or under it.'

inputs = {'annual_pension': 30000, 'extra_years': 6, 'discount_rate_pct': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

