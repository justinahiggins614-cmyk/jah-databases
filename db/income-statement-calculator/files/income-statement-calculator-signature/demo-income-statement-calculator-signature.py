"""Demo program for the Income Statement Calculator Database (income-statement-calculator-signature).
Run: python3 demo-income-statement-calculator-signature.py
The calculator computes from the numbers given.
"""
# income-statement-calculator-signature record 1: What An Income Statement Calculator Is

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
    revenue = inp.get("revenue")
    if not _is_num(revenue) or revenue < 1 or revenue > 100000000:
        return {"error": "The revenue must be a number from one to one hundred million."}
    cogs = inp.get("cogs")
    if not _is_num(cogs) or cogs < 0 or cogs > 100000000:
        return {"error": "The cost of goods sold must be a number from zero to one hundred million."}
    operating_expenses = inp.get("operating_expenses")
    if not _is_num(operating_expenses) or operating_expenses < 0 or operating_expenses > 100000000:
        return {"error": "The operating expenses must be a number from zero to one hundred million."}
    tax_rate_pct = inp.get("tax_rate_pct")
    if not _is_num(tax_rate_pct) or tax_rate_pct < 0 or tax_rate_pct > 100:
        return {"error": "The tax rate in percent must be a number from zero to one hundred."}
    gross_profit = _r5(revenue - cogs)
    operating_income = _r5(gross_profit - operating_expenses)
    tax = _r5(max(operating_income, 0) * tax_rate_pct / 100)
    net_income = _r5(operating_income - tax)
    return {"revenue": revenue, "cogs": cogs, "operating_expenses": operating_expenses, "tax_rate_pct": tax_rate_pct, "gross_profit": gross_profit, "operating_income": operating_income, "tax": tax, "net_income": net_income}
def _inputs_phrase(inp):
    return f"an income statement with revenue of {_fmt(inp.get('revenue'))}, cost of goods sold of {_fmt(inp.get('cogs'))}, operating expenses of {_fmt(inp.get('operating_expenses'))} and a tax rate of {_fmt(inp.get('tax_rate_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The gross profit is {_fmt(inp.get('revenue'))} minus {_fmt(inp.get('cogs'))}, which is {_fmt(res['gross_profit'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The gross profit is {_fmt(inp.get('revenue'))} minus {_fmt(inp.get('cogs'))}, which is {_fmt(res['gross_profit'])}." , f"The operating income is {_fmt(res['gross_profit'])} minus {_fmt(inp.get('operating_expenses'))}, which is {_fmt(res['operating_income'])}." , f"The tax is the operating income times {_fmt(inp.get('tax_rate_pct'))} over one hundred, which is {_fmt(res['tax'])}." ]
def alt_line(inp, res):
    return f"Check the gross profit the other way: the operating income plus the operating expenses is {_fmt(_r5(res['operating_income'] + res['operating_expenses']))}, which is the gross profit." 
def alt_agrees(inp, res):
    return abs(res["gross_profit"] - _r5(res["operating_income"] + res["operating_expenses"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"gross profit {_fmt(res['gross_profit'])}", f"operating income {_fmt(res['operating_income'])}", f"tax {_fmt(res['tax'])}", f"net income {_fmt(res['net_income'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'revenue': 100000, 'cogs': 60000, 'operating_expenses': 20000, 'tax_rate_pct': 20}
        inp2['revenue'] = rng.randrange(100, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['gross_profit'] > 40000.0:
            over += 1
    return f'100 seeded income statement calculators: {over} above the textbook gross profit and {100 - over} at or under it.'

inputs = {'revenue': 100000, 'cogs': 60000, 'operating_expenses': 20000, 'tax_rate_pct': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

