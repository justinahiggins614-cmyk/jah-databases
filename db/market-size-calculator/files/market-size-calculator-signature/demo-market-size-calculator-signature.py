"""Demo program for the Market Size Calculator Database (market-size-calculator-signature).
Run: python3 demo-market-size-calculator-signature.py
The calculator computes from the numbers given.
"""
# market-size-calculator-signature record 1: What A Market Size Calculator Is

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

def _div0(a, b):
    return 0.0 if b == 0 else a / b

def calc_compute(inp):
    _v = inp.get("customers")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The target customers must be a whole number from zero to one million."}
    customers = int(_v)
    _v = inp.get("average_spend")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The average spend must be a number from zero to one million."}
    average_spend = _v
    _v = inp.get("frequency")
    if not _is_whole(_v) or _v < 0 or _v > 365:
        return {"error": "The purchase frequency must be a whole number from zero to three hundred and sixty-five."}
    frequency = int(_v)
    market_size = customers * average_spend * frequency
    annual_per_customer = average_spend * frequency
    customer_value = customers * average_spend
    monthly_size = _r5(_div0(market_size, 12))
    return {"customers": customers, "average_spend": average_spend, "frequency": frequency, "market_size": market_size, "annual_per_customer": annual_per_customer, "customer_value": customer_value, "monthly_size": monthly_size}

def _inputs_phrase(inp):
    return f"target customers {_fmt(inp.get("customers"))}, average spend {_fmt(inp.get("average_spend"))}, purchase frequency {_fmt(inp.get("frequency"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    customers = inp.get("customers")
    average_spend = inp.get("average_spend")
    frequency = inp.get("frequency")
    return f"The market size is the customers times the average spend times the purchase frequency, which is {_fmt(res['market_size'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    customers = inp.get("customers")
    average_spend = inp.get("average_spend")
    frequency = inp.get("frequency")
    return [f"The market size is {_fmt(customers)} times {_fmt(average_spend)} times {_fmt(frequency)}, which is {_fmt(res['market_size'])}.", f"The annual spend per customer is {_fmt(average_spend)} times {_fmt(frequency)}, which is {_fmt(res['annual_per_customer'])}.", f"The monthly market size is {_fmt(res['market_size'])} over twelve, which is {_fmt(res['monthly_size'])}."]

def alt_line(inp, res):
    customers = inp.get("customers")
    average_spend = inp.get("average_spend")
    frequency = inp.get("frequency")
    market_size = res["market_size"]
    annual_per_customer = res["annual_per_customer"]
    customer_value = res["customer_value"]
    monthly_size = res["monthly_size"]
    return f"Multiply the annual spend per customer by the customers: it gives {_fmt(res['annual_per_customer'] * customers)}, the market size."

def alt_agrees(inp, res):
    customers = inp.get("customers")
    average_spend = inp.get("average_spend")
    frequency = inp.get("frequency")
    market_size = res["market_size"]
    annual_per_customer = res["annual_per_customer"]
    customer_value = res["customer_value"]
    monthly_size = res["monthly_size"]
    return annual_per_customer * customers == market_size

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"market size {_fmt(res['market_size'])}", f"annual spend per customer {_fmt(res['annual_per_customer'])}", f"total customer value {_fmt(res['customer_value'])}", f"monthly market size {_fmt(res['monthly_size'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        customers = rng.randrange(0, 1000001)
        average_spend = rng.randrange(0, 100000001) / 100.0
        frequency = rng.randrange(0, 366)
        _r = calc_compute({"customers": customers, "average_spend": average_spend, "frequency": frequency})
        if "error" in _r:
            continue
        if _r["market_size"] > 100000:
            over += 1
    return f"100 seeded market size calculators: {over} with more than one hundred thousand and {100 - over} at or under it."

inputs = {'customers': 10000, 'average_spend': 50, 'frequency': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

