"""Demo program for the Digital Twin Calculator Database (digital-twin-calculator-signature).
Run: python3 demo-digital-twin-calculator-signature.py
The calculator computes from the numbers given.
"""
# digital-twin-calculator-signature record 1: What A Digital Twin Calculator Is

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
    model_value = inp.get("model_value")
    if not _is_num(model_value) or model_value < 0.01 or model_value > 100000:
        return {"error": "The model value must be a number from one hundredth to one hundred thousand."}
    actual_value = inp.get("actual_value")
    if not _is_num(actual_value) or actual_value < 0.01 or actual_value > 100000:
        return {"error": "The actual value must be a number from one hundredth to one hundred thousand."}
    tolerance_pct = inp.get("tolerance_pct")
    if not _is_num(tolerance_pct) or tolerance_pct < 0.1 or tolerance_pct > 50:
        return {"error": "The tolerance in percent must be a number from one tenth to fifty."}
    absolute_error = _r5(abs(actual_value - model_value))
    relative_error_pct = _r5(absolute_error / model_value * 100)
    accuracy_pct = _r5(100 - relative_error_pct)
    tolerance_margin = _r5(tolerance_pct - relative_error_pct)
    return {"model_value": model_value, "actual_value": actual_value, "tolerance_pct": tolerance_pct, "absolute_error": absolute_error, "relative_error_pct": relative_error_pct, "accuracy_pct": accuracy_pct, "tolerance_margin": tolerance_margin}
def _inputs_phrase(inp):
    return f"a twin with a model value of {_fmt(inp.get('model_value'))} and an actual value of {_fmt(inp.get('actual_value'))} with a tolerance of {_fmt(inp.get('tolerance_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The absolute error is the gap between the actual value and the model value, which is {_fmt(res['absolute_error'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The absolute error is the gap between {_fmt(inp.get('actual_value'))} and {_fmt(inp.get('model_value'))}, which is {_fmt(res['absolute_error'])}." , f"The relative error is {_fmt(res['absolute_error'])} over {_fmt(inp.get('model_value'))} times one hundred, which is {_fmt(res['relative_error_pct'])}." , f"The accuracy is one hundred minus {_fmt(res['relative_error_pct'])}, which is {_fmt(res['accuracy_pct'])}." ]
def alt_line(inp, res):
    return f"Check the absolute error the other way: the model minus the actual, taken as a positive size, is {_fmt(_r5(abs(res['model_value'] - res['actual_value'])))}, which is the absolute error." 
def alt_agrees(inp, res):
    return abs(res["absolute_error"] - _r5(abs(res["model_value"] - res["actual_value"]))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"absolute error {_fmt(res['absolute_error'])}", f"relative error {_fmt(res['relative_error_pct'])}", f"accuracy {_fmt(res['accuracy_pct'])}", f"tolerance margin {_fmt(res['tolerance_margin'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'model_value': 100, 'actual_value': 98, 'tolerance_pct': 5}
        inp2['model_value'] = rng.randrange(1, 10000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['absolute_error'] > 2.0:
            over += 1
    return f'100 seeded digital twin calculators: {over} above the textbook absolute error and {100 - over} at or under it.'

inputs = {'model_value': 100, 'actual_value': 98, 'tolerance_pct': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

