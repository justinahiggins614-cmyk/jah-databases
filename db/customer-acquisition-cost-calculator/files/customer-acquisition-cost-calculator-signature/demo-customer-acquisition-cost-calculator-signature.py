"""Demo program for the Customer Acquisition Cost Calculator Database (customer-acquisition-cost-calculator-signature).
Run: python3 demo-customer-acquisition-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# customer-acquisition-cost-calculator-signature record 1: What A Customer Acquisition Cost Calculator Is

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
    _v = inp.get("marketing_spend")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The marketing spend must be a number from zero to one million."}
    marketing_spend = _v
    _v = inp.get("sales_spend")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The sales spend must be a number from zero to one million."}
    sales_spend = _v
    _v = inp.get("new_customers")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The new customers must be a whole number from zero to one million."}
    new_customers = int(_v)
    if new_customers == 0 and (marketing_spend + sales_spend) > 0:
        return {"error": "The new customers cannot be zero when money was spent."}
    total_spend = marketing_spend + sales_spend
    acquisition_cost = _r5(_div0(total_spend, new_customers))
    marketing_share = _r5(_div0(marketing_spend, total_spend) * 100)
    sales_share = _r5(_div0(sales_spend, total_spend) * 100)
    return {"marketing_spend": marketing_spend, "sales_spend": sales_spend, "new_customers": new_customers, "total_spend": total_spend, "acquisition_cost": acquisition_cost, "marketing_share": marketing_share, "sales_share": sales_share}

def _inputs_phrase(inp):
    return f"marketing spend {_fmt(inp.get("marketing_spend"))}, sales spend {_fmt(inp.get("sales_spend"))}, new customers {_fmt(inp.get("new_customers"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    marketing_spend = inp.get("marketing_spend")
    sales_spend = inp.get("sales_spend")
    new_customers = inp.get("new_customers")
    return f"The customer acquisition cost is the total spend over the new customers, which is {_fmt(res['acquisition_cost'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    marketing_spend = inp.get("marketing_spend")
    sales_spend = inp.get("sales_spend")
    new_customers = inp.get("new_customers")
    return [f"The total spend is {_fmt(marketing_spend)} plus {_fmt(sales_spend)}, which is {_fmt(res['total_spend'])}.", f"The customer acquisition cost is {_fmt(res['total_spend'])} over {_fmt(new_customers)}, which is {_fmt(res['acquisition_cost'])}.", f"The marketing share is {_fmt(marketing_spend)} over {_fmt(res['total_spend'])} times a hundred, which is {_fmt(res['marketing_share'])}."]

def alt_line(inp, res):
    marketing_spend = inp.get("marketing_spend")
    sales_spend = inp.get("sales_spend")
    new_customers = inp.get("new_customers")
    total_spend = res["total_spend"]
    acquisition_cost = res["acquisition_cost"]
    marketing_share = res["marketing_share"]
    sales_share = res["sales_share"]
    return f"Multiply the acquisition cost by the new customers: it gives {_fmt(res['acquisition_cost'] * new_customers)}, the total spend, to the nearest cent."

def alt_agrees(inp, res):
    marketing_spend = inp.get("marketing_spend")
    sales_spend = inp.get("sales_spend")
    new_customers = inp.get("new_customers")
    total_spend = res["total_spend"]
    acquisition_cost = res["acquisition_cost"]
    marketing_share = res["marketing_share"]
    sales_share = res["sales_share"]
    return new_customers == 0 or abs(acquisition_cost * new_customers - total_spend) < 1

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total spend {_fmt(res['total_spend'])}", f"customer acquisition cost {_fmt(res['acquisition_cost'])}", f"marketing share {_fmt(res['marketing_share'])}", f"sales share {_fmt(res['sales_share'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        marketing_spend = rng.randrange(0, 100000001) / 100.0
        sales_spend = rng.randrange(0, 100000001) / 100.0
        new_customers = rng.randrange(0, 1000001)
        if new_customers == 0: new_customers = 10
        _r = calc_compute({"marketing_spend": marketing_spend, "sales_spend": sales_spend, "new_customers": new_customers})
        if "error" in _r:
            continue
        if _r["acquisition_cost"] > 100:
            over += 1
    return f"100 seeded customer acquisition cost calculators: {over} with more than one hundred and {100 - over} at or under it."

inputs = {'marketing_spend': 8000, 'sales_spend': 2000, 'new_customers': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

