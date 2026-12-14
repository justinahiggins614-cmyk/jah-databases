"""Demo program for the Distribution Theory Calculator Database (distribution-theory-calculator-signature).
Run: python3 demo-distribution-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# distribution-theory-calculator-signature record 1: What A Distribution Theory Calculator Is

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
    std = inp.get("std")
    x = inp.get("x")
    if not _is_num(mean) or mean < -1000 or mean > 1000:
        return {"error": "The mean must be a number from -1000 to 1000."}
    if not _is_num(std) or std < 0.1 or std > 1000:
        return {"error": "The standard deviation must be a number from 0.1 to 1000."}
    if not _is_num(x) or x < -1000 or x > 1000:
        return {"error": "The value must be a number from -1000 to 1000."}
    z_u = (x - mean) / std
    z_score = _r5(z_u)
    pdf = _r5(math.exp(-z_u * z_u / 2) / (std * math.sqrt(2 * math.pi)))
    likelihood_ratio = _r5(math.exp(-z_u * z_u / 2))
    density_at_mean = _r5(1 / (std * math.sqrt(2 * math.pi)))
    return {"mean": mean, "std": std, "x": x, "z_score": z_score, "pdf": pdf, "likelihood_ratio": likelihood_ratio, "density_at_mean": density_at_mean}
def _inputs_phrase(inp):
    return f"a distribution theory calculator with mean {_fmt(inp.get('mean'))}, standard deviation {_fmt(inp.get('std'))} and value {_fmt(inp.get('x'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The z score is {_fmt(res['z_score'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The z score is {_fmt(res['z_score'])}.", f"The density is {_fmt(res['pdf'])}.", f"The likelihood ratio is {_fmt(res['likelihood_ratio'])}."]
def alt_line(inp, res):
    return f"Check the z score the other way: the z score times the standard deviation plus the mean is {_fmt(_r5(res['z_score'] * res['std'] + res['mean']))}, which is the value."
def alt_agrees(inp, res):
    return abs(res["z_score"] * res["std"] + res["mean"] - res["x"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"z score {_fmt(res['z_score'])}", f"density {_fmt(res['pdf'])}", f"likelihood ratio {_fmt(res['likelihood_ratio'])}", f"density at mean {_fmt(res['density_at_mean'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['mean'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['std'] = rng.randrange(10, 100000 + 1) / 100
        inp['x'] = rng.randrange(-100000, 100000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['z_score'] > 1:
            over += 1
    return f'100 seeded distribution theory calculators: {over} with z score over 1 and {100 - over} at or under it.'

inputs = {'mean': 0, 'std': 1, 'x': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

