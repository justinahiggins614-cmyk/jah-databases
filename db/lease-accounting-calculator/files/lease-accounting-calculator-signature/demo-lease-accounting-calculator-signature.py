"""Demo program for the Lease Accounting Calculator Database (lease-accounting-calculator-signature).
Run: python3 demo-lease-accounting-calculator-signature.py
The calculator computes from the numbers given.
"""
# lease-accounting-calculator-signature record 1: What A Lease Accounting Calculator Is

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
    annual_payment = inp.get("annual_payment")
    if not _is_num(annual_payment) or annual_payment < 1 or annual_payment > 100000000:
        return {"error": "The annual payment must be a number from one to one hundred million."}
    lease_term_years = inp.get("lease_term_years")
    if not _is_whole(lease_term_years) or lease_term_years < 1 or lease_term_years > 50:
        return {"error": "The lease term in years must be a whole number from one to fifty."}
    discount_rate_pct = inp.get("discount_rate_pct")
    if not _is_num(discount_rate_pct) or discount_rate_pct < 0.1 or discount_rate_pct > 20:
        return {"error": "The discount rate in percent must be a number from one tenth to twenty."}
    annuity_factor = _r5((1 - (1 + discount_rate_pct / 100) ** (-lease_term_years)) / (discount_rate_pct / 100))
    pv_lease = _r5(annual_payment * annuity_factor)
    total_payments = _r5(annual_payment * lease_term_years)
    interest_total = _r5(total_payments - pv_lease)
    return {"annual_payment": annual_payment, "lease_term_years": int(lease_term_years), "discount_rate_pct": discount_rate_pct, "annuity_factor": annuity_factor, "pv_lease": pv_lease, "total_payments": total_payments, "interest_total": interest_total}
def _inputs_phrase(inp):
    return f"a lease with an annual payment of {_fmt(inp.get('annual_payment'))} over {_fmt(inp.get('lease_term_years'))} years at a discount rate of {_fmt(inp.get('discount_rate_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The present value is {_fmt(inp.get('annual_payment'))} times the annuity factor, which is {_fmt(res['pv_lease'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The annuity factor is one minus one plus the rate to the power of minus the term, over the rate, which is {_fmt(res['annuity_factor'])}." , f"The present value is {_fmt(inp.get('annual_payment'))} times {_fmt(res['annuity_factor'])}, which is {_fmt(res['pv_lease'])}." , f"The total payments are {_fmt(inp.get('annual_payment'))} times {_fmt(inp.get('lease_term_years'))}, which is {_fmt(res['total_payments'])}." ]
def alt_line(inp, res):
    return f"Check the present value the other way: the total payments minus the interest total is {_fmt(_r5(res['total_payments'] - res['interest_total']))}, which is the present value." 
def alt_agrees(inp, res):
    return abs(res["pv_lease"] - _r5(res["total_payments"] - res["interest_total"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"annuity factor {_fmt(res['annuity_factor'])}", f"present value {_fmt(res['pv_lease'])}", f"total payments {_fmt(res['total_payments'])}", f"interest total {_fmt(res['interest_total'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'annual_payment': 12000, 'lease_term_years': 6, 'discount_rate_pct': 5}
        inp2['annual_payment'] = rng.randrange(100, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['annuity_factor'] > 5.07569:
            over += 1
    return f'100 seeded lease accounting calculators: {over} above the textbook annuity factor and {100 - over} at or under it.'

inputs = {'annual_payment': 12000, 'lease_term_years': 6, 'discount_rate_pct': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

