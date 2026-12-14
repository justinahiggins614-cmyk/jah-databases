"""Demo program for the Spatial Autocorrelation Calculator Database (spatial-autocorrelation-calculator-signature).
Run: python3 demo-spatial-autocorrelation-calculator-signature.py
The calculator computes from the numbers given.
"""
# spatial-autocorrelation-calculator-signature record 1: What A Spatial Autocorrelation Calculator Is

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
    vs = [inp.get("v_one"), inp.get("v_two"), inp.get("v_three"), inp.get("v_four")]
    for v in vs:
        if not _is_num(v) or v < -10000 or v > 10000:
            return {"error": "Each value must be a number from minus ten thousand to ten thousand."}
    mean = _r5(sum(vs) / 4)
    ds = [v - mean for v in vs]
    den = _r5(sum(d * d for d in ds))
    num = _r5(2 * (ds[0] * ds[1] + ds[1] * ds[2] + ds[2] * ds[3]))
    I = _r5((4 / 6) * num / den) if den != 0 else 0
    exp = _r5(-1 / 3)
    return {"v_one": vs[0], "v_two": vs[1], "v_three": vs[2], "v_four": vs[3],
            "mean": mean, "morans_i": I, "expected_i": exp, "sum_dev_sq": den}
def _inputs_phrase(inp):
    return f"a line of four values {_fmt(inp.get('v_one'))}, {_fmt(inp.get('v_two'))}, {_fmt(inp.get('v_three'))}, and {_fmt(inp.get('v_four'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mean is the four values added and divided by four, which is {_fmt(res['mean'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mean is the four values added and divided by four, which is {_fmt(res['mean'])}." , f"The sum of squared deviations is the squared distance of each value from the mean, added, which is {_fmt(res['sum_dev_sq'])}." , f"Moran's I is four over six times the neighbour products over the sum of squared deviations, which is {_fmt(res['morans_i'])}." ]
def alt_line(inp, res):
    return f"Check the sum of squared deviations the other way: the squared distances from the mean add to {_fmt(_r5((res['v_one'] - res['mean']) ** 2 + (res['v_two'] - res['mean']) ** 2 + (res['v_three'] - res['mean']) ** 2 + (res['v_four'] - res['mean']) ** 2))}, which is the sum of squared deviations." 
def alt_agrees(inp, res):
    return abs(res["sum_dev_sq"] - _r5((res["v_one"] - res["mean"]) ** 2 + (res["v_two"] - res["mean"]) ** 2 + (res["v_three"] - res["mean"]) ** 2 + (res["v_four"] - res["mean"]) ** 2)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mean {_fmt(res['mean'])}", f"Moran's I {_fmt(res['morans_i'])}", f"expected I {_fmt(res['expected_i'])}", f"sum of squared deviations {_fmt(res['sum_dev_sq'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = [rng.randrange(-10000, 10001) / 100 for _ in range(4)]
        if sum(vs) / 4 > 0:
            over += 1
    return f'100 seeded lines: {over} average above zero and {100 - over} average at or below it.'

inputs = {'v_one': 1, 'v_two': 2, 'v_three': 3, 'v_four': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

