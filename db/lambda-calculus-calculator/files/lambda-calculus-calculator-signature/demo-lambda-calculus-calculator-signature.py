"""Demo program for the Lambda Calculus Calculator Database (lambda-calculus-calculator-signature).
Run: python3 demo-lambda-calculus-calculator-signature.py
The calculator computes from the numbers given.
"""
# lambda-calculus-calculator-signature record 1: What A Lambda Calculus Calculator Is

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
    abstractions = inp.get("abstractions")
    applications = inp.get("applications")
    variables = inp.get("variables")
    reduction_steps = inp.get("reduction_steps")
    if not _is_whole(abstractions) or abstractions < 1 or abstractions > 1000:
        return {"error": "The abstractions must be a whole number from one to one thousand."}
    if not _is_whole(applications) or applications < 1 or applications > 100000:
        return {"error": "The applications must be a whole number from one to one hundred thousand."}
    if not _is_whole(variables) or variables < 1 or variables > 100:
        return {"error": "The variables must be a whole number from one to one hundred."}
    if not _is_whole(reduction_steps) or reduction_steps < 1 or reduction_steps > 100000:
        return {"error": "The reduction steps must be a whole number from one to one hundred thousand."}
    total = abstractions + applications + variables
    beta = min(reduction_steps, applications)
    remaining = applications - beta
    rate = _r5(beta / reduction_steps * 100)
    return {"abstractions": int(abstractions), "applications": int(applications), "variables": int(variables), "reduction_steps": int(reduction_steps),
            "total_terms": total, "beta_reductions": beta, "remaining_applications": remaining, "reduction_rate_pct": rate}
def _inputs_phrase(inp):
    return f"a lambda calculus calculator of {_fmt(inp.get('abstractions'))} abstractions, {_fmt(inp.get('applications'))} applications, {_fmt(inp.get('variables'))} variables, and {_fmt(inp.get('reduction_steps'))} reduction steps"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total terms is the abstractions plus the applications plus the variables, which is {_fmt(res['total_terms'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total terms is the abstractions plus the applications plus the variables, which is {_fmt(res['total_terms'])}.", f"The beta reductions is the smaller of the reduction steps and the applications, which is {_fmt(res['beta_reductions'])}.", f"The remaining applications is the applications minus the beta reductions, which is {_fmt(res['remaining_applications'])}."]
def alt_line(inp, res):
    return f"Check the total terms the other way: the beta reductions plus the remaining applications plus the abstractions plus the variables is {_fmt(res['beta_reductions'] + res['remaining_applications'] + res['abstractions'] + res['variables'])}, which is the total terms."
def alt_agrees(inp, res):
    return res["total_terms"] == res["beta_reductions"] + res["remaining_applications"] + res["abstractions"] + res["variables"]
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total terms {_fmt(res['total_terms'])}", f"beta reductions {_fmt(res['beta_reductions'])}", f"remaining applications {_fmt(res['remaining_applications'])}", f"reduction rate {_fmt(res['reduction_rate_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 1001)
        p = rng.randrange(1, 100001)
        v = rng.randrange(1, 101)
        if a + p + v > 1000:
            over += 1
    return f'100 seeded lambda terms: {over} with over one thousand total terms and {100 - over} at or under it.'

inputs = {'abstractions': 6, 'applications': 10, 'variables': 4, 'reduction_steps': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

