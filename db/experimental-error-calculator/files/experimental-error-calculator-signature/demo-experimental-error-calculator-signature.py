"""Demo program for the Experimental Error Calculator Database (experimental-error-calculator-signature).
Run: python3 demo-experimental-error-calculator-signature.py
The calculator computes from the numbers given.
"""
# experimental-error-calculator-signature record 1: What An Experimental Error Calculator Is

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
    measured = inp.get("measured")
    true_value = inp.get("true_value")
    trials = inp.get("trials")
    if not _is_num(measured) or measured < -1000000 or measured > 1000000:
        return {"error": "The measured value must be a number from -1000000 to 1000000."}
    if not _is_num(true_value) or true_value < -1000000 or true_value > 1000000:
        return {"error": "The true value must be a number from -1000000 to 1000000."}
    if not _is_whole(trials) or trials < 1 or trials > 1000000:
        return {"error": "The trials must be a whole number from 1 to 1000000."}
    if true_value == 0:
        return {"error": "The true value must not be zero."}
    abs_u = abs(measured - true_value)
    absolute_error = _r5(abs_u)
    percent_error = _r5(abs_u / abs(true_value) * 100)
    total_error = _r5(abs_u * trials)
    accuracy = _r5(100 - abs_u / abs(true_value) * 100)
    return {"measured": measured, "true_value": true_value, "trials": trials, "absolute_error": absolute_error, "percent_error": percent_error, "total_error": total_error, "accuracy": accuracy}
def _inputs_phrase(inp):
    return f"a experimental error calculator with measured value {_fmt(inp.get('measured'))}, true value {_fmt(inp.get('true_value'))} and trials {_fmt(inp.get('trials'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The absolute error is {_fmt(res['absolute_error'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The absolute error is {_fmt(res['absolute_error'])}.", f"The percent error is {_fmt(res['percent_error'])}.", f"The total error is {_fmt(res['total_error'])}."]
def alt_line(inp, res):
    return f"Check the percent error the other way: the percent error over one hundred times the true value is {_fmt(_r5(res['percent_error'] / 100 * abs(res['true_value'])))}, which is the absolute error."
def alt_agrees(inp, res):
    return abs(res["percent_error"] / 100 * abs(res["true_value"]) - res["absolute_error"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"absolute error {_fmt(res['absolute_error'])}", f"percent error {_fmt(res['percent_error'])}", f"total error {_fmt(res['total_error'])}", f"accuracy {_fmt(res['accuracy'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['measured'] = rng.randrange(-100000000, 100000000 + 1) / 100
        inp['true_value'] = rng.randrange(-100000000, 100000000 + 1) / 100
        inp['trials'] = rng.randrange(1, 1000000 + 1)
        res = calc_compute(inp)
        if "error" not in res and res['absolute_error'] > 0.5:
            over += 1
    return f'100 seeded experimental error calculators: {over} with absolute error over 0.5 and {100 - over} at or under it.'

inputs = {'measured': 9.5, 'true_value': 10, 'trials': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

