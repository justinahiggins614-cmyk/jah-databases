"""Demo program for the Music Acoustics Calculator Database (music-acoustics-calculator-signature).
Run: python3 demo-music-acoustics-calculator-signature.py
The calculator computes from the numbers given.
"""
# music-acoustics-calculator-signature record 1: What A Music Acoustics Calculator Is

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
    frequency = inp.get("frequency")
    if not _is_num(frequency) or frequency < 20 or frequency > 20000:
        return {"error": "The frequency must be a number from twenty to twenty thousand."}
    length_m = inp.get("length_m")
    if not _is_num(length_m) or length_m < 0.1 or length_m > 100:
        return {"error": "The length in metres must be a number from one tenth to one hundred."}
    speed = inp.get("speed")
    if not _is_num(speed) or speed < 100 or speed > 1000:
        return {"error": "The speed must be a number from one hundred to one thousand."}
    wl = _r5(speed / frequency)
    per = _r5(1 / frequency)
    waves = _r5(length_m / wl)
    cpm = _r5(1 / wl)
    return {"frequency": frequency, "length_m": length_m, "speed": speed, "wavelength": wl, "period": per, "waves_in_length": waves, "cycles_per_metre": cpm}
def _inputs_phrase(inp):
    return f"a tone of {_fmt(inp.get('frequency'))} hertz over {_fmt(inp.get('length_m'))} metres with a speed of {_fmt(inp.get('speed'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavelength is {_fmt(inp.get('speed'))} over {_fmt(inp.get('frequency'))}, which is {_fmt(res['wavelength'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wavelength is {_fmt(inp.get('speed'))} over {_fmt(inp.get('frequency'))}, which is {_fmt(res['wavelength'])}." , f"The period is one over {_fmt(inp.get('frequency'))}, which is {_fmt(res['period'])}." , f"The waves in the length are {_fmt(inp.get('length_m'))} over {_fmt(res['wavelength'])}, which is {_fmt(res['waves_in_length'])}." ]
def alt_line(inp, res):
    return f"Check the length the other way: the waves in the length times the wavelength are {_fmt(_r5(res['waves_in_length'] * res['wavelength']))}, which is the length." 
def alt_agrees(inp, res):
    return abs(res["waves_in_length"] * res["wavelength"] - res["length_m"]) <= 0.0001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wavelength {_fmt(res['wavelength'])}", f"period {_fmt(res['period'])}", f"waves in length {_fmt(res['waves_in_length'])}", f"cycles per metre {_fmt(res['cycles_per_metre'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(2000, 2000001) / 100.0
        s = rng.randrange(10000, 100001) / 100.0
        if s / f > 1:
            over += 1
    return f'100 seeded tones: {over} with a wavelength over one metre and {100 - over} at or under one.'

inputs = {'frequency': 440, 'length_m': 1, 'speed': 343}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

