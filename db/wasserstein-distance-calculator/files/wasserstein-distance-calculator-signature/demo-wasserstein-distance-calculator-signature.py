"""Demo program for the Wasserstein Distance Calculator Database (wasserstein-distance-calculator-signature).
Run: python3 demo-wasserstein-distance-calculator-signature.py
The calculator computes from the numbers given.
"""
# wasserstein-distance-calculator-signature record 1: What A Wasserstein Distance Calculator Is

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
    mean_a = inp.get("mean_a")
    mean_b = inp.get("mean_b")
    var_a = inp.get("var_a")
    var_b = inp.get("var_b")
    if not _is_num(mean_a) or mean_a < -100 or mean_a > 100:
        return {"error": "The first mean must be a number in its working range."}
    if not _is_num(mean_b) or mean_b < -100 or mean_b > 100:
        return {"error": "The second mean must be a number in its working range."}
    if not _is_num(var_a) or var_a < 0.1 or var_a > 100:
        return {"error": "The first variance must be a number in its working range."}
    if not _is_num(var_b) or var_b < 0.1 or var_b > 100:
        return {"error": "The second variance must be a number in its working range."}
    w2 = _r5(math.sqrt(pow(mean_a - mean_b, 2) + pow(math.sqrt(var_a) - math.sqrt(var_b), 2)))
    w1 = _r5(abs(mean_a - mean_b) + abs(math.sqrt(var_a) - math.sqrt(var_b)))
    mean_diff = _r5(abs(mean_a - mean_b))
    std_diff = _r5(abs(math.sqrt(var_a) - math.sqrt(var_b)))
    return {"mean_a": mean_a, "mean_b": mean_b, "var_a": var_a, "var_b": var_b, "w2": w2, "w1": w1, "mean_diff": mean_diff, "std_diff": std_diff}
def _inputs_phrase(inp):
    return f"a Wasserstein distance of {_fmt(inp.get('mean_a'))} units, {_fmt(inp.get('mean_b'))} units, {_fmt(inp.get('var_a'))} units and {_fmt(inp.get('var_b'))} units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The standard deviation difference from these inputs is {_fmt(res['std_diff'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The two-Wasserstein distance is the square root of {_fmt(inp.get('mean_a'))} minus {_fmt(inp.get('mean_b'))} squared plus the standard deviation difference squared, which is {_fmt(res['w2'])}." , f"The one-Wasserstein distance is {_fmt(res['mean_diff'])} plus {_fmt(res['std_diff'])}, which is {_fmt(res['w1'])}." , f"The mean difference is the absolute value of {_fmt(inp.get('mean_a'))} minus {_fmt(inp.get('mean_b'))}, which is {_fmt(res['mean_diff'])}." ]
def alt_line(inp, res):
    return f"Check the standard deviation difference the other way: {_fmt(_r5(abs(math.sqrt(res['var_a']) - math.sqrt(res['var_b']))))} from the rounded measures, which is the standard deviation difference." 
def alt_agrees(inp, res):
    return abs(res["std_diff"] - _r5(abs(math.sqrt(res['var_a']) - math.sqrt(res['var_b'])))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"two-Wasserstein distance {_fmt(res['w2'])}", f"one-Wasserstein distance {_fmt(res['w1'])}", f"mean difference {_fmt(res['mean_diff'])}", f"standard deviation difference {_fmt(res['std_diff'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(-10000, 10001) / 100
        v1 = rng.randrange(-10000, 10001) / 100
        v2 = rng.randrange(10, 10001) / 100
        v3 = rng.randrange(10, 10001) / 100
        r = calc_compute({"mean_a": v0, "mean_b": v1, "var_a": v2, "var_b": v3})
        if 'w2' in r and r['w2'] > 1:
            over += 1
    return f'100 seeded wasserstein distance calculators: {over} with a Wasserstein distance over one and {100 - over} at or under it.'

inputs = {'mean_a': 0, 'mean_b': 3, 'var_a': 4, 'var_b': 9}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

