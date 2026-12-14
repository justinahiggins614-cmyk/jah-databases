"""Demo program for the Universal Scenario Generation Engine Database (universal-scenario-generation-engine-signature).
Run: python3 demo-universal-scenario-generation-engine-signature.py
The calculator computes from the numbers given.
"""
# universal-scenario-generation-engine-signature record 1: What An Universal Scenario Generation Engine Is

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
    scenarios = inp.get("scenarios")
    variables = inp.get("variables")
    branches = inp.get("branches")
    outcomes = inp.get("outcomes")
    if not _is_whole(scenarios) or scenarios < 2 or scenarios > 10000:
        return {"error": "The scenario count must be a whole number from two to ten thousand."}
    if not _is_whole(variables) or variables < 2 or variables > 100000:
        return {"error": "The variable count must be a whole number from two to one hundred thousand."}
    if not _is_whole(branches) or branches < 2 or branches > 100000:
        return {"error": "The branch count must be a whole number from two to one hundred thousand."}
    if not _is_whole(outcomes) or outcomes < 2 or outcomes > 10000:
        return {"error": "The outcome count must be a whole number from two to ten thousand."}
    variables_per_scenario = _r5(inp.get("variables") / inp.get("scenarios") if inp.get("scenarios") > 0 else 0)
    branches_per_scenario = _r5(inp.get("branches") / inp.get("scenarios") if inp.get("scenarios") > 0 else 0)
    outcomes_per_branch = _r5(inp.get("outcomes") / inp.get("branches") if inp.get("branches") > 0 else 0)
    total_paths = _r5(inp.get("branches") + inp.get("scenarios"))
    return {"scenarios": scenarios, "variables": variables, "branches": branches, "outcomes": outcomes, "variables_per_scenario": variables_per_scenario, "branches_per_scenario": branches_per_scenario, "outcomes_per_branch": outcomes_per_branch, "total_paths": total_paths}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('scenarios'))}, {_fmt(inp.get('variables'))}, {_fmt(inp.get('branches'))}, and {_fmt(inp.get('outcomes'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The variables per scenario is {_fmt(res['variables_per_scenario'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The variables per scenario are the variables over the scenarios, which is {_fmt(res['variables_per_scenario'])}." , f"The branches per scenario are the branches over the scenarios, which is {_fmt(res['branches_per_scenario'])}." , f"The outcomes per branch are the outcomes over the branches, which is {_fmt(res['outcomes_per_branch'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the variables per scenario times the scenarios gives {_fmt(_r5(res['variables_per_scenario'] * (inp.get('scenarios'))))} which is the variable count." 
def alt_agrees(inp, res):
    return abs(_r5(res['variables_per_scenario'] * (inp.get('scenarios'))) - (inp.get('variables'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"variables per scenario {_fmt(res['variables_per_scenario'])}", f"branches per scenario {_fmt(res['branches_per_scenario'])}", f"outcomes per branch {_fmt(res['outcomes_per_branch'])}", f"total paths {_fmt(res['total_paths'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'scenarios': rng.randrange(2, 10001), 'variables': rng.randrange(2, 100001), 'branches': rng.randrange(2, 100001), 'outcomes': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["variables_per_scenario"] > 5.0:
            over += 1
    return f'100 seeded sets: {over} have a variables per scenario above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'scenarios': 100, 'variables': 500, 'branches': 1000, 'outcomes': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

