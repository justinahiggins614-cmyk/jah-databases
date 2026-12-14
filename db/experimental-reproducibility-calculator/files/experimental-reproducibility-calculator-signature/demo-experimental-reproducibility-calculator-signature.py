"""Demo program for the Experimental Reproducibility Calculator Database (experimental-reproducibility-calculator-signature).
Run: python3 demo-experimental-reproducibility-calculator-signature.py
The calculator computes from the numbers given.
"""
# experimental-reproducibility-calculator-signature record 1: What An Experimental Reproducibility Calculator Is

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
    labs = inp.get("labs")
    mu = inp.get("mean")
    sd = inp.get("std_dev")
    b = inp.get("between_lab_sd")
    if not _is_whole(labs) or labs < 2 or labs > 1000:
        return {"error": "The labs must be a whole number from two to one thousand."}
    if not _is_num(mu) or mu < 0 or mu > 1000000:
        return {"error": "The mean must be a number from zero to one million."}
    if not _is_num(sd) or sd < 0 or sd > 1000000:
        return {"error": "The standard deviation must be a number from zero to one million."}
    if not _is_num(b) or b < 0 or b > 1000000:
        return {"error": "The between-lab deviation must be a number from zero to one million."}
    within = _r5(sd * sd)
    between = _r5(b * b)
    total = _r5(sd * sd + b * b)
    tsd = _r5(math.sqrt(total))
    return {"labs": int(labs), "mean": mu,
            "std_dev": sd, "between_lab_sd": b,
            "within_variance": within, "between_variance": between,
            "total_variance": total, "total_std_dev": tsd}
def _inputs_phrase(inp):
    return f"an experimental reproducibility of {_fmt(inp.get('labs'))} labs with mean {_fmt(inp.get('mean'))}, standard deviation {_fmt(inp.get('std_dev'))}, and between-lab deviation {_fmt(inp.get('between_lab_sd'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The within variance is {_fmt(inp.get('std_dev'))} squared, which is {_fmt(res['within_variance'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The within variance is {_fmt(inp.get('std_dev'))} squared, which is {_fmt(res['within_variance'])}." , f"The between variance is {_fmt(inp.get('between_lab_sd'))} squared, which is {_fmt(res['between_variance'])}." , f"The total variance is {_fmt(res['within_variance'])} plus {_fmt(res['between_variance'])}, which is {_fmt(res['total_variance'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: the within variance plus the between variance is {_fmt(_r5(res['within_variance'] + res['between_variance']))}, which is the total variance." 
def alt_agrees(inp, res):
    return abs(_r5(res["within_variance"] + res["between_variance"]) - res["total_variance"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"within variance {_fmt(res['within_variance'])}", f"between variance {_fmt(res['between_variance'])}", f"total variance {_fmt(res['total_variance'])}", f"total standard deviation {_fmt(res['total_std_dev'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sd = rng.randrange(0, 100000001) / 100
        b = rng.randrange(0, 100000001) / 100
        if sd * sd + b * b > 1000000:
            over += 1
    return f'100 seeded experiments: {over} with a total variance over one million and {100 - over} at or under it.'

inputs = {'labs': 4, 'mean': 100, 'std_dev': 2, 'between_lab_sd': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

