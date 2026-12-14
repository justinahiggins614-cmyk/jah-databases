"""Demo program for the Stochastic Differential Equation Calculator Database (stochastic-differential-equation-calculator-signature).
Run: python3 demo-stochastic-differential-equation-calculator-signature.py
The calculator computes from the numbers given.
"""
# stochastic-differential-equation-calculator-signature record 1: What A Stochastic Differential Equation Calculator Is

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
    drift = inp.get('drift')
    if not _is_num(drift) or drift < -4 or drift > 4:
        return {"error": 'The drift must be a number from minus four to four.'}
    diffusion = inp.get('diffusion')
    if not _is_num(diffusion) or diffusion < 0.1 or diffusion > 10:
        return {"error": 'The diffusion must be a number from one tenth to ten.'}
    time = inp.get('time')
    if not _is_num(time) or time < 0.1 or time > 10:
        return {"error": 'The time must be a number from one tenth to ten.'}
    steps = inp.get('steps')
    if not _is_whole(steps) or steps < 1 or steps > 1000:
        return {"error": 'The steps must be a whole number from one to one thousand.'}
    mean = _r5(math.exp(drift * time))
    var = _r5((diffusion * diffusion / (2 * drift)) * (math.exp(2 * drift * time) - 1)) if drift != 0 else _r5(diffusion * diffusion * time)
    step = _r5(time / steps)
    euler = _r5((1 + drift * time / steps) ** steps)
    return {"drift": drift, "diffusion": diffusion,
            "time": time, "steps": int(steps),
            "mean": mean, "variance": var,
            "step_size": step, "euler_mean": euler}
def _inputs_phrase(inp):
    return f"a stochastic differential equation of drift {_fmt(inp.get('drift'))}, diffusion {_fmt(inp.get('diffusion'))}, time {_fmt(inp.get('time'))}, and {_fmt(inp.get('steps'))} steps" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mean is the exponential of {_fmt(inp.get('drift'))} times {_fmt(inp.get('time'))}, which is {_fmt(res['mean'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mean is the exponential of {_fmt(inp.get('drift'))} times {_fmt(inp.get('time'))}, which is {_fmt(res['mean'])}." , f"The step size is {_fmt(inp.get('time'))} over {_fmt(inp.get('steps'))}, which is {_fmt(res['step_size'])}." , f"The euler mean is one plus the drift times the time over the steps, to the steps, which is {_fmt(res['euler_mean'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the step size times the steps is {_fmt(_r5(res['step_size'] * res['steps']))}, which is the time." 
def alt_agrees(inp, res):
    return abs(res["step_size"] * res["steps"] - res["time"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mean {_fmt(res['mean'])}", f"variance {_fmt(res['variance'])}", f"step size {_fmt(res['step_size'])}", f"euler mean {_fmt(res['euler_mean'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        drift = rng.randrange(-400, 401) / 100
        diffusion = rng.randrange(10, 1001) / 100
        time = rng.randrange(10, 1001) / 100
        steps = rng.randrange(1, 1001)
        r = calc_compute(dict(drift=drift, diffusion=diffusion, time=time, steps=steps))
        if r.get('mean', 0) > 1.49182:
            over += 1
    return f'100 seeded stochastic Differential Equation Calculators: {over} with a mean over {_fmt(1.49182)} and {100 - over} at or under it.'

inputs = {'drift': 0.4, 'diffusion': 1, 'time': 1, 'steps': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

