"""Demo program for the Intellectual Property Valuation Calculator Database (intellectual-property-valuation-calculator-signature).
Run: python3 demo-intellectual-property-valuation-calculator-signature.py
The calculator computes from the numbers given.
"""
# intellectual-property-valuation-calculator-signature record 1: What A Intellectual Property Valuation Calculator Is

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
    _v = inp.get("annual_revenue")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The annual revenue must be a number from zero to one million."}
    annual_revenue = _v
    _v = inp.get("royalty_rate")
    if not _is_num(_v) or _v < 0 or _v > 100:
        return {"error": "The royalty rate must be a number from zero to one hundred."}
    royalty_rate = _v
    _v = inp.get("remaining_years")
    if not _is_whole(_v) or _v < 1 or _v > 50:
        return {"error": "The remaining years must be a whole number from one to fifty."}
    remaining_years = int(_v)
    _v = inp.get("discount_rate")
    if not _is_num(_v) or _v < 0 or _v > 100:
        return {"error": "The discount rate must be a number from zero to one hundred."}
    discount_rate = _v
    ann = annual_revenue * royalty_rate / 100
    factor = float(remaining_years) if discount_rate == 0 else (1 - math.pow(1 + discount_rate / 100, -remaining_years)) / (discount_rate / 100)
    annual_royalty = _r5(annual_revenue * royalty_rate / 100)
    discount_factor = _r5(factor)
    present_value = _r5(ann * factor)
    total_undiscounted = _r5(ann * remaining_years)
    return {"annual_revenue": annual_revenue, "royalty_rate": royalty_rate, "remaining_years": remaining_years, "discount_rate": discount_rate, "annual_royalty": annual_royalty, "discount_factor": discount_factor, "present_value": present_value, "total_undiscounted": total_undiscounted}

def _inputs_phrase(inp):
    return f"annual revenue {_fmt(inp.get("annual_revenue"))}, royalty rate {_fmt(inp.get("royalty_rate"))}, remaining years {_fmt(inp.get("remaining_years"))}, discount rate {_fmt(inp.get("discount_rate"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    annual_revenue = inp.get("annual_revenue")
    royalty_rate = inp.get("royalty_rate")
    remaining_years = inp.get("remaining_years")
    discount_rate = inp.get("discount_rate")
    return f"The present value is the annual royalty times the discount factor, which is {_fmt(res['present_value'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    annual_revenue = inp.get("annual_revenue")
    royalty_rate = inp.get("royalty_rate")
    remaining_years = inp.get("remaining_years")
    discount_rate = inp.get("discount_rate")
    return [f"The annual royalty is {_fmt(annual_revenue)} times {_fmt(royalty_rate)} over a hundred, which is {_fmt(res['annual_royalty'])}.", f"The discount factor is one minus one plus the rate to the minus years, over the rate, which is {_fmt(res['discount_factor'])}.", f"The present value is {_fmt(res['annual_royalty'])} times {_fmt(res['discount_factor'])}, which is {_fmt(res['present_value'])}."]

def alt_line(inp, res):
    annual_revenue = inp.get("annual_revenue")
    royalty_rate = inp.get("royalty_rate")
    remaining_years = inp.get("remaining_years")
    discount_rate = inp.get("discount_rate")
    annual_royalty = res["annual_royalty"]
    discount_factor = res["discount_factor"]
    present_value = res["present_value"]
    total_undiscounted = res["total_undiscounted"]
    return f"Multiply the annual royalty by the remaining years: it gives {_fmt(res['annual_royalty'] * remaining_years)}, the total undiscounted."

def alt_agrees(inp, res):
    annual_revenue = inp.get("annual_revenue")
    royalty_rate = inp.get("royalty_rate")
    remaining_years = inp.get("remaining_years")
    discount_rate = inp.get("discount_rate")
    annual_royalty = res["annual_royalty"]
    discount_factor = res["discount_factor"]
    present_value = res["present_value"]
    total_undiscounted = res["total_undiscounted"]
    return abs(annual_royalty * remaining_years - total_undiscounted) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"annual royalty {_fmt(res['annual_royalty'])}", f"discount factor {_fmt(res['discount_factor'])}", f"present value {_fmt(res['present_value'])}", f"total undiscounted {_fmt(res['total_undiscounted'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        annual_revenue = rng.randrange(0, 100000001) / 100.0
        royalty_rate = rng.randrange(0, 10001) / 100.0
        remaining_years = rng.randrange(1, 51)
        discount_rate = rng.randrange(0, 10001) / 100.0
        _r = calc_compute({"annual_revenue": annual_revenue, "royalty_rate": royalty_rate, "remaining_years": remaining_years, "discount_rate": discount_rate})
        if "error" in _r:
            continue
        if _r["present_value"] > 10000:
            over += 1
    return f"100 seeded intellectual property valuation calculators: {over} with more than ten thousand and {100 - over} at or under it."

inputs = {'annual_revenue': 100000, 'royalty_rate': 5, 'remaining_years': 10, 'discount_rate': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

