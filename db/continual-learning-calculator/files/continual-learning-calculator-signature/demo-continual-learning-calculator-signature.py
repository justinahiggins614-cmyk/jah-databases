"""Demo program for the Continual Learning Calculator Database (continual-learning-calculator-signature).
Run: python3 demo-continual-learning-calculator-signature.py
The calculator computes from the numbers given.
"""
# continual-learning-calculator-signature record 1: What A Continual Learning Calculator Is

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

def _fdiv(a, b):
    return a // b

def _pow(a, b):
    return pow(a, b)

def _isqrt(n):
    return math.isqrt(n)

def _sind(d):
    return math.sin(math.radians(d))

def _cosd(d):
    return math.cos(math.radians(d))

def _ceil_log2(n):
    return (n - 1).bit_length() if n > 1 else 0

def calc_compute(inp):
    tasks_learned = inp.get("tasks_learned")
    if not _is_whole(tasks_learned) or tasks_learned < 0 or tasks_learned > 10000:
        return {"error": "The tasks learned must be a whole number from zero to ten thousand."}
    tasks_learned = int(tasks_learned)
    tasks_forgotten = inp.get("tasks_forgotten")
    if not _is_whole(tasks_forgotten) or tasks_forgotten < 0 or tasks_forgotten > 10000:
        return {"error": "The tasks forgotten must be a whole number from zero to ten thousand."}
    tasks_forgotten = int(tasks_forgotten)
    total_tasks = inp.get("total_tasks")
    if not _is_whole(total_tasks) or total_tasks < 0 or total_tasks > 10000:
        return {"error": "The total tasks must be a whole number from zero to ten thousand."}
    total_tasks = int(total_tasks)
    if tasks_forgotten > tasks_learned:
        return {"error": "The tasks forgotten cannot be more than the tasks learned."}
    if tasks_learned > total_tasks:
        return {"error": "The tasks learned cannot be more than the total tasks."}
    retained_tasks = tasks_learned - tasks_forgotten
    retention_percent = _r5(100 * retained_tasks / tasks_learned) if tasks_learned > 0 else 0.0
    forgetting_percent = _r5(100 * tasks_forgotten / tasks_learned) if tasks_learned > 0 else 0.0
    tasks_remaining = total_tasks - tasks_learned
    return {"tasks_learned": tasks_learned, "tasks_forgotten": tasks_forgotten, "total_tasks": total_tasks, "retained_tasks": retained_tasks, "retention_percent": retention_percent, "forgetting_percent": forgetting_percent, "tasks_remaining": tasks_remaining}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('tasks_learned'))} tasks learned, {_fmt(inp.get('tasks_forgotten'))} forgotten, {_fmt(inp.get('total_tasks'))} in all"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The retained tasks are {_fmt(inp.get('tasks_learned'))} minus {_fmt(inp.get('tasks_forgotten'))}, which is {_fmt(res['retained_tasks'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The retained tasks are {_fmt(inp.get('tasks_learned'))} minus {_fmt(inp.get('tasks_forgotten'))}, which is {_fmt(res['retained_tasks'])}.",
            f"The retention percent is the retained tasks over {_fmt(inp.get('tasks_learned'))}, times one hundred, which is {_fmt(res['retention_percent'])}.",
            f"The forgetting percent is {_fmt(inp.get('tasks_forgotten'))} over {_fmt(inp.get('tasks_learned'))}, times one hundred, which is {_fmt(res['forgetting_percent'])}."]

def alt_line(inp, res):
    return f"Add them back: the retained tasks plus the forgotten tasks are {_fmt(inp.get('tasks_learned'))} tasks learned in all."

def alt_agrees(inp, res):
    return res["retained_tasks"] + int(inp.get("tasks_forgotten")) == int(inp.get("tasks_learned"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"retained tasks {_fmt(res['retained_tasks'])}",
            f"retention percent {_fmt(res['retention_percent'])}",
            f"forgetting percent {_fmt(res['forgetting_percent'])}",
            f"tasks remaining {_fmt(res['tasks_remaining'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        l = rng.randrange(1, 31)
        f = rng.randrange(0, l + 1)
        if (l - f) * 100 // l > 50:
            over += 1
    return f"100 seeded models: {over} over fifty percent retention and {100 - over} at or under it."

inputs = {'tasks_learned': 20, 'tasks_forgotten': 4, 'total_tasks': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

