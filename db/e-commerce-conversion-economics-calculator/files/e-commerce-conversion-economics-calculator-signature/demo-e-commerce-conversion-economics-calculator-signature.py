"""Demo program for the E-Commerce Conversion Economics Calculator Database (e-commerce-conversion-economics-calculator-signature).
Run: python3 demo-e-commerce-conversion-economics-calculator-signature.py
The calculator computes from the numbers given.
"""
# e-commerce-conversion-economics-calculator-signature record 1: What An E-Commerce Conversion Economics Calculator Is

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
    visitors = inp.get("visitors")
    orders = inp.get("orders")
    revenue = inp.get("revenue")
    ad_spend = inp.get("ad_spend")
    if not _is_whole(visitors) or visitors < 1 or visitors > 1000000:
        return {"error": "The visitor count must be a whole number from one to one million."}
    if not _is_whole(orders) or orders < 0 or orders > 1000000:
        return {"error": "The order count must be a whole number from zero to one million."}
    if not _is_num(revenue) or revenue < 0 or revenue > 1000000:
        return {"error": "The revenue must be a number from zero to one million."}
    if not _is_num(ad_spend) or ad_spend < 0 or ad_spend > 1000000:
        return {"error": "The ad spend must be a number from zero to one million."}
    conversion_pct = _r5(inp.get("orders") / inp.get("visitors") * 100 if inp.get("visitors") > 0 else 0)
    avg_order = _r5(inp.get("revenue") / inp.get("orders") if inp.get("orders") > 0 else 0)
    revenue_per_visitor = _r5(inp.get("revenue") / inp.get("visitors") if inp.get("visitors") > 0 else 0)
    return_on_spend = _r5(inp.get("revenue") / inp.get("ad_spend") if inp.get("ad_spend") > 0 else 0)
    return {"visitors": visitors, "orders": orders, "revenue": revenue, "ad_spend": ad_spend, "conversion_pct": conversion_pct, "avg_order": avg_order, "revenue_per_visitor": revenue_per_visitor, "return_on_spend": return_on_spend}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('visitors'))}, {_fmt(inp.get('orders'))}, {_fmt(inp.get('revenue'))}, and {_fmt(inp.get('ad_spend'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The conversion share is {_fmt(res['conversion_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The conversion share is the orders over the visitors, times one hundred, which is {_fmt(res['conversion_pct'])}." , f"The average order is the revenue over the orders, which is {_fmt(res['avg_order'])}." , f"The revenue per visitor is the revenue over the visitors, which is {_fmt(res['revenue_per_visitor'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the conversion share times the visitors gives {_fmt(_r5(res['conversion_pct'] * (inp.get('visitors'))))} which is the orders, times one hundred." 
def alt_agrees(inp, res):
    return abs(_r5(res['conversion_pct'] * (inp.get('visitors'))) - (inp.get('orders') * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"conversion share {_fmt(res['conversion_pct'])}", f"average order {_fmt(res['avg_order'])}", f"revenue per visitor {_fmt(res['revenue_per_visitor'])}", f"return on spend {_fmt(res['return_on_spend'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'visitors': rng.randrange(1, 1000001), 'orders': rng.randrange(0, 1000001), 'revenue': rng.randrange(0, 100000001) / 100, 'ad_spend': rng.randrange(0, 100000001) / 100}
        res = calc_compute(vs)
        if "error" not in res and res["conversion_pct"] > 2.0:
            over += 1
    return f'100 seeded sets: {over} have a conversion share above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'visitors': 10000, 'orders': 200, 'revenue': 10000, 'ad_spend': 2000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

