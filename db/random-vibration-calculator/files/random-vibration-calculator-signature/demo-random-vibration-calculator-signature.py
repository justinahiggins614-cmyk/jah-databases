"""Demo program for the Random Vibration Calculator Database (random-vibration-calculator-signature).
Run: python3 demo-random-vibration-calculator-signature.py
The calculator computes from the numbers given.
"""
# random-vibration-calculator-signature record 1: What A Random Vibration Calculator Is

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
    psd_g2_hz = inp.get("psd_g2_hz")
    if not _is_num(psd_g2_hz) or psd_g2_hz < 0.01 or psd_g2_hz > 100:
        return {"error": "The spectral density must be a number from one hundredth to one hundred."}
    bandwidth_hz = inp.get("bandwidth_hz")
    if not _is_whole(bandwidth_hz) or bandwidth_hz < 1 or bandwidth_hz > 10000:
        return {"error": "The bandwidth must be a whole number from one to ten thousand."}
    duration_s = inp.get("duration_s")
    if not _is_whole(duration_s) or duration_s < 1 or duration_s > 10000:
        return {"error": "The duration must be a whole number from one to ten thousand."}
    rms_acceleration = _r5(math.sqrt(psd_g2_hz * bandwidth_hz))
    variance = _r5(rms_acceleration * rms_acceleration)
    peak_acceleration = _r5(3 * rms_acceleration)
    cycles = _r5(bandwidth_hz * duration_s)
    return {"psd_g2_hz": psd_g2_hz, "bandwidth_hz": int(bandwidth_hz), "duration_s": int(duration_s), "rms_acceleration": rms_acceleration, "variance": variance, "peak_acceleration": peak_acceleration, "cycles": cycles}
def _inputs_phrase(inp):
    return f"a random vibration calculator with spectral density {_fmt(inp.get('psd_g2_hz'))} g squared per hertz, bandwidth {_fmt(inp.get('bandwidth_hz'))} hertz and duration {_fmt(inp.get('duration_s'))} seconds"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The root mean square acceleration is the square root of the spectral density times the bandwidth, which is {_fmt(res['rms_acceleration'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The root mean square acceleration is the square root of the spectral density times the bandwidth, which is {_fmt(res['rms_acceleration'])}.", f"The variance is the root mean square acceleration times itself, which is {_fmt(res['variance'])}.", f"The peak acceleration is three times the root mean square acceleration, which is {_fmt(res['peak_acceleration'])}."]
def alt_line(inp, res):
    return f"Check the variance the other way: the root mean square acceleration times itself, which is {_fmt(_r5(res['rms_acceleration'] * res['rms_acceleration']))}."
def alt_agrees(inp, res):
    return abs(res['variance'] - (_r5(res['rms_acceleration'] * res['rms_acceleration']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"root mean square acceleration {_fmt(res['rms_acceleration'])}", f"variance {_fmt(res['variance'])}", f"peak acceleration {_fmt(res['peak_acceleration'])}", f"cycles {_fmt(res['cycles'])}"]
def seeded_hundred():
    rng = random.Random(1350)
    over = 0
    for _ in range(100):
        psd_g2_hz = rng.randrange(1, 10001) / 100
        bandwidth_hz = rng.randrange(1, 10001)
        duration_s = rng.randrange(1, 10001)
        s = calc_compute({'psd_g2_hz': psd_g2_hz, 'bandwidth_hz': bandwidth_hz, 'duration_s': duration_s})
        if s['rms_acceleration'] > 5:
            over += 1
    return f'100 seeded random vibration calculators: {over} with root mean square acceleration over five and {100 - over} at or under it.'

inputs = {'psd_g2_hz': 1, 'bandwidth_hz': 100, 'duration_s': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

