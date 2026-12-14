"""Demo program for the Computational Irreducibility Calculator Database (computational-irreducibility-calculator-signature).
Run: python3 demo-computational-irreducibility-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-irreducibility-calculator-signature record 1: What A Computational Irreducibility Calculator Is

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
    steps = inp.get("steps")
    states = inp.get("states")
    rules = inp.get("rules")
    initial_conditions = inp.get("initial_conditions")
    if not _is_whole(steps) or steps < 1 or steps > 1000000:
        return {"error": "The steps must be a whole number from one to one million."}
    if not _is_whole(states) or states < 1 or states > 1000:
        return {"error": "The states must be a whole number from one to one thousand."}
    if not _is_whole(rules) or rules < 1 or rules > 1000:
        return {"error": "The rules must be a whole number from one to one thousand."}
    if not _is_whole(initial_conditions) or initial_conditions < 1 or initial_conditions > 1000:
        return {"error": "The initial conditions must be a whole number from one to one thousand."}
    configs = states * steps
    shortcut = _r5(steps / rules)
    index = states * rules
    work = initial_conditions * steps
    return {"steps": int(steps), "states": int(states), "rules": int(rules), "initial_conditions": int(initial_conditions),
            "total_configurations": configs, "shortcut_steps": shortcut, "irreducibility_index": index, "total_work": work}
def _inputs_phrase(inp):
    return f"a computational irreducibility calculator of {_fmt(inp.get('steps'))} steps, {_fmt(inp.get('states'))} states, {_fmt(inp.get('rules'))} rules, and {_fmt(inp.get('initial_conditions'))} initial conditions"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total configurations is the states times the steps, which is {_fmt(res['total_configurations'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total configurations is the states times the steps, which is {_fmt(res['total_configurations'])}.", f"The shortcut steps is the steps over the rules, which is {_fmt(res['shortcut_steps'])}.", f"The irreducibility index is the states times the rules, which is {_fmt(res['irreducibility_index'])}."]
def alt_line(inp, res):
    return f"Check the shortcut steps the other way: the total configurations over the states over the rules is {_fmt(_r5(res['total_configurations'] / res['states'] / res['rules']))}, which is the shortcut steps."
def alt_agrees(inp, res):
    return abs(res["shortcut_steps"] - res["total_configurations"] / res["states"] / res["rules"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total configurations {_fmt(res['total_configurations'])}", f"shortcut steps {_fmt(res['shortcut_steps'])}", f"irreducibility index {_fmt(res['irreducibility_index'])}", f"total work {_fmt(res['total_work'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 1000001)
        t = rng.randrange(1, 1001)
        if s * t > 100000:
            over += 1
    return f'100 seeded irreducible runs: {over} with over one hundred thousand configurations and {100 - over} at or under it.'

inputs = {'steps': 100, 'states': 6, 'rules': 10, 'initial_conditions': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

