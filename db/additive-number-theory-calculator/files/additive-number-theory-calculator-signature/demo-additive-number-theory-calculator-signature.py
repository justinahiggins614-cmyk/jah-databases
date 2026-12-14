"""Demo program for the Additive Number Theory Calculator Database (additive-number-theory-calculator-signature).
Run: python3 demo-additive-number-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# additive-number-theory-calculator-signature record 1: What An Additive Number Theory Calculator Is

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
    n = inp.get('n')
    if not _is_whole(n) or n < 2 or n > 10000:
        return {"error": 'The number must be a whole number from two to ten thousand.'}
    parts = inp.get('parts')
    if not _is_whole(parts) or parts < 1 or parts > 100:
        return {"error": 'The parts must be a whole number from one to one hundred.'}
    sumset = n * parts
    reps = _r5(n / parts)
    gold = _r5(n / (math.log(n) ** 2))
    bound = _r5(n * n / parts)
    return {"n": int(n), "parts": int(parts),
            "sumset_size": sumset, "representations": reps,
            "goldbach_estimate": gold, "partitions_bound": bound}
def _inputs_phrase(inp):
    return f"an additive number theory of {_fmt(inp.get('n'))} in {_fmt(inp.get('parts'))} parts" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sumset size is {_fmt(inp.get('n'))} times {_fmt(inp.get('parts'))}, which is {_fmt(res['sumset_size'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The sumset size is {_fmt(inp.get('n'))} times {_fmt(inp.get('parts'))}, which is {_fmt(res['sumset_size'])}." , f"The representations are {_fmt(inp.get('n'))} over {_fmt(inp.get('parts'))}, which is {_fmt(res['representations'])}." , f"The goldbach estimate is {_fmt(inp.get('n'))} over the log squared, which is {_fmt(res['goldbach_estimate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the representations times the parts is {_fmt(_r5(res['representations'] * res['parts']))}, which is the number." 
def alt_agrees(inp, res):
    return abs(res["representations"] * res["parts"] - res["n"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"sumset size {_fmt(res['sumset_size'])}", f"representations {_fmt(res['representations'])}", f"goldbach estimate {_fmt(res['goldbach_estimate'])}", f"partitions bound {_fmt(res['partitions_bound'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 10001)
        parts = rng.randrange(1, 101)
        r = calc_compute(dict(n=n, parts=parts))
        if r.get('sumset_size', 0) > 400:
            over += 1
    return f'100 seeded additive Number Theory Calculators: {over} with a sumset size over {_fmt(400)} and {100 - over} at or under it.'

inputs = {'n': 100, 'parts': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

