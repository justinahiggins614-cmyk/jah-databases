"""Demo program for the Behavioral Economics Calculator Database (behavioral-economics-calculator-signature).
Run: python3 demo-behavioral-economics-calculator-signature.py
The calculator computes from the numbers given.
"""
# behavioral-economics-calculator-signature record 1: What A Behavioral Economics Calculator Is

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
    base_sales = inp.get("base_sales")
    price_change_pct = inp.get("price_change_pct")
    elasticity = inp.get("elasticity")
    if not _is_whole(base_sales) or base_sales < 1 or base_sales > 100000000:
        return {"error": "The base sales must be a whole number from one to one hundred million."}
    if not _is_num(price_change_pct) or price_change_pct < -90 or price_change_pct > 90:
        return {"error": "The price change must be a number from minus ninety to ninety."}
    if not _is_num(elasticity) or elasticity < -5 or elasticity > 0:
        return {"error": "The elasticity must be a number from minus five to zero."}
    new_sales = _r5(base_sales * (1 + elasticity * price_change_pct / 100))
    sales_change = _r5(new_sales - base_sales)
    revenue_index = _r5(new_sales * (1 + price_change_pct / 100) / base_sales)
    price_effect = _r5(price_change_pct * elasticity)
    return {"base_sales": int(base_sales), "price_change_pct": price_change_pct, "elasticity": elasticity, "new_sales": new_sales, "sales_change": sales_change, "revenue_index": revenue_index, "price_effect": price_effect}
def _inputs_phrase(inp):
    return f"sales of {_fmt(inp.get('base_sales'))} with a price change of {_fmt(inp.get('price_change_pct'))} and elasticity {_fmt(inp.get('elasticity'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The new sales are {_fmt(inp.get('base_sales'))} times one plus {_fmt(inp.get('elasticity'))} times {_fmt(inp.get('price_change_pct'))} over one hundred, which is {_fmt(res['new_sales'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The new sales is the base sales times one plus the elasticity times the price change over one hundred, which is {_fmt(res['new_sales'])}." , f"The sales change is the new sales minus the base sales, which is {_fmt(res['sales_change'])}." , f"The revenue index is the new sales times one plus the price change over one hundred over the base sales, which is {_fmt(res['revenue_index'])}." ]
def alt_line(inp, res):
    return f"Check the change the other way: the new sales minus the base sales is {_fmt(_r5(res['new_sales'] - res['base_sales']))}, which is the sales change." 
def alt_agrees(inp, res):
    return abs(_r5(res["new_sales"] - res["base_sales"]) - res["sales_change"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"new sales {_fmt(res['new_sales'])}", f"sales change {_fmt(res['sales_change'])}", f"revenue index {_fmt(res['revenue_index'])}", f"price effect {_fmt(res['price_effect'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "base_sales": rng.randrange(1, 100000001),
        "price_change_pct": rng.randrange(-9000, 9001) / 100.0,
        "elasticity": rng.randrange(-500, 1) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["new_sales"] > 10000:
            over += 1
    return f'100 seeded behavioral economics calculators: {over} with new sales over ten thousand and {100 - over} at or under it.'

inputs = {'base_sales': 10000, 'price_change_pct': 10, 'elasticity': -1.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

