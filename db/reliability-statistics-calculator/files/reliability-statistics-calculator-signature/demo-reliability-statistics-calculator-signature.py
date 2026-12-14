"""Demo program for the Reliability Statistics Calculator Database (reliability-statistics-calculator-signature).
Run: python3 demo-reliability-statistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# reliability-statistics-calculator-signature record 1: What A Reliability Statistics Calculator Is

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
    time = inp.get('time')
    if not _is_num(time) or time < 0.1 or time > 10000:
        return {"error": 'The time must be a number from one tenth to ten thousand.'}
    shape = inp.get('shape')
    if not _is_num(shape) or shape < 0.1 or shape > 20:
        return {"error": 'The shape must be a number from one tenth to twenty.'}
    scale = inp.get('scale')
    if not _is_num(scale) or scale < 0.1 or scale > 10000:
        return {"error": 'The scale must be a number from one tenth to ten thousand.'}
    rel = _r5(math.exp(-(time / scale) ** shape))
    cdf = _r5(1 - rel)
    fail = _r5(shape / scale * (time / scale) ** (shape - 1))
    mode = _r5(scale * ((shape - 1) / shape) ** (1 / shape)) if shape > 1 else 0.0
    return {"time": time, "shape": shape, "scale": scale,
            "reliability": rel, "cdf": cdf,
            "failure_rate": fail, "mode": mode}
def _inputs_phrase(inp):
    return f"a reliability statistics of time {_fmt(inp.get('time'))}, shape {_fmt(inp.get('shape'))}, and scale {_fmt(inp.get('scale'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The reliability is the exponential of minus {_fmt(inp.get('time'))} over {_fmt(inp.get('scale'))} to the shape, which is {_fmt(res['reliability'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The reliability is the exponential of minus {_fmt(inp.get('time'))} over {_fmt(inp.get('scale'))} to the shape, which is {_fmt(res['reliability'])}." , f"The cdf is one minus the reliability, which is {_fmt(res['cdf'])}." , f"The mode is the scale times the shape minus one over the shape to one over the shape, which is {_fmt(res['mode'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the cdf plus the reliability is {_fmt(_r5(res['cdf'] + res['reliability']))}, which is one." 
def alt_agrees(inp, res):
    return abs(res["cdf"] + res["reliability"] - 1) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"reliability {_fmt(res['reliability'])}", f"cdf {_fmt(res['cdf'])}", f"failure rate {_fmt(res['failure_rate'])}", f"mode {_fmt(res['mode'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        time = rng.randrange(10, 1000001) / 100
        shape = rng.randrange(10, 2001) / 100
        scale = rng.randrange(10, 1000001) / 100
        r = calc_compute(dict(time=time, shape=shape, scale=scale))
        if r.get('reliability', 0) > 0.96079:
            over += 1
    return f'100 seeded reliability Statistics Calculators: {over} with a reliability over {_fmt(0.96079)} and {100 - over} at or under it.'

inputs = {'time': 100, 'shape': 2, 'scale': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

