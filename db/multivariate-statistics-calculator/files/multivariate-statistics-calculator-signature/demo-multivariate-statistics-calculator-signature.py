"""Demo program for the Multivariate Statistics Calculator Database (multivariate-statistics-calculator-signature).
Run: python3 demo-multivariate-statistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# multivariate-statistics-calculator-signature record 1: What A Multivariate Statistics Calculator Is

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
    variables = inp.get('variables')
    if not _is_whole(variables) or variables < 2 or variables > 100:
        return {"error": 'The variables must be a whole number from two to one hundred.'}
    samples = inp.get('samples')
    if not _is_whole(samples) or samples < 10 or samples > 10000:
        return {"error": 'The samples must be a whole number from ten to ten thousand.'}
    correlation = inp.get('correlation')
    if not _is_num(correlation) or correlation < -1 or correlation > 1:
        return {"error": 'The correlation must be a number from minus one to one.'}
    entries = variables * variables
    pairs = variables * (variables - 1) // 2
    spv = _r5(samples / variables)
    det = _r5((1 - correlation * correlation) ** (variables / 2))
    return {"variables": int(variables), "samples": int(samples),
            "correlation": correlation, "covariance_entries": entries,
            "correlation_pairs": pairs, "samples_per_variable": spv,
            "determinant_bound": det}
def _inputs_phrase(inp):
    return f"a multivariate statistics of {_fmt(inp.get('variables'))} variables, {_fmt(inp.get('samples'))} samples, and correlation {_fmt(inp.get('correlation'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The covariance entries are {_fmt(inp.get('variables'))} times {_fmt(inp.get('variables'))}, which is {_fmt(res['covariance_entries'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The covariance entries are {_fmt(inp.get('variables'))} times {_fmt(inp.get('variables'))}, which is {_fmt(res['covariance_entries'])}." , f"The correlation pairs are {_fmt(inp.get('variables'))} times {_fmt(inp.get('variables') - 1)} over two, which is {_fmt(res['correlation_pairs'])}." , f"The determinant bound is one minus the correlation squared to the variables over two, which is {_fmt(res['determinant_bound'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the samples per variable times the variables is {_fmt(_r5(res['samples_per_variable'] * res['variables']))}, which is the samples." 
def alt_agrees(inp, res):
    return abs(res["samples_per_variable"] * res["variables"] - res["samples"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"covariance entries {_fmt(res['covariance_entries'])}", f"correlation pairs {_fmt(res['correlation_pairs'])}", f"samples per variable {_fmt(res['samples_per_variable'])}", f"determinant bound {_fmt(res['determinant_bound'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        variables = rng.randrange(2, 101)
        samples = rng.randrange(10, 10001)
        correlation = rng.randrange(-100, 101) / 100
        r = calc_compute(dict(variables=variables, samples=samples, correlation=correlation))
        if r.get('covariance_entries', 0) > 16:
            over += 1
    return f'100 seeded multivariate Statistics Calculators: {over} with a covariance entries over {_fmt(16)} and {100 - over} at or under it.'

inputs = {'variables': 4, 'samples': 100, 'correlation': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

