"""Demo program for the Diffusion Tensor Imaging Calculator Database (diffusion-tensor-imaging-calculator-signature).
Run: python3 demo-diffusion-tensor-imaging-calculator-signature.py
The calculator computes from the numbers given.
"""
# diffusion-tensor-imaging-calculator-signature record 1: What A Diffusion Tensor Imaging Calculator Is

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
    vs = [inp.get("l_one"), inp.get("l_two"), inp.get("l_three")]
    for k, v in (("first eigenvalue", vs[0]), ("second eigenvalue", vs[1]), ("third eigenvalue", vs[2])):
        if not _is_num(v) or v < 0 or v > 4:
            return {"error": "The " + k + " must be a number from zero to four."}
    md = _r5(sum(vs) / 3)
    sq = _r5(sum((v - md) * (v - md) for v in vs))
    denom = _r5(sum(v * v for v in vs))
    fa = _r5(math.sqrt(1.5 * sq / denom)) if denom > 0 else 0
    trace = _r5(sum(vs))
    return {"l_one": vs[0], "l_two": vs[1], "l_three": vs[2],
            "mean_diff": md, "fa": fa, "trace": trace}
def _inputs_phrase(inp):
    return f"three eigenvalues {_fmt(inp.get('l_one'))}, {_fmt(inp.get('l_two'))}, and {_fmt(inp.get('l_three'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mean diffusivity is the sum of the three eigenvalues over three, which is {_fmt(res['mean_diff'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mean diffusivity is the sum of the three eigenvalues over three, which is {_fmt(res['mean_diff'])}." , f"The anisotropy is the root of one and a half times the spread over the sum of the squared eigenvalues, which is {_fmt(res['fa'])}." , f"The trace is the sum of the three eigenvalues, which is {_fmt(res['trace'])}." ]
def alt_line(inp, res):
    return f"Check the trace the other way: the three eigenvalues added are {_fmt(_r5(res['l_one'] + res['l_two'] + res['l_three']))}, which is the trace." 
def alt_agrees(inp, res):
    return abs(res["trace"] - _r5(res["l_one"] + res["l_two"] + res["l_three"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mean diffusivity {_fmt(res['mean_diff'])}", f"anisotropy {_fmt(res['fa'])}", f"trace {_fmt(res['trace'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'l_one': 1.7, 'l_two': 0.3, 'l_three': 0.2}
    ref = calc_compute(tb)['mean_diff']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'l_one': round(rng.uniform(0, 4), 2), 'l_two': round(rng.uniform(0, 4), 2), 'l_three': round(rng.uniform(0, 4), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['mean_diff'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a mean diffusivity above the textbook set and {100 - over} give one at or below it.'

inputs = {'l_one': 1.7, 'l_two': 0.3, 'l_three': 0.2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

