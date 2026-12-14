"""Demo program for the Autonomous Planning Complexity Calculator Database (autonomous-planning-complexity-calculator-signature).
Run: python3 demo-autonomous-planning-complexity-calculator-signature.py
The calculator computes from the numbers given.
"""
# autonomous-planning-complexity-calculator-signature record 1: What An Autonomous Planning Complexity Calculator Is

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
    states = inp.get("states")
    actions = inp.get("actions")
    horizon = inp.get("horizon")
    if not _is_whole(states) or states < 10 or states > 1000000:
        return {"error": "The states must be a whole number from ten to one million."}
    if not _is_whole(actions) or actions < 1 or actions > 100:
        return {"error": "The actions must be a whole number from one to one hundred."}
    if not _is_whole(horizon) or horizon < 1 or horizon > 100:
        return {"error": "The horizon must be a whole number from one to one hundred."}
    space = _r5(states * actions * horizon / 1000)
    plans = _r5(actions * horizon)
    per_level = _r5(states / actions)
    depth_cost = _r5(states * horizon / 1000)
    return {"states": states, "actions": actions, "horizon": horizon,
            "search_space": space, "plans": plans,
            "states_per_level": per_level, "depth_cost": depth_cost}
def _inputs_phrase(inp):
    return f"a planner with {_fmt(inp.get('states'))} states, {_fmt(inp.get('actions'))} actions, and horizon {_fmt(inp.get('horizon'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The search space is {_fmt(inp.get('states'))} times {_fmt(inp.get('actions'))} times {_fmt(inp.get('horizon'))} over one thousand, which is {_fmt(res['search_space'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The search space is {_fmt(inp.get('states'))} times {_fmt(inp.get('actions'))} times {_fmt(inp.get('horizon'))} over one thousand, which is {_fmt(res['search_space'])}." , f"The plans are {_fmt(inp.get('actions'))} times {_fmt(inp.get('horizon'))}, which is {_fmt(res['plans'])}." , f"The states per level are {_fmt(inp.get('states'))} over {_fmt(inp.get('actions'))}, which is {_fmt(res['states_per_level'])}." ]
def alt_line(inp, res):
    return f"Check the search space the other way: the depth cost times the actions is {_fmt(_r5(res['depth_cost'] * res['actions']))}, which is close to the search space." 
def alt_agrees(inp, res):
    return abs(res["search_space"] - res["depth_cost"] * res["actions"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"search space {_fmt(res['search_space'])}", f"plans {_fmt(res['plans'])}", f"states per level {_fmt(res['states_per_level'])}", f"depth cost {_fmt(res['depth_cost'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"states": rng.randrange(10, 1000001), "actions": rng.randrange(1, 101), "horizon": rng.randrange(1, 101)}
        res = calc_compute(inp)
        if res["search_space"] > 100000:
            over += 1
    return f'100 seeded autonomous planning complexity calculators: {over} over one hundred thousand state-actions and {100 - over} at or under one hundred thousand state-actions.'

inputs = {'states': 10000, 'actions': 10, 'horizon': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

