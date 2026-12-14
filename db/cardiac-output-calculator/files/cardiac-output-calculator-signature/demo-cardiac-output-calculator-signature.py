"""Demo program for the Cardiac Output Calculator Database (cardiac-output-calculator-signature).
Run: python3 demo-cardiac-output-calculator-signature.py
The calculator computes from the numbers given.
"""
# cardiac-output-calculator-signature record 1: What A Cardiac Output Calculator Is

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
    sv = inp.get("stroke_volume")
    hr = inp.get("heart_rate")
    w = inp.get("weight")
    h = inp.get("height")
    for k, val, lo, hi in (("stroke volume", sv, 10, 200), ("heart rate", hr, 20, 250), ("body weight", w, 20, 300), ("body height", h, 50, 400)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    co = _r5(sv * hr / 1000)
    bsa = _r5(0.007184 * math.pow(w, 0.425) * math.pow(h, 0.725))
    ci = _r5(co / bsa)
    svi = _r5(sv / bsa)
    return {"stroke_volume": sv, "heart_rate": hr, "weight": w, "height": h,
            "cardiac_output": co, "bsa": bsa, "cardiac_index": ci, "stroke_index": svi}
def _inputs_phrase(inp):
    return f"beat size {_fmt(inp.get('stroke_volume'))}, heart rate {_fmt(inp.get('heart_rate'))}, weight {_fmt(inp.get('weight'))}, and height {_fmt(inp.get('height'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cardiac output is the beat size times the heart rate over one thousand, which is {_fmt(res['cardiac_output'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cardiac output is the beat size times the heart rate over one thousand, which is {_fmt(res['cardiac_output'])}." , f"The body surface is nought point nought nought seven one eight four times the weight to the nought point four two five times the height to the nought point seven two five, which is {_fmt(res['bsa'])}." , f"The cardiac index is the output over the body surface, which is {_fmt(res['cardiac_index'])}." ]
def alt_line(inp, res):
    return f"Check the stroke index the other way: the beat size over the body surface is {_fmt(res['stroke_index'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["stroke_volume"] / res["bsa"]) - res["stroke_index"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cardiac output {_fmt(res['cardiac_output'])}", f"body surface {_fmt(res['bsa'])}", f"cardiac index {_fmt(res['cardiac_index'])}", f"stroke index {_fmt(res['stroke_index'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sv = rng.randrange(1000, 20001) / 100
        hr = rng.randrange(2000, 25001) / 100
        co = sv * hr / 1000
        if co > 5:
            over += 1
    return f'100 seeded hearts: {over} push more than five litres a minute and {100 - over} push five or less.'

inputs = {'stroke_volume': 70, 'heart_rate': 72, 'weight': 70, 'height': 170}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

