"""Demo program for the Experimental Repeatability Calculator Database (experimental-repeatability-calculator-signature).
Run: python3 demo-experimental-repeatability-calculator-signature.py
The calculator computes from the numbers given.
"""
# experimental-repeatability-calculator-signature record 1: What An Experimental Repeatability Calculator Is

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
    trials = inp.get("trials")
    mu = inp.get("mean")
    sd = inp.get("std_dev")
    d = inp.get("max_diff")
    if not _is_whole(trials) or trials < 1 or trials > 100000:
        return {"error": "The trials must be a whole number from one to one hundred thousand."}
    if not _is_num(mu) or mu < 0 or mu > 1000000:
        return {"error": "The mean must be a number from zero to one million."}
    if not _is_num(sd) or sd < 0 or sd > 1000000:
        return {"error": "The standard deviation must be a number from zero to one million."}
    if not _is_num(d) or d < 0 or d > 1000000:
        return {"error": "The maximum difference must be a number from zero to one million."}
    var = _r5(sd * sd)
    se = _r5(sd / math.sqrt(trials))
    limit = _r5(2.8 * sd)
    pct = _r5(d / mu * 100) if mu != 0 else 0.0
    return {"trials": int(trials), "mean": mu,
            "std_dev": sd, "max_diff": d,
            "variance": var, "standard_error": se,
            "repeatability_limit": limit, "repeatability_pct": pct}
def _inputs_phrase(inp):
    return f"an experimental repeatability of {_fmt(inp.get('trials'))} trials with mean {_fmt(inp.get('mean'))}, standard deviation {_fmt(inp.get('std_dev'))}, and maximum difference {_fmt(inp.get('max_diff'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The variance is {_fmt(inp.get('std_dev'))} squared, which is {_fmt(res['variance'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The variance is {_fmt(inp.get('std_dev'))} squared, which is {_fmt(res['variance'])}." , f"The standard error is {_fmt(inp.get('std_dev'))} over the square root of {_fmt(inp.get('trials'))}, which is {_fmt(res['standard_error'])}." , f"The repeatability limit is two point eight times {_fmt(inp.get('std_dev'))}, which is {_fmt(res['repeatability_limit'])}." ]
def alt_line(inp, res):
    return f"Check the limit the other way: the repeatability limit over two point eight is {_fmt(_r5(res['repeatability_limit'] / 2.8))}, which is the standard deviation." 
def alt_agrees(inp, res):
    return abs(_r5(res["repeatability_limit"] / 2.8) - res["std_dev"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"variance {_fmt(res['variance'])}", f"standard error {_fmt(res['standard_error'])}", f"repeatability limit {_fmt(res['repeatability_limit'])}", f"repeatability {_fmt(res['repeatability_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sd = rng.randrange(0, 100000001) / 100
        if 2.8 * sd > 100:
            over += 1
    return f'100 seeded experiments: {over} with a repeatability limit over one hundred and {100 - over} at or under it.'

inputs = {'trials': 16, 'mean': 100, 'std_dev': 2, 'max_diff': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

