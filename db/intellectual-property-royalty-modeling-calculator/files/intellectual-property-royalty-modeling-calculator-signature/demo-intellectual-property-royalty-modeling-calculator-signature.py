"""Demo program for the Intellectual Property Royalty Modeling Calculator Database (intellectual-property-royalty-modeling-calculator-signature).
Run: python3 demo-intellectual-property-royalty-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# intellectual-property-royalty-modeling-calculator-signature record 1: What An Intellectual Property Royalty Modeling Calculator Is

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
    sales = inp.get("sales")
    if not _is_num(sales) or sales < 1 or sales > 10000000:
        return {"error": "The sales must be a number from one to ten million."}
    royalty_pct = inp.get("royalty_pct")
    if not _is_num(royalty_pct) or royalty_pct < 0 or royalty_pct > 100:
        return {"error": "The royalty share must be a number from zero to one hundred."}
    years = inp.get("years")
    if not _is_num(years) or years < 1 or years > 50:
        return {"error": "The years must be a number from one to fifty."}
    annual_royalty = _r5(sales * royalty_pct / 100)
    total_royalty = _r5(annual_royalty * years)
    monthly_royalty = _r5(annual_royalty / 12)
    licensor_share = _r5(total_royalty / 2)
    return {"sales": sales, "royalty_pct": royalty_pct, "years": years, "annual_royalty": annual_royalty, "total_royalty": total_royalty, "monthly_royalty": monthly_royalty, "licensor_share": licensor_share}
def _inputs_phrase(inp):
    return f"a intellectual property royalty modeling calculator of {_fmt(inp.get('sales'))} amount, {_fmt(inp.get('royalty_pct'))} percent, and {_fmt(inp.get('years'))} years"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The annual royalty is {_fmt(inp.get('sales'))} times {_fmt(inp.get('royalty_pct'))} over one hundred, which is {_fmt(res['annual_royalty'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The annual royalty is {_fmt(inp.get('sales'))} times {_fmt(inp.get('royalty_pct'))} over one hundred, which is {_fmt(res['annual_royalty'])}." , f"The total royalty is {_fmt(res['annual_royalty'])} times {_fmt(inp.get('years'))}, which is {_fmt(res['total_royalty'])}." , f"The monthly royalty is {_fmt(res['annual_royalty'])} over twelve, which is {_fmt(res['monthly_royalty'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the annual royalty times the years is {_fmt(_r5(res['annual_royalty'] * res['years']))}, which is the total royalty." 
def alt_agrees(inp, res):
    return abs(res["annual_royalty"] * res["years"] - res["total_royalty"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"annual royalty {_fmt(res['annual_royalty'])}", f"total royalty {_fmt(res['total_royalty'])}", f"monthly royalty {_fmt(res['monthly_royalty'])}", f"licensor share {_fmt(res['licensor_share'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sales = rng.randrange(100, 1000000001) / 100
        royalty_pct = rng.randrange(0, 10001) / 100
        years = rng.randrange(100, 5001) / 100
        res = calc_compute({"sales": sales, "royalty_pct": royalty_pct, "years": years})
        if "error" not in res and res["annual_royalty"] > 40000.0:
            over += 1
    return f'100 seeded intellectual property royalty modeling calculators: {over} with annual royalty over 40000 and {100 - over} at or under it.'

inputs = {'sales': 100000, 'royalty_pct': 40, 'years': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

