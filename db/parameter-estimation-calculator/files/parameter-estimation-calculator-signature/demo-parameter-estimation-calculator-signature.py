"""Demo program for the Parameter Estimation Calculator Database (parameter-estimation-calculator-signature).
Run: python3 demo-parameter-estimation-calculator-signature.py
The calculator computes from the numbers given.
"""
# parameter-estimation-calculator-signature record 1: What A Parameter Estimation Calculator Is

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
    s = inp.get("sum_value")
    ss = inp.get("sum_squares")
    z = inp.get("z_value")
    if not _is_whole(n) or n < 1 or n > 100000:
        return {"error": "The samples must be a whole number from one to one hundred thousand."}
    if not _is_num(s) or s < -1000000 or s > 1000000:
        return {"error": "The sum must be a number from negative one million to one million."}
    if not _is_num(ss) or ss < 0 or ss > 1000000000:
        return {"error": "The sum of squares must be a number from zero to one billion."}
    if not _is_num(z) or z < 0 or z > 10:
        return {"error": "The confidence value must be a number from zero to ten."}
    mean = _r5(s / n)
    var = _r5(max(0, ss / n - mean * mean))
    sd = _r5(math.sqrt(var))
    margin = _r5(z * sd / math.sqrt(n))
    return {"samples": int(n), "sum_value": s,
            "sum_squares": ss, "z_value": z,
            "mean": mean, "variance": var,
            "std_dev": sd, "margin": margin}
def _inputs_phrase(inp):
    return f"a parameter estimation of {_fmt(inp.get('samples'))} samples with sum {_fmt(inp.get('sum_value'))}, sum of squares {_fmt(inp.get('sum_squares'))}, and confidence value {_fmt(inp.get('z_value'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mean is {_fmt(inp.get('sum_value'))} over {_fmt(inp.get('samples'))}, which is {_fmt(res['mean'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mean is {_fmt(inp.get('sum_value'))} over {_fmt(inp.get('samples'))}, which is {_fmt(res['mean'])}." , f"The variance is {_fmt(inp.get('sum_squares'))} over {_fmt(inp.get('samples'))} minus the mean squared, which is {_fmt(res['variance'])}." , f"The standard deviation is the square root of {_fmt(res['variance'])}, which is {_fmt(res['std_dev'])}." ]
def alt_line(inp, res):
    return f"Check the mean the other way: the mean times the samples is {_fmt(_r5(res['mean'] * res['samples']))}, which is the sum." 
def alt_agrees(inp, res):
    return abs(_r5(res["mean"] * res["samples"]) - res["sum_value"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mean {_fmt(res['mean'])}", f"variance {_fmt(res['variance'])}", f"standard deviation {_fmt(res['std_dev'])}", f"margin {_fmt(res['margin'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 100001)
        ss = rng.randrange(0, 1000000001) / 100
        if ss / n > 1000:
            over += 1
    return f'100 seeded estimations: {over} with a variance over one thousand and {100 - over} at or under it.'

inputs = {'samples': 100, 'sum_value': 5000, 'sum_squares': 300000, 'z_value': 1.96}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

