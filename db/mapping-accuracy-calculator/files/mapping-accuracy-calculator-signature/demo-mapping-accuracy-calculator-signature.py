"""Demo program for the Mapping Accuracy Calculator Database (mapping-accuracy-calculator-signature).
Run: python3 demo-mapping-accuracy-calculator-signature.py
The calculator computes from the numbers given.
"""
# mapping-accuracy-calculator-signature record 1: What A Mapping Accuracy Calculator Is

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
    points = inp.get("points")
    total = inp.get("total_error")
    max_err = inp.get("max_error")
    tol = inp.get("tolerance")
    if not _is_whole(points) or points < 1 or points > 1000:
        return {"error": "The points must be a whole number from one to one thousand."}
    if not _is_num(total) or total < 0 or total > 100000:
        return {"error": "The total error must be a number from zero to one hundred thousand."}
    if not _is_num(max_err) or max_err < 0 or max_err > 1000:
        return {"error": "The largest single error must be a number from zero to one thousand."}
    if not _is_num(tol) or tol <= 0 or tol > 1000:
        return {"error": "The tolerance must be a number greater than zero and no more than one thousand."}
    mean = _r5(total / points)
    acc = _r5(100 * max(0, 1 - mean / tol))
    err_rate = _r5(100 - acc)
    margin = _r5(tol - mean)
    return {"points": int(points), "total_error": total, "max_error": max_err,
            "tolerance": tol, "mean_error": mean, "accuracy_pct": acc,
            "error_rate": err_rate, "error_margin": margin}
def _inputs_phrase(inp):
    return f"a map of {_fmt(inp.get('points'))} points with {_fmt(inp.get('total_error'))} metres of total error and a tolerance of {_fmt(inp.get('tolerance'))} metres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mean error is {_fmt(inp.get('total_error'))} over {_fmt(inp.get('points'))}, which is {_fmt(res['mean_error'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mean error is {_fmt(inp.get('total_error'))} over {_fmt(inp.get('points'))}, which is {_fmt(res['mean_error'])}." , f"The accuracy is one hundred times one minus {_fmt(res['mean_error'])} over {_fmt(inp.get('tolerance'))}, which is {_fmt(res['accuracy_pct'])}." , f"The error margin is {_fmt(inp.get('tolerance'))} minus {_fmt(res['mean_error'])}, which is {_fmt(res['error_margin'])}." ]
def alt_line(inp, res):
    return f"Check the accuracy the other way: the accuracy plus the error rate is {_fmt(_r5(res['accuracy_pct'] + res['error_rate']))}, one hundred." 
def alt_agrees(inp, res):
    return _r5(res["accuracy_pct"] + res["error_rate"]) == 100
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mean error {_fmt(res['mean_error'])}", f"accuracy {_fmt(res['accuracy_pct'])}", f"error rate {_fmt(res['error_rate'])}", f"error margin {_fmt(res['error_margin'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        pts = rng.randrange(1, 101)
        tot = rng.randrange(0, 101)
        if tot / pts < 1:
            over += 1
    return f'100 seeded maps: {over} with a mean error under one metre and {100 - over} at or over it.'

inputs = {'points': 100, 'total_error': 50, 'max_error': 2, 'tolerance': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

