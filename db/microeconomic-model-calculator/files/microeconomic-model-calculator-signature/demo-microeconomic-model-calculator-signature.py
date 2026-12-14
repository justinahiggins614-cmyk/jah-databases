"""Demo program for the Microeconomic Model Calculator Database (microeconomic-model-calculator-signature).
Run: python3 demo-microeconomic-model-calculator-signature.py
The calculator computes from the numbers given.
"""
# microeconomic-model-calculator-signature record 1: What A Microeconomic Model Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    qty = inp.get("quantity")
    fixed = inp.get("fixed_cost")
    var = inp.get("variable_cost")
    if not _is_num(price) or price < 0 or price > 100000:
        return {"error": "The price must be a number from zero to one hundred thousand."}
    if not _is_whole(qty) or qty < 0 or qty > 1000000:
        return {"error": "The quantity must be a whole number from zero to one million."}
    if not _is_num(fixed) or fixed < 0 or fixed > 10000000:
        return {"error": "The fixed cost must be a number from zero to ten million."}
    if not _is_num(var) or var < 0 or var > 100000:
        return {"error": "The variable cost must be a number from zero to one hundred thousand."}
    price = float(price)
    qty = int(qty)
    fixed = float(fixed)
    var = float(var)
    revenue = _r5(price * qty)
    cost = _r5(fixed + var * qty)
    profit = _r5(revenue - cost)
    margin = _r5(profit / revenue * 100) if revenue > 0 else 0
    return {"price": price, "quantity": qty, "fixed_cost": fixed,
            "variable_cost": var, "revenue": revenue, "cost": cost,
            "profit": profit, "margin": margin}

def _inputs_phrase(inp):
    return (f"price {_fmt(inp.get('price'))}, quantity {_fmt(inp.get('quantity'))}, "
            f"fixed cost {_fmt(inp.get('fixed_cost'))}, and variable cost {_fmt(inp.get('variable_cost'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The revenue is the price times the quantity, which is "
            f"{_fmt(res['price'])} times {_fmt(res['quantity'])}, which is "
            f"{_fmt(res['revenue'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The revenue is {_fmt(inp.get('price'))} times {_fmt(inp.get('quantity'))}, which is {_fmt(res['revenue'])}.",
            f"The cost is {_fmt(inp.get('fixed_cost'))} plus {_fmt(inp.get('variable_cost'))} times {_fmt(inp.get('quantity'))}, which is {_fmt(res['cost'])}.",
            f"The profit is {_fmt(res['revenue'])} minus {_fmt(res['cost'])}, which is {_fmt(res['profit'])}."]

def alt_line(inp, res):
    if res["revenue"] > 0:
        return (f"Work it from the margin: {_fmt(res['profit'])} over {_fmt(res['revenue'])} "
                f"times one hundred is {_fmt(res['margin'])}, the margin percent.")
    return "With no revenue there is no margin to take."

def alt_agrees(inp, res):
    if res["revenue"] == 0:
        return res["margin"] == 0
    return _r5(res["profit"] / res["revenue"] * 100) == res["margin"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"revenue {_fmt(res['revenue'])}",
            f"cost {_fmt(res['cost'])}",
            f"profit {_fmt(res['profit'])}",
            f"margin {_fmt(res['margin'])} percent"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        price = rng.randrange(10, 51)
        qty = rng.randrange(100, 1001)
        fixed = rng.randrange(1000, 5001)
        var = rng.randrange(5, 16)
        revenue = _r5(price * qty)
        cost = _r5(fixed + var * qty)
        if _r5(revenue - cost) > 1000:
            over += 1
    return f"100 seeded firms: {over} with a profit over one thousand and {100 - over} at or under it."

inputs = {'price': 20, 'quantity': 500, 'fixed_cost': 2000, 'variable_cost': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

