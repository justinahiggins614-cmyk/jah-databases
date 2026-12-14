"""Demo program for the Measurement Precision Calculator Database (measurement-precision-calculator-signature).
Run: python3 demo-measurement-precision-calculator-signature.py
The calculator computes from the numbers given.
"""
# measurement-precision-calculator-signature record 1: What A Measurement Precision Calculator Is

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
    mean = inp.get("mean")
    sd = inp.get("std_dev")
    trials = inp.get("trials")
    rng = inp.get("range_value")
    if not _is_num(mean) or mean < 0 or mean > 1000000:
        return {"error": "The mean must be a number from zero to one million."}
    if not _is_num(sd) or sd < 0 or sd > 1000000:
        return {"error": "The standard deviation must be a number from zero to one million."}
    if not _is_whole(trials) or trials < 1 or trials > 100000:
        return {"error": "The trials must be a whole number from one to one hundred thousand."}
    if not _is_num(rng) or rng < 0 or rng > 1000000:
        return {"error": "The range must be a number from zero to one million."}
    var = _r5(sd * sd)
    cv = _r5(sd / mean * 100) if mean != 0 else 0.0
    se = _r5(sd / math.sqrt(trials))
    prec = _r5(100 - cv)
    return {"mean": mean, "std_dev": sd,
            "trials": int(trials), "range_value": rng,
            "variance": var, "coefficient_of_variation_pct": cv,
            "standard_error": se, "precision_pct": prec}
def _inputs_phrase(inp):
    return f"a measurement of mean {_fmt(inp.get('mean'))} and standard deviation {_fmt(inp.get('std_dev'))} over {_fmt(inp.get('trials'))} trials with range {_fmt(inp.get('range_value'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The variance is {_fmt(inp.get('std_dev'))} squared, which is {_fmt(res['variance'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The variance is {_fmt(inp.get('std_dev'))} squared, which is {_fmt(res['variance'])}." , f"The coefficient of variation is {_fmt(inp.get('std_dev'))} over {_fmt(inp.get('mean'))} times one hundred, which is {_fmt(res['coefficient_of_variation_pct'])}." , f"The standard error is {_fmt(inp.get('std_dev'))} over the square root of {_fmt(inp.get('trials'))}, which is {_fmt(res['standard_error'])}." ]
def alt_line(inp, res):
    return f"Check the precision the other way: the precision plus the coefficient of variation is {_fmt(_r5(res['precision_pct'] + res['coefficient_of_variation_pct']))}, which is one hundred." 
def alt_agrees(inp, res):
    return abs(_r5(res["precision_pct"] + res["coefficient_of_variation_pct"]) - 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"variance {_fmt(res['variance'])}", f"coefficient of variation {_fmt(res['coefficient_of_variation_pct'])}", f"standard error {_fmt(res['standard_error'])}", f"precision {_fmt(res['precision_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        mu = rng.randrange(1, 100000001) / 100
        sd = rng.randrange(0, 100000001) / 100
        if sd / mu * 100 > 10:
            over += 1
    return f'100 seeded measurements: {over} with a coefficient of variation over ten and {100 - over} at or under it.'

inputs = {'mean': 100, 'std_dev': 5, 'trials': 16, 'range_value': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

