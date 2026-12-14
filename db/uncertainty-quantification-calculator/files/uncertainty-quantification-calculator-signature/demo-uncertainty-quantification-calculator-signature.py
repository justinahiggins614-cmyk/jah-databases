"""Demo program for the Uncertainty Quantification Calculator Database (uncertainty-quantification-calculator-signature).
Run: python3 demo-uncertainty-quantification-calculator-signature.py
The calculator computes from the numbers given.
"""
# uncertainty-quantification-calculator-signature record 1: What An Uncertainty Quantification Calculator Is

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
    n = inp.get("samples")
    mu = inp.get("mean")
    sd = inp.get("std_dev")
    z = inp.get("z_value")
    if not _is_whole(n) or n < 1 or n > 100000:
        return {"error": "The samples must be a whole number from one to one hundred thousand."}
    if not _is_num(mu) or mu < -1000000 or mu > 1000000:
        return {"error": "The mean must be a number from negative one million to one million."}
    if not _is_num(sd) or sd < 0 or sd > 1000000:
        return {"error": "The standard deviation must be a number from zero to one million."}
    if not _is_num(z) or z < 0 or z > 10:
        return {"error": "The confidence value must be a number from zero to ten."}
    se = _r5(sd / math.sqrt(n))
    lower = _r5(mu - z * se)
    upper = _r5(mu + z * se)
    width = _r5(upper - lower)
    return {"samples": int(n), "mean": mu,
            "std_dev": sd, "z_value": z,
            "standard_error": se, "lower_bound": lower,
            "upper_bound": upper, "interval_width": width}
def _inputs_phrase(inp):
    return f"an uncertainty quantification of {_fmt(inp.get('samples'))} samples with mean {_fmt(inp.get('mean'))}, standard deviation {_fmt(inp.get('std_dev'))}, and confidence value {_fmt(inp.get('z_value'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The standard error is {_fmt(inp.get('std_dev'))} over the square root of {_fmt(inp.get('samples'))}, which is {_fmt(res['standard_error'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The standard error is {_fmt(inp.get('std_dev'))} over the square root of {_fmt(inp.get('samples'))}, which is {_fmt(res['standard_error'])}." , f"The lower bound is {_fmt(inp.get('mean'))} minus {_fmt(inp.get('z_value'))} times {_fmt(res['standard_error'])}, which is {_fmt(res['lower_bound'])}." , f"The upper bound is {_fmt(inp.get('mean'))} plus {_fmt(inp.get('z_value'))} times {_fmt(res['standard_error'])}, which is {_fmt(res['upper_bound'])}." ]
def alt_line(inp, res):
    return f"Check the width the other way: the interval width over two is {_fmt(_r5(res['interval_width'] / 2))}, which is the confidence value times the standard error." 
def alt_agrees(inp, res):
    return abs(_r5(res["interval_width"] / 2) - _r5(res["z_value"] * res["standard_error"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"standard error {_fmt(res['standard_error'])}", f"lower bound {_fmt(res['lower_bound'])}", f"upper bound {_fmt(res['upper_bound'])}", f"interval width {_fmt(res['interval_width'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 100001)
        sd = rng.randrange(0, 100000001) / 100
        if sd / math.sqrt(n) > 10:
            over += 1
    return f'100 seeded quantifications: {over} with a standard error over ten and {100 - over} at or under it.'

inputs = {'samples': 100, 'mean': 50, 'std_dev': 10, 'z_value': 1.96}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

