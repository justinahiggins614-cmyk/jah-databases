"""Demo program for the Government Research Portfolio Calculator Database (government-research-portfolio-calculator-signature).
Run: python3 demo-government-research-portfolio-calculator-signature.py
The calculator computes from the numbers given.
"""
# government-research-portfolio-calculator-signature record 1: What A Government Research Portfolio Calculator Is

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
    proj = inp.get("projects")
    bud = inp.get("budget")
    rate = inp.get("success_rate")
    if not _is_whole(proj) or proj < 5 or proj > 200:
        return {"error": "The projects must be a whole number from five to two hundred."}
    if not _is_num(bud) or bud < 1 or bud > 10000:
        return {"error": "The budget must be a number from one to ten thousand."}
    if not _is_num(rate) or rate < 0.01 or rate > 1:
        return {"error": "The success rate must be a number from one hundredth to one."}
    per = _r5(bud / proj)
    succ = _r5(proj * rate)
    cost = _r5(bud / succ)
    yld = _r5(succ / proj * 100)
    return {"projects": proj, "budget": bud, "success_rate": rate,
            "funding_per_project": per, "expected_successes": succ,
            "cost_per_success": cost, "portfolio_yield": yld}
def _inputs_phrase(inp):
    return f"a portfolio of {_fmt(inp.get('projects'))} projects with a budget of {_fmt(inp.get('budget'))} millions and a success rate of {_fmt(inp.get('success_rate'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The funding per project is {_fmt(inp.get('budget'))} over {_fmt(inp.get('projects'))}, which is {_fmt(res['funding_per_project'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The funding per project is {_fmt(inp.get('budget'))} over {_fmt(inp.get('projects'))}, which is {_fmt(res['funding_per_project'])}." , f"The expected successes are {_fmt(inp.get('projects'))} times {_fmt(inp.get('success_rate'))}, which is {_fmt(res['expected_successes'])}." , f"The cost per success is {_fmt(inp.get('budget'))} over {_fmt(res['expected_successes'])}, which is {_fmt(res['cost_per_success'])}." ]
def alt_line(inp, res):
    return f"Check the cost per success the other way: the funding per project over the success rate is {_fmt(_r5(res['funding_per_project'] / res['success_rate']))}, which is close to the cost per success." 
def alt_agrees(inp, res):
    return abs(res["cost_per_success"] - res["funding_per_project"] / res["success_rate"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"funding per project {_fmt(res['funding_per_project'])}", f"expected successes {_fmt(res['expected_successes'])}", f"cost per success {_fmt(res['cost_per_success'])}", f"portfolio yield {_fmt(res['portfolio_yield'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"projects": rng.randrange(5, 201), "budget": rng.randrange(100, 1000001) / 100, "success_rate": rng.randrange(1, 101) / 100}
        res = calc_compute(inp)
        if res["portfolio_yield"] > 50:
            over += 1
    return f'100 seeded government research portfolio calculators: {over} over fifty in yield and {100 - over} at or under fifty in yield.'

inputs = {'projects': 40, 'budget': 200, 'success_rate': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

