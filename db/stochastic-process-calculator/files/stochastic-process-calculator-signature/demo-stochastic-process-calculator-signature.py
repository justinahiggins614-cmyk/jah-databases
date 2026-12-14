"""Demo program for the Stochastic Process Calculator Database (stochastic-process-calculator-signature).
Run: python3 demo-stochastic-process-calculator-signature.py
The calculator computes from the numbers given.
"""
# stochastic-process-calculator-signature record 1: What A Stochastic Process Calculator Is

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
    rate = inp.get('rate')
    if not _is_num(rate) or rate < 0.1 or rate > 100:
        return {"error": 'The rate must be a number from one tenth to one hundred.'}
    time = inp.get('time')
    if not _is_num(time) or time < 0.1 or time > 1000:
        return {"error": 'The time must be a number from one tenth to one thousand.'}
    steps = inp.get('steps')
    if not _is_whole(steps) or steps < 1 or steps > 10000:
        return {"error": 'The steps must be a whole number from one to ten thousand.'}
    mean = _r5(rate * time)
    p0 = _r5(math.exp(-mean))
    p1 = _r5(mean * math.exp(-mean))
    spt = _r5(steps / time)
    return {"rate": rate, "time": time, "steps": int(steps),
            "poisson_mean": mean, "prob_zero": p0,
            "prob_one": p1, "steps_per_time": spt}
def _inputs_phrase(inp):
    return f"a stochastic process of rate {_fmt(inp.get('rate'))}, time {_fmt(inp.get('time'))}, and {_fmt(inp.get('steps'))} steps" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The poisson mean is {_fmt(inp.get('rate'))} times {_fmt(inp.get('time'))}, which is {_fmt(res['poisson_mean'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The poisson mean is {_fmt(inp.get('rate'))} times {_fmt(inp.get('time'))}, which is {_fmt(res['poisson_mean'])}." , f"The probability of zero events is the exponential of minus the mean, which is {_fmt(res['prob_zero'])}." , f"The steps per time are {_fmt(inp.get('steps'))} over {_fmt(inp.get('time'))}, which is {_fmt(res['steps_per_time'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the probability of zero times the mean is {_fmt(_r5(res['prob_zero'] * res['poisson_mean']))}, which is the probability of one." 
def alt_agrees(inp, res):
    return abs(res["prob_zero"] * res["poisson_mean"] - res["prob_one"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"poisson mean {_fmt(res['poisson_mean'])}", f"prob zero {_fmt(res['prob_zero'])}", f"prob one {_fmt(res['prob_one'])}", f"steps per time {_fmt(res['steps_per_time'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rate = rng.randrange(10, 10001) / 100
        time = rng.randrange(10, 100001) / 100
        steps = rng.randrange(1, 10001)
        r = calc_compute(dict(rate=rate, time=time, steps=steps))
        if r.get('poisson_mean', 0) > 2.0:
            over += 1
    return f'100 seeded stochastic Process Calculators: {over} with a poisson mean over {_fmt(2.0)} and {100 - over} at or under it.'

inputs = {'rate': 0.5, 'time': 4, 'steps': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

