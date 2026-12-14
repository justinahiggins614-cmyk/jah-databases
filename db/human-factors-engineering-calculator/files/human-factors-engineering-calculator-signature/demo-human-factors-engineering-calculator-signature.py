"""Demo program for the Human Factors Engineering Calculator Database (human-factors-engineering-calculator-signature).
Run: python3 demo-human-factors-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# human-factors-engineering-calculator-signature record 1: What A Human Factors Engineering Calculator Is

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
    tasks = inp.get("tasks")
    if not _is_whole(tasks) or tasks < 1 or tasks > 10000:
        return {"error": "The tasks must be a whole number from one to ten thousand."}
    errors = inp.get("errors")
    if not _is_whole(errors) or errors < 0 or errors > 10000:
        return {"error": "The errors must be a whole number from zero to ten thousand."}
    time_h = inp.get("time_h")
    if not _is_num(time_h) or time_h < 1 or time_h > 10000:
        return {"error": "The time in hours must be a number from one to ten thousand."}
    if errors > tasks:
        return {"error": "The errors must not exceed the tasks."}
    er = _r5(errors / tasks)
    ep = _r5(er * 100)
    tph = _r5(tasks / time_h)
    ef = _r5(tasks - errors)
    return {"tasks": int(tasks), "errors": int(errors), "time_h": time_h, "error_rate": er, "error_pct": ep, "tasks_per_hour": tph, "error_free": ef}
def _inputs_phrase(inp):
    return f"a shift of {_fmt(inp.get('tasks'))} tasks with {_fmt(inp.get('errors'))} errors over {_fmt(inp.get('time_h'))} hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The error rate is {_fmt(inp.get('errors'))} over {_fmt(inp.get('tasks'))}, which is {_fmt(res['error_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The error rate is {_fmt(inp.get('errors'))} over {_fmt(inp.get('tasks'))}, which is {_fmt(res['error_rate'])}." , f"The error percent is the error rate times one hundred, which is {_fmt(res['error_pct'])}." , f"The error free tasks are {_fmt(inp.get('tasks'))} minus {_fmt(inp.get('errors'))}, which is {_fmt(res['error_free'])}." ]
def alt_line(inp, res):
    return f"Check the tasks the other way: the error free tasks plus the errors are {_fmt(_r5(res['error_free'] + res['errors']))}, which is the tasks." 
def alt_agrees(inp, res):
    return abs((res["error_free"] + res["errors"]) - res["tasks"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"error rate {_fmt(res['error_rate'])}", f"error percent {_fmt(res['error_pct'])}", f"tasks per hour {_fmt(res['tasks_per_hour'])}", f"error free tasks {_fmt(res['error_free'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(1, 10001)
        e = rng.randrange(0, t + 1)
        if e / t > 0.05:
            over += 1
    return f'100 seeded shifts: {over} with an error rate over five percent and {100 - over} at or under five percent.'

inputs = {'tasks': 50, 'errors': 2, 'time_h': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

