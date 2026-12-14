"""Demo program for the Cognitive Systems Calculator Database (cognitive-systems-calculator-signature).
Run: python3 demo-cognitive-systems-calculator-signature.py
The calculator computes from the numbers given.
"""
# cognitive-systems-calculator-signature record 1: What A Cognitive Systems Calculator Is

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
    n = inp.get("agents")
    m = inp.get("messages")
    t = inp.get("tasks")
    if not _is_whole(n) or n < 1 or n > 1000:
        return {"error": "The agents must be a whole number from one to one thousand."}
    if not _is_whole(m) or m < 1 or m > 100000:
        return {"error": "The messages must be a whole number from one to one hundred thousand."}
    if not _is_whole(t) or t < 1 or t > 10000:
        return {"error": "The tasks must be a whole number from one to ten thousand."}
    mpa = _r5(m / n)
    tpa = _r5(t / n)
    load = _r5(m * t / (n * n))
    thr = _r5(t / (m + n))
    return {"agents": int(n), "messages": int(m), "tasks": int(t),
            "messages_per_agent": mpa, "tasks_per_agent": tpa,
            "coordination_load": load, "throughput": thr}
def _inputs_phrase(inp):
    return f"a system of {_fmt(inp.get('agents'))} agents passing {_fmt(inp.get('messages'))} messages over {_fmt(inp.get('tasks'))} tasks" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The messages per agent are {_fmt(inp.get('messages'))} over {_fmt(inp.get('agents'))}, which is {_fmt(res['messages_per_agent'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The messages per agent are {_fmt(inp.get('messages'))} over {_fmt(inp.get('agents'))}, which is {_fmt(res['messages_per_agent'])}." , f"The tasks per agent are {_fmt(inp.get('tasks'))} over {_fmt(inp.get('agents'))}, which is {_fmt(res['tasks_per_agent'])}." , f"The coordination load is {_fmt(inp.get('messages'))} times {_fmt(inp.get('tasks'))} over {_fmt(inp.get('agents'))} squared, which is {_fmt(res['coordination_load'])}." ]
def alt_line(inp, res):
    return f"Check the throughput the other way: the tasks over the messages plus the agents is {_fmt(_r5(res['tasks'] / (res['messages'] + res['agents'])))}, which is the throughput." 
def alt_agrees(inp, res):
    return abs(res["throughput"] - res["tasks"] / (res["messages"] + res["agents"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"messages per agent {_fmt(res['messages_per_agent'])}", f"tasks per agent {_fmt(res['tasks_per_agent'])}", f"coordination load {_fmt(res['coordination_load'])}", f"throughput {_fmt(res['throughput'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 1001)
        m = rng.randrange(1, 100001)
        if m / n > 50:
            over += 1
    return f'100 seeded systems: {over} with messages per agent over fifty and {100 - over} at or under it.'

inputs = {'agents': 10, 'messages': 100, 'tasks': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

