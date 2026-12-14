"""Demo program for the Assignment Problem Calculator Database (assignment-problem-calculator-signature).
Run: python3 demo-assignment-problem-calculator-signature.py
The calculator computes from the numbers given.
"""
# assignment-problem-calculator-signature record 1: What An Assignment Problem Calculator Is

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
    workers = inp.get('workers')
    if not _is_whole(workers) or workers < 1 or workers > 100:
        return {"error": 'The workers must be a whole number from one to one hundred.'}
    tasks = inp.get('tasks')
    if not _is_whole(tasks) or tasks < 1 or tasks > 100:
        return {"error": 'The tasks must be a whole number from one to one hundred.'}
    cost = inp.get('cost')
    if not _is_num(cost) or cost < 0.1 or cost > 1000:
        return {"error": 'The cost must be a number from one tenth to one thousand.'}
    assign = min(workers, tasks)
    total = _r5(assign * cost)
    idle_w = max(0, workers - tasks)
    idle_t = max(0, tasks - workers)
    return {"workers": int(workers), "tasks": int(tasks),
            "cost": cost, "assignments": assign,
            "total_cost": total, "idle_workers": idle_w,
            "idle_tasks": idle_t}
def _inputs_phrase(inp):
    return f"an assignment problem of {_fmt(inp.get('workers'))} workers, {_fmt(inp.get('tasks'))} tasks, and cost {_fmt(inp.get('cost'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The assignments are the smaller of {_fmt(inp.get('workers'))} and {_fmt(inp.get('tasks'))}, which is {_fmt(res['assignments'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The assignments are the smaller of {_fmt(inp.get('workers'))} and {_fmt(inp.get('tasks'))}, which is {_fmt(res['assignments'])}." , f"The total cost is {_fmt(inp.get('assignments'))} times {_fmt(inp.get('cost'))}, which is {_fmt(res['total_cost'])}." , f"The idle workers are {_fmt(inp.get('workers'))} minus {_fmt(inp.get('tasks'))}, floored at zero, which is {_fmt(res['idle_workers'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the assignments plus the idle workers is {_fmt(_r5(res['assignments'] + res['idle_workers']))}, which is the workers." 
def alt_agrees(inp, res):
    return abs((res["assignments"] + res["idle_workers"]) - res["workers"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"assignments {_fmt(res['assignments'])}", f"total cost {_fmt(res['total_cost'])}", f"idle workers {_fmt(res['idle_workers'])}", f"idle tasks {_fmt(res['idle_tasks'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        workers = rng.randrange(1, 101)
        tasks = rng.randrange(1, 101)
        cost = rng.randrange(10, 100001) / 100
        r = calc_compute(dict(workers=workers, tasks=tasks, cost=cost))
        if r.get('assignments', 0) > 8:
            over += 1
    return f'100 seeded assignment Problem Calculators: {over} with a assignments over {_fmt(8)} and {100 - over} at or under it.'

inputs = {'workers': 10, 'tasks': 8, 'cost': 25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

