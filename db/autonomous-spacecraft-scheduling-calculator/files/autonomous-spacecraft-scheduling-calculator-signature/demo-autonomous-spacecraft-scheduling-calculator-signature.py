"""Demo program for the Autonomous Spacecraft Scheduling Calculator Database (autonomous-spacecraft-scheduling-calculator-signature).
Run: python3 demo-autonomous-spacecraft-scheduling-calculator-signature.py
The calculator computes from the numbers given.
"""
# autonomous-spacecraft-scheduling-calculator-signature record 1: What An Autonomous Spacecraft Scheduling Calculator Is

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
    slots = inp.get("slots")
    pri = inp.get("priority")
    dur = inp.get("duration")
    for k, val, lo, hi in (("tasks", tasks, 1, 1000), ("slots", slots, 1, 100), ("priority", pri, 1, 10), ("duration", dur, 0.1, 24)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    util = _r5(tasks * dur / (slots * 24) * 100)
    thru = _r5(tasks / 24)
    weighted = _r5(tasks * pri)
    idle = _r5(max(0, slots - tasks * dur / 24))
    return {"tasks": tasks, "slots": slots, "priority": pri, "duration": dur,
            "utilization": util, "throughput": thru, "weighted_score": weighted, "idle_slots": idle}
def _inputs_phrase(inp):
    return f"tasks {_fmt(inp.get('tasks'))}, slots {_fmt(inp.get('slots'))}, priority {_fmt(inp.get('priority'))}, and hours {_fmt(inp.get('duration'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The load is the tasks times the hours over the slots times twenty-four times one hundred, which is {_fmt(res['utilization'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The load is the tasks times the hours over the slots times twenty-four times one hundred, which is {_fmt(res['utilization'])}." , f"The pace is the tasks over twenty-four, which is {_fmt(res['throughput'])}." , f"The score is the tasks times the priority, which is {_fmt(res['weighted_score'])}." ]
def alt_line(inp, res):
    return f"Check the load the other way: the tasks times the hours over the slots times twenty-four times one hundred is {_fmt(res['utilization'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["tasks"] * res["duration"] / (res["slots"] * 24) * 100) - res["utilization"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"load {_fmt(res['utilization'])}", f"pace {_fmt(res['throughput'])}", f"score {_fmt(res['weighted_score'])}", f"idle {_fmt(res['idle_slots'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        tasks = rng.randrange(1, 1001)
        slots = rng.randrange(1, 101)
        dur = rng.randrange(10, 2401) / 100
        if tasks * dur / (slots * 24) * 100 > 80:
            over += 1
    return f'100 seeded plans: {over} load past eighty and {100 - over} load eighty or less.'

inputs = {'tasks': 100, 'slots': 10, 'priority': 5, 'duration': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

