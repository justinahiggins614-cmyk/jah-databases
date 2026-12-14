"""Demo program for the Public Infrastructure Cost Calculator Database (public-infrastructure-cost-calculator-signature).
Run: python3 demo-public-infrastructure-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# public-infrastructure-cost-calculator-signature record 1: What A Public Infrastructure Cost Calculator Is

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
    cost_per_project = inp.get("cost_per_project")
    if not _is_num(cost_per_project) or cost_per_project < 1 or cost_per_project > 100000000:
        return {"error": "The cost per project must be a number from one to one hundred million."}
    years = inp.get("years")
    if not _is_num(years) or years < 1 or years > 50:
        return {"error": "The years must be a number from one to fifty."}
    total_cost = _r5(projects * cost_per_project)
    annual_cost = _r5(total_cost / years)
    monthly_cost = _r5(annual_cost / 12)
    cost_per_year_per_project = _r5(cost_per_project / years)
    return {"projects": projects, "cost_per_project": cost_per_project, "years": years, "total_cost": total_cost, "annual_cost": annual_cost, "monthly_cost": monthly_cost, "cost_per_year_per_project": cost_per_year_per_project}
def _inputs_phrase(inp):
    return f"a public infrastructure cost calculator of {_fmt(inp.get('projects'))} projects, {_fmt(inp.get('cost_per_project'))} amount, and {_fmt(inp.get('years'))} years"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total cost is {_fmt(inp.get('projects'))} times {_fmt(inp.get('cost_per_project'))}, which is {_fmt(res['total_cost'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total cost is {_fmt(inp.get('projects'))} times {_fmt(inp.get('cost_per_project'))}, which is {_fmt(res['total_cost'])}." , f"The annual cost is {_fmt(res['total_cost'])} over {_fmt(inp.get('years'))}, which is {_fmt(res['annual_cost'])}." , f"The monthly cost is {_fmt(res['annual_cost'])} over twelve, which is {_fmt(res['monthly_cost'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the annual cost times the years is {_fmt(_r5(res['annual_cost'] * res['years']))}, which is the total cost." 
def alt_agrees(inp, res):
    return abs(res["annual_cost"] * res["years"] - res["total_cost"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total cost {_fmt(res['total_cost'])}", f"annual cost {_fmt(res['annual_cost'])}", f"monthly cost {_fmt(res['monthly_cost'])}", f"cost per year per project {_fmt(res['cost_per_year_per_project'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        projects = rng.randrange(1, 10001)
        cost_per_project = rng.randrange(100, 10000000001) / 100
        years = rng.randrange(100, 5001) / 100
        res = calc_compute({"projects": projects, "cost_per_project": cost_per_project, "years": years})
        if "error" not in res and res["total_cost"] > 1000000.0:
            over += 1
    return f'100 seeded public infrastructure cost calculators: {over} with total cost over 1000000 and {100 - over} at or under it.'

inputs = {'projects': 10, 'cost_per_project': 100000, 'years': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

