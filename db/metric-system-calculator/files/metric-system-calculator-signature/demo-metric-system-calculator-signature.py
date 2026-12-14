"""Demo program for the Metric System Calculator Database (metric-system-calculator-signature).
Run: python3 demo-metric-system-calculator-signature.py
The calculator computes from the numbers given.
"""
# metric-system-calculator-signature record 1: What A Metric System Calculator Is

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
    meters = inp.get("meters")
    if not _is_num(meters) or meters < 0 or meters > 1000000:
        return {"error": "The meters must be a number from 0 to 1000000."}
    centimeters = _r5(meters * 100)
    millimeters = _r5(meters * 1000)
    kilometers = _r5(meters / 1000)
    return {"meters": meters, "centimeters": centimeters, "millimeters": millimeters, "kilometers": kilometers}
def _inputs_phrase(inp):
    return f"a metric system calculator with meters {_fmt(inp.get('meters'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The centimeters is {_fmt(res['centimeters'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The centimeters is {_fmt(res['centimeters'])}.", f"The millimeters is {_fmt(res['millimeters'])}.", f"The kilometers is {_fmt(res['kilometers'])}."]
def alt_line(inp, res):
    return f"Check the centimeters the other way: the centimeters over one hundred is {_fmt(_r5(res['centimeters'] / 100))}, which is the meters."
def alt_agrees(inp, res):
    return abs(res["centimeters"] / 100 - res["meters"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"centimeters {_fmt(res['centimeters'])}", f"millimeters {_fmt(res['millimeters'])}", f"kilometers {_fmt(res['kilometers'])}", f"meters {_fmt(res['meters'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['meters'] = rng.randrange(0, 100000000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['centimeters'] > 250:
            over += 1
    return f'100 seeded metric system calculators: {over} with centimeters over 250 and {100 - over} at or under it.'

inputs = {'meters': 2.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

