"""Demo program for the Sound Frequency Calculator Database (sound-frequency-calculator-signature).
Run: python3 demo-sound-frequency-calculator-signature.py
The calculator computes from the numbers given.
"""
# sound-frequency-calculator-signature record 1: What A Sound Frequency Calculator Is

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
    frq = inp.get("freq")
    dis = inp.get("distance")
    tim = inp.get("time")
    if not _is_num(frq) or frq < 20 or frq > 20000:
        return {"error": "The frequency must be a number from twenty to twenty thousand."}
    if not _is_num(dis) or dis < 0.1 or dis > 1000:
        return {"error": "The distance must be a number from one tenth to one thousand."}
    if not _is_num(tim) or tim < 0.1 or tim > 60:
        return {"error": "The time must be a number from one tenth to sixty."}
    wave = _r5(343 / frq)
    period = _r5(1 / frq)
    waves = _r5(frq * tim)
    travel = _r5(343 * tim)
    return {"freq": frq, "distance": dis, "time": tim,
            "wavelength": wave, "period": period,
            "waves": waves, "travel": travel}
def _inputs_phrase(inp):
    return f"a sound of frequency {_fmt(inp.get('freq'))} over distance {_fmt(inp.get('distance'))} for {_fmt(inp.get('time'))} seconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavelength is three hundred forty-three over {_fmt(inp.get('freq'))}, which is {_fmt(res['wavelength'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wavelength is three hundred forty-three over {_fmt(inp.get('freq'))}, which is {_fmt(res['wavelength'])}." , f"The period is one over {_fmt(inp.get('freq'))}, which is {_fmt(res['period'])}." , f"The waves are {_fmt(inp.get('freq'))} times {_fmt(inp.get('time'))}, which is {_fmt(res['waves'])}." ]
def alt_line(inp, res):
    return f"Check the time the other way: the waves over the frequency are {_fmt(_r5(res['waves'] / res['freq']))}, which is the time." 
def alt_agrees(inp, res):
    return abs(res["time"] - res["waves"] / res["freq"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wavelength {_fmt(res['wavelength'])}", f"period {_fmt(res['period'])}", f"waves {_fmt(res['waves'])}", f"travel {_fmt(res['travel'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"freq": rng.randrange(2000, 2000001) / 100, "distance": rng.randrange(10, 100001) / 100, "time": rng.randrange(10, 6001) / 100}
        res = calc_compute(inp)
        if res["waves"] > 100:
            over += 1
    return f'100 seeded sound frequency calculators: {over} over one hundred waves in total and {100 - over} at or under one hundred waves in total.'

inputs = {'freq': 100, 'distance': 10, 'time': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

