"""Demo program for the Digital Image Reconstruction Calculator Database (digital-image-reconstruction-calculator-signature).
Run: python3 demo-digital-image-reconstruction-calculator-signature.py
The calculator computes from the numbers given.
"""
# digital-image-reconstruction-calculator-signature record 1: What A Digital Image Reconstruction Calculator Is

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
    g = inp.get("guess")
    t = inp.get("target")
    n = inp.get("iterations")
    if not _is_num(g) or g < 0 or g > 1000000:
        return {"error": "The guess must be a number from zero to one million."}
    if not _is_num(t) or t < 0 or t > 1000000:
        return {"error": "The target must be a number from zero to one million."}
    if not _is_whole(n) or n < 0 or n > 20:
        return {"error": "The iterations must be a whole number from zero to twenty."}
    refined = _r5(t - (t - g) / (2 ** n))
    error = _r5(abs(t - refined))
    ratio = _r5(error / abs(t - g)) if t != g else 0
    return {"guess": g, "target": t, "iterations": int(n),
            "refined": refined, "abs_error": error, "error_ratio": ratio, "rounds": int(n)}
def _inputs_phrase(inp):
    return f"a guess of {_fmt(inp.get('guess'))} toward a target of {_fmt(inp.get('target'))} over {_fmt(inp.get('iterations'))} rounds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The refined value is the target less the gap over two to the power of the rounds, which is {_fmt(res['refined'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The refined value is the target less the gap over two to the power of the rounds, which is {_fmt(res['refined'])}." , f"The error is the target less the refined value, which is {_fmt(res['abs_error'])}." , f"The error ratio is the error over the original gap, which is {_fmt(res['error_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the error the other way: the target less the refined value is {_fmt(_r5(abs(res['target'] - res['refined'])))}, which is the error." 
def alt_agrees(inp, res):
    return abs(res["abs_error"] - _r5(abs(res["target"] - res["refined"]))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"refined value {_fmt(res['refined'])}", f"error {_fmt(res['abs_error'])}", f"error ratio {_fmt(res['error_ratio'])}", f"rounds {_fmt(res['rounds'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        g = rng.randrange(0, 1000001) / 100
        t = rng.randrange(0, 1000001) / 100
        if t > g:
            over += 1
    return f'100 seeded guesses: {over} aim upward and {100 - over} aim downward or stay level.'

inputs = {'guess': 0, 'target': 16, 'iterations': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

