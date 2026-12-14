"""Demo program for the Balance Sheet Calculator Database (balance-sheet-calculator-signature).
Run: python3 demo-balance-sheet-calculator-signature.py
The calculator computes from the numbers given.
"""
# balance-sheet-calculator-signature record 1: What A Balance Sheet Calculator Is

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
    cash = inp.get("cash")
    if not _is_num(cash) or cash < 0 or cash > 100000000:
        return {"error": "The cash must be a number from zero to one hundred million."}
    receivables = inp.get("receivables")
    if not _is_num(receivables) or receivables < 0 or receivables > 100000000:
        return {"error": "The receivables must be a number from zero to one hundred million."}
    liabilities = inp.get("liabilities")
    if not _is_num(liabilities) or liabilities < 0 or liabilities > 100000000:
        return {"error": "The liabilities must be a number from zero to one hundred million."}
    equity = inp.get("equity")
    if not _is_num(equity) or equity < 0 or equity > 100000000:
        return {"error": "The equity must be a number from zero to one hundred million."}
    total_assets = _r5(cash + receivables)
    total_liab_equity = _r5(liabilities + equity)
    balance_check = _r5(total_assets - total_liab_equity)
    asset_share_cash_pct = _r5(cash / total_assets * 100) if total_assets != 0 else 0.0
    return {"cash": cash, "receivables": receivables, "liabilities": liabilities, "equity": equity, "total_assets": total_assets, "total_liab_equity": total_liab_equity, "balance_check": balance_check, "asset_share_cash_pct": asset_share_cash_pct}
def _inputs_phrase(inp):
    return f"a balance sheet with cash of {_fmt(inp.get('cash'))}, receivables of {_fmt(inp.get('receivables'))}, liabilities of {_fmt(inp.get('liabilities'))} and equity of {_fmt(inp.get('equity'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total assets are {_fmt(inp.get('cash'))} plus {_fmt(inp.get('receivables'))}, which is {_fmt(res['total_assets'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total assets are {_fmt(inp.get('cash'))} plus {_fmt(inp.get('receivables'))}, which is {_fmt(res['total_assets'])}." , f"The liabilities and equity total are {_fmt(inp.get('liabilities'))} plus {_fmt(inp.get('equity'))}, which is {_fmt(res['total_liab_equity'])}." , f"The balance check is {_fmt(res['total_assets'])} minus {_fmt(res['total_liab_equity'])}, which is {_fmt(res['balance_check'])}." ]
def alt_line(inp, res):
    return f"Check the total assets the other way: the liabilities and equity total plus the balance check is {_fmt(_r5(res['total_liab_equity'] + res['balance_check']))}, which is the total assets." 
def alt_agrees(inp, res):
    return abs(res["total_assets"] - _r5(res["total_liab_equity"] + res["balance_check"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total assets {_fmt(res['total_assets'])}", f"liabilities and equity total {_fmt(res['total_liab_equity'])}", f"balance check {_fmt(res['balance_check'])}", f"cash share {_fmt(res['asset_share_cash_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'cash': 20000, 'receivables': 30000, 'liabilities': 40000, 'equity': 10000}
        inp2['cash'] = rng.randrange(0, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['total_assets'] > 50000.0:
            over += 1
    return f'100 seeded balance sheet calculators: {over} above the textbook total assets and {100 - over} at or under it.'

inputs = {'cash': 20000, 'receivables': 30000, 'liabilities': 40000, 'equity': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

