"""Demo program for the Mathematical Finance Calculator Database (mathematical-finance-calculator-signature).
Run: python3 demo-mathematical-finance-calculator-signature.py
The calculator computes from the numbers given.
"""
# mathematical-finance-calculator-signature record 1: What A Mathematical Finance Calculator Is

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
    principal = inp.get("principal")
    if not _is_num(principal) or principal < 100 or principal > 1000000:
        return {"error": "The principal must be a number from one hundred to one million."}
    rate_pct = inp.get("rate_pct")
    if not _is_num(rate_pct) or rate_pct < 0.1 or rate_pct > 50:
        return {"error": "The rate percent must be a number from one tenth to fifty."}
    years = inp.get("years")
    if not _is_whole(years) or years < 1 or years > 50:
        return {"error": "The years must be a whole number from one to fifty."}
    si = _r5(principal * rate_pct / 100 * years)
    tot = _r5(principal + si)
    ai = _r5(principal * rate_pct / 100)
    rd = _r5(rate_pct / 100)
    return {"principal": principal, "rate_pct": rate_pct, "years": int(years), "simple_interest": si, "total": tot, "annual_interest": ai, "rate_decimal": rd}
def _inputs_phrase(inp):
    return f"a principal of {_fmt(inp.get('principal'))} at {_fmt(inp.get('rate_pct'))} percent over {_fmt(inp.get('years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The simple interest is {_fmt(inp.get('principal'))} times {_fmt(inp.get('rate_pct'))} over one hundred times {_fmt(inp.get('years'))}, which is {_fmt(res['simple_interest'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The simple interest is {_fmt(inp.get('principal'))} times {_fmt(inp.get('rate_pct'))} over one hundred times {_fmt(inp.get('years'))}, which is {_fmt(res['simple_interest'])}." , f"The total is {_fmt(inp.get('principal'))} plus {_fmt(res['simple_interest'])}, which is {_fmt(res['total'])}." , f"The annual interest is {_fmt(inp.get('principal'))} times {_fmt(inp.get('rate_pct'))} over one hundred, which is {_fmt(res['annual_interest'])}." ]
def alt_line(inp, res):
    return f"Check the interest the other way: the total minus the principal is {_fmt(_r5(res['total'] - res['principal']))}, which is the simple interest." 
def alt_agrees(inp, res):
    return abs((res["total"] - res["principal"]) - res["simple_interest"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"simple interest {_fmt(res['simple_interest'])}", f"total {_fmt(res['total'])}", f"annual interest {_fmt(res['annual_interest'])}", f"rate decimal {_fmt(res['rate_decimal'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(10000, 100000001) / 100.0
        r = rng.randrange(10, 5001) / 100.0
        y = rng.randrange(1, 51)
        if p * r / 100 * y > 10000:
            over += 1
    return f'100 seeded loans: {over} with interest over ten thousand and {100 - over} at or under ten thousand.'

inputs = {'principal': 10000, 'rate_pct': 5, 'years': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

