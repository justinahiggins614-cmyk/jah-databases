"""Demo program for the Constraint Programming Calculator Database (constraint-programming-calculator-signature).
Run: python3 demo-constraint-programming-calculator-signature.py
The calculator computes from the numbers given.
"""
# constraint-programming-calculator-signature record 1: What A Constraint Programming Calculator Is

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
    variables = inp.get("variables")
    constraints = inp.get("constraints")
    domains = inp.get("domains")
    solutions = inp.get("solutions")
    if not _is_whole(variables) or variables < 1 or variables > 10000:
        return {"error": "The variable count must be a whole number from one to ten thousand."}
    if not _is_whole(constraints) or constraints < 1 or constraints > 100000:
        return {"error": "The constraint count must be a whole number from one to one hundred thousand."}
    if not _is_whole(domains) or domains < 1 or domains > 1000:
        return {"error": "The domain size must be a whole number from one to one thousand."}
    if not _is_whole(solutions) or solutions < 0 or solutions > 100000:
        return {"error": "The solution count must be a whole number from zero to one hundred thousand."}
    constraints_per_var = _r5(inp.get("constraints") / inp.get("variables") if inp.get("variables") > 0 else 0)
    solutions_per_var = _r5(inp.get("solutions") / inp.get("variables") if inp.get("variables") > 0 else 0)
    constraints_per_domain = _r5(inp.get("constraints") / inp.get("domains") if inp.get("domains") > 0 else 0)
    total_assignments = _r5(inp.get("variables") * inp.get("domains"))
    return {"variables": variables, "constraints": constraints, "domains": domains, "solutions": solutions, "constraints_per_var": constraints_per_var, "solutions_per_var": solutions_per_var, "constraints_per_domain": constraints_per_domain, "total_assignments": total_assignments}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('variables'))}, {_fmt(inp.get('constraints'))}, {_fmt(inp.get('domains'))}, and {_fmt(inp.get('solutions'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The constraints per variable is {_fmt(res['constraints_per_var'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The constraints per variable are the constraints over the variables, which is {_fmt(res['constraints_per_var'])}." , f"The solutions per variable are the solutions over the variables, which is {_fmt(res['solutions_per_var'])}." , f"The constraints per domain are the constraints over the domains, which is {_fmt(res['constraints_per_domain'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the constraints per variable times the variables gives {_fmt(_r5(res['constraints_per_var'] * (inp.get('variables'))))} which is the constraint count." 
def alt_agrees(inp, res):
    return abs(_r5(res['constraints_per_var'] * (inp.get('variables'))) - (inp.get('constraints'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"constraints per variable {_fmt(res['constraints_per_var'])}", f"solutions per variable {_fmt(res['solutions_per_var'])}", f"constraints per domain {_fmt(res['constraints_per_domain'])}", f"total assignments {_fmt(res['total_assignments'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'variables': rng.randrange(1, 10001), 'constraints': rng.randrange(1, 100001), 'domains': rng.randrange(1, 1001), 'solutions': rng.randrange(0, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["constraints_per_var"] > 5.0:
            over += 1
    return f'100 seeded sets: {over} have a constraints per variable above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'variables': 10, 'constraints': 50, 'domains': 4, 'solutions': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

