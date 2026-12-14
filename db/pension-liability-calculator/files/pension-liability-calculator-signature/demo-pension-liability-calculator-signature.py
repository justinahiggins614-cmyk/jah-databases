"""Demo program for the Pension Liability Calculator Database (pension-liability-calculator-signature).
Run: python3 demo-pension-liability-calculator-signature.py
The calculator computes from the numbers given.
"""
# pension-liability-calculator-signature record 1: What A Pension Liability Calculator Is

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
    annual_benefit = inp.get("annual_benefit")
    if not _is_num(annual_benefit) or annual_benefit < 1 or annual_benefit > 100000000:
        return {"error": "The annual benefit must be a number from one to one hundred million."}
    years_to_retirement = inp.get("years_to_retirement")
    if not _is_whole(years_to_retirement) or years_to_retirement < 1 or years_to_retirement > 50:
        return {"error": "The years to retirement must be a whole number from one to fifty."}
    discount_rate_pct = inp.get("discount_rate_pct")
    if not _is_num(discount_rate_pct) or discount_rate_pct < 0.1 or discount_rate_pct > 20:
        return {"error": "The discount rate in percent must be a number from one tenth to twenty."}
    annuity_factor = _r5((1 - (1 + discount_rate_pct / 100) ** (-years_to_retirement)) / (discount_rate_pct / 100))
    pv_liability = _r5(annual_benefit * annuity_factor)
    total_benefits = _r5(annual_benefit * years_to_retirement)
    discount_effect = _r5(total_benefits - pv_liability)
    return {"annual_benefit": annual_benefit, "years_to_retirement": int(years_to_retirement), "discount_rate_pct": discount_rate_pct, "annuity_factor": annuity_factor, "pv_liability": pv_liability, "total_benefits": total_benefits, "discount_effect": discount_effect}
def _inputs_phrase(inp):
    return f"a pension with an annual benefit of {_fmt(inp.get('annual_benefit'))} over {_fmt(inp.get('years_to_retirement'))} years at a discount rate of {_fmt(inp.get('discount_rate_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The present value liability is {_fmt(inp.get('annual_benefit'))} times the annuity factor, which is {_fmt(res['pv_liability'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The annuity factor is one minus one plus the rate to the power of minus the years, over the rate, which is {_fmt(res['annuity_factor'])}." , f"The present value liability is {_fmt(inp.get('annual_benefit'))} times {_fmt(res['annuity_factor'])}, which is {_fmt(res['pv_liability'])}." , f"The total benefits are {_fmt(inp.get('annual_benefit'))} times {_fmt(inp.get('years_to_retirement'))}, which is {_fmt(res['total_benefits'])}." ]
def alt_line(inp, res):
    return f"Check the present value liability the other way: the total benefits minus the discount effect is {_fmt(_r5(res['total_benefits'] - res['discount_effect']))}, which is the present value liability." 
def alt_agrees(inp, res):
    return abs(res["pv_liability"] - _r5(res["total_benefits"] - res["discount_effect"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"annuity factor {_fmt(res['annuity_factor'])}", f"present value liability {_fmt(res['pv_liability'])}", f"total benefits {_fmt(res['total_benefits'])}", f"discount effect {_fmt(res['discount_effect'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'annual_benefit': 20000, 'years_to_retirement': 10, 'discount_rate_pct': 4}
        inp2['annual_benefit'] = rng.randrange(100, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['annuity_factor'] > 8.1109:
            over += 1
    return f'100 seeded pension liability calculators: {over} above the textbook annuity factor and {100 - over} at or under it.'

inputs = {'annual_benefit': 20000, 'years_to_retirement': 10, 'discount_rate_pct': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

