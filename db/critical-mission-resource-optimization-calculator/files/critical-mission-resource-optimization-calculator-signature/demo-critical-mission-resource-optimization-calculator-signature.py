"""Demo program for the Critical Mission Resource Optimization Calculator Database (critical-mission-resource-optimization-calculator-signature).
Run: python3 demo-critical-mission-resource-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# critical-mission-resource-optimization-calculator-signature record 1: What A Critical Mission Resource Optimization Calculator Is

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
    units = inp.get("resource_units")
    tasks = inp.get("tasks")
    mins = inp.get("minutes_per_task")
    pri = inp.get("priority")
    for k, val, lo, hi in (("resource units", units, 100, 1000000), ("tasks", tasks, 1, 1000), ("minutes per task", mins, 1, 1000), ("priority", pri, 1, 10)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    per = _r5(units / tasks)
    total = _r5(tasks * mins)
    weighted = _r5(per * pri)
    eff = _r5(total / units * 100)
    return {"resource_units": units, "tasks": tasks, "minutes_per_task": mins, "priority": pri,
            "per_task": per, "total_minutes": total, "weighted_score": weighted, "efficiency": eff}
def _inputs_phrase(inp):
    return f"stores {_fmt(inp.get('resource_units'))}, work {_fmt(inp.get('tasks'))}, minutes {_fmt(inp.get('minutes_per_task'))}, and weight {_fmt(inp.get('priority'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The share per task is the stores over the work, which is {_fmt(res['per_task'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The share per task is the stores over the work, which is {_fmt(res['per_task'])}." , f"The whole time is the work times the minutes, which is {_fmt(res['total_minutes'])}." , f"The score is the share per task times the weight, which is {_fmt(res['weighted_score'])}." ]
def alt_line(inp, res):
    return f"Check the score the other way: the share per task times the weight is {_fmt(res['weighted_score'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["per_task"] * res["priority"]) - res["weighted_score"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"share per task {_fmt(res['per_task'])}", f"whole time {_fmt(res['total_minutes'])}", f"score {_fmt(res['weighted_score'])}", f"efficiency {_fmt(res['efficiency'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        units = rng.randrange(100, 1000001)
        tasks = rng.randrange(1, 1001)
        mins = rng.randrange(100, 100001) / 100
        if tasks * mins / units * 100 > 50:
            over += 1
    return f'100 seeded missions: {over} run past fifty efficiency and {100 - over} run fifty or less.'

inputs = {'resource_units': 10000, 'tasks': 100, 'minutes_per_task': 60, 'priority': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

