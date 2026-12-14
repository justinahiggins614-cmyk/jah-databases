"""Demo program for the Structural Equation Modeling Calculator Database (structural-equation-modeling-calculator-signature).
Run: python3 demo-structural-equation-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# structural-equation-modeling-calculator-signature record 1: What A Structural Equation Modeling Calculator Is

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
    paths = inp.get("paths")
    sample_size = inp.get("sample_size")
    if not _is_whole(variables) or variables < 2 or variables > 1000:
        return {"error": "The variables must be a whole number from two to one thousand."}
    if not _is_whole(paths) or paths < 1 or paths > 100000:
        return {"error": "The paths must be a whole number from one to one hundred thousand."}
    if not _is_whole(sample_size) or sample_size < 30 or sample_size > 10000000:
        return {"error": "The sample size must be a whole number from thirty to ten million."}
    if paths >= variables * (variables + 1) // 2:
        return {"error": "The paths must be fewer than the observed moments."}
    observed_moments = variables * (variables + 1) // 2
    degrees_freedom = observed_moments - paths
    paths_per_variable = _r5(paths / variables)
    sample_per_path = _r5(sample_size / paths)
    return {"variables": int(variables), "paths": int(paths), "sample_size": int(sample_size), "observed_moments": observed_moments, "degrees_freedom": degrees_freedom, "paths_per_variable": paths_per_variable, "sample_per_path": sample_per_path}
def _inputs_phrase(inp):
    return f"a model of {_fmt(inp.get('variables'))} variables with {_fmt(inp.get('paths'))} paths and a sample of {_fmt(inp.get('sample_size'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The observed moments are {_fmt(inp.get('variables'))} times {_fmt(inp.get('variables'))} plus one over two, which is {_fmt(res['observed_moments'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The observed moments is the variables times the variables plus one over two, which is {_fmt(res['observed_moments'])}." , f"The degrees of freedom is the moments minus the paths, which is {_fmt(res['degrees_freedom'])}." , f"The paths per variable is the paths over the variables, which is {_fmt(res['paths_per_variable'])}." ]
def alt_line(inp, res):
    return f"Check the freedom the other way: the moments minus the paths is {_fmt(_r5(res['observed_moments'] - res['paths']))}, which is the degrees of freedom." 
def alt_agrees(inp, res):
    return abs(_r5(res["observed_moments"] - res["paths"]) - res["degrees_freedom"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"observed moments {_fmt(res['observed_moments'])}", f"degrees of freedom {_fmt(res['degrees_freedom'])}", f"paths per variable {_fmt(res['paths_per_variable'])}", f"sample per path {_fmt(res['sample_per_path'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "variables": rng.randrange(2, 1001),
        "paths": rng.randrange(1, 100001),
        "sample_size": rng.randrange(30, 10000001),
        }
        res = calc_compute(inp)
        if "error" not in res and res["observed_moments"] > 55:
            over += 1
    return f'100 seeded structural equation modeling calculators: {over} with observed moments over fifty-five and {100 - over} at or under it.'

inputs = {'variables': 10, 'paths': 24, 'sample_size': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

