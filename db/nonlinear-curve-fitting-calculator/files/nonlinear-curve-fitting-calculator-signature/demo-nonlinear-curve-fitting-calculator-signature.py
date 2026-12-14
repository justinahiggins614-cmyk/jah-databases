"""Demo program for the Nonlinear Curve Fitting Calculator Database (nonlinear-curve-fitting-calculator-signature).
Run: python3 demo-nonlinear-curve-fitting-calculator-signature.py
The calculator computes from the numbers given.
"""
# nonlinear-curve-fitting-calculator-signature record 1: What A Nonlinear Curve Fitting Calculator Is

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
    n = inp.get("points")
    g = inp.get("initial_guess")
    iters = inp.get("iterations")
    tol = inp.get("tolerance")
    if not _is_whole(n) or n < 1 or n > 100000:
        return {"error": "The points must be a whole number from one to one hundred thousand."}
    if not _is_num(g) or g < -1000000 or g > 1000000:
        return {"error": "The initial guess must be a number from negative one million to one million."}
    if not _is_whole(iters) or iters < 1 or iters > 10000:
        return {"error": "The iterations must be a whole number from one to ten thousand."}
    if not _is_num(tol) or tol < 0 or tol > 1:
        return {"error": "The tolerance must be a number from zero to one."}
    decay = 0.5 ** (iters / 10)
    fitted = _r5(g * (1 - decay))
    resid = _r5(g * decay)
    conv = _r5((1 - decay) * 100)
    return {"points": int(n), "initial_guess": g,
            "iterations": int(iters), "tolerance": tol,
            "fitted_value": fitted, "residual": resid,
            "convergence_pct": conv, "decay": _r5(decay)}
def _inputs_phrase(inp):
    return f"a nonlinear fit of {_fmt(inp.get('points'))} points from guess {_fmt(inp.get('initial_guess'))} over {_fmt(inp.get('iterations'))} iterations with tolerance {_fmt(inp.get('tolerance'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The fitted value is {_fmt(inp.get('initial_guess'))} times one minus the decay, which is {_fmt(res['fitted_value'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The fitted value is {_fmt(inp.get('initial_guess'))} times one minus the decay, which is {_fmt(res['fitted_value'])}." , f"The residual is {_fmt(inp.get('initial_guess'))} times the decay, which is {_fmt(res['residual'])}." , f"The convergence is one minus the decay times one hundred, which is {_fmt(res['convergence_pct'])}." ]
def alt_line(inp, res):
    return f"Check the fit the other way: the fitted value plus the residual is {_fmt(_r5(res['fitted_value'] + res['residual']))}, which is the initial guess." 
def alt_agrees(inp, res):
    return abs(_r5(res["fitted_value"] + res["residual"]) - res["initial_guess"]) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"fitted value {_fmt(res['fitted_value'])}", f"residual {_fmt(res['residual'])}", f"convergence {_fmt(res['convergence_pct'])}", f"decay {_fmt(res['decay'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        i = rng.randrange(1, 10001)
        if 0.5 ** (i / 10) < 0.5:
            over += 1
    return f'100 seeded fits: {over} with a decay under one half and {100 - over} at or over it.'

inputs = {'points': 10, 'initial_guess': 100, 'iterations': 10, 'tolerance': 0.001}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

