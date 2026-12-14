"""Demo program for the Subscription Cost Calculator Database (subscription-cost-calculator-signature).
Run: python3 demo-subscription-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# subscription-cost-calculator-signature record 1: What A Subscription Cost Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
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

def calc_compute(inp):
    monthly = inp.get("monthly_price")
    months = inp.get("months")
    disc = inp.get("discount_percent")
    if not _is_num(monthly) or monthly < 0:
        return {"error": "The monthly price must be a number that is not negative."}
    if not _is_num(months) or months < 0:
        return {"error": "The months must be a number that is not negative."}
    if not _is_num(disc) or disc < 0 or disc > 100:
        return {"error": "The discount must be a number from zero to one hundred."}
    subtotal = _r5(monthly * months)
    discount = _r5(subtotal * disc / 100.0)
    total = _r5(subtotal - discount)
    return {"monthly_price": monthly, "months": months, "discount_percent": disc,
            "subtotal": subtotal, "discount_amount": discount,
            "total_cost": total, "yearly_cost": _r5(monthly * 12)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('monthly_price'))} dollars a month for {_fmt(inp.get('months'))} months "
            f"with a discount of {_fmt(inp.get('discount_percent'))} in a hundred")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('monthly_price'))} dollars a month for {_fmt(inp.get('months'))} months "
            f"with a discount of {_fmt(inp.get('discount_percent'))} in a hundred costs "
            f"{_fmt(res['total_cost'])} dollars.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    m = inp.get("monthly_price")
    n = inp.get("months")
    d = inp.get("discount_percent")
    return [f"The subtotal is {_fmt(m)} times {_fmt(n)}, which is {_fmt(res['subtotal'])} dollars.",
            f"The discount is {_fmt(res['subtotal'])} times {_fmt(d)} over one hundred, which is {_fmt(res['discount_amount'])} dollars.",
            f"The total is the subtotal less the discount, which is {_fmt(res['total_cost'])} dollars.",
            f"The yearly cost is {_fmt(m)} times twelve, which is {_fmt(res['yearly_cost'])} dollars."]

def alt_line(inp, res):
    return (f"Work it the other way: the subtotal is {_fmt(res['subtotal'])} dollars, the discount is "
            f"{_fmt(res['discount_amount'])} dollars, and the subtotal less the discount is "
            f"{_fmt(_r5(res['subtotal'] - res['discount_amount']))} dollars, the same total.")

def alt_agrees(inp, res):
    return abs(res["subtotal"] - res["discount_amount"] - res["total_cost"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"subtotal {_fmt(res['subtotal'])} dollars",
            f"discount {_fmt(res['discount_amount'])} dollars",
            f"total {_fmt(res['total_cost'])} dollars",
            f"yearly {_fmt(res['yearly_cost'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = 5 + rng.randrange(0, 46)
        n = 1 + rng.randrange(0, 24)
        d = rng.choice([0, 5, 10, 15, 20])
        if m * n * (1 - d / 100.0) > 100:
            over += 1
    return f"100 seeded subscriptions: {over} with a total over 100 dollars and {100 - over} at or under it."

inputs = {'monthly_price': 12.99, 'months': 12, 'discount_percent': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

