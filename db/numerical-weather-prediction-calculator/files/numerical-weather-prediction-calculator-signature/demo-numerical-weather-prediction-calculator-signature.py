"""Demo program for the Numerical Weather Prediction Calculator Database (numerical-weather-prediction-calculator-signature).
Run: python3 demo-numerical-weather-prediction-calculator-signature.py
The calculator computes from the numbers given.
"""
# numerical-weather-prediction-calculator-signature record 1: What A Numerical Weather Prediction Calculator Is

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
    grid = inp.get("grid_points")
    steps = inp.get("time_steps")
    vars_ = inp.get("variables")
    if not _is_whole(grid) or grid < 1 or grid > 10000:
        return {"error": "The grid points must be a whole number from one to ten thousand."}
    if not _is_whole(steps) or steps < 1 or steps > 1000:
        return {"error": "The time steps must be a whole number from one to one thousand."}
    if not _is_whole(vars_) or vars_ < 1 or vars_ > 100:
        return {"error": "The variables must be a whole number from one to one hundred."}
    total = grid * steps * vars_
    per_step = grid * vars_
    mem = _r5(grid * vars_ * 8 / 1000000)
    run = _r5(total / 1000000)
    return {"grid_points": int(grid), "time_steps": int(steps),
            "variables": int(vars_), "total_operations": total,
            "operations_per_step": per_step, "memory_mb": mem,
            "runtime_s": run}
def _inputs_phrase(inp):
    return f"a model with {_fmt(inp.get('grid_points'))} grid points, {_fmt(inp.get('time_steps'))} time steps, and {_fmt(inp.get('variables'))} variables" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total operations are {_fmt(inp.get('grid_points'))} times {_fmt(inp.get('time_steps'))} times {_fmt(inp.get('variables'))}, which is {_fmt(res['total_operations'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total operations are {_fmt(inp.get('grid_points'))} times {_fmt(inp.get('time_steps'))} times {_fmt(inp.get('variables'))}, which is {_fmt(res['total_operations'])}." , f"The operations per step are {_fmt(inp.get('grid_points'))} times {_fmt(inp.get('variables'))}, which is {_fmt(res['operations_per_step'])}." , f"The memory is {_fmt(inp.get('grid_points'))} times {_fmt(inp.get('variables'))} times eight over one million, which is {_fmt(res['memory_mb'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: the operations per step times the time steps is {_fmt(_r5(res['operations_per_step'] * res['time_steps']))}, which is the total operations." 
def alt_agrees(inp, res):
    return res["operations_per_step"] * res["time_steps"] == res["total_operations"]
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total operations {_fmt(res['total_operations'])}", f"operations per step {_fmt(res['operations_per_step'])}", f"memory {_fmt(res['memory_mb'])}", f"runtime {_fmt(res['runtime_s'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        grid = rng.randrange(1, 10001)
        steps = rng.randrange(1, 1001)
        vars_ = rng.randrange(1, 101)
        if grid * steps * vars_ > 1000000:
            over += 1
    return f'100 seeded models: {over} with more than a million operations and {100 - over} at or under it.'

inputs = {'grid_points': 1000, 'time_steps': 100, 'variables': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

