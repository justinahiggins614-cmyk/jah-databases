"""Demo program for the Food Processing Calculator Database (food-processing-calculator-signature).
Run: python3 demo-food-processing-calculator-signature.py
The calculator computes from the numbers given.
"""
# food-processing-calculator-signature record 1: What A Food Processing Calculator Is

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
    raw = inp.get("raw_kg")
    yld = inp.get("yield_pct")
    cost = inp.get("cost_per_kg")
    price = inp.get("price_per_kg")
    if not _is_num(raw) or raw < 0 or raw > 10000:
        return {"error": "The raw material must be a number from zero to ten thousand."}
    if not _is_num(yld) or yld < 0 or yld > 100:
        return {"error": "The yield must be a number from zero to one hundred."}
    if not _is_num(cost) or cost < 0 or cost > 100:
        return {"error": "The cost must be a number from zero to one hundred."}
    if not _is_num(price) or price < 0 or price > 100:
        return {"error": "The price must be a number from zero to one hundred."}
    output = _r5(raw * yld / 100)
    total_cost = _r5(raw * cost)
    revenue = _r5(output * price)
    profit = _r5(revenue - total_cost)
    return {"raw_kg": raw, "yield_pct": yld, "cost_per_kg": cost,
            "price_per_kg": price, "output_kg": output, "total_cost": total_cost,
            "revenue": revenue, "profit": profit}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('raw_kg'))} kilograms raw at {_fmt(inp.get('yield_pct'))} yield, costing {_fmt(inp.get('cost_per_kg'))} and selling at {_fmt(inp.get('price_per_kg'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The output is the raw times the yield over one hundred, which is {_fmt(res['output_kg'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The output is {_fmt(inp.get('raw_kg'))} times {_fmt(inp.get('yield_pct'))} over one hundred, which is {_fmt(res['output_kg'])}." , f"The total cost is {_fmt(inp.get('raw_kg'))} times {_fmt(inp.get('cost_per_kg'))}, which is {_fmt(res['total_cost'])}." , f"The revenue is {_fmt(res['output_kg'])} times {_fmt(inp.get('price_per_kg'))}, which is {_fmt(res['revenue'])}." ]
def alt_line(inp, res):
    return f"Check the profit the other way: the revenue minus the total cost is {_fmt(_r5(res['revenue'] - res['total_cost']))}, which is the profit." 
def alt_agrees(inp, res):
    return abs(res["profit"] - (res["revenue"] - res["total_cost"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"output {_fmt(res['output_kg'])}", f"total cost {_fmt(res['total_cost'])}", f"revenue {_fmt(res['revenue'])}", f"profit {_fmt(res['profit'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        raw = rng.randrange(0, 10001) / 10
        y = rng.randrange(0, 1001) / 10
        p = rng.randrange(0, 1001) / 10
        if raw * y / 100 * p > 5000:
            over += 1
    return f'100 seeded batches: {over} with a revenue over five thousand and {100 - over} at or under it.'

inputs = {'raw_kg': 1000, 'yield_pct': 40, 'cost_per_kg': 1, 'price_per_kg': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

