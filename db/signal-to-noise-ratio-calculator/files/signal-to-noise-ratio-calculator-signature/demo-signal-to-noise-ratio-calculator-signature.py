"""Demo program for the Signal to Noise Ratio Calculator Database (signal-to-noise-ratio-calculator-signature).
Run: python3 demo-signal-to-noise-ratio-calculator-signature.py
The calculator computes from the numbers given.
"""
# signal-to-noise-ratio-calculator-signature record 1: What A Signal to Noise Ratio Calculator Is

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
    sig = inp.get("signal_power")
    noise = inp.get("noise_power")
    if not _is_num(sig) or sig <= 0 or sig > 1000000:
        return {"error": "The signal power must be a number greater than zero and no more than one million."}
    if not _is_num(noise) or noise <= 0 or noise > 1000000:
        return {"error": "The noise power must be a number greater than zero and no more than one million."}
    snr_db = _r5(10 * math.log10(sig / noise))
    ratio = _r5(10 ** (snr_db / 10))
    sig_db = _r5(10 * math.log10(sig))
    noise_db = _r5(10 * math.log10(noise))
    return {"signal_power": sig, "noise_power": noise, "snr_db": snr_db,
            "snr_ratio": ratio, "signal_db": sig_db, "noise_db": noise_db}
def _inputs_phrase(inp):
    return f"a signal of {_fmt(inp.get('signal_power'))} against noise of {_fmt(inp.get('noise_power'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The ratio in decibels is ten times the log of {_fmt(inp.get('signal_power'))} over {_fmt(inp.get('noise_power'))}, which is {_fmt(res['snr_db'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The ratio in decibels is ten times the log of {_fmt(inp.get('signal_power'))} over {_fmt(inp.get('noise_power'))}, which is {_fmt(res['snr_db'])}." , f"The signal in decibels is ten times the log of {_fmt(inp.get('signal_power'))}, which is {_fmt(res['signal_db'])}." , f"The noise in decibels is ten times the log of {_fmt(inp.get('noise_power'))}, which is {_fmt(res['noise_db'])}." ]
def alt_line(inp, res):
    return f"Check the ratio the other way: the signal in decibels minus the noise in decibels is {_fmt(_r5(res['signal_db'] - res['noise_db']))}, which is the ratio in decibels." 
def alt_agrees(inp, res):
    return abs((res["signal_db"] - res["noise_db"]) - res["snr_db"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"signal to noise {_fmt(res['snr_db'])}", f"ratio {_fmt(res['snr_ratio'])}", f"signal in decibels {_fmt(res['signal_db'])}", f"noise in decibels {_fmt(res['noise_db'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 1000001)
        n = rng.randrange(1, 1000001)
        if 10 * math.log10(s / n) > 20:
            over += 1
    return f'100 seeded signals: {over} with a ratio over twenty decibels and {100 - over} at or under it.'

inputs = {'signal_power': 100, 'noise_power': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

