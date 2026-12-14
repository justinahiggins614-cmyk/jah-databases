"""Demo program for the Government Project Performance Calculator Database (government-project-performance-calculator-signature).
Run: python3 demo-government-project-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# government-project-performance-calculator-signature record 1: What A Government Project Performance Calculator Is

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
    projects = inp.get("projects")
    if not _is_whole(projects) or projects < 1 or projects > 10000:
        return {"error": "The projects must be a whole number from one to ten thousand."}
    projects = int(projects)
    on_time_pct = inp.get("on_time_pct")
    if not _is_num(on_time_pct) or on_time_pct < 0 or on_time_pct > 100:
        return {"error": "The on-time share must be a number from zero to one hundred."}
    budget = inp.get("budget")
    if not _is_num(budget) or budget < 1 or budget > 100000000:
        return {"error": "The budget must be a number from one to one hundred million."}
    on_time = _r5(projects * on_time_pct / 100)
    late = _r5(projects - on_time)
    budget_per_project = _r5(budget / projects)
    on_time_budget = _r5(budget * on_time_pct / 100)
    return {"projects": projects, "on_time_pct": on_time_pct, "budget": budget, "on_time": on_time, "late": late, "budget_per_project": budget_per_project, "on_time_budget": on_time_budget}
def _inputs_phrase(inp):
    return f"a government project performance calculator of {_fmt(inp.get('projects'))} projects, {_fmt(inp.get('on_time_pct'))} percent, and {_fmt(inp.get('budget'))} amount"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The on-time projects are {_fmt(inp.get('projects'))} times {_fmt(inp.get('on_time_pct'))} over one hundred, which is {_fmt(res['on_time'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The on-time projects are {_fmt(inp.get('projects'))} times {_fmt(inp.get('on_time_pct'))} over one hundred, which is {_fmt(res['on_time'])}." , f"The late projects are {_fmt(inp.get('projects'))} minus {_fmt(res['on_time'])}, which is {_fmt(res['late'])}." , f"The budget per project is {_fmt(inp.get('budget'))} over {_fmt(inp.get('projects'))}, which is {_fmt(res['budget_per_project'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the on-time plus the late is {_fmt(_r5(res['on_time'] + res['late']))}, which is the projects." 
def alt_agrees(inp, res):
    return abs(res["on_time"] + res["late"] - res["projects"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"on-time projects {_fmt(res['on_time'])}", f"late projects {_fmt(res['late'])}", f"budget per project {_fmt(res['budget_per_project'])}", f"on-time budget {_fmt(res['on_time_budget'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        projects = rng.randrange(1, 10001)
        on_time_pct = rng.randrange(0, 10001) / 100
        budget = rng.randrange(100, 10000000001) / 100
        res = calc_compute({"projects": projects, "on_time_pct": on_time_pct, "budget": budget})
        if "error" not in res and res["on_time"] > 40.0:
            over += 1
    return f'100 seeded government project performance calculators: {over} with on-time projects over 40 and {100 - over} at or under it.'

inputs = {'projects': 100, 'on_time_pct': 40, 'budget': 1000000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

