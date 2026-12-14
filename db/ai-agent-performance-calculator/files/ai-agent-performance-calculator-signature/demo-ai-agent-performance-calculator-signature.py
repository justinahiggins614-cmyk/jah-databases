"""Demo program for the AI Agent Performance Calculator Database (ai-agent-performance-calculator-signature).
Run: python3 demo-ai-agent-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-agent-performance-calculator-signature record 1: What An AI Agent Performance Calculator Is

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
        raise ValueError("a value is not finite")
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
def calc_compute(inp):
    tasks_completed = inp.get("tasks_completed")
    tasks_failed = inp.get("tasks_failed")
    total_time_seconds = inp.get("total_time_seconds")
    total_cost_usd = inp.get("total_cost_usd")
    if not _is_whole(tasks_completed) or tasks_completed < 0 or tasks_completed > 1000000:
        return {"error": 'The tasks done must be a whole number zero or larger.'}
    if not _is_whole(tasks_failed) or tasks_failed < 0 or tasks_failed > 1000000:
        return {"error": 'The tasks failed must be a whole number zero or larger.'}
    if not _is_num(total_time_seconds) or total_time_seconds < 0 or total_time_seconds > 100000000:
        return {"error": 'The time must be a number zero or larger.'}
    if not _is_num(total_cost_usd) or total_cost_usd < 0 or total_cost_usd > 100000000:
        return {"error": 'The cost must be a number zero or larger.'}
    total_tasks = tasks_completed + tasks_failed
    success_rate = (tasks_completed / total_tasks * 100.0) if total_tasks > 0 else 0.0
    failure_rate = (tasks_failed / total_tasks * 100.0) if total_tasks > 0 else 0.0
    avg_time_per_task = (total_time_seconds / total_tasks) if total_tasks > 0 else 0.0
    cost_per_task = (total_cost_usd / total_tasks) if total_tasks > 0 else 0.0
    tasks_per_hour = (total_tasks / (total_time_seconds / 3600.0)) if total_time_seconds > 0 else 0.0
    return {"tasks_completed": tasks_completed, "tasks_failed": tasks_failed, "total_time_seconds": total_time_seconds, "total_cost_usd": total_cost_usd, "total_tasks": _r5(total_tasks), "success_rate": _r5(success_rate), "failure_rate": _r5(failure_rate), "avg_time_per_task": _r5(avg_time_per_task), "cost_per_task": _r5(cost_per_task), "tasks_per_hour": _r5(tasks_per_hour)}

def _inputs_phrase(inp):
    _parts = []
    _parts.append(f"tasks done {_fmt(inp.get('tasks_completed'))}")
    _parts.append(f"tasks failed {_fmt(inp.get('tasks_failed'))}")
    _parts.append(f"time {_fmt(inp.get('total_time_seconds'))} seconds")
    _parts.append(f"cost {_fmt(inp.get('total_cost_usd'))} dollars")
    return ", ".join(_parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"For {_inputs_phrase(inp)}, the success share is "
            f"{_fmt(res['success_rate'])} percent.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The inputs are {_inputs_phrase(inp)}.",
            f"The task total is {_fmt(res['total_tasks'])} tasks.",
            f"The success share is {_fmt(res['success_rate'])} percent.",
            f"The failure share is {_fmt(res['failure_rate'])} percent.",
            f"The time for each task is {_fmt(res['avg_time_per_task'])} seconds.",
            f"The cost for each task is {_fmt(res['cost_per_task'])} dollars.",
            f"The tasks in an hour is {_fmt(res['tasks_per_hour'])} tasks.",
            "All the answers above come from the same inputs."]

def alt_line(inp, res):
    _v = _r5(res["cost_per_task"] * res["total_tasks"])
    return (f"Work it a second way: the cost from the per-task cost is "
            f"{_fmt(_v)} dollars, the same cost.")

def alt_agrees(inp, res):
    _v = _r5(res["cost_per_task"] * res["total_tasks"])
    return abs(_v - res['total_cost_usd']) <= 2e-05

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [
        f"task total {_fmt(res['total_tasks'])} tasks",
        f"success share {_fmt(res['success_rate'])} percent",
        f"failure share {_fmt(res['failure_rate'])} percent",
        f"time for each task {_fmt(res['avg_time_per_task'])} seconds",
        f"cost for each task {_fmt(res['cost_per_task'])} dollars",
        f"tasks in an hour {_fmt(res['tasks_per_hour'])} tasks",
    ]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
            'tasks_completed': rng.choice([0, 10, 50, 90, 100]),
            'tasks_failed': rng.choice([0, 5, 10, 20]),
            'total_time_seconds': rng.choice([60, 600, 3600, 7200]),
            'total_cost_usd': rng.choice([0, 10, 45, 100]),
        }
        res = calc_compute(inp)
        if res.get('success_rate') is not None and res['success_rate'] > 80:
            over += 1
    return f"100 seeded ai agent performance calculators: {over} with a success share over eighty percent and {100 - over} at or under it."

inputs = {'tasks_completed': 90, 'tasks_failed': 10, 'total_time_seconds': 3600, 'total_cost_usd': 45}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

