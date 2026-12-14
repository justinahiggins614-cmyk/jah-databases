"""Demo program for the Pension Mathematics Calculator Database (pension-mathematics-calculator-signature).
Run: python3 demo-pension-mathematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# pension-mathematics-calculator-signature record 1: What A Pension Mathematics Calculator Is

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
    members = inp.get("members")
    if not _is_whole(members) or members < 100 or members > 1000000:
        return {"error": "The members must be a whole number from one hundred to one million."}
    contribution = inp.get("contribution")
    if not _is_num(contribution) or contribution < 100 or contribution > 5000:
        return {"error": "The contribution must be a number from one hundred to five thousand."}
    years = inp.get("years")
    if not _is_whole(years) or years < 1 or years > 50:
        return {"error": "The years must be a whole number from one to fifty."}
    at = _r5(members * contribution)
    tc = _r5(at * years)
    pmt = _r5(contribution * years)
    mo = _r5(at / 12)
    return {"members": int(members), "contribution": contribution, "years": int(years), "annual_total": at, "total_contrib": tc, "per_member_total": pmt, "monthly": mo}
def _inputs_phrase(inp):
    return f"a fund of {_fmt(inp.get('members'))} members giving {_fmt(inp.get('contribution'))} each over {_fmt(inp.get('years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The annual total is {_fmt(inp.get('members'))} times {_fmt(inp.get('contribution'))}, which is {_fmt(res['annual_total'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The annual total is {_fmt(inp.get('members'))} times {_fmt(inp.get('contribution'))}, which is {_fmt(res['annual_total'])}." , f"The total contributions are {_fmt(res['annual_total'])} times {_fmt(inp.get('years'))}, which is {_fmt(res['total_contrib'])}." , f"The monthly amount is {_fmt(res['annual_total'])} over twelve, which is {_fmt(res['monthly'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: the annual total times the years is {_fmt(_r5(res['annual_total'] * res['years']))}, which is the total contributions." 
def alt_agrees(inp, res):
    return abs(res["total_contrib"] - res["annual_total"] * res["years"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"annual total {_fmt(res['annual_total'])}", f"total contributions {_fmt(res['total_contrib'])}", f"per member total {_fmt(res['per_member_total'])}", f"monthly {_fmt(res['monthly'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(100, 1000001)
        c = rng.randrange(10000, 500001) / 100.0
        if m * c > 2500000:
            over += 1
    return f'100 seeded funds: {over} with an annual total over two million five hundred thousand and {100 - over} at or under it.'

inputs = {'members': 5000, 'contribution': 500, 'years': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

