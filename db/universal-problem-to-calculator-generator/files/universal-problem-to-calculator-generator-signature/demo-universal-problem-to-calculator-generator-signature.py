"""Demo program for the Universal Problem To Calculator Generator Database (universal-problem-to-calculator-generator-signature).
Run: python3 demo-universal-problem-to-calculator-generator-signature.py
The calculator computes from the numbers given.
"""
# universal-problem-to-calculator-generator-signature record 1: What A Universal Problem To Calculator Generator Is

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
    problems = inp.get("problems")
    if not _is_whole(problems) or problems < 1 or problems > 10000:
        return {"error": "The problems must be a whole number from one to ten thousand."}
    problems = int(problems)
    steps_per_problem = inp.get("steps_per_problem")
    if not _is_whole(steps_per_problem) or steps_per_problem < 1 or steps_per_problem > 1000:
        return {"error": "The steps per problem must be a whole number from one to one thousand."}
    steps_per_problem = int(steps_per_problem)
    automation_pct = inp.get("automation_pct")
    if not _is_num(automation_pct) or automation_pct < 0 or automation_pct > 100:
        return {"error": "The automation share must be a number from zero to one hundred."}
    total_steps = _r5(problems * steps_per_problem)
    automated = _r5(total_steps * automation_pct / 100)
    manual = _r5(total_steps - automated)
    calculators_built = _r5(problems * automation_pct / 100)
    return {"problems": problems, "steps_per_problem": steps_per_problem, "automation_pct": automation_pct, "total_steps": total_steps, "automated": automated, "manual": manual, "calculators_built": calculators_built}
def _inputs_phrase(inp):
    return f"a universal problem to calculator calculator of {_fmt(inp.get('problems'))} problems, {_fmt(inp.get('steps_per_problem'))} steps, and {_fmt(inp.get('automation_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total steps are {_fmt(inp.get('problems'))} times {_fmt(inp.get('steps_per_problem'))}, which is {_fmt(res['total_steps'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total steps are {_fmt(inp.get('problems'))} times {_fmt(inp.get('steps_per_problem'))}, which is {_fmt(res['total_steps'])}." , f"The automated steps are {_fmt(res['total_steps'])} times {_fmt(inp.get('automation_pct'))} over one hundred, which is {_fmt(res['automated'])}." , f"The manual steps are {_fmt(res['total_steps'])} minus {_fmt(res['automated'])}, which is {_fmt(res['manual'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the automated plus the manual is {_fmt(_r5(res['automated'] + res['manual']))}, which is the total steps." 
def alt_agrees(inp, res):
    return abs(res["automated"] + res["manual"] - res["total_steps"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total steps {_fmt(res['total_steps'])}", f"automated steps {_fmt(res['automated'])}", f"manual steps {_fmt(res['manual'])}", f"calculators built {_fmt(res['calculators_built'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        problems = rng.randrange(1, 10001)
        steps_per_problem = rng.randrange(1, 1001)
        automation_pct = rng.randrange(0, 10001) / 100
        res = calc_compute({"problems": problems, "steps_per_problem": steps_per_problem, "automation_pct": automation_pct})
        if "error" not in res and res["total_steps"] > 1000.0:
            over += 1
    return f'100 seeded universal problem to calculator calculators: {over} with total steps over 1000 and {100 - over} at or under it.'

inputs = {'problems': 100, 'steps_per_problem': 10, 'automation_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

