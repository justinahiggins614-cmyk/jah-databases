"""Demo program for the Hidden Markov Model Calculator Database (hidden-markov-model-calculator-signature).
Run: python3 demo-hidden-markov-model-calculator-signature.py
The calculator computes from the numbers given.
"""
# hidden-markov-model-calculator-signature record 1: What A Hidden Markov Model Calculator Is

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
    states = inp.get('states')
    if not _is_whole(states) or states < 1 or states > 100:
        return {"error": 'The states must be a whole number from one to one hundred.'}
    observations = inp.get('observations')
    if not _is_whole(observations) or observations < 1 or observations > 1000:
        return {"error": 'The observations must be a whole number from one to one thousand.'}
    time = inp.get('time')
    if not _is_whole(time) or time < 1 or time > 10000:
        return {"error": 'The time must be a whole number from one to ten thousand.'}
    trans = states * states
    emiss = states * observations
    logp = _r5(time * math.log(states))
    fwd = states * states * time
    return {"states": int(states), "observations": int(observations),
            "time": int(time), "transitions": trans,
            "emissions": emiss, "log_paths": logp,
            "forward_ops": fwd}
def _inputs_phrase(inp):
    return f"a hidden markov model of {_fmt(inp.get('states'))} states, {_fmt(inp.get('observations'))} observations, and time {_fmt(inp.get('time'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The transitions are {_fmt(inp.get('states'))} times {_fmt(inp.get('states'))}, which is {_fmt(res['transitions'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The transitions are {_fmt(inp.get('states'))} times {_fmt(inp.get('states'))}, which is {_fmt(res['transitions'])}." , f"The emissions are {_fmt(inp.get('states'))} times {_fmt(inp.get('observations'))}, which is {_fmt(res['emissions'])}." , f"The forward operations are the transitions times {_fmt(inp.get('time'))}, which is {_fmt(res['forward_ops'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the forward operations over the transitions is {_fmt(_r5(res['forward_ops'] / res['transitions']))}, which is the time." 
def alt_agrees(inp, res):
    return abs(res["forward_ops"] / res["transitions"] - res["time"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"transitions {_fmt(res['transitions'])}", f"emissions {_fmt(res['emissions'])}", f"log paths {_fmt(res['log_paths'])}", f"forward ops {_fmt(res['forward_ops'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        states = rng.randrange(1, 101)
        observations = rng.randrange(1, 1001)
        time = rng.randrange(1, 10001)
        r = calc_compute(dict(states=states, observations=observations, time=time))
        if r.get('transitions', 0) > 16:
            over += 1
    return f'100 seeded hidden Markov Model Calculators: {over} with a transitions over {_fmt(16)} and {100 - over} at or under it.'

inputs = {'states': 4, 'observations': 10, 'time': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

