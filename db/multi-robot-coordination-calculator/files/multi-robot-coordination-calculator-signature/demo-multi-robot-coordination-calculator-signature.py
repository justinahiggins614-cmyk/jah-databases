"""Demo program for the Multi Robot Coordination Calculator Database (multi-robot-coordination-calculator-signature).
Run: python3 demo-multi-robot-coordination-calculator-signature.py
The calculator computes from the numbers given.
"""
# multi-robot-coordination-calculator-signature record 1: What A Multi Robot Coordination Calculator Is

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
    robots = inp.get("robots")
    tasks = inp.get("tasks")
    time = inp.get("avg_task_time")
    delay = inp.get("comm_delay")
    if not _is_whole(robots) or robots < 2 or robots > 100:
        return {"error": "The robots must be a whole number from two to one hundred."}
    if not _is_whole(tasks) or tasks < 1 or tasks > 10000:
        return {"error": "The tasks must be a whole number from one to ten thousand."}
    if not _is_num(time) or time <= 0 or time > 100:
        return {"error": "The average task time must be a number greater than zero and no more than one hundred."}
    if not _is_num(delay) or delay < 0 or delay > 10:
        return {"error": "The communication delay must be a number from zero to ten."}
    tpr = _r5(tasks / robots)
    makespan = _r5(math.ceil(tasks / robots) * time)
    coord = _r5((robots - 1) * delay)
    total = _r5(makespan + coord)
    return {"robots": int(robots), "tasks": int(tasks), "avg_task_time": time,
            "comm_delay": delay, "tasks_per_robot": tpr, "makespan": makespan,
            "coordination_time": coord, "total_time": total}
def _inputs_phrase(inp):
    return f"a team of {_fmt(inp.get('robots'))} robots sharing {_fmt(inp.get('tasks'))} tasks at {_fmt(inp.get('avg_task_time'))} seconds each with a delay of {_fmt(inp.get('comm_delay'))} seconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tasks per robot are {_fmt(inp.get('tasks'))} over {_fmt(inp.get('robots'))}, which is {_fmt(res['tasks_per_robot'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tasks per robot are {_fmt(inp.get('tasks'))} over {_fmt(inp.get('robots'))}, which is {_fmt(res['tasks_per_robot'])}." , f"The makespan is the whole tasks per robot times {_fmt(inp.get('avg_task_time'))}, which is {_fmt(res['makespan'])}." , f"The total time is {_fmt(res['makespan'])} plus {_fmt(res['coordination_time'])}, which is {_fmt(res['total_time'])}." ]
def alt_line(inp, res):
    return f"Add the times: the makespan plus the coordination time is {_fmt(_r5(res['makespan'] + res['coordination_time']))}, the total time." 
def alt_agrees(inp, res):
    return res["total_time"] == _r5(res["makespan"] + res["coordination_time"])
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tasks per robot {_fmt(res['tasks_per_robot'])}", f"makespan {_fmt(res['makespan'])}", f"coordination time {_fmt(res['coordination_time'])}", f"total time {_fmt(res['total_time'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(2, 51)
        t = rng.randrange(1, 1001)
        tm = rng.randrange(1, 101) / 10
        if math.ceil(t / r) * tm > 100:
            over += 1
    return f'100 seeded teams: {over} with more than a hundred seconds of makespan and {100 - over} at or under it.'

inputs = {'robots': 10, 'tasks': 100, 'avg_task_time': 5, 'comm_delay': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

