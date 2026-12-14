"""Demo program for the Sensor Fusion Calculator Database (sensor-fusion-calculator-signature).
Run: python3 demo-sensor-fusion-calculator-signature.py
The calculator computes from the numbers given.
"""
# sensor-fusion-calculator-signature record 1: What A Sensor Fusion Calculator Is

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
    a = inp.get("reading_a")
    b = inp.get("reading_b")
    wa = inp.get("weight_a")
    va = inp.get("variance_a")
    vb = inp.get("variance_b")
    if not _is_num(a) or a < -1000 or a > 1000:
        return {"error": "The first reading must be a number from minus one thousand to one thousand."}
    if not _is_num(b) or b < -1000 or b > 1000:
        return {"error": "The second reading must be a number from minus one thousand to one thousand."}
    if not _is_num(wa) or wa < 0 or wa > 1:
        return {"error": "The weight must be a number from zero to one."}
    if not _is_num(va) or va <= 0 or va > 100:
        return {"error": "The first variance must be a number greater than zero and no more than one hundred."}
    if not _is_num(vb) or vb <= 0 or vb > 100:
        return {"error": "The second variance must be a number greater than zero and no more than one hundred."}
    wb = _r5(1 - wa)
    fused = _r5(wa * a + wb * b)
    fvar = _r5(1 / (1 / va + 1 / vb))
    disagree = _r5(abs(a - b))
    return {"reading_a": a, "reading_b": b, "weight_a": wa, "variance_a": va,
            "variance_b": vb, "weight_b": wb, "fused_reading": fused,
            "fused_variance": fvar, "disagreement": disagree}
def _inputs_phrase(inp):
    return f"readings {_fmt(inp.get('reading_a'))} and {_fmt(inp.get('reading_b'))} with weight {_fmt(inp.get('weight_a'))} on the first" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The fused reading is the weighted mean of the two readings, which is {_fmt(res['fused_reading'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The second weight is one minus {_fmt(inp.get('weight_a'))}, which is {_fmt(res['weight_b'])}." , f"The fused reading is {_fmt(inp.get('weight_a'))} times {_fmt(inp.get('reading_a'))} plus {_fmt(res['weight_b'])} times {_fmt(inp.get('reading_b'))}, which is {_fmt(res['fused_reading'])}." , f"The disagreement is the difference between the readings, which is {_fmt(res['disagreement'])}." ]
def alt_line(inp, res):
    return f"Add the weights: {_fmt(res['weight_b'])} plus {_fmt(inp.get('weight_a'))} is one." 
def alt_agrees(inp, res):
    return abs(res["weight_b"] + res["weight_a"] - 1) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"second weight {_fmt(res['weight_b'])}", f"fused reading {_fmt(res['fused_reading'])}", f"fused variance {_fmt(res['fused_variance'])}", f"disagreement {_fmt(res['disagreement'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(-100, 101)
        b = rng.randrange(-100, 101)
        if abs(a - b) > 10:
            over += 1
    return f'100 seeded sensor pairs: {over} with more than ten of disagreement and {100 - over} at or under it.'

inputs = {'reading_a': 10, 'reading_b': 14, 'weight_a': 0.4, 'variance_a': 4, 'variance_b': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

