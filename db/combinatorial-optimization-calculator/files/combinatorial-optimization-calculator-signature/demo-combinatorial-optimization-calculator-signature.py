"""Demo program for the Combinatorial Optimization Calculator Database (combinatorial-optimization-calculator-signature).
Run: python3 demo-combinatorial-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# combinatorial-optimization-calculator-signature record 1: What A Combinatorial Optimization Calculator Is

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

def calc_compute(inp):
    n = inp.get("jobs")
    a = inp.get("cost_per_assignment")
    t = inp.get("time_per_assignment")
    if not _is_whole(n) or n < 0 or n > 20:
        return {"error": "The job count must be a whole number from zero to twenty."}
    if not _is_num(a) or a < 0:
        return {"error": "The cost must be a number that is not negative."}
    if not _is_num(t) or t < 0:
        return {"error": "The time must be a number that is not negative."}
    assign = math.factorial(int(n))
    return {"jobs": int(n), "cost_per_assignment": a, "time_per_assignment": t,
            "assignments": assign, "total_cost": _r5(assign * a),
            "total_time": _r5(assign * t)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('jobs'))} jobs at {_fmt(inp.get('cost_per_assignment'))} cost "
            f"and {_fmt(inp.get('time_per_assignment'))} time for each assignment")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('jobs'))} jobs give {_fmt(res['assignments'])} assignments.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = int(inp.get("jobs"))
    chain = " times ".join(str(k) for k in range(n, 0, -1))
    return [f"The assignments from {_fmt(n)} jobs are {chain}, which is {_fmt(res['assignments'])}.",
            f"The total cost is {_fmt(res['assignments'])} times {_fmt(inp.get('cost_per_assignment'))}, which is {_fmt(res['total_cost'])}.",
            f"The total time is {_fmt(res['assignments'])} times {_fmt(inp.get('time_per_assignment'))}, which is {_fmt(res['total_time'])}."]

def alt_line(inp, res):
    return (f"Work it from the total cost: {_fmt(res['total_cost'])} over "
            f"{_fmt(inp.get('cost_per_assignment'))} is {_fmt(_r5(res['total_cost'] / inp.get('cost_per_assignment')))} assignments, the same count.")

def alt_agrees(inp, res):
    a = inp.get("cost_per_assignment")
    if a == 0:
        return res["total_cost"] == 0
    return abs(res["total_cost"] / a - res["assignments"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"assignments {_fmt(res['assignments'])}",
            f"total cost {_fmt(res['total_cost'])}",
            f"total time {_fmt(res['total_time'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = 1 + rng.randrange(0, 8)
        if math.factorial(n) > 100:
            over += 1
    return f"100 seeded assignment counts: {over} with more than 100 assignments and {100 - over} at or under it."

inputs = {'jobs': 6, 'cost_per_assignment': 2, 'time_per_assignment': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

