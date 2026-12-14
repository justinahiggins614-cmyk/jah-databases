"""Demo program for the Response Surface Methodology Calculator Database (response-surface-methodology-calculator-signature).
Run: python3 demo-response-surface-methodology-calculator-signature.py
The calculator computes from the numbers given.
"""
# response-surface-methodology-calculator-signature record 1: What A Response Surface Methodology Calculator Is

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
    factors = inp.get("factors")
    points = inp.get("design_points")
    coeffs = inp.get("coefficients")
    reps = inp.get("replicates")
    if not _is_whole(factors) or factors < 1 or factors > 12:
        return {"error": "The factors must be a whole number from one to twelve."}
    if not _is_whole(points) or points < 1 or points > 10000:
        return {"error": "The design points must be a whole number from one to ten thousand."}
    if not _is_whole(coeffs) or coeffs < 1 or coeffs > 1000:
        return {"error": "The coefficients must be a whole number from one to one thousand."}
    if not _is_whole(reps) or reps < 1 or reps > 100:
        return {"error": "The replicates must be a whole number from one to one hundred."}
    ppf = _r5(points / factors)
    cpf = _r5(coeffs / factors)
    total = points * reps
    opc = _r5(total / coeffs)
    return {"factors": int(factors), "design_points": int(points),
            "coefficients": int(coeffs), "replicates": int(reps),
            "points_per_factor": ppf, "coefficients_per_factor": cpf,
            "total_observations": _r5(total), "observations_per_coefficient": opc}
def _inputs_phrase(inp):
    return f"a response surface of {_fmt(inp.get('factors'))} factors with {_fmt(inp.get('design_points'))} design points, {_fmt(inp.get('coefficients'))} coefficients, and {_fmt(inp.get('replicates'))} replicates" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The points per factor are {_fmt(inp.get('design_points'))} over {_fmt(inp.get('factors'))}, which is {_fmt(res['points_per_factor'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The points per factor are {_fmt(inp.get('design_points'))} over {_fmt(inp.get('factors'))}, which is {_fmt(res['points_per_factor'])}." , f"The coefficients per factor are {_fmt(inp.get('coefficients'))} over {_fmt(inp.get('factors'))}, which is {_fmt(res['coefficients_per_factor'])}." , f"The total observations are {_fmt(inp.get('design_points'))} times {_fmt(inp.get('replicates'))}, which is {_fmt(res['total_observations'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: the observations per coefficient times the coefficients is {_fmt(_r5(res['observations_per_coefficient'] * res['coefficients']))}, which is the total observations." 
def alt_agrees(inp, res):
    return abs(_r5(res["observations_per_coefficient"] * res["coefficients"]) - res["total_observations"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"points per factor {_fmt(res['points_per_factor'])}", f"coefficients per factor {_fmt(res['coefficients_per_factor'])}", f"total observations {_fmt(res['total_observations'])}", f"observations per coefficient {_fmt(res['observations_per_coefficient'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(1, 10001)
        if d > 1000:
            over += 1
    return f'100 seeded surfaces: {over} with more than one thousand design points and {100 - over} at or under it.'

inputs = {'factors': 4, 'design_points': 100, 'coefficients': 10, 'replicates': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

