"""Demo program for the Fourier Analysis Calculator Database (fourier-analysis-calculator-signature).
Run: python3 demo-fourier-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# fourier-analysis-calculator-signature record 1: What A Fourier Analysis Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    amp = inp.get("amp")
    freq = inp.get("freq")
    t = inp.get("t")
    if not _is_num(amp) or amp < 0 or amp > 100000:
        return {"error": "The amplitude must be a number from 0 to 100000."}
    if not _is_num(freq) or freq < 0.1 or freq > 1000:
        return {"error": "The frequency must be a number from 0.1 to 1000."}
    if not _is_num(t) or t < 0 or t > 1000:
        return {"error": "The time must be a number from 0 to 1000."}
    angle_u = 2 * math.pi * freq * t
    sine_value = _r5(amp * math.sin(angle_u))
    cosine_value = _r5(amp * math.cos(angle_u))
    period = _r5(1 / freq)
    return {"amp": amp, "freq": freq, "t": t, "sine_value": sine_value, "cosine_value": cosine_value, "period": period}
def _inputs_phrase(inp):
    return f"a fourier analysis calculator with amplitude {_fmt(inp.get('amp'))}, frequency {_fmt(inp.get('freq'))} and time {_fmt(inp.get('t'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sine value is {_fmt(res['sine_value'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The sine value is {_fmt(res['sine_value'])}.", f"The cosine value is {_fmt(res['cosine_value'])}.", f"The period is {_fmt(res['period'])}."]
def alt_line(inp, res):
    return f"Check the wave the other way: the sine value squared plus the cosine value squared is {_fmt(_r5(res['sine_value'] * res['sine_value'] + res['cosine_value'] * res['cosine_value']))}, which is the amplitude squared."
def alt_agrees(inp, res):
    return abs(res["sine_value"] ** 2 + res["cosine_value"] ** 2 - res["amp"] ** 2) <= 0.01 * max(1.0, res["amp"] ** 2)
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"sine value {_fmt(res['sine_value'])}", f"cosine value {_fmt(res['cosine_value'])}", f"period {_fmt(res['period'])}", f"frequency {_fmt(res['freq'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['amp'] = rng.randrange(0, 10000000 + 1) / 100
        inp['freq'] = rng.randrange(10, 100000 + 1) / 100
        inp['t'] = rng.randrange(0, 100000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['sine_value'] > 2:
            over += 1
    return f'100 seeded fourier analysis calculators: {over} with sine value over 2 and {100 - over} at or under it.'

inputs = {'amp': 2, 'freq': 1, 't': 0.25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

