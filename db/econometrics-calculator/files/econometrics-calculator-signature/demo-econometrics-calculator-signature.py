"""Demo program for the Econometrics Calculator Database (econometrics-calculator-signature).
Run: python3 demo-econometrics-calculator-signature.py
The calculator computes from the numbers given.
"""
# econometrics-calculator-signature record 1: What An Econometrics Calculator Is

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
    observations = inp.get('observations')
    if not _is_whole(observations) or observations < 10 or observations > 100000:
        return {"error": 'The observations must be a whole number from ten to one hundred thousand.'}
    variables = inp.get('variables')
    if not _is_whole(variables) or variables < 1 or variables > 100:
        return {"error": 'The variables must be a whole number from one to one hundred.'}
    r_squared = inp.get('r_squared')
    if not _is_num(r_squared) or r_squared < 0 or r_squared > 1:
        return {"error": 'The r squared must be a number from zero to one.'}
    df = max(1, observations - variables)
    adj = _r5(1 - (1 - r_squared) * (observations - 1) / df)
    se = _r5(math.sqrt((1 - r_squared) / df))
    opv = _r5(observations / variables)
    return {"observations": int(observations), "variables": int(variables),
            "r_squared": r_squared, "degrees_freedom": df,
            "adjusted_r2": adj, "standard_error": se,
            "observations_per_variable": opv}
def _inputs_phrase(inp):
    return f"an econometrics of {_fmt(inp.get('observations'))} observations, {_fmt(inp.get('variables'))} variables, and r squared {_fmt(inp.get('r_squared'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The degrees of freedom are {_fmt(inp.get('observations'))} minus {_fmt(inp.get('variables'))}, which is {_fmt(res['degrees_freedom'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The degrees of freedom are {_fmt(inp.get('observations'))} minus {_fmt(inp.get('variables'))}, which is {_fmt(res['degrees_freedom'])}." , f"The adjusted r squared is one minus one minus the r squared times the observations minus one over the degrees of freedom, which is {_fmt(res['adjusted_r2'])}." , f"The observations per variable are {_fmt(inp.get('observations'))} over {_fmt(inp.get('variables'))}, which is {_fmt(res['observations_per_variable'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the degrees of freedom plus the variables is {_fmt(_r5(res['degrees_freedom'] + res['variables']))}, which is the observations." 
def alt_agrees(inp, res):
    return abs((res["degrees_freedom"] + res["variables"]) - res["observations"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"degrees of freedom {_fmt(res['degrees_freedom'])}", f"adjusted r2 {_fmt(res['adjusted_r2'])}", f"standard error {_fmt(res['standard_error'])}", f"observations per variable {_fmt(res['observations_per_variable'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        observations = rng.randrange(10, 100001)
        variables = rng.randrange(1, 101)
        r_squared = rng.randrange(0, 101) / 100
        r = calc_compute(dict(observations=observations, variables=variables, r_squared=r_squared))
        if r.get('degrees_freedom', 0) > 96:
            over += 1
    return f'100 seeded econometrics Calculators: {over} with a degrees of freedom over {_fmt(96)} and {100 - over} at or under it.'

inputs = {'observations': 100, 'variables': 4, 'r_squared': 0.08}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

