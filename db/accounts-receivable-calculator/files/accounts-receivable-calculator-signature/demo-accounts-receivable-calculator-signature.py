"""Demo program for the Accounts Receivable Calculator Database (accounts-receivable-calculator-signature).
Run: python3 demo-accounts-receivable-calculator-signature.py
The calculator computes from the numbers given.
"""
# accounts-receivable-calculator-signature record 1: What An Accounts Receivable Calculator Is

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
    credit_sales = inp.get("credit_sales")
    if not _is_num(credit_sales) or credit_sales < 1 or credit_sales > 100000000:
        return {"error": "The credit sales must be a number from one to one hundred million."}
    beginning_receivables = inp.get("beginning_receivables")
    if not _is_num(beginning_receivables) or beginning_receivables < 0 or beginning_receivables > 100000000:
        return {"error": "The beginning receivables must be a number from zero to one hundred million."}
    ending_receivables = inp.get("ending_receivables")
    if not _is_num(ending_receivables) or ending_receivables < 1 or ending_receivables > 100000000:
        return {"error": "The ending receivables must be a number from one to one hundred million."}
    avg_receivables = _r5((beginning_receivables + ending_receivables) / 2)
    turnover = _r5(credit_sales / avg_receivables)
    days_sales_outstanding = _r5(365 / turnover)
    receivables_share = _r5(avg_receivables / credit_sales * 100)
    return {"credit_sales": credit_sales, "beginning_receivables": beginning_receivables, "ending_receivables": ending_receivables, "avg_receivables": avg_receivables, "turnover": turnover, "days_sales_outstanding": days_sales_outstanding, "receivables_share": receivables_share}
def _inputs_phrase(inp):
    return f"a business with credit sales of {_fmt(inp.get('credit_sales'))}, beginning receivables of {_fmt(inp.get('beginning_receivables'))} and ending receivables of {_fmt(inp.get('ending_receivables'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The turnover is {_fmt(inp.get('credit_sales'))} over the average receivables, which is {_fmt(res['turnover'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The average receivables are {_fmt(inp.get('beginning_receivables'))} plus {_fmt(inp.get('ending_receivables'))}, over two, which is {_fmt(res['avg_receivables'])}." , f"The turnover is {_fmt(inp.get('credit_sales'))} over {_fmt(res['avg_receivables'])}, which is {_fmt(res['turnover'])}." , f"The days sales outstanding are three hundred sixty-five over {_fmt(res['turnover'])}, which is {_fmt(res['days_sales_outstanding'])}." ]
def alt_line(inp, res):
    return f"Check the turnover the other way: three hundred sixty-five over the days sales outstanding is {_fmt(_r5(365 / res['days_sales_outstanding']))}, which is the turnover." 
def alt_agrees(inp, res):
    return abs(res["turnover"] - _r5(365 / res["days_sales_outstanding"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"average receivables {_fmt(res['avg_receivables'])}", f"turnover {_fmt(res['turnover'])}", f"days sales outstanding {_fmt(res['days_sales_outstanding'])}", f"receivables share {_fmt(res['receivables_share'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'credit_sales': 120000, 'beginning_receivables': 8000, 'ending_receivables': 12000}
        inp2['credit_sales'] = rng.randrange(100, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['avg_receivables'] > 10000.0:
            over += 1
    return f'100 seeded accounts receivable calculators: {over} above the textbook average receivables and {100 - over} at or under it.'

inputs = {'credit_sales': 120000, 'beginning_receivables': 8000, 'ending_receivables': 12000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

