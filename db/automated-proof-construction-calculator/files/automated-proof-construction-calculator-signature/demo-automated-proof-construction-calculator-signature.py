"""Demo program for the Automated Proof Construction Calculator Database (automated-proof-construction-calculator-signature).
Run: python3 demo-automated-proof-construction-calculator-signature.py
The calculator computes from the numbers given.
"""
# automated-proof-construction-calculator-signature record 1: What An Automated Proof Construction Calculator Is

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
    goals = inp.get("goals")
    steps = inp.get("steps")
    tactics = inp.get("tactics")
    solved = inp.get("solved")
    if not _is_whole(goals) or goals < 1 or goals > 10000:
        return {"error": "The goal count must be a whole number from one to ten thousand."}
    if not _is_whole(steps) or steps < 1 or steps > 100000:
        return {"error": "The step count must be a whole number from one to one hundred thousand."}
    if not _is_whole(tactics) or tactics < 1 or tactics > 1000:
        return {"error": "The tactic count must be a whole number from one to one thousand."}
    if not _is_whole(solved) or solved < 0 or solved > 10000:
        return {"error": "The solved count must be a whole number from zero to ten thousand."}
    steps_per_goal = _r5(inp.get("steps") / inp.get("goals") if inp.get("goals") > 0 else 0)
    tactics_per_goal = _r5(inp.get("tactics") / inp.get("goals") if inp.get("goals") > 0 else 0)
    solve_rate = _r5(inp.get("solved") / inp.get("goals") * 100 if inp.get("goals") > 0 else 0)
    total_work = _r5(inp.get("steps") * inp.get("tactics"))
    return {"goals": goals, "steps": steps, "tactics": tactics, "solved": solved, "steps_per_goal": steps_per_goal, "tactics_per_goal": tactics_per_goal, "solve_rate": solve_rate, "total_work": total_work}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('goals'))}, {_fmt(inp.get('steps'))}, {_fmt(inp.get('tactics'))}, and {_fmt(inp.get('solved'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The steps per goal is {_fmt(res['steps_per_goal'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The steps per goal are the steps over the goals, which is {_fmt(res['steps_per_goal'])}." , f"The tactics per goal are the tactics over the goals, which is {_fmt(res['tactics_per_goal'])}." , f"The solve rate is the solved over the goals, times one hundred, which is {_fmt(res['solve_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the steps per goal times the goals gives {_fmt(_r5(res['steps_per_goal'] * (inp.get('goals'))))} which is the step count." 
def alt_agrees(inp, res):
    return abs(_r5(res['steps_per_goal'] * (inp.get('goals'))) - (inp.get('steps'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"steps per goal {_fmt(res['steps_per_goal'])}", f"tactics per goal {_fmt(res['tactics_per_goal'])}", f"solve rate {_fmt(res['solve_rate'])}", f"total work {_fmt(res['total_work'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'goals': rng.randrange(1, 10001), 'steps': rng.randrange(1, 100001), 'tactics': rng.randrange(1, 1001), 'solved': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["steps_per_goal"] > 20.0:
            over += 1
    return f'100 seeded sets: {over} have a steps per goal above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'goals': 10, 'steps': 200, 'tactics': 6, 'solved': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

