"""Demo program for the Material Degradation Calculator Database (material-degradation-calculator-signature).
Run: python3 demo-material-degradation-calculator-signature.py
The calculator computes from the numbers given.
"""
# material-degradation-calculator-signature record 1: What A Material Degradation Calculator Is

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
    initial = inp.get("initial")
    if not _is_whole(initial) or initial < 1 or initial > 10000:
        return {"error": "The initial value must be a whole number from one to ten thousand."}
    rate = inp.get("rate")
    if not _is_num(rate) or rate < 0.01 or rate > 0.5:
        return {"error": "The degradation rate must be a number from one hundredth to one half."}
    years = inp.get("years")
    if not _is_whole(years) or years < 1 or years > 100:
        return {"error": "The years must be a whole number from one to one hundred."}
    threshold = inp.get("threshold")
    if not _is_whole(threshold) or threshold < 1 or threshold > 10000:
        return {"error": "The threshold must be a whole number from one to ten thousand."}
    remaining = _r5(initial * (1 - rate) ** years)
    degraded = _r5(initial - remaining)
    pct = _r5(remaining / initial * 100)
    years_to_threshold = _r5(math.log(threshold / initial) / math.log(1 - rate))
    return {"initial": int(initial), "rate": rate, "years": int(years), "threshold": int(threshold), "remaining": remaining, "degraded": degraded, "pct": pct, "years_to_threshold": years_to_threshold}
def _inputs_phrase(inp):
    return f"a material degradation calculator with initial value {_fmt(inp.get('initial'))} units, degradation rate {_fmt(inp.get('rate'))} per year, years {_fmt(inp.get('years'))} years and threshold {_fmt(inp.get('threshold'))} units"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The remaining value is the initial value times one minus the rate, to the power of the years, which is {_fmt(res['remaining'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The remaining value is the initial value times one minus the rate, to the power of the years, which is {_fmt(res['remaining'])}.", f"The degraded amount is the initial value minus the remaining value, which is {_fmt(res['degraded'])}.", f"The remaining percent is the remaining value over the initial value times one hundred, which is {_fmt(res['pct'])}."]
def alt_line(inp, res):
    return f"Check the degraded amount the other way: the initial value minus the remaining value, which is {_fmt(_r5(res['initial'] - res['remaining']))}."
def alt_agrees(inp, res):
    return abs(res['degraded'] - (_r5(res['initial'] - res['remaining']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"remaining value {_fmt(res['remaining'])}", f"degraded amount {_fmt(res['degraded'])}", f"remaining percent {_fmt(res['pct'])}", f"years to threshold {_fmt(res['years_to_threshold'])}"]
def seeded_hundred():
    rng = random.Random(1388)
    over = 0
    for _ in range(100):
        initial = rng.randrange(1, 10001)
        rate = rng.randrange(1, 51) / 100
        years = rng.randrange(1, 101)
        threshold = rng.randrange(1, 10001)
        s = calc_compute({'initial': initial, 'rate': rate, 'years': years, 'threshold': threshold})
        if s['remaining'] > 300:
            over += 1
    return f'100 seeded material degradation calculators: {over} with remaining value over three hundred and {100 - over} at or under it.'

inputs = {'initial': 1000, 'rate': 0.05, 'years': 10, 'threshold': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

