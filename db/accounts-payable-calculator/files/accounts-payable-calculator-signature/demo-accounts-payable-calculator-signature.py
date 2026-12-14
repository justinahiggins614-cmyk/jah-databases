"""Demo program for the Accounts Payable Calculator Database (accounts-payable-calculator-signature).
Run: python3 demo-accounts-payable-calculator-signature.py
The calculator computes from the numbers given.
"""
# accounts-payable-calculator-signature record 1: What An Accounts Payable Calculator Is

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
    purchases = inp.get("purchases")
    if not _is_num(purchases) or purchases < 1 or purchases > 100000000:
        return {"error": "The purchases must be a number from one to one hundred million."}
    beginning_payables = inp.get("beginning_payables")
    if not _is_num(beginning_payables) or beginning_payables < 0 or beginning_payables > 100000000:
        return {"error": "The beginning payables must be a number from zero to one hundred million."}
    ending_payables = inp.get("ending_payables")
    if not _is_num(ending_payables) or ending_payables < 1 or ending_payables > 100000000:
        return {"error": "The ending payables must be a number from one to one hundred million."}
    avg_payables = _r5((beginning_payables + ending_payables) / 2)
    turnover = _r5(purchases / avg_payables)
    days_payable_outstanding = _r5(365 / turnover)
    payables_share = _r5(avg_payables / purchases * 100)
    return {"purchases": purchases, "beginning_payables": beginning_payables, "ending_payables": ending_payables, "avg_payables": avg_payables, "turnover": turnover, "days_payable_outstanding": days_payable_outstanding, "payables_share": payables_share}
def _inputs_phrase(inp):
    return f"a business with purchases of {_fmt(inp.get('purchases'))}, beginning payables of {_fmt(inp.get('beginning_payables'))} and ending payables of {_fmt(inp.get('ending_payables'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The turnover is {_fmt(inp.get('purchases'))} over the average payables, which is {_fmt(res['turnover'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The average payables are {_fmt(inp.get('beginning_payables'))} plus {_fmt(inp.get('ending_payables'))}, over two, which is {_fmt(res['avg_payables'])}." , f"The turnover is {_fmt(inp.get('purchases'))} over {_fmt(res['avg_payables'])}, which is {_fmt(res['turnover'])}." , f"The days payable outstanding are three hundred sixty-five over {_fmt(res['turnover'])}, which is {_fmt(res['days_payable_outstanding'])}." ]
def alt_line(inp, res):
    return f"Check the turnover the other way: three hundred sixty-five over the days payable outstanding is {_fmt(_r5(365 / res['days_payable_outstanding']))}, which is the turnover." 
def alt_agrees(inp, res):
    return abs(res["turnover"] - _r5(365 / res["days_payable_outstanding"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"average payables {_fmt(res['avg_payables'])}", f"turnover {_fmt(res['turnover'])}", f"days payable outstanding {_fmt(res['days_payable_outstanding'])}", f"payables share {_fmt(res['payables_share'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'purchases': 90000, 'beginning_payables': 6000, 'ending_payables': 9000}
        inp2['purchases'] = rng.randrange(100, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['avg_payables'] > 7500.0:
            over += 1
    return f'100 seeded accounts payable calculators: {over} above the textbook average payables and {100 - over} at or under it.'

inputs = {'purchases': 90000, 'beginning_payables': 6000, 'ending_payables': 9000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

