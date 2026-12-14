"""Demo program for the Real Estate Appraisal Calculator Database (real-estate-appraisal-calculator-signature).
Run: python3 demo-real-estate-appraisal-calculator-signature.py
The calculator computes from the numbers given.
"""
# real-estate-appraisal-calculator-signature record 1: What A Real Estate Appraisal Calculator Is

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
    area = inp.get("area_sqft")
    price = inp.get("price_per_sqft")
    adj = inp.get("adjustments")
    noi = inp.get("noi")
    cap = inp.get("cap_rate_pct")
    if not _is_num(area) or area < 100 or area > 100000:
        return {"error": "The area must be a number from one hundred to one hundred thousand."}
    if not _is_num(price) or price < 1 or price > 10000:
        return {"error": "The price per square foot must be a number from one to ten thousand."}
    if not _is_num(adj) or adj < 0 or adj > 1000000:
        return {"error": "The adjustments must be a number from zero to one million."}
    if not _is_num(noi) or noi < 0 or noi > 10000000:
        return {"error": "The net operating income must be a number from zero to ten million."}
    if not _is_num(cap) or cap < 0.1 or cap > 20:
        return {"error": "The cap rate must be a number from one tenth to twenty."}
    sales = _r5(area * price + adj)
    income = _r5(noi / (cap / 100))
    avg = _r5((sales + income) / 2)
    check = _r5(sales / area)
    return {"area_sqft": area, "price_per_sqft": price, "adjustments": adj,
            "noi": noi, "cap_rate_pct": cap, "sales_value": sales,
            "income_value": income, "average_value": avg, "check_per_sqft": check}
def _inputs_phrase(inp):
    return f"a property of {_fmt(inp.get('area_sqft'))} square feet at {_fmt(inp.get('price_per_sqft'))} per square foot, earning {_fmt(inp.get('noi'))} a year" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sales value is {_fmt(inp.get('area_sqft'))} times {_fmt(inp.get('price_per_sqft'))} plus {_fmt(inp.get('adjustments'))}, which is {_fmt(res['sales_value'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The sales value is {_fmt(inp.get('area_sqft'))} times {_fmt(inp.get('price_per_sqft'))} plus {_fmt(inp.get('adjustments'))}, which is {_fmt(res['sales_value'])}." , f"The income value is {_fmt(inp.get('noi'))} over {_fmt(inp.get('cap_rate_pct'))} percent, which is {_fmt(res['income_value'])}." , f"The average value is {_fmt(res['sales_value'])} plus {_fmt(res['income_value'])} over two, which is {_fmt(res['average_value'])}." ]
def alt_line(inp, res):
    return f"Check the sales value the other way: the sales value minus the adjustments is {_fmt(_r5(res['sales_value'] - res['adjustments']))}, which is the area times the price." 
def alt_agrees(inp, res):
    return abs((res["sales_value"] - res["adjustments"]) - res["area_sqft"] * res["price_per_sqft"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"sales value {_fmt(res['sales_value'])}", f"income value {_fmt(res['income_value'])}", f"average value {_fmt(res['average_value'])}", f"check per square foot {_fmt(res['check_per_sqft'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(100, 100001)
        if a > 2000:
            over += 1
    return f'100 seeded properties: {over} over two thousand square feet and {100 - over} at or under it.'

inputs = {'area_sqft': 2000, 'price_per_sqft': 150, 'adjustments': 10000, 'noi': 30000, 'cap_rate_pct': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

