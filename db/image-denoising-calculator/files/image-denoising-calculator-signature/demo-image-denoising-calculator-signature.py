"""Demo program for the Image Denoising Calculator Database (image-denoising-calculator-signature).
Run: python3 demo-image-denoising-calculator-signature.py
The calculator computes from the numbers given.
"""
# image-denoising-calculator-signature record 1: What An Image Denoising Calculator Is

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
    vs = [inp.get("value_one"), inp.get("value_two"), inp.get("value_three")]
    for k, v in (("first value", vs[0]), ("second value", vs[1]), ("third value", vs[2])):
        if not _is_num(v) or v < 0 or v > 1000000:
            return {"error": "The " + k + " must be a number from zero to one million."}
    mean = _r5(sum(vs) / 3)
    med = _r5(sorted(vs)[1])
    var = _r5(sum((v - mean) * (v - mean) for v in vs) / 3)
    std = _r5(math.sqrt(var))
    return {"value_one": vs[0], "value_two": vs[1], "value_three": vs[2],
            "mean": mean, "median": med, "variance": var, "std_dev": std}
def _inputs_phrase(inp):
    return f"three readings {_fmt(inp.get('value_one'))}, {_fmt(inp.get('value_two'))}, and {_fmt(inp.get('value_three'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mean is the sum of the three values over three, which is {_fmt(res['mean'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mean is the sum of the three values over three, which is {_fmt(res['mean'])}." , f"The median is the middle value when the three are sorted, which is {_fmt(res['median'])}." , f"The variance is the average squared distance from the mean, which is {_fmt(res['variance'])}." ]
def alt_line(inp, res):
    return f"Check the spread the other way: the root of the variance is {_fmt(_r5(math.sqrt(res['variance'])))}, which is the spread." 
def alt_agrees(inp, res):
    return abs(res["std_dev"] - _r5(math.sqrt(res["variance"]))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mean {_fmt(res['mean'])}", f"median {_fmt(res['median'])}", f"variance {_fmt(res['variance'])}", f"spread {_fmt(res['std_dev'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = [rng.randrange(0, 1000001) / 100 for _ in range(3)]
        if max(vs) - min(vs) > 100:
            over += 1
    return f'100 seeded triples: {over} spread more than one hundred and {100 - over} spread one hundred or less.'

inputs = {'value_one': 10, 'value_two': 12, 'value_three': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

