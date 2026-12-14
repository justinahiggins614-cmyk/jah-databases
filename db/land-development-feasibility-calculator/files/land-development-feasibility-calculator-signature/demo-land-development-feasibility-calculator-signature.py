"""Demo program for the Land Development Feasibility Calculator Database (land-development-feasibility-calculator-signature).
Run: python3 demo-land-development-feasibility-calculator-signature.py
The calculator computes from the numbers given.
"""
# land-development-feasibility-calculator-signature record 1: What A Land Development Feasibility Calculator Is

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
    lots = inp.get("lots")
    price = inp.get("price_per_lot")
    land = inp.get("land_cost")
    build = inp.get("build_cost_per_lot")
    if not _is_whole(lots) or lots < 1 or lots > 10000:
        return {"error": "The lots must be a whole number from one to ten thousand."}
    if not _is_num(price) or price < 1000 or price > 1000000:
        return {"error": "The price per lot must be a number from one thousand to one million."}
    if not _is_num(land) or land < 0 or land > 100000000:
        return {"error": "The land cost must be a number from zero to one hundred million."}
    if not _is_num(build) or build < 0 or build > 1000000:
        return {"error": "The build cost per lot must be a number from zero to one million."}
    if build >= price:
        return {"error": "The build cost per lot must be less than the price per lot."}
    revenue = _r5(lots * price)
    total_cost = _r5(land + lots * build)
    profit = _r5(revenue - total_cost)
    margin = _r5(profit / revenue * 100)
    breakeven = _r5(land / (price - build))
    return {"lots": int(lots), "price_per_lot": price, "land_cost": land,
            "build_cost_per_lot": build, "revenue": revenue,
            "total_cost": total_cost, "profit": profit,
            "margin_pct": margin, "breakeven_lots": breakeven}
def _inputs_phrase(inp):
    return f"a development of {_fmt(inp.get('lots'))} lots at {_fmt(inp.get('price_per_lot'))} each, on land costing {_fmt(inp.get('land_cost'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The revenue is {_fmt(inp.get('lots'))} times {_fmt(inp.get('price_per_lot'))}, which is {_fmt(res['revenue'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The revenue is {_fmt(inp.get('lots'))} times {_fmt(inp.get('price_per_lot'))}, which is {_fmt(res['revenue'])}." , f"The total cost is {_fmt(inp.get('land_cost'))} plus {_fmt(inp.get('lots'))} times {_fmt(inp.get('build_cost_per_lot'))}, which is {_fmt(res['total_cost'])}." , f"The profit is {_fmt(res['revenue'])} minus {_fmt(res['total_cost'])}, which is {_fmt(res['profit'])}." ]
def alt_line(inp, res):
    return f"Check the profit the other way: the profit plus the total cost is {_fmt(_r5(res['profit'] + res['total_cost']))}, which is the revenue." 
def alt_agrees(inp, res):
    return abs((res["profit"] + res["total_cost"]) - res["revenue"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"revenue {_fmt(res['revenue'])}", f"total cost {_fmt(res['total_cost'])}", f"profit {_fmt(res['profit'])}", f"margin {_fmt(res['margin_pct'])}", f"breakeven lots {_fmt(res['breakeven_lots'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        lots = rng.randrange(1, 10001)
        if lots > 10:
            over += 1
    return f'100 seeded developments: {over} with more than ten lots and {100 - over} at or under it.'

inputs = {'lots': 10, 'price_per_lot': 50000, 'land_cost': 100000, 'build_cost_per_lot': 30000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

