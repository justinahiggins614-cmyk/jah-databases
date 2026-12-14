"""Demo program for the Real-Time Scheduling Calculator Database (real-time-scheduling-calculator-signature).
Run: python3 demo-real-time-scheduling-calculator-signature.py
The calculator computes from the numbers given.
"""
# real-time-scheduling-calculator-signature record 1: What A Real-Time Scheduling Calculator Is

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
    period_ms = inp.get("period_ms")
    execution_ms = inp.get("execution_ms")
    if not _is_whole(tasks) or tasks < 1 or tasks > 10000:
        return {"error": "The tasks must be a whole number from one to ten thousand."}
    if not _is_num(period_ms) or period_ms < 1 or period_ms > 100000:
        return {"error": "The period must be a number from one to one hundred thousand."}
    if not _is_num(execution_ms) or execution_ms < 0.01 or execution_ms > 100000:
        return {"error": "The execution per task must be a number greater than zero and no more than one hundred thousand."}
    if execution_ms > period_ms:
        return {"error": "The execution per task must not exceed the period."}
    total_exec_ms = _r5(tasks * execution_ms)
    utilization_pct = _r5(total_exec_ms / period_ms * 100)
    slack_ms = _r5(period_ms - total_exec_ms)
    max_tasks = math.floor(period_ms / execution_ms)
    return {"tasks": int(tasks), "period_ms": period_ms, "execution_ms": execution_ms, "total_exec_ms": total_exec_ms, "utilization_pct": utilization_pct, "slack_ms": slack_ms, "max_tasks": max_tasks}
def _inputs_phrase(inp):
    return f"a schedule of {_fmt(inp.get('tasks'))} tasks with a period of {_fmt(inp.get('period_ms'))} milliseconds and {_fmt(inp.get('execution_ms'))} milliseconds each" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total execution is {_fmt(inp.get('tasks'))} times {_fmt(inp.get('execution_ms'))}, which is {_fmt(res['total_exec_ms'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total execution is the tasks times the execution per task, which is {_fmt(res['total_exec_ms'])}." , f"The utilization is the total execution over the period, times one hundred, which is {_fmt(res['utilization_pct'])}." , f"The slack is the period minus the total execution, which is {_fmt(res['slack_ms'])}." ]
def alt_line(inp, res):
    return f"Check the slack the other way: the period minus the total execution is {_fmt(_r5(res['period_ms'] - res['total_exec_ms']))}, which is the slack." 
def alt_agrees(inp, res):
    return abs(_r5(res["period_ms"] - res["total_exec_ms"]) - res["slack_ms"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total execution {_fmt(res['total_exec_ms'])}", f"utilization {_fmt(res['utilization_pct'])}", f"slack {_fmt(res['slack_ms'])}", f"most tasks {_fmt(res['max_tasks'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "tasks": rng.randrange(1, 10001),
        "period_ms": rng.randrange(100, 10000001) / 100.0,
        "execution_ms": rng.randrange(1, 10000001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["total_exec_ms"] > 100:
            over += 1
    return f'100 seeded real-time scheduling calculators: {over} with a total execution over one hundred milliseconds and {100 - over} at or under it.'

inputs = {'tasks': 6, 'period_ms': 100, 'execution_ms': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

