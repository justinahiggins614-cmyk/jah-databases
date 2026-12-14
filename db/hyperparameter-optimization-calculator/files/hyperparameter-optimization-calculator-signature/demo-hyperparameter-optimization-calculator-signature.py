"""Demo program for the Hyperparameter Optimization Calculator Database (hyperparameter-optimization-calculator-signature).
Run: python3 demo-hyperparameter-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# hyperparameter-optimization-calculator-signature record 1: What A Hyperparameter Optimization Calculator Is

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

def _fdiv(a, b):
    return a // b

def _pow(a, b):
    return pow(a, b)

def _isqrt(n):
    return math.isqrt(n)

def _sind(d):
    return math.sin(math.radians(d))

def _cosd(d):
    return math.cos(math.radians(d))

def _ceil_log2(n):
    return (n - 1).bit_length() if n > 1 else 0

def calc_compute(inp):
    trials = inp.get("trials")
    if not _is_whole(trials) or trials < 0 or trials > 100000:
        return {"error": "The trials must be a whole number from zero to one hundred thousand."}
    trials = int(trials)
    hyperparameters = inp.get("hyperparameters")
    if not _is_whole(hyperparameters) or hyperparameters < 1 or hyperparameters > 100:
        return {"error": "The hyperparameters must be a whole number from one to one hundred."}
    hyperparameters = int(hyperparameters)
    values_each = inp.get("values_each")
    if not _is_whole(values_each) or values_each < 1 or values_each > 1000:
        return {"error": "The values per hyperparameter must be a whole number from one to one thousand."}
    values_each = int(values_each)
    search_space = _pow(values_each, hyperparameters)
    coverage_percent = _r5(100 * trials / search_space)
    trials_per_parameter = _r5(trials / hyperparameters)
    values_total = hyperparameters * values_each
    return {"trials": trials, "hyperparameters": hyperparameters, "values_each": values_each, "search_space": search_space, "coverage_percent": coverage_percent, "trials_per_parameter": trials_per_parameter, "values_total": values_total}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('trials'))} trials over {_fmt(inp.get('hyperparameters'))} hyperparameters with {_fmt(inp.get('values_each'))} values each"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The search space is {_fmt(inp.get('values_each'))} to the power of {_fmt(inp.get('hyperparameters'))}, which is {_fmt(res['search_space'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The search space is {_fmt(inp.get('values_each'))} to the power of {_fmt(inp.get('hyperparameters'))}, which is {_fmt(res['search_space'])}.",
            f"The coverage percent is {_fmt(inp.get('trials'))} over the search space, times one hundred, which is {_fmt(res['coverage_percent'])}.",
            f"The trials per parameter are {_fmt(inp.get('trials'))} over {_fmt(inp.get('hyperparameters'))}, which is {_fmt(res['trials_per_parameter'])}."]

def alt_line(inp, res):
    return f"Add them back: the hyperparameters times the values each are {_fmt(res['values_total'])} values in all."

def alt_agrees(inp, res):
    return int(inp.get("hyperparameters")) * int(inp.get("values_each")) == res["values_total"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"search space {_fmt(res['search_space'])}",
            f"coverage percent {_fmt(res['coverage_percent'])}",
            f"trials per parameter {_fmt(res['trials_per_parameter'])}",
            f"values total {_fmt(res['values_total'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(0, 101)
        s = rng.randrange(10, 10001)
        if t * 100 // s < 1:
            over += 1
    return f"100 seeded searches: {over} under one percent coverage and {100 - over} at or over it."

inputs = {'trials': 50, 'hyperparameters': 4, 'values_each': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

