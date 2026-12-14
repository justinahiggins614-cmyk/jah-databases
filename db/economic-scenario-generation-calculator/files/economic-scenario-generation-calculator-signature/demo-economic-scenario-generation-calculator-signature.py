"""Demo program for the Economic Scenario Generation Calculator Database (economic-scenario-generation-calculator-signature).
Run: python3 demo-economic-scenario-generation-calculator-signature.py
The calculator computes from the numbers given.
"""
# economic-scenario-generation-calculator-signature record 1: What An Economic Scenario Generation Calculator Is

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
    g = inp.get("growth_pct")
    i = inp.get("inflation_pct")
    r = inp.get("rate_pct")
    n = inp.get("years")
    for k, val, lo, hi in (("growth percent", g, -10, 20), ("inflation percent", i, -5, 20), ("interest rate percent", r, 0, 20)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    if not _is_whole(n) or n < 1 or n > 50:
        return {"error": "The years must be a whole number from one to fifty."}
    gdp = _r5(100 * math.pow(1 + g / 100, n))
    price = _r5(100 * math.pow(1 + i / 100, n))
    real = _r5(r - i)
    nominal = _r5((1 + g / 100) * (1 + i / 100) * 100 - 100)
    return {"growth_pct": g, "inflation_pct": i, "rate_pct": r, "years": n,
            "gdp_index": gdp, "price_index": price, "real_rate": real, "nominal_pct": nominal}
def _inputs_phrase(inp):
    return f"growth {_fmt(inp.get('growth_pct'))} percent, inflation {_fmt(inp.get('inflation_pct'))} percent, rate {_fmt(inp.get('rate_pct'))} percent, over {_fmt(inp.get('years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The output index is one hundred times one plus the growth share raised to the years, which is {_fmt(res['gdp_index'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The output index is one hundred times one plus the growth share raised to the years, which is {_fmt(res['gdp_index'])}." , f"The price index is one hundred times one plus the inflation share raised to the years, which is {_fmt(res['price_index'])}." , f"The real rate is the interest rate less the inflation, which is {_fmt(res['real_rate'])}." ]
def alt_line(inp, res):
    return f"Check the nominal growth the other way: one plus the growth share times one plus the inflation share less one, in percent, is {_fmt(res['nominal_pct'])}." 
def alt_agrees(inp, res):
    return abs(_r5((1 + res["growth_pct"] / 100) * (1 + res["inflation_pct"] / 100) * 100 - 100) - res["nominal_pct"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"output index {_fmt(res['gdp_index'])}", f"price index {_fmt(res['price_index'])}", f"real rate {_fmt(res['real_rate'])}", f"nominal growth {_fmt(res['nominal_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        g = rng.randrange(-1000, 2001) / 100
        i = rng.randrange(-500, 2001) / 100
        n = rng.randrange(1, 51)
        gdp = 100 * (1 + g / 100) ** n
        if gdp > 100:
            over += 1
    return f'100 seeded scenarios: {over} grow the output above its start and {100 - over} shrink it or hold it flat.'

inputs = {'growth_pct': 3, 'inflation_pct': 2, 'rate_pct': 5, 'years': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

