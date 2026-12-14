"""Demo program for the Parametric Simulation Calculator Database (parametric-simulation-calculator-signature).
Run: python3 demo-parametric-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# parametric-simulation-calculator-signature record 1: What A Parametric Simulation Calculator Is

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
    base_value = inp.get("base_value")
    if not _is_num(base_value) or base_value < 0.01 or base_value > 10000:
        return {"error": "The base value must be a number from one hundredth to ten thousand."}
    step_size = inp.get("step_size")
    if not _is_num(step_size) or step_size < 0.01 or step_size > 100:
        return {"error": "The step size must be a number from one hundredth to one hundred."}
    steps = inp.get("steps")
    if not _is_whole(steps) or steps < 1 or steps > 1000:
        return {"error": "The steps must be a whole number from one to one thousand."}
    final_value = _r5(base_value + step_size * steps)
    range_span = _r5(step_size * steps)
    midpoint = _r5(base_value + range_span / 2)
    values_count = _r5(steps + 1)
    return {"base_value": base_value, "step_size": step_size, "steps": int(steps), "final_value": final_value, "range_span": range_span, "midpoint": midpoint, "values_count": values_count}
def _inputs_phrase(inp):
    return f"a parametric sweep from {_fmt(inp.get('base_value'))} with steps of {_fmt(inp.get('step_size'))} over {_fmt(inp.get('steps'))} steps" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The final value is {_fmt(inp.get('base_value'))} plus {_fmt(inp.get('step_size'))} times {_fmt(inp.get('steps'))}, which is {_fmt(res['final_value'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The final value is {_fmt(inp.get('base_value'))} plus {_fmt(inp.get('step_size'))} times {_fmt(inp.get('steps'))}, which is {_fmt(res['final_value'])}." , f"The range span is {_fmt(inp.get('step_size'))} times {_fmt(inp.get('steps'))}, which is {_fmt(res['range_span'])}." , f"The midpoint is {_fmt(inp.get('base_value'))} plus half of {_fmt(res['range_span'])}, which is {_fmt(res['midpoint'])}." ]
def alt_line(inp, res):
    return f"Check the final value the other way: the base value plus the range span is {_fmt(_r5(res['base_value'] + res['range_span']))}, which is the final value." 
def alt_agrees(inp, res):
    return abs(res["final_value"] - _r5(res["base_value"] + res["range_span"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"final value {_fmt(res['final_value'])}", f"range span {_fmt(res['range_span'])}", f"midpoint {_fmt(res['midpoint'])}", f"values count {_fmt(res['values_count'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'base_value': 10, 'step_size': 2, 'steps': 6}
        inp2['base_value'] = rng.randrange(1, 1000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['final_value'] > 22.0:
            over += 1
    return f'100 seeded parametric simulation calculators: {over} above the textbook final value and {100 - over} at or under it.'

inputs = {'base_value': 10, 'step_size': 2, 'steps': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

