"""Demo program for the Extreme Scenario Stress Tester Database (extreme-scenario-stress-tester-signature).
Run: python3 demo-extreme-scenario-stress-tester-signature.py
The calculator computes from the numbers given.
"""
# extreme-scenario-stress-tester-signature record 1: What An Extreme Scenario Stress Tester Is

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
    shocks = inp.get("shocks")
    losses = inp.get("losses")
    systems = inp.get("systems")
    if not _is_whole(scenarios) or scenarios < 2 or scenarios > 1000:
        return {"error": "The scenario count must be a whole number from two to one thousand."}
    if not _is_whole(shocks) or shocks < 2 or shocks > 10000:
        return {"error": "The shock count must be a whole number from two to ten thousand."}
    if not _is_whole(losses) or losses < 2 or losses > 100000:
        return {"error": "The loss count must be a whole number from two to one hundred thousand."}
    if not _is_whole(systems) or systems < 2 or systems > 1000:
        return {"error": "The system count must be a whole number from two to one thousand."}
    shocks_per_scenario = _r5(inp.get("shocks") / inp.get("scenarios") if inp.get("scenarios") > 0 else 0)
    losses_per_shock = _r5(inp.get("losses") / inp.get("shocks") if inp.get("shocks") > 0 else 0)
    systems_per_scenario = _r5(inp.get("systems") / inp.get("scenarios") if inp.get("scenarios") > 0 else 0)
    total_impacts = _r5(inp.get("shocks") + inp.get("losses"))
    return {"scenarios": scenarios, "shocks": shocks, "losses": losses, "systems": systems, "shocks_per_scenario": shocks_per_scenario, "losses_per_shock": losses_per_shock, "systems_per_scenario": systems_per_scenario, "total_impacts": total_impacts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('scenarios'))}, {_fmt(inp.get('shocks'))}, {_fmt(inp.get('losses'))}, and {_fmt(inp.get('systems'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The shocks per scenario is {_fmt(res['shocks_per_scenario'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The shocks per scenario are the shocks over the scenarios, which is {_fmt(res['shocks_per_scenario'])}." , f"The losses per shock are the losses over the shocks, which is {_fmt(res['losses_per_shock'])}." , f"The systems per scenario are the systems over the scenarios, which is {_fmt(res['systems_per_scenario'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the shocks per scenario times the scenarios gives {_fmt(_r5(res['shocks_per_scenario'] * (inp.get('scenarios'))))} which is the shock count." 
def alt_agrees(inp, res):
    return abs(_r5(res['shocks_per_scenario'] * (inp.get('scenarios'))) - (inp.get('shocks'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"shocks per scenario {_fmt(res['shocks_per_scenario'])}", f"losses per shock {_fmt(res['losses_per_shock'])}", f"systems per scenario {_fmt(res['systems_per_scenario'])}", f"total impacts {_fmt(res['total_impacts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'scenarios': rng.randrange(2, 1001), 'shocks': rng.randrange(2, 10001), 'losses': rng.randrange(2, 100001), 'systems': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["shocks_per_scenario"] > 5.0:
            over += 1
    return f'100 seeded sets: {over} have a shocks per scenario above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'scenarios': 20, 'shocks': 100, 'losses': 500, 'systems': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

