"""Demo program for the Music Temperament Calculator Database (music-temperament-calculator-signature).
Run: python3 demo-music-temperament-calculator-signature.py
The calculator computes from the numbers given.
"""
# music-temperament-calculator-signature record 1: What A Music Temperament Calculator Is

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
    base_freq = inp.get("base_freq")
    if not _is_num(base_freq) or base_freq < 55 or base_freq > 880:
        return {"error": "The base frequency must be a number from fifty-five to eight hundred eighty."}
    semitones = inp.get("semitones")
    if not _is_whole(semitones) or semitones < 1 or semitones > 24:
        return {"error": "The semitones must be a whole number from one to twenty-four."}
    steps = inp.get("steps")
    if not _is_whole(steps) or steps < 1 or steps > 100:
        return {"error": "The steps must be a whole number from one to one hundred."}
    ratio = _r5(2 ** (semitones / 12))
    temp = _r5(base_freq * ratio)
    cents = _r5(semitones * 100)
    fps = _r5(temp / steps)
    return {"base_freq": base_freq, "semitones": int(semitones), "steps": int(steps), "ratio": ratio, "tempered_freq": temp, "cents": cents, "freq_per_step": fps}
def _inputs_phrase(inp):
    return f"a base of {_fmt(inp.get('base_freq'))} hertz raised {_fmt(inp.get('semitones'))} semitones over {_fmt(inp.get('steps'))} steps" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The ratio is two to the power of {_fmt(inp.get('semitones'))} over twelve, which is {_fmt(res['ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The ratio is two to the power of {_fmt(inp.get('semitones'))} over twelve, which is {_fmt(res['ratio'])}." , f"The tempered frequency is {_fmt(inp.get('base_freq'))} times {_fmt(res['ratio'])}, which is {_fmt(res['tempered_freq'])}." , f"The frequency per step is {_fmt(res['tempered_freq'])} over {_fmt(inp.get('steps'))}, which is {_fmt(res['freq_per_step'])}." ]
def alt_line(inp, res):
    return f"Check the tempered frequency the other way: the base frequency times the ratio is {_fmt(_r5(res['base_freq'] * res['ratio']))}, which is the tempered frequency." 
def alt_agrees(inp, res):
    return abs(res["tempered_freq"] - res["base_freq"] * res["ratio"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"ratio {_fmt(res['ratio'])}", f"tempered frequency {_fmt(res['tempered_freq'])}", f"cents {_fmt(res['cents'])}", f"frequency per step {_fmt(res['freq_per_step'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 25)
        if 2 ** (s / 12) > 2:
            over += 1
    return f'100 seeded tunings: {over} with a ratio over two and {100 - over} at or under two.'

inputs = {'base_freq': 440, 'semitones': 12, 'steps': 12}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

