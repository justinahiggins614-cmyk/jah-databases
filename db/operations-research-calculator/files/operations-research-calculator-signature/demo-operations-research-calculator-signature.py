"""Demo program for the Operations Research Calculator Database (operations-research-calculator-signature).
Run: python3 demo-operations-research-calculator-signature.py
The calculator computes from the numbers given.
"""
# operations-research-calculator-signature record 1: What An Operations Research Calculator Is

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
    variables = inp.get('variables')
    if not _is_whole(variables) or variables < 1 or variables > 100:
        return {"error": 'The variables must be a whole number from one to one hundred.'}
    constraints = inp.get('constraints')
    if not _is_whole(constraints) or constraints < 1 or constraints > 100:
        return {"error": 'The constraints must be a whole number from one to one hundred.'}
    objective = inp.get('objective')
    if not _is_num(objective) or objective < 0.1 or objective > 100000:
        return {"error": 'The objective must be a number from one tenth to one hundred thousand.'}
    entries = variables * constraints
    basic = math.comb(variables + constraints, variables)
    iters = variables + constraints
    opv = _r5(objective / variables)
    return {"variables": int(variables), "constraints": int(constraints),
            "objective": objective, "tableau_entries": entries,
            "basic_solutions": basic, "iterations_bound": iters,
            "objective_per_variable": opv}
def _inputs_phrase(inp):
    return f"an operations research of {_fmt(inp.get('variables'))} variables, {_fmt(inp.get('constraints'))} constraints, and objective {_fmt(inp.get('objective'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tableau entries are {_fmt(inp.get('variables'))} times {_fmt(inp.get('constraints'))}, which is {_fmt(res['tableau_entries'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tableau entries are {_fmt(inp.get('variables'))} times {_fmt(inp.get('constraints'))}, which is {_fmt(res['tableau_entries'])}." , f"The basic solutions are {_fmt(inp.get('variables') + inp.get('constraints'))} choose {_fmt(inp.get('variables'))}, which is {_fmt(res['basic_solutions'])}." , f"The objective per variable is {_fmt(inp.get('objective'))} over {_fmt(inp.get('variables'))}, which is {_fmt(res['objective_per_variable'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the objective per variable times the variables is {_fmt(_r5(res['objective_per_variable'] * res['variables']))}, which is the objective." 
def alt_agrees(inp, res):
    return abs(res["objective_per_variable"] * res["variables"] - res["objective"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tableau entries {_fmt(res['tableau_entries'])}", f"basic solutions {_fmt(res['basic_solutions'])}", f"iterations bound {_fmt(res['iterations_bound'])}", f"objective per variable {_fmt(res['objective_per_variable'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        variables = rng.randrange(1, 101)
        constraints = rng.randrange(1, 101)
        objective = rng.randrange(10, 10000001) / 100
        r = calc_compute(dict(variables=variables, constraints=constraints, objective=objective))
        if r.get('tableau_entries', 0) > 80:
            over += 1
    return f'100 seeded operations Research Calculators: {over} with a tableau entries over {_fmt(80)} and {100 - over} at or under it.'

inputs = {'variables': 10, 'constraints': 8, 'objective': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

