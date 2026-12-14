"""Demo program for the Business Growth Calculator Database (business-growth-calculator-signature).
Run: python3 demo-business-growth-calculator-signature.py
The calculator computes from the numbers given.
"""
# business-growth-calculator-signature record 1: What A Business Growth Calculator Is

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
    _v = inp.get("revenue_start")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The revenue at start must be a number from zero to one million."}
    revenue_start = _v
    _v = inp.get("revenue_end")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The revenue at end must be a number from zero to one million."}
    revenue_end = _v
    _v = inp.get("years")
    if not _is_whole(_v) or _v < 0 or _v > 100:
        return {"error": "The years must be a whole number from zero to one hundred."}
    years = int(_v)
    if revenue_start == 0 and revenue_end != revenue_start:
        return {"error": "The revenue at start cannot be zero when the revenue changed."}
    cagr = 0.0 if years <= 0 or revenue_start <= 0 else _r5((math.pow(revenue_end / revenue_start, 1 / years) - 1) * 100)
    growth_amount = revenue_end - revenue_start
    growth_rate = _r5(_div0(growth_amount, revenue_start) * 100)
    final_multiple = _r5(_div0(revenue_end, revenue_start))
    annual_growth = cagr
    return {"revenue_start": revenue_start, "revenue_end": revenue_end, "years": years, "growth_amount": growth_amount, "growth_rate": growth_rate, "final_multiple": final_multiple, "annual_growth": annual_growth}

def _inputs_phrase(inp):
    return f"revenue at start {_fmt(inp.get("revenue_start"))}, revenue at end {_fmt(inp.get("revenue_end"))}, years {_fmt(inp.get("years"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    revenue_start = inp.get("revenue_start")
    revenue_end = inp.get("revenue_end")
    years = inp.get("years")
    return f"The growth rate is the growth amount over the revenue at start, times a hundred, which is {_fmt(res['growth_rate'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    revenue_start = inp.get("revenue_start")
    revenue_end = inp.get("revenue_end")
    years = inp.get("years")
    return [f"The growth amount is {_fmt(revenue_end)} minus {_fmt(revenue_start)}, which is {_fmt(res['growth_amount'])}.", f"The growth rate is {_fmt(res['growth_amount'])} over {_fmt(revenue_start)} times a hundred, which is {_fmt(res['growth_rate'])}.", f"The final multiple is {_fmt(revenue_end)} over {_fmt(revenue_start)}, which is {_fmt(res['final_multiple'])}."]

def alt_line(inp, res):
    revenue_start = inp.get("revenue_start")
    revenue_end = inp.get("revenue_end")
    years = inp.get("years")
    growth_amount = res["growth_amount"]
    growth_rate = res["growth_rate"]
    final_multiple = res["final_multiple"]
    annual_growth = res["annual_growth"]
    return f"Add the growth amount to the revenue at start: it gives {_fmt(res['growth_amount'] + revenue_start)}, the revenue at end."

def alt_agrees(inp, res):
    revenue_start = inp.get("revenue_start")
    revenue_end = inp.get("revenue_end")
    years = inp.get("years")
    growth_amount = res["growth_amount"]
    growth_rate = res["growth_rate"]
    final_multiple = res["final_multiple"]
    annual_growth = res["annual_growth"]
    return growth_amount + revenue_start == revenue_end

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"growth amount {_fmt(res['growth_amount'])}", f"growth rate {_fmt(res['growth_rate'])}", f"final multiple {_fmt(res['final_multiple'])}", f"annual growth rate {_fmt(res['annual_growth'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        revenue_start = rng.randrange(0, 100000001) / 100.0
        revenue_end = rng.randrange(0, 100000001) / 100.0
        years = rng.randrange(0, 101)
        if revenue_start == 0: revenue_start = 100
        _r = calc_compute({"revenue_start": revenue_start, "revenue_end": revenue_end, "years": years})
        if "error" in _r:
            continue
        if _r["growth_rate"] > 50:
            over += 1
    return f"100 seeded business growth calculators: {over} with more than fifty and {100 - over} at or under it."

inputs = {'revenue_start': 1000, 'revenue_end': 2000, 'years': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

