"""Demo program for the Cognitive Workload Calculator Database (cognitive-workload-calculator-signature).
Run: python3 demo-cognitive-workload-calculator-signature.py
The calculator computes from the numbers given.
"""
# cognitive-workload-calculator-signature record 1: What A Cognitive Workload Calculator Is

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
    if not _is_whole(tasks) or tasks < 1 or tasks > 1000:
        return {"error": "The tasks must be a whole number from one to one thousand."}
    complexity = inp.get("complexity")
    if not _is_num(complexity) or complexity < 1 or complexity > 10:
        return {"error": "The complexity must be a number from one to ten."}
    hours = inp.get("hours")
    if not _is_num(hours) or hours < 1 or hours > 24:
        return {"error": "The hours must be a number from one to twenty-four."}
    wi = _r5(tasks * complexity / hours)
    tph = _r5(tasks / hours)
    cl = _r5(complexity * hours)
    lpt = _r5(wi / tasks)
    return {"tasks": int(tasks), "complexity": complexity, "hours": hours, "workload_index": wi, "tasks_per_hour": tph, "complexity_load": cl, "load_per_task": lpt}
def _inputs_phrase(inp):
    return f"a shift of {_fmt(inp.get('tasks'))} tasks at complexity {_fmt(inp.get('complexity'))} over {_fmt(inp.get('hours'))} hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The workload index is {_fmt(inp.get('tasks'))} times {_fmt(inp.get('complexity'))} over {_fmt(inp.get('hours'))}, which is {_fmt(res['workload_index'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The workload index is {_fmt(inp.get('tasks'))} times {_fmt(inp.get('complexity'))} over {_fmt(inp.get('hours'))}, which is {_fmt(res['workload_index'])}." , f"The tasks per hour are {_fmt(inp.get('tasks'))} over {_fmt(inp.get('hours'))}, which is {_fmt(res['tasks_per_hour'])}." , f"The load per task is {_fmt(res['workload_index'])} over {_fmt(inp.get('tasks'))}, which is {_fmt(res['load_per_task'])}." ]
def alt_line(inp, res):
    return f"Check the workload the other way: the load per task times the tasks is {_fmt(_r5(res['load_per_task'] * res['tasks']))}, which is the workload index." 
def alt_agrees(inp, res):
    return abs(res["load_per_task"] * res["tasks"] - res["workload_index"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"workload index {_fmt(res['workload_index'])}", f"tasks per hour {_fmt(res['tasks_per_hour'])}", f"complexity load {_fmt(res['complexity_load'])}", f"load per task {_fmt(res['load_per_task'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(1, 1001)
        c = rng.randrange(100, 1001) / 100.0
        h = rng.randrange(100, 2401) / 100.0
        if t * c / h > 10:
            over += 1
    return f'100 seeded shifts: {over} with a workload index over ten and {100 - over} at or under ten.'

inputs = {'tasks': 20, 'complexity': 4, 'hours': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

