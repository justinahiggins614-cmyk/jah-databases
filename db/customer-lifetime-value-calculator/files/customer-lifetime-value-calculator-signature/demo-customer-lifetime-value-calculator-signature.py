"""Demo program for the Customer Lifetime Value Calculator Database (customer-lifetime-value-calculator-signature).
Run: python3 demo-customer-lifetime-value-calculator-signature.py
The calculator computes from the numbers given.
"""
# customer-lifetime-value-calculator-signature record 1: What A Customer Lifetime Value Calculator Is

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
    _v = inp.get("purchase_value")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The average purchase value must be a number from zero to one million."}
    purchase_value = _v
    _v = inp.get("purchases_per_year")
    if not _is_whole(_v) or _v < 0 or _v > 365:
        return {"error": "The purchases per year must be a whole number from zero to three hundred and sixty-five."}
    purchases_per_year = int(_v)
    _v = inp.get("lifespan_years")
    if not _is_whole(_v) or _v < 0 or _v > 100:
        return {"error": "The customer lifespan in years must be a whole number from zero to one hundred."}
    lifespan_years = int(_v)
    _v = inp.get("margin_rate")
    if not _is_num(_v) or _v < 0 or _v > 100:
        return {"error": "The margin rate must be a number from zero to one hundred."}
    margin_rate = _v
    annual_value = purchase_value * purchases_per_year
    lifetime_revenue = annual_value * lifespan_years
    lifetime_value = _r5(lifetime_revenue * margin_rate / 100)
    total_purchases = purchases_per_year * lifespan_years
    return {"purchase_value": purchase_value, "purchases_per_year": purchases_per_year, "lifespan_years": lifespan_years, "margin_rate": margin_rate, "annual_value": annual_value, "lifetime_revenue": lifetime_revenue, "lifetime_value": lifetime_value, "total_purchases": total_purchases}

def _inputs_phrase(inp):
    return f"average purchase value {_fmt(inp.get("purchase_value"))}, purchases per year {_fmt(inp.get("purchases_per_year"))}, customer lifespan in years {_fmt(inp.get("lifespan_years"))}, margin rate {_fmt(inp.get("margin_rate"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    purchase_value = inp.get("purchase_value")
    purchases_per_year = inp.get("purchases_per_year")
    lifespan_years = inp.get("lifespan_years")
    margin_rate = inp.get("margin_rate")
    return f"The customer lifetime value is the lifetime revenue times the margin rate over a hundred, which is {_fmt(res['lifetime_value'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    purchase_value = inp.get("purchase_value")
    purchases_per_year = inp.get("purchases_per_year")
    lifespan_years = inp.get("lifespan_years")
    margin_rate = inp.get("margin_rate")
    return [f"The annual value is {_fmt(purchase_value)} times {_fmt(purchases_per_year)}, which is {_fmt(res['annual_value'])}.", f"The lifetime revenue is {_fmt(res['annual_value'])} times {_fmt(lifespan_years)}, which is {_fmt(res['lifetime_revenue'])}.", f"The customer lifetime value is {_fmt(res['lifetime_revenue'])} times {_fmt(margin_rate)} over a hundred, which is {_fmt(res['lifetime_value'])}."]

def alt_line(inp, res):
    purchase_value = inp.get("purchase_value")
    purchases_per_year = inp.get("purchases_per_year")
    lifespan_years = inp.get("lifespan_years")
    margin_rate = inp.get("margin_rate")
    annual_value = res["annual_value"]
    lifetime_revenue = res["lifetime_revenue"]
    lifetime_value = res["lifetime_value"]
    total_purchases = res["total_purchases"]
    return f"Multiply the purchase value by the total purchases: it gives {_fmt(purchase_value * res['total_purchases'])}, the lifetime revenue."

def alt_agrees(inp, res):
    purchase_value = inp.get("purchase_value")
    purchases_per_year = inp.get("purchases_per_year")
    lifespan_years = inp.get("lifespan_years")
    margin_rate = inp.get("margin_rate")
    annual_value = res["annual_value"]
    lifetime_revenue = res["lifetime_revenue"]
    lifetime_value = res["lifetime_value"]
    total_purchases = res["total_purchases"]
    return purchase_value * total_purchases == lifetime_revenue

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"annual value {_fmt(res['annual_value'])}", f"lifetime revenue {_fmt(res['lifetime_revenue'])}", f"customer lifetime value {_fmt(res['lifetime_value'])}", f"total purchases {_fmt(res['total_purchases'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        purchase_value = rng.randrange(0, 100000001) / 100.0
        purchases_per_year = rng.randrange(0, 366)
        lifespan_years = rng.randrange(0, 101)
        margin_rate = rng.randrange(0, 10001) / 100.0
        _r = calc_compute({"purchase_value": purchase_value, "purchases_per_year": purchases_per_year, "lifespan_years": lifespan_years, "margin_rate": margin_rate})
        if "error" in _r:
            continue
        if _r["lifetime_value"] > 1000:
            over += 1
    return f"100 seeded customer lifetime value calculators: {over} with more than a thousand and {100 - over} at or under it."

inputs = {'purchase_value': 100, 'purchases_per_year': 6, 'lifespan_years': 6, 'margin_rate': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

