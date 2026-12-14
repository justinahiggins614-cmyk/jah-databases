"""Demo program for the Restaurant Menu Engineering Calculator Database (restaurant-menu-engineering-calculator-signature).
Run: python3 demo-restaurant-menu-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# restaurant-menu-engineering-calculator-signature record 1: What A Restaurant Menu Engineering Calculator Is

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
    price = inp.get("price")
    cost = inp.get("cost")
    sold = inp.get("sold")
    if not _is_num(price) or price < 1 or price > 1000:
        return {"error": "The price must be a number from one to one thousand."}
    if not _is_num(cost) or cost < 0.01 or cost > 1000:
        return {"error": "The cost must be a number from one hundredth to one thousand."}
    if not _is_whole(sold) or sold < 1 or sold > 100000:
        return {"error": "The sold must be a whole number from one to one hundred thousand."}
    if cost > price:
        return {"error": "The cost must not be more than the price."}
    margin = _r5(price - cost)
    food_pct = _r5(cost / price * 100)
    contribution = _r5(margin * sold)
    revenue = _r5(price * sold)
    return {"price": price, "cost": cost, "sold": int(sold),
            "margin": margin, "food_cost_pct": food_pct,
            "contribution": contribution, "revenue": revenue}
def _inputs_phrase(inp):
    return f"a dish priced at {_fmt(inp.get('price'))} costing {_fmt(inp.get('cost'))} to make, sold {_fmt(inp.get('sold'))} times" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The margin is {_fmt(inp.get('price'))} minus {_fmt(inp.get('cost'))}, which is {_fmt(res['margin'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The margin is {_fmt(inp.get('price'))} minus {_fmt(inp.get('cost'))}, which is {_fmt(res['margin'])}." , f"The food cost percent is {_fmt(inp.get('cost'))} over {_fmt(inp.get('price'))} times one hundred, which is {_fmt(res['food_cost_pct'])} percent." , f"The contribution is {_fmt(res['margin'])} times {_fmt(inp.get('sold'))}, which is {_fmt(res['contribution'])}." ]
def alt_line(inp, res):
    return f"Check the margin the other way: the margin plus the cost is {_fmt(_r5(res['margin'] + res['cost']))}, which is the price." 
def alt_agrees(inp, res):
    return abs((res["margin"] + res["cost"]) - res["price"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"margin {_fmt(res['margin'])}", f"food cost percent {_fmt(res['food_cost_pct'])}", f"contribution {_fmt(res['contribution'])}", f"revenue {_fmt(res['revenue'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1, 1001)
        if p > 20:
            over += 1
    return f'100 seeded dishes: {over} priced over twenty and {100 - over} at or under it.'

inputs = {'price': 20, 'cost': 6, 'sold': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

