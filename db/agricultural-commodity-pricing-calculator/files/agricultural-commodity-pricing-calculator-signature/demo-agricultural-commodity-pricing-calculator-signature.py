"""Demo program for the Agricultural Commodity Pricing Calculator Database (agricultural-commodity-pricing-calculator-signature).
Run: python3 demo-agricultural-commodity-pricing-calculator-signature.py
The calculator computes from the numbers given.
"""
# agricultural-commodity-pricing-calculator-signature record 1: What An Agricultural Commodity Pricing Calculator Is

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
    yld = inp.get("yield_per_acre")
    acres = inp.get("acres")
    price = inp.get("price_per_unit")
    cost = inp.get("cost_per_acre")
    if not _is_num(yld) or yld < 1 or yld > 10000:
        return {"error": "The yield per acre must be a number from one to ten thousand."}
    if not _is_num(acres) or acres < 1 or acres > 100000:
        return {"error": "The acres must be a number from one to one hundred thousand."}
    if not _is_num(price) or price < 0.01 or price > 10000:
        return {"error": "The price per unit must be a number from one hundredth to ten thousand."}
    if not _is_num(cost) or cost < 0 or cost > 100000:
        return {"error": "The cost per acre must be a number from zero to one hundred thousand."}
    production = _r5(yld * acres)
    revenue = _r5(production * price)
    total_cost = _r5(acres * cost)
    profit = _r5(revenue - total_cost)
    breakeven = _r5(cost / yld)
    return {"yield_per_acre": yld, "acres": acres, "price_per_unit": price,
            "cost_per_acre": cost, "production": production,
            "revenue": revenue, "total_cost": total_cost,
            "profit": profit, "breakeven_price": breakeven}
def _inputs_phrase(inp):
    return f"a farm yielding {_fmt(inp.get('yield_per_acre'))} units per acre over {_fmt(inp.get('acres'))} acres at {_fmt(inp.get('price_per_unit'))} per unit" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The production is {_fmt(inp.get('yield_per_acre'))} times {_fmt(inp.get('acres'))}, which is {_fmt(res['production'])} units." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The production is {_fmt(inp.get('yield_per_acre'))} times {_fmt(inp.get('acres'))}, which is {_fmt(res['production'])} units." , f"The revenue is {_fmt(res['production'])} times {_fmt(inp.get('price_per_unit'))}, which is {_fmt(res['revenue'])}." , f"The profit is {_fmt(res['revenue'])} minus {_fmt(res['total_cost'])}, which is {_fmt(res['profit'])}." ]
def alt_line(inp, res):
    return f"Check the profit the other way: the profit plus the total cost is {_fmt(_r5(res['profit'] + res['total_cost']))}, which is the revenue." 
def alt_agrees(inp, res):
    return abs((res["profit"] + res["total_cost"]) - res["revenue"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"production {_fmt(res['production'])}", f"revenue {_fmt(res['revenue'])}", f"total cost {_fmt(res['total_cost'])}", f"profit {_fmt(res['profit'])}", f"breakeven price {_fmt(res['breakeven_price'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        y = rng.randrange(1, 10001)
        if y > 150:
            over += 1
    return f'100 seeded farms: {over} yielding over one hundred and fifty per acre and {100 - over} at or under it.'

inputs = {'yield_per_acre': 150, 'acres': 100, 'price_per_unit': 4, 'cost_per_acre': 300}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

