"""Demo program for the Brownian Motion Calculator Database (brownian-motion-calculator-signature).
Run: python3 demo-brownian-motion-calculator-signature.py
The calculator computes from the numbers given.
"""
# brownian-motion-calculator-signature record 1: What A Brownian Motion Calculator Is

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
    volatility = inp.get('volatility')
    if not _is_num(volatility) or volatility < 0.1 or volatility > 100:
        return {"error": 'The volatility must be a number from one tenth to one hundred.'}
    time = inp.get('time')
    if not _is_num(time) or time < 0.1 or time > 1000:
        return {"error": 'The time must be a number from one tenth to one thousand.'}
    steps = inp.get('steps')
    if not _is_whole(steps) or steps < 1 or steps > 10000:
        return {"error": 'The steps must be a whole number from one to ten thousand.'}
    var = _r5(volatility * volatility * time)
    std = _r5(volatility * math.sqrt(time))
    step_var = _r5(volatility * volatility * time / steps)
    ea = _r5(volatility * math.sqrt(time) * math.sqrt(2 / math.pi))
    return {"volatility": volatility, "time": time,
            "steps": int(steps), "variance": var,
            "std_dev": std, "step_variance": step_var,
            "expected_abs": ea}
def _inputs_phrase(inp):
    return f"a brownian motion of volatility {_fmt(inp.get('volatility'))}, time {_fmt(inp.get('time'))}, and {_fmt(inp.get('steps'))} steps" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The variance is {_fmt(inp.get('volatility'))} squared times {_fmt(inp.get('time'))}, which is {_fmt(res['variance'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The variance is {_fmt(inp.get('volatility'))} squared times {_fmt(inp.get('time'))}, which is {_fmt(res['variance'])}." , f"The standard deviation is {_fmt(inp.get('volatility'))} times the square root of {_fmt(inp.get('time'))}, which is {_fmt(res['std_dev'])}." , f"The step variance is the variance over {_fmt(inp.get('steps'))}, which is {_fmt(res['step_variance'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the standard deviation squared is {_fmt(_r5(res['std_dev'] * res['std_dev']))}, which is the variance." 
def alt_agrees(inp, res):
    return abs(res["std_dev"] * res["std_dev"] - res["variance"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"variance {_fmt(res['variance'])}", f"std dev {_fmt(res['std_dev'])}", f"step variance {_fmt(res['step_variance'])}", f"expected abs {_fmt(res['expected_abs'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        volatility = rng.randrange(10, 10001) / 100
        time = rng.randrange(10, 100001) / 100
        steps = rng.randrange(1, 10001)
        r = calc_compute(dict(volatility=volatility, time=time, steps=steps))
        if r.get('variance', 0) > 100.0:
            over += 1
    return f'100 seeded brownian Motion Calculators: {over} with a variance over {_fmt(100.0)} and {100 - over} at or under it.'

inputs = {'volatility': 2, 'time': 25, 'steps': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

