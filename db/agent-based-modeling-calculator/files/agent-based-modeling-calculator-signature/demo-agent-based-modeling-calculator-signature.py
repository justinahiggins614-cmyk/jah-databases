"""Demo program for the Agent-Based Modeling Calculator Database (agent-based-modeling-calculator-signature).
Run: python3 demo-agent-based-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# agent-based-modeling-calculator-signature record 1: What An Agent-Based Modeling Calculator Is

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
    agents = inp.get("agents")
    steps = inp.get("steps")
    interactions = inp.get("interactions")
    if not _is_whole(agents) or agents < 1 or agents > 10000:
        return {"error": "The agents must be a whole number from one to ten thousand."}
    if not _is_whole(steps) or steps < 1 or steps > 10000:
        return {"error": "The steps must be a whole number from one to ten thousand."}
    if not _is_whole(interactions) or interactions < 1 or interactions > 100000:
        return {"error": "The interactions must be a whole number from one to one hundred thousand."}
    interactions_per_agent = _r5(interactions / agents)
    per_step = _r5(interactions / steps)
    total_actions = _r5(agents * steps)
    density = _r5(interactions / (agents * steps) * 100)
    return {"agents": int(agents), "steps": int(steps), "interactions": int(interactions), "interactions_per_agent": interactions_per_agent, "per_step": per_step, "total_actions": total_actions, "density": density}
def _inputs_phrase(inp):
    return f"An agent based modeling calculator with agents {_fmt(inp.get('agents'))}, steps {_fmt(inp.get('steps'))}, interactions {_fmt(inp.get('interactions'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The interactions per agent are {_fmt(inp.get('interactions'))} over {_fmt(inp.get('agents'))}, which is {_fmt(res['interactions_per_agent'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The interactions per agent are {_fmt(inp.get('interactions'))} over {_fmt(inp.get('agents'))}, which is {_fmt(res['interactions_per_agent'])}.", f"The interactions per step are {_fmt(inp.get('interactions'))} over {_fmt(inp.get('steps'))}, which is {_fmt(res['per_step'])}.", f"The total actions are {_fmt(inp.get('agents'))} times {_fmt(inp.get('steps'))}, which is {_fmt(res['total_actions'])}."]
def alt_line(inp, res):
    return f"Check the interactions per agent the other way: the interactions over the agents is {_fmt(_r5(res['interactions'] / res['agents']))}, which is the interactions per agent."
def alt_agrees(inp, res):
    return abs(res['interactions_per_agent'] - (res['interactions'] / res['agents'])) <= 0.00001 * max(1, abs(res['interactions_per_agent']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"interactions per agent {_fmt(res['interactions_per_agent'])}", f"interactions per step {_fmt(res['per_step'])}", f"total actions {_fmt(res['total_actions'])}", f"interaction density {_fmt(res['density'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"agents": rng.randrange(1, 10001), "steps": rng.randrange(1, 10001), "interactions": rng.randrange(1, 100001)}
        res = calc_compute(inp)
        if "error" not in res and res['interactions_per_agent'] > 25:
            over += 1
    return f'100 seeded agent based modeling calculators: {over} with interactions per agent over 25 and {100 - over} at or under it.'

inputs = {'agents': 200, 'steps': 100, 'interactions': 5000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

