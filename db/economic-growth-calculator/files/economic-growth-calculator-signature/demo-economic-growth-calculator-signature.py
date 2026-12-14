"""Demo program for the Economic Growth Calculator Database (economic-growth-calculator-signature).
Run: python3 demo-economic-growth-calculator-signature.py
The calculator computes from the numbers given.
"""
# economic-growth-calculator-signature record 1: What A Economic Growth Calculator Is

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
    start = inp.get("gdp_start")
    end = inp.get("gdp_end")
    years = inp.get("years")
    pop = inp.get("population")
    if not _is_num(start) or start < 0.01 or start > 1000000:
        return {"error": "The starting product must be a number from zero point zero one to one million."}
    if not _is_num(end) or end < 0 or end > 1000000:
        return {"error": "The ending product must be a number from zero to one million."}
    if not _is_whole(years) or years < 1 or years > 100:
        return {"error": "The years must be a whole number from one to one hundred."}
    if not _is_whole(pop) or pop < 1 or pop > 100000000:
        return {"error": "The population must be a whole number from one to one hundred million."}
    start = float(start)
    end = float(end)
    years = int(years)
    pop = int(pop)
    annual = _r5(((end / start) ** (1 / years) - 1) * 100)
    total = _r5((end - start) / start * 100)
    per_start = _r5(start / pop)
    per_end = _r5(end / pop)
    return {"gdp_start": start, "gdp_end": end, "years": years,
            "population": pop, "annual_growth": annual, "total_growth": total,
            "gdp_per_capita_start": per_start, "gdp_per_capita_end": per_end}

def _inputs_phrase(inp):
    return (f"product {_fmt(inp.get('gdp_start'))} to {_fmt(inp.get('gdp_end'))} over "
            f"{_fmt(inp.get('years'))} years and population {_fmt(inp.get('population'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The annual growth is the end over the start to the power of one over the years "
            f"minus one times one hundred, which is {_fmt(res['gdp_end'])} over "
            f"{_fmt(res['gdp_start'])} to the power of one over {_fmt(res['years'])} minus one "
            f"times one hundred, which is {_fmt(res['annual_growth'])} percent.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The annual growth is {_fmt(inp.get('gdp_end'))} over {_fmt(inp.get('gdp_start'))} to the power of one over {_fmt(inp.get('years'))} minus one times one hundred, which is {_fmt(res['annual_growth'])} percent.",
            f"The total growth is {_fmt(inp.get('gdp_end'))} minus {_fmt(inp.get('gdp_start'))} over {_fmt(inp.get('gdp_start'))} times one hundred, which is {_fmt(res['total_growth'])} percent.",
            f"The ending product per person is {_fmt(inp.get('gdp_end'))} over {_fmt(inp.get('population'))}, which is {_fmt(res['gdp_per_capita_end'])}."]

def alt_line(inp, res):
    return (f"Work it from the total growth: {_fmt(res['gdp_end'])} minus {_fmt(res['gdp_start'])} "
            f"over {_fmt(res['gdp_start'])} times one hundred is {_fmt(res['total_growth'])}, the total growth percent.")

def alt_agrees(inp, res):
    return _r5((res["gdp_end"] - res["gdp_start"]) / res["gdp_start"] * 100) == res["total_growth"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"annual growth {_fmt(res['annual_growth'])} percent",
            f"total growth {_fmt(res['total_growth'])} percent",
            f"starting product per person {_fmt(res['gdp_per_capita_start'])}",
            f"ending product per person {_fmt(res['gdp_per_capita_end'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        start = rng.randrange(1000, 2001)
        end = rng.randrange(1100, 2501)
        years = rng.randrange(1, 6)
        if _r5(((end / start) ** (1 / years) - 1) * 100) > 5:
            over += 1
    return f"100 seeded economies: {over} grow over five percent a year and {100 - over} grow five percent or less."

inputs = {'gdp_start': 1000, 'gdp_end': 1210, 'years': 2, 'population': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

