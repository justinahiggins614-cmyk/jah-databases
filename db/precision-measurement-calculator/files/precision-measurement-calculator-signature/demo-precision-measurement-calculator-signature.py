"""Demo program for the Precision Measurement Calculator Database (precision-measurement-calculator-signature).
Run: python3 demo-precision-measurement-calculator-signature.py
The calculator computes from the numbers given.
"""
# precision-measurement-calculator-signature record 1: What A Precision Measurement Calculator Is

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
    meas = inp.get("measured")
    true = inp.get("true_value")
    res = inp.get("resolution")
    if not _is_num(meas) or meas < 0 or meas > 10000:
        return {"error": "The measured value must be a number from zero to ten thousand."}
    if not _is_num(true) or true <= 0 or true > 10000:
        return {"error": "The true value must be a number greater than zero and no more than ten thousand."}
    if not _is_num(res) or res <= 0 or res > 100:
        return {"error": "The resolution must be a number greater than zero and no more than one hundred."}
    abserr = _r5(abs(meas - true))
    rel = _r5(abserr / true * 100)
    acc = _r5(100 - rel)
    ratio = _r5(abserr / res)
    return {"measured": meas, "true_value": true, "resolution": res,
            "absolute_error": abserr, "relative_error_pct": rel,
            "accuracy_pct": acc, "resolution_ratio": ratio}
def _inputs_phrase(inp):
    return f"a measurement of {_fmt(inp.get('measured'))} against a true value of {_fmt(inp.get('true_value'))} with a resolution of {_fmt(inp.get('resolution'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The absolute error is the difference of {_fmt(inp.get('measured'))} and {_fmt(inp.get('true_value'))}, which is {_fmt(res['absolute_error'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The absolute error is the difference of {_fmt(inp.get('measured'))} and {_fmt(inp.get('true_value'))}, which is {_fmt(res['absolute_error'])}." , f"The relative error is {_fmt(res['absolute_error'])} over {_fmt(inp.get('true_value'))} times one hundred, which is {_fmt(res['relative_error_pct'])}." , f"The accuracy is one hundred minus {_fmt(res['relative_error_pct'])}, which is {_fmt(res['accuracy_pct'])}." ]
def alt_line(inp, res):
    return f"Check the accuracy the other way: one hundred minus the relative error is {_fmt(_r5(100 - res['relative_error_pct']))}, which is the accuracy." 
def alt_agrees(inp, res):
    return abs(res["accuracy_pct"] - (100 - res["relative_error_pct"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"absolute error {_fmt(res['absolute_error'])}", f"relative error {_fmt(res['relative_error_pct'])}", f"accuracy {_fmt(res['accuracy_pct'])}", f"resolution ratio {_fmt(res['resolution_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(0, 1000001) / 100
        t = rng.randrange(1, 1000001) / 100
        if abs(m - t) / t * 100 > 5:
            over += 1
    return f'100 seeded measurements: {over} with a relative error over five and {100 - over} at or under it.'

inputs = {'measured': 10.2, 'true_value': 10, 'resolution': 0.01}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

