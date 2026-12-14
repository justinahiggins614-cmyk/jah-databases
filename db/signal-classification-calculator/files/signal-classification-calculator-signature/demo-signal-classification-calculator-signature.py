"""Demo program for the Signal Classification Calculator Database (signal-classification-calculator-signature).
Run: python3 demo-signal-classification-calculator-signature.py
The calculator computes from the numbers given.
"""
# signal-classification-calculator-signature record 1: What A Signal Classification Calculator Is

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
    x = inp.get("value")
    ma = inp.get("mean_a")
    mb = inp.get("mean_b")
    sd = inp.get("spread")
    if not _is_num(x) or x < -1000 or x > 1000:
        return {"error": "The value must be a number from minus one thousand to one thousand."}
    if not _is_num(ma) or ma < -1000 or ma > 1000:
        return {"error": "The class A mean must be a number from minus one thousand to one thousand."}
    if not _is_num(mb) or mb < -1000 or mb > 1000:
        return {"error": "The class B mean must be a number from minus one thousand to one thousand."}
    if not _is_num(sd) or sd <= 0 or sd > 100:
        return {"error": "The spread must be a number greater than zero and no more than one hundred."}
    za = _r5(abs(x - ma) / sd)
    zb = _r5(abs(x - mb) / sd)
    pa = _r5(math.exp(-(za * za) / 2))
    pb = _r5(math.exp(-(zb * zb) / 2))
    tota = pa + pb
    proba = _r5(pa / tota) if tota > 0 else 0.5
    probb = _r5(1 - proba)
    diff = _r5(zb - za)
    return {"value": x, "mean_a": ma, "mean_b": mb, "spread": sd,
            "z_a": za, "z_b": zb, "prob_a": proba, "prob_b": probb,
            "z_difference": diff}
def _inputs_phrase(inp):
    return f"a value of {_fmt(inp.get('value'))} against class means of {_fmt(inp.get('mean_a'))} and {_fmt(inp.get('mean_b'))} with a spread of {_fmt(inp.get('spread'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The first z score is the distance of {_fmt(inp.get('value'))} from {_fmt(inp.get('mean_a'))} over {_fmt(inp.get('spread'))}, which is {_fmt(res['z_a'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The first z score is the distance of {_fmt(inp.get('value'))} from {_fmt(inp.get('mean_a'))} over {_fmt(inp.get('spread'))}, which is {_fmt(res['z_a'])}." , f"The second z score is the distance of {_fmt(inp.get('value'))} from {_fmt(inp.get('mean_b'))} over {_fmt(inp.get('spread'))}, which is {_fmt(res['z_b'])}." , f"The difference is {_fmt(res['z_b'])} minus {_fmt(res['z_a'])}, which is {_fmt(res['z_difference'])}." ]
def alt_line(inp, res):
    return f"Check the classes the other way: the first class share plus the second class share is {_fmt(_r5(res['prob_a'] + res['prob_b']))}, which is one." 
def alt_agrees(inp, res):
    return abs((res["prob_a"] + res["prob_b"]) - 1) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"first z score {_fmt(res['z_a'])}", f"second z score {_fmt(res['z_b'])}", f"first class share {_fmt(res['prob_a'])}", f"second class share {_fmt(res['prob_b'])}", f"z difference {_fmt(res['z_difference'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        x = rng.randrange(-100000, 100001) / 100
        ma = rng.randrange(-100000, 100001) / 100
        if abs(x - ma) < 1:
            over += 1
    return f'100 seeded values: {over} within one of the first class mean and {100 - over} further away.'

inputs = {'value': 5, 'mean_a': 4, 'mean_b': 7, 'spread': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

