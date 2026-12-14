"""Demo program for the Pulmonary Function Calculator Database (pulmonary-function-calculator-signature).
Run: python3 demo-pulmonary-function-calculator-signature.py
The calculator computes from the numbers given.
"""
# pulmonary-function-calculator-signature record 1: What A Pulmonary Function Calculator Is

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
    f1 = inp.get("fev1")
    fv = inp.get("fvc")
    age = inp.get("age")
    h = inp.get("height")
    for k, val, lo, hi in (("FEV1", f1, 0.1, 10), ("FVC", fv, 0.1, 12), ("height", h, 80, 320)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    if not _is_whole(age) or age < 18 or age > 120:
        return {"error": "The age must be a whole number from eighteen to one hundred and twenty."}
    if f1 > fv:
        return {"error": "The FEV1 must not be above the FVC."}
    ratio = _r5(f1 / fv * 100)
    pred1 = _r5(0.03 * h - 0.02 * age)
    predv = _r5(0.04 * h - 0.03 * age)
    pct = _r5(f1 / pred1 * 100)
    return {"fev1": f1, "fvc": fv, "age": age, "height": h,
            "ratio_pct": ratio, "pred_fev1": pred1, "pred_fvc": predv, "pct_predicted": pct}
def _inputs_phrase(inp):
    return f"first second {_fmt(inp.get('fev1'))}, full breath {_fmt(inp.get('fvc'))}, age {_fmt(inp.get('age'))}, and height {_fmt(inp.get('height'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The ratio is the first second over the full breath times one hundred, which is {_fmt(res['ratio_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The ratio is the first second over the full breath times one hundred, which is {_fmt(res['ratio_pct'])}." , f"The expected first second is nought point nought three times the height less nought point nought two times the age, which is {_fmt(res['pred_fev1'])}." , f"The share of the expected first second is the first second over the expected first second times one hundred, which is {_fmt(res['pct_predicted'])}." ]
def alt_line(inp, res):
    return f"Check the expected full breath the other way: nought point nought four times the height less nought point nought three times the age is {_fmt(res['pred_fvc'])}." 
def alt_agrees(inp, res):
    return abs(_r5(0.04 * res["height"] - 0.03 * res["age"]) - res["pred_fvc"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"ratio {_fmt(res['ratio_pct'])}", f"expected first second {_fmt(res['pred_fev1'])}", f"expected full breath {_fmt(res['pred_fvc'])}", f"share of expected {_fmt(res['pct_predicted'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f1 = rng.randrange(10, 1001) / 100
        fv = rng.randrange(10, 1201) / 100
        if f1 > fv:
            continue
        if f1 / fv * 100 > 70:
            over += 1
    return f'100 seeded breaths: {over} blow more than seventy percent in the first second and {100 - over} blow seventy or less.'

inputs = {'fev1': 1.8, 'fvc': 6, 'age': 40, 'height': 160}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

