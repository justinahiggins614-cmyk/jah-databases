"""Demo program for the Tax Accounting Calculator Database (tax-accounting-calculator-signature).
Run: python3 demo-tax-accounting-calculator-signature.py
The calculator computes from the numbers given.
"""
# tax-accounting-calculator-signature record 1: What A Tax Accounting Calculator Is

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
    income = inp.get("income")
    if not _is_num(income) or income < 1000 or income > 10000000:
        return {"error": "The income must be a number from one thousand to ten million."}
    rate_pct = inp.get("rate_pct")
    if not _is_num(rate_pct) or rate_pct < 1 or rate_pct > 60:
        return {"error": "The rate percent must be a number from one to sixty."}
    deductions = inp.get("deductions")
    if not _is_num(deductions) or deductions < 0 or deductions > 1000000:
        return {"error": "The deductions must be a number from zero to one million."}
    if deductions > income:
        return {"error": "The deductions must not exceed the income."}
    tax_base = _r5(income - deductions)
    tax_amt = _r5(tax_base * rate_pct / 100)
    net_v = _r5(income - tax_amt)
    eff = _r5(tax_amt / income * 100)
    return {"income": income, "rate_pct": rate_pct, "deductions": deductions, "taxable": tax_base, "tax": tax_amt, "net": net_v, "effective_rate": eff}
def _inputs_phrase(inp):
    return f"an income of {_fmt(inp.get('income'))} at {_fmt(inp.get('rate_pct'))} percent with {_fmt(inp.get('deductions'))} in deductions" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tax is {_fmt(res['taxable'])} times {_fmt(inp.get('rate_pct'))} over one hundred, which is {_fmt(res['tax'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The taxable income is {_fmt(inp.get('income'))} minus {_fmt(inp.get('deductions'))}, which is {_fmt(res['taxable'])}." , f"The tax is {_fmt(res['taxable'])} times {_fmt(inp.get('rate_pct'))} over one hundred, which is {_fmt(res['tax'])}." , f"The net income is {_fmt(inp.get('income'))} minus {_fmt(res['tax'])}, which is {_fmt(res['net'])}." ]
def alt_line(inp, res):
    return f"Check the income the other way: the net income plus the tax is {_fmt(_r5(res['net'] + res['tax']))}, which is the income." 
def alt_agrees(inp, res):
    return abs((res["net"] + res["tax"]) - res["income"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"taxable income {_fmt(res['taxable'])}", f"tax {_fmt(res['tax'])}", f"net income {_fmt(res['net'])}", f"effective rate {_fmt(res['effective_rate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        i = rng.randrange(100000, 1000000001) / 100.0
        r = rng.randrange(100, 6001) / 100.0
        if r > 20:
            over += 1
    return f'100 seeded incomes: {over} with a rate over twenty percent and {100 - over} at or under twenty percent.'

inputs = {'income': 100000, 'rate_pct': 20, 'deductions': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

