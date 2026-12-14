"""Demo program for the Swarm Architecture Optimization Engine Database (swarm-architecture-optimization-engine-signature).
Run: python3 demo-swarm-architecture-optimization-engine-signature.py
The calculator computes from the numbers given.
"""
# swarm-architecture-optimization-engine-signature record 1: What A Swarm Architecture Optimization Engine Is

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
    swarms = inp.get("swarms")
    agents = inp.get("agents")
    messages = inp.get("messages")
    tasks = inp.get("tasks")
    if not _is_whole(swarms) or swarms < 2 or swarms > 100:
        return {"error": "The swarm count must be a whole number from two to one hundred."}
    if not _is_whole(agents) or agents < 2 or agents > 100000:
        return {"error": "The agent count must be a whole number from two to one hundred thousand."}
    if not _is_whole(messages) or messages < 0 or messages > 1000000:
        return {"error": "The message count must be a whole number from zero to one million."}
    if not _is_whole(tasks) or tasks < 0 or tasks > 10000:
        return {"error": "The task count must be a whole number from zero to ten thousand."}
    agents_per_swarm = _r5(inp.get("agents") / inp.get("swarms") if inp.get("swarms") > 0 else 0)
    messages_per_agent = _r5(inp.get("messages") / inp.get("agents") if inp.get("agents") > 0 else 0)
    tasks_per_agent = _r5(inp.get("tasks") / inp.get("agents") if inp.get("agents") > 0 else 0)
    total_units = _r5(inp.get("swarms") + inp.get("agents"))
    return {"swarms": swarms, "agents": agents, "messages": messages, "tasks": tasks, "agents_per_swarm": agents_per_swarm, "messages_per_agent": messages_per_agent, "tasks_per_agent": tasks_per_agent, "total_units": total_units}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('swarms'))}, {_fmt(inp.get('agents'))}, {_fmt(inp.get('messages'))}, and {_fmt(inp.get('tasks'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The agents per swarm is {_fmt(res['agents_per_swarm'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The agents per swarm are the agents over the swarms, which is {_fmt(res['agents_per_swarm'])}." , f"The messages per agent are the messages over the agents, which is {_fmt(res['messages_per_agent'])}." , f"The tasks per agent are the tasks over the agents, which is {_fmt(res['tasks_per_agent'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the agents per swarm times the swarms gives {_fmt(_r5(res['agents_per_swarm'] * (inp.get('swarms'))))} which is the agent count." 
def alt_agrees(inp, res):
    return abs(_r5(res['agents_per_swarm'] * (inp.get('swarms'))) - (inp.get('agents'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"agents per swarm {_fmt(res['agents_per_swarm'])}", f"messages per agent {_fmt(res['messages_per_agent'])}", f"tasks per agent {_fmt(res['tasks_per_agent'])}", f"total units {_fmt(res['total_units'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'swarms': rng.randrange(2, 101), 'agents': rng.randrange(2, 100001), 'messages': rng.randrange(0, 1000001), 'tasks': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["agents_per_swarm"] > 1000.0:
            over += 1
    return f'100 seeded sets: {over} have a agents per swarm above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'swarms': 10, 'agents': 10000, 'messages': 500000, 'tasks': 5000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

