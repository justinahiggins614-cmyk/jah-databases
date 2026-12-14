"""Demo program for the Financial Business Calculator Database (financial-business-calculator-signature).
Run: python3 demo-financial-business-calculator-signature.py
The calculator computes from the numbers given.
"""
# financial-business-calculator-signature record 1: What A Financial Business Calculator Is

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
    rev = inp.get("revenue")
    cos = inp.get("cost")
    tax = inp.get("tax_pct")
    if not _is_num(rev) or rev < 100 or rev > 100000:
        return {"error": "The revenue must be a number from one hundred to one hundred thousand."}
    if not _is_num(cos) or cos < 10 or cos > 50000:
        return {"error": "The cost must be a number from ten to fifty thousand."}
    if not _is_num(tax) or tax < 0 or tax > 50:
        return {"error": "The tax percent must be a number from zero to fifty."}
    profit = _r5(rev - cos)
    margin = _r5(profit / rev * 100)
    tax_amt = _r5(max(0, profit) * tax / 100)
    net = _r5(profit - tax_amt)
    return {"revenue": rev, "cost": cos, "tax_pct": tax,
            "profit": profit, "margin_pct": margin,
            "tax": tax_amt, "net": net}
def _inputs_phrase(inp):
    return f"a business with {_fmt(inp.get('revenue'))} revenue and {_fmt(inp.get('cost'))} cost at {_fmt(inp.get('tax_pct'))} percent tax" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The profit is {_fmt(inp.get('revenue'))} minus {_fmt(inp.get('cost'))}, which is {_fmt(res['profit'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The profit is {_fmt(inp.get('revenue'))} minus {_fmt(inp.get('cost'))}, which is {_fmt(res['profit'])}." , f"The margin is {_fmt(res['profit'])} over {_fmt(inp.get('revenue'))} times one hundred, which is {_fmt(res['margin_pct'])}." , f"The net is {_fmt(res['profit'])} minus {_fmt(res['tax'])}, which is {_fmt(res['net'])}." ]
def alt_line(inp, res):
    return f"Check the profit the other way: the net plus the tax is {_fmt(_r5(res['net'] + res['tax']))}, which is the profit." 
def alt_agrees(inp, res):
    return abs(res["profit"] - (res["net"] + res["tax"])) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"profit {_fmt(res['profit'])}", f"margin {_fmt(res['margin_pct'])}", f"tax {_fmt(res['tax'])}", f"net {_fmt(res['net'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"revenue": rng.randrange(10000, 10000001) / 100, "cost": rng.randrange(1000, 5000001) / 100, "tax_pct": rng.randrange(0, 5001) / 100}
        res = calc_compute(inp)
        if res["profit"] > 1000:
            over += 1
    return f'100 seeded financial business calculators: {over} over one thousand in profit and {100 - over} at or under one thousand in profit.'

inputs = {'revenue': 10000, 'cost': 6000, 'tax_pct': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

