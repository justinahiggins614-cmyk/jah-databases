"""Demo program for the Complementarity Problem Calculator Database (complementarity-problem-calculator-signature).
Run: python3 demo-complementarity-problem-calculator-signature.py
The calculator computes from the numbers given.
"""
# complementarity-problem-calculator-signature record 1: What A Complementarity Problem Calculator Is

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
    M = inp.get("slope")
    q = inp.get("constant")
    zg = inp.get("guess")
    if not _is_num(M) or M <= 0 or M > 1000:
        return {"error": "The slope must be a number greater than zero and no more than one thousand."}
    if not _is_num(q) or q < -10000 or q > 10000:
        return {"error": "The constant must be a number from minus ten thousand to ten thousand."}
    if not _is_num(zg) or zg < 0 or zg > 10000:
        return {"error": "The guess must be a number from zero to ten thousand."}
    z = _r5(max(0, -q / M))
    w = _r5(M * z + q)
    prod = _r5(z * w)
    err = _r5(abs(zg - z))
    return {"slope": M, "constant": q, "guess": zg,
            "solution": z, "slack": w, "product": prod, "guess_error": err}
def _inputs_phrase(inp):
    return f"a problem with slope {_fmt(inp.get('slope'))}, constant {_fmt(inp.get('constant'))}, and guess {_fmt(inp.get('guess'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The solution is the greater of zero and minus the constant over the slope, which is {_fmt(res['solution'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The solution is the greater of zero and minus the constant over the slope, which is {_fmt(res['solution'])}." , f"The slack is the slope times the solution plus the constant, which is {_fmt(res['slack'])}." , f"The product of the solution and the slack is {_fmt(res['product'])}, which must be zero." ]
def alt_line(inp, res):
    return f"Check the slack the other way: the slope times the solution plus the constant is {_fmt(_r5(res['slope'] * res['solution'] + res['constant']))}, which is the slack." 
def alt_agrees(inp, res):
    return abs(res["slack"] - _r5(res["slope"] * res["solution"] + res["constant"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"solution {_fmt(res['solution'])}", f"slack {_fmt(res['slack'])}", f"product {_fmt(res['product'])}", f"guess error {_fmt(res['guess_error'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        q = rng.randrange(-10000, 10001) / 100
        if max(0, -q / 2) > 0:
            over += 1
    return f'100 seeded problems: {over} have a positive solution and {100 - over} have a zero solution.'

inputs = {'slope': 2, 'constant': -6, 'guess': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

