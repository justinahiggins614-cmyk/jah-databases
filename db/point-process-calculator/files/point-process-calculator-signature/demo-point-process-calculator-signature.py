"""Demo program for the Point Process Calculator Database (point-process-calculator-signature).
Run: python3 demo-point-process-calculator-signature.py
The calculator computes from the numbers given.
"""
# point-process-calculator-signature record 1: What A Point Process Calculator Is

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
    rate = inp.get("rate")
    time = inp.get("time")
    area = inp.get("area")
    if not _is_num(rate) or rate < 0.1 or rate > 100:
        return {"error": "The rate must be a number in its working range."}
    if not _is_num(time) or time < 1 or time > 1000:
        return {"error": "The time must be a number in its working range."}
    if not _is_num(area) or area < 0.1 or area > 1000:
        return {"error": "The area must be a number in its working range."}
    expected = _r5(rate * time)
    intensity = _r5(rate / area)
    prob_zero = _r5(math.exp(-rate * time))
    prob_one = _r5(rate * time * math.exp(-rate * time))
    return {"rate": rate, "time": time, "area": area, "expected": expected, "intensity": intensity, "prob_zero": prob_zero, "prob_one": prob_one}
def _inputs_phrase(inp):
    return f"a point process of {_fmt(inp.get('rate'))} per time unit, {_fmt(inp.get('time'))} time units and {_fmt(inp.get('area'))} square units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The chance of one from these inputs is {_fmt(res['prob_one'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The expected count is {_fmt(inp.get('rate'))} times {_fmt(inp.get('time'))}, which is {_fmt(res['expected'])}." , f"The intensity is {_fmt(inp.get('rate'))} over {_fmt(inp.get('area'))}, which is {_fmt(res['intensity'])}." , f"The chance of zero is the exponential of minus {_fmt(inp.get('rate'))} times {_fmt(inp.get('time'))}, which is {_fmt(res['prob_zero'])}." ]
def alt_line(inp, res):
    return f"Check the chance of one the other way: {_fmt(_r5(res['rate'] * res['time'] * math.exp(-res['rate'] * res['time'])))} from the rounded measures, which is the chance of one." 
def alt_agrees(inp, res):
    return abs(res["prob_one"] - _r5(res['rate'] * res['time'] * math.exp(-res['rate'] * res['time']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"expected count {_fmt(res['expected'])}", f"intensity {_fmt(res['intensity'])}", f"chance of zero {_fmt(res['prob_zero'])}", f"chance of one {_fmt(res['prob_one'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10, 10001) / 100
        v1 = rng.randrange(100, 100001) / 100
        v2 = rng.randrange(10, 100001) / 100
        r = calc_compute({"rate": v0, "time": v1, "area": v2})
        if 'expected' in r and r['expected'] > 5:
            over += 1
    return f'100 seeded point process calculators: {over} with an expected count over five and {100 - over} at or under it.'

inputs = {'rate': 2, 'time': 5, 'area': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

