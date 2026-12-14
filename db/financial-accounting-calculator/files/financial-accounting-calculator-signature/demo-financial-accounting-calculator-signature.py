"""Demo program for the Financial Accounting Calculator Database (financial-accounting-calculator-signature).
Run: python3 demo-financial-accounting-calculator-signature.py
The calculator computes from the numbers given.
"""
# financial-accounting-calculator-signature record 1: What A Financial Accounting Calculator Is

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
    total_assets = inp.get("total_assets")
    if not _is_num(total_assets) or total_assets < 1 or total_assets > 100000000:
        return {"error": "The total assets must be a number from one to one hundred million."}
    total_liabilities = inp.get("total_liabilities")
    if not _is_num(total_liabilities) or total_liabilities < 0 or total_liabilities > 100000000:
        return {"error": "The total liabilities must be a number from zero to one hundred million."}
    revenue = inp.get("revenue")
    if not _is_num(revenue) or revenue < 1 or revenue > 100000000:
        return {"error": "The revenue must be a number from one to one hundred million."}
    expenses = inp.get("expenses")
    if not _is_num(expenses) or expenses < 0 or expenses > 100000000:
        return {"error": "The expenses must be a number from zero to one hundred million."}
    equity = _r5(total_assets - total_liabilities)
    net_income = _r5(revenue - expenses)
    debt_ratio = _r5(total_liabilities / total_assets)
    profit_margin_pct = _r5(net_income / revenue * 100)
    return {"total_assets": total_assets, "total_liabilities": total_liabilities, "revenue": revenue, "expenses": expenses, "equity": equity, "net_income": net_income, "debt_ratio": debt_ratio, "profit_margin_pct": profit_margin_pct}
def _inputs_phrase(inp):
    return f"a business with assets of {_fmt(inp.get('total_assets'))}, liabilities of {_fmt(inp.get('total_liabilities'))}, revenue of {_fmt(inp.get('revenue'))} and expenses of {_fmt(inp.get('expenses'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The equity is {_fmt(inp.get('total_assets'))} minus {_fmt(inp.get('total_liabilities'))}, which is {_fmt(res['equity'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The equity is {_fmt(inp.get('total_assets'))} minus {_fmt(inp.get('total_liabilities'))}, which is {_fmt(res['equity'])}." , f"The net income is {_fmt(inp.get('revenue'))} minus {_fmt(inp.get('expenses'))}, which is {_fmt(res['net_income'])}." , f"The debt ratio is {_fmt(inp.get('total_liabilities'))} over {_fmt(inp.get('total_assets'))}, which is {_fmt(res['debt_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the debt ratio the other way: one minus the equity over the assets is {_fmt(_r5(1 - res['equity'] / res['total_assets']))}, which is the debt ratio." 
def alt_agrees(inp, res):
    return abs(res["debt_ratio"] - _r5(1 - res["equity"] / res["total_assets"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"equity {_fmt(res['equity'])}", f"net income {_fmt(res['net_income'])}", f"debt ratio {_fmt(res['debt_ratio'])}", f"profit margin {_fmt(res['profit_margin_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'total_assets': 100000, 'total_liabilities': 60000, 'revenue': 50000, 'expenses': 40000}
        inp2['total_assets'] = rng.randrange(100, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['equity'] > 40000.0:
            over += 1
    return f'100 seeded financial accounting calculators: {over} above the textbook equity and {100 - over} at or under it.'

inputs = {'total_assets': 100000, 'total_liabilities': 60000, 'revenue': 50000, 'expenses': 40000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

