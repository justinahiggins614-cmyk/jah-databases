"""Demo program for the Universal Engineering Workflow Generator Database (universal-engineering-workflow-generator-signature).
Run: python3 demo-universal-engineering-workflow-generator-signature.py
The calculator computes from the numbers given.
"""
# universal-engineering-workflow-generator-signature record 1: What A Universal Engineering Workflow Generator Is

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
    stg = inp.get("stages")
    tsk = inp.get("tasks")
    wrk = inp.get("workers")
    if not _is_whole(stg) or stg < 2 or stg > 20:
        return {"error": "The stages must be a whole number from two to twenty."}
    if not _is_whole(tsk) or tsk < 10 or tsk > 500:
        return {"error": "The tasks must be a whole number from ten to five hundred."}
    if not _is_whole(wrk) or wrk < 1 or wrk > 50:
        return {"error": "The workers must be a whole number from one to fifty."}
    per_stage = _r5(tsk / stg)
    per_worker = _r5(tsk / wrk)
    hours = tsk * stg
    stages_per = _r5(stg / wrk)
    return {"stages": stg, "tasks": tsk, "workers": wrk,
            "tasks_per_stage": per_stage, "tasks_per_worker": per_worker,
            "total_hours": hours, "stages_per_worker": stages_per}
def _inputs_phrase(inp):
    return f"a workflow of {_fmt(inp.get('stages'))} stages with {_fmt(inp.get('tasks'))} tasks and {_fmt(inp.get('workers'))} workers" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tasks per stage are {_fmt(inp.get('tasks'))} over {_fmt(inp.get('stages'))}, which is {_fmt(res['tasks_per_stage'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tasks per stage are {_fmt(inp.get('tasks'))} over {_fmt(inp.get('stages'))}, which is {_fmt(res['tasks_per_stage'])}." , f"The tasks per worker are {_fmt(inp.get('tasks'))} over {_fmt(inp.get('workers'))}, which is {_fmt(res['tasks_per_worker'])}." , f"The total hours are {_fmt(inp.get('tasks'))} times {_fmt(inp.get('stages'))}, which is {_fmt(res['total_hours'])}." ]
def alt_line(inp, res):
    return f"Check the tasks the other way: the tasks per stage times the stages are {_fmt(_r5(res['tasks_per_stage'] * res['stages']))}, which is the tasks." 
def alt_agrees(inp, res):
    return abs(res["tasks"] - res["tasks_per_stage"] * res["stages"]) <= 0.5
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tasks per stage {_fmt(res['tasks_per_stage'])}", f"tasks per worker {_fmt(res['tasks_per_worker'])}", f"total hours {_fmt(res['total_hours'])}", f"stages per worker {_fmt(res['stages_per_worker'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"stages": rng.randrange(2, 21), "tasks": rng.randrange(10, 501), "workers": rng.randrange(1, 51)}
        res = calc_compute(inp)
        if res["total_hours"] > 1000:
            over += 1
    return f'100 seeded universal engineering workflow generators: {over} over one thousand hours in total and {100 - over} at or under one thousand hours in total.'

inputs = {'stages': 10, 'tasks': 100, 'workers': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

