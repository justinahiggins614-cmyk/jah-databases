"""Demo program for the Factor Analysis Calculator Database (factor-analysis-calculator-signature).
Run: python3 demo-factor-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# factor-analysis-calculator-signature record 1: What A Factor Analysis Calculator Is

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
    factors = inp.get("factors")
    variance_explained_pct = inp.get("variance_explained_pct")
    if not _is_whole(variables) or variables < 2 or variables > 1000:
        return {"error": "The variables must be a whole number from two to one thousand."}
    if not _is_whole(factors) or factors < 1 or factors > 100:
        return {"error": "The factors must be a whole number from one to one hundred."}
    if not _is_num(variance_explained_pct) or variance_explained_pct < 0 or variance_explained_pct > 100:
        return {"error": "The variance explained must be a number from zero to one hundred."}
    if factors > variables:
        return {"error": "The factors must not exceed the variables."}
    variance_per_factor = _r5(variance_explained_pct / factors)
    residual_pct = _r5(100 - variance_explained_pct)
    avg_loading = _r5(math.sqrt(variance_explained_pct / 100 / factors))
    variables_per_factor = _r5(variables / factors)
    return {"variables": int(variables), "factors": int(factors), "variance_explained_pct": variance_explained_pct, "variance_per_factor": variance_per_factor, "residual_pct": residual_pct, "avg_loading": avg_loading, "variables_per_factor": variables_per_factor}
def _inputs_phrase(inp):
    return f"an analysis of {_fmt(inp.get('variables'))} variables with {_fmt(inp.get('factors'))} factors explaining {_fmt(inp.get('variance_explained_pct'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The variance per factor is {_fmt(inp.get('variance_explained_pct'))} over {_fmt(inp.get('factors'))}, which is {_fmt(res['variance_per_factor'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The variance per factor is the variance explained over the factors, which is {_fmt(res['variance_per_factor'])}." , f"The residual is one hundred minus the variance explained, which is {_fmt(res['residual_pct'])}." , f"The average loading is the square root of the variance explained over one hundred over the factors, which is {_fmt(res['avg_loading'])}." ]
def alt_line(inp, res):
    return f"Check the variance the other way: the variance explained plus the residual is {_fmt(_r5(res['variance_explained_pct'] + res['residual_pct']))}, which is one hundred." 
def alt_agrees(inp, res):
    return abs(_r5(res["variance_explained_pct"] + res["residual_pct"]) - 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"variance per factor {_fmt(res['variance_per_factor'])}", f"residual {_fmt(res['residual_pct'])}", f"average loading {_fmt(res['avg_loading'])}", f"variables per factor {_fmt(res['variables_per_factor'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "variables": rng.randrange(2, 1001),
        "factors": rng.randrange(1, 101),
        "variance_explained_pct": rng.randrange(0, 10001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["variance_per_factor"] > 10:
            over += 1
    return f'100 seeded factor analysis calculators: {over} with variance per factor over ten percent and {100 - over} at or under it.'

inputs = {'variables': 20, 'factors': 4, 'variance_explained_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

