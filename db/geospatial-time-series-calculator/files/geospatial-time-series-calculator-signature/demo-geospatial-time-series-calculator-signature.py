"""Demo program for the Geospatial Time Series Calculator Database (geospatial-time-series-calculator-signature).
Run: python3 demo-geospatial-time-series-calculator-signature.py
The calculator computes from the numbers given.
"""
# geospatial-time-series-calculator-signature record 1: What A Geospatial Time Series Calculator Is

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
    y1 = inp.get("year_one")
    y2 = inp.get("year_two")
    y3 = inp.get("year_three")
    for k, v in (("first reading", y1), ("second reading", y2), ("third reading", y3)):
        if not _is_num(v) or v < 0 or v > 1000000:
            return {"error": "The " + k + " must be a number from zero to one million."}
    slope = _r5((y3 - y1) / 2)
    mean = _r5((y1 + y2 + y3) / 3)
    intercept = _r5(mean - 2 * slope)
    forecast = _r5(intercept + 4 * slope)
    change = _r5((y3 - y1) / y1 * 100) if y1 > 0 else 0
    return {"year_one": y1, "year_two": y2, "year_three": y3,
            "slope": slope, "intercept": intercept, "forecast": forecast, "change_pct": change}
def _inputs_phrase(inp):
    return f"three readings {_fmt(inp.get('year_one'))}, {_fmt(inp.get('year_two'))}, and {_fmt(inp.get('year_three'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The slope is the third reading less the first reading over two, which is {_fmt(res['slope'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The slope is the third reading less the first reading over two, which is {_fmt(res['slope'])}." , f"The intercept is the mean of the three readings less twice the slope, which is {_fmt(res['intercept'])}." , f"The forecast is the intercept plus four times the slope, which is {_fmt(res['forecast'])}." ]
def alt_line(inp, res):
    return f"Check the change the other way: the third reading less the first reading over the first reading times one hundred is {_fmt(_r5((res['year_three'] - res['year_one']) / res['year_one'] * 100)) if res['year_one'] > 0 else 0}, which is the change." 
def alt_agrees(inp, res):
    return (res["year_one"] == 0 and res["change_pct"] == 0) or abs(res["change_pct"] - _r5((res["year_three"] - res["year_one"]) / res["year_one"] * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"slope {_fmt(res['slope'])}", f"intercept {_fmt(res['intercept'])}", f"forecast {_fmt(res['forecast'])}", f"change in percent {_fmt(res['change_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        y1 = rng.randrange(0, 1000001) / 100
        y3 = rng.randrange(0, 1000001) / 100
        if y3 > y1:
            over += 1
    return f'100 seeded series: {over} rise from first to third and {100 - over} fall or stay level.'

inputs = {'year_one': 10, 'year_two': 12, 'year_three': 15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

