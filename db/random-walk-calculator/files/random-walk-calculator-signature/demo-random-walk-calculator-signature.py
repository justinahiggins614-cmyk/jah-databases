"""Demo program for the Random Walk Calculator Database (random-walk-calculator-signature).
Run: python3 demo-random-walk-calculator-signature.py
The calculator computes from the numbers given.
"""
# random-walk-calculator-signature record 1: What A Random Walk Calculator Is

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
    n = inp.get("steps")
    s = inp.get("step_size")
    x0 = inp.get("start")
    p = inp.get("up_chance")
    if not _is_whole(n) or n < 1 or n > 10000:
        return {"error": "The steps must be a whole number from one to ten thousand."}
    if not _is_num(s) or s <= 0 or s > 100:
        return {"error": "The step size must be a number greater than zero and no more than one hundred."}
    if not _is_num(x0) or x0 < -1000 or x0 > 1000:
        return {"error": "The start must be a number from minus one thousand to one thousand."}
    if not _is_num(p) or p < 0 or p > 1:
        return {"error": "The up chance must be a number from zero to one."}
    mean = _r5(x0 + n * s * (2 * p - 1))
    var = _r5(n * s * s * 4 * p * (1 - p))
    std = _r5(math.sqrt(var))
    rms = _r5(math.sqrt(var + mean * mean))
    return {"steps": int(n), "step_size": s, "start": x0, "up_chance": p,
            "mean_position": mean, "variance": var, "std_dev": std, "rms_distance": rms}
def _inputs_phrase(inp):
    return f"a walk of {_fmt(inp.get('steps'))} steps of size {_fmt(inp.get('step_size'))} from {_fmt(inp.get('start'))} with up chance {_fmt(inp.get('up_chance'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mean position is {_fmt(inp.get('start'))} plus the steps times the size times twice the up chance minus one, which is {_fmt(res['mean_position'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mean is the start plus the steps times the size times twice the up chance minus one, which is {_fmt(res['mean_position'])}." , f"The variance is the steps times the size squared times four times the up chance times one minus the up chance, which is {_fmt(res['variance'])}." , f"The root mean square is the root of the variance plus the mean squared, which is {_fmt(res['rms_distance'])}." ]
def alt_line(inp, res):
    return f"Check the root mean square the other way: the root of the variance plus the mean squared is {_fmt(_r5(math.sqrt(res['variance'] + res['mean_position'] * res['mean_position'])))}, which is the root mean square." 
def alt_agrees(inp, res):
    return abs(res["rms_distance"] - _r5(math.sqrt(res["variance"] + res["mean_position"] * res["mean_position"]))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mean position {_fmt(res['mean_position'])}", f"variance {_fmt(res['variance'])}", f"standard deviation {_fmt(res['std_dev'])}", f"root mean square distance {_fmt(res['rms_distance'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(0, 101) / 100
        if 100 * 1 * (2 * p - 1) > 0:
            over += 1
    return f'100 seeded walks: {over} drift upward and {100 - over} drift downward or stay level.'

inputs = {'steps': 100, 'step_size': 1, 'start': 0, 'up_chance': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

