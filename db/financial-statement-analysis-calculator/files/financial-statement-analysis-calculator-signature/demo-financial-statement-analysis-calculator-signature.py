"""Demo program for the Financial Statement Analysis Calculator Database (financial-statement-analysis-calculator-signature).
Run: python3 demo-financial-statement-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# financial-statement-analysis-calculator-signature record 1: What A Financial Statement Analysis Calculator Is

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
    current_assets = inp.get("current_assets")
    if not _is_num(current_assets) or current_assets < 1 or current_assets > 100000000:
        return {"error": "The current assets must be a number from one to one hundred million."}
    current_liabilities = inp.get("current_liabilities")
    if not _is_num(current_liabilities) or current_liabilities < 1 or current_liabilities > 100000000:
        return {"error": "The current liabilities must be a number from one to one hundred million."}
    total_revenue = inp.get("total_revenue")
    if not _is_num(total_revenue) or total_revenue < 1 or total_revenue > 100000000:
        return {"error": "The total revenue must be a number from one to one hundred million."}
    net_income = inp.get("net_income")
    if not _is_num(net_income) or net_income < 0 or net_income > 100000000:
        return {"error": "The net income must be a number from zero to one hundred million."}
    current_ratio = _r5(current_assets / current_liabilities)
    working_capital = _r5(current_assets - current_liabilities)
    net_margin_pct = _r5(net_income / total_revenue * 100)
    return_on_current_assets = _r5(net_income / current_assets * 100)
    return {"current_assets": current_assets, "current_liabilities": current_liabilities, "total_revenue": total_revenue, "net_income": net_income, "current_ratio": current_ratio, "working_capital": working_capital, "net_margin_pct": net_margin_pct, "return_on_current_assets": return_on_current_assets}
def _inputs_phrase(inp):
    return f"a statement with current assets of {_fmt(inp.get('current_assets'))}, current liabilities of {_fmt(inp.get('current_liabilities'))}, revenue of {_fmt(inp.get('total_revenue'))} and net income of {_fmt(inp.get('net_income'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The current ratio is {_fmt(inp.get('current_assets'))} over {_fmt(inp.get('current_liabilities'))}, which is {_fmt(res['current_ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The current ratio is {_fmt(inp.get('current_assets'))} over {_fmt(inp.get('current_liabilities'))}, which is {_fmt(res['current_ratio'])}." , f"The working capital is {_fmt(inp.get('current_assets'))} minus {_fmt(inp.get('current_liabilities'))}, which is {_fmt(res['working_capital'])}." , f"The net margin is {_fmt(inp.get('net_income'))} over {_fmt(inp.get('total_revenue'))} times one hundred, which is {_fmt(res['net_margin_pct'])}." ]
def alt_line(inp, res):
    return f"Check the current ratio the other way: one plus the working capital over the liabilities is {_fmt(_r5(1 + res['working_capital'] / res['current_liabilities']))}, which is the current ratio." 
def alt_agrees(inp, res):
    return abs(res["current_ratio"] - _r5(1 + res["working_capital"] / res["current_liabilities"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"current ratio {_fmt(res['current_ratio'])}", f"working capital {_fmt(res['working_capital'])}", f"net margin {_fmt(res['net_margin_pct'])}", f"return on current assets {_fmt(res['return_on_current_assets'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'current_assets': 50000, 'current_liabilities': 25000, 'total_revenue': 100000, 'net_income': 10000}
        inp2['current_assets'] = rng.randrange(100, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['current_ratio'] > 2.0:
            over += 1
    return f'100 seeded financial statement analysis calculators: {over} above the textbook current ratio and {100 - over} at or under it.'

inputs = {'current_assets': 50000, 'current_liabilities': 25000, 'total_revenue': 100000, 'net_income': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

