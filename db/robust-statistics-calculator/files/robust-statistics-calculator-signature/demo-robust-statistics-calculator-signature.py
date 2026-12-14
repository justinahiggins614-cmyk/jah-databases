"""Demo program for the Robust Statistics Calculator Database (robust-statistics-calculator-signature).
Run: python3 demo-robust-statistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# robust-statistics-calculator-signature record 1: What A Robust Statistics Calculator Is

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
    samples = inp.get('samples')
    if not _is_whole(samples) or samples < 5 or samples > 10000:
        return {"error": 'The samples must be a whole number from five to ten thousand.'}
    median = inp.get('median')
    if not _is_num(median) or median < 0 or median > 1000:
        return {"error": 'The median must be a number from zero to one thousand.'}
    mad = inp.get('mad')
    if not _is_num(mad) or mad < 0 or mad > 1000:
        return {"error": 'The mad must be a number from zero to one thousand.'}
    sigma = _r5(mad * 1.4826)
    lower = _r5(median - 3 * mad)
    upper = _r5(median + 3 * mad)
    wrange = _r5(6 * mad)
    return {"samples": int(samples), "median": median, "mad": mad,
            "sigma_estimate": sigma, "lower_fence": lower,
            "upper_fence": upper, "winsorized_range": wrange}
def _inputs_phrase(inp):
    return f"a robust statistics of {_fmt(inp.get('samples'))} samples, median {_fmt(inp.get('median'))}, and MAD {_fmt(inp.get('mad'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sigma estimate is the MAD times one point four eight two six, which is {_fmt(res['sigma_estimate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The sigma estimate is {_fmt(inp.get('mad'))} times one point four eight two six, which is {_fmt(res['sigma_estimate'])}." , f"The lower fence is {_fmt(inp.get('median'))} minus three times {_fmt(inp.get('mad'))}, which is {_fmt(res['lower_fence'])}." , f"The upper fence is {_fmt(inp.get('median'))} plus three times {_fmt(inp.get('mad'))}, which is {_fmt(res['upper_fence'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the upper fence minus the lower fence is {_fmt(_r5(res['upper_fence'] - res['lower_fence']))}, which is the winsorized range." 
def alt_agrees(inp, res):
    return abs((res["upper_fence"] - res["lower_fence"]) - res["winsorized_range"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"sigma estimate {_fmt(res['sigma_estimate'])}", f"lower fence {_fmt(res['lower_fence'])}", f"upper fence {_fmt(res['upper_fence'])}", f"winsorized range {_fmt(res['winsorized_range'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        samples = rng.randrange(5, 10001)
        median = rng.randrange(0, 100001) / 100
        mad = rng.randrange(0, 100001) / 100
        r = calc_compute(dict(samples=samples, median=median, mad=mad))
        if r.get('sigma_estimate', 0) > 5.9304:
            over += 1
    return f'100 seeded robust Statistics Calculators: {over} with a sigma estimate over {_fmt(5.9304)} and {100 - over} at or under it.'

inputs = {'samples': 20, 'median': 50, 'mad': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

