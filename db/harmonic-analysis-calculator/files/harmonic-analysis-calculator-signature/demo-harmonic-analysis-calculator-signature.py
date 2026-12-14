"""Demo program for the Harmonic Analysis Calculator Database (harmonic-analysis-calculator-signature).
Run: python3 demo-harmonic-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# harmonic-analysis-calculator-signature record 1: What A Harmonic Analysis Calculator Is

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
    freq = inp.get("freq")
    amp = inp.get("amp")
    n = inp.get("n")
    if not _is_num(freq) or freq < 0.1 or freq > 100000:
        return {"error": "The frequency must be a number from 0.1 to 100000."}
    if not _is_num(amp) or amp < 0 or amp > 100000:
        return {"error": "The amplitude must be a number from 0 to 100000."}
    if not _is_whole(n) or n < 1 or n > 100:
        return {"error": "The harmonic number must be a whole number from 1 to 100."}
    harmonic_freq = _r5(freq * n)
    period = _r5(1 / freq)
    harmonic_amp = _r5(amp / n)
    double_freq = _r5(2 * freq)
    return {"freq": freq, "amp": amp, "n": n, "harmonic_freq": harmonic_freq, "period": period, "harmonic_amp": harmonic_amp, "double_freq": double_freq}
def _inputs_phrase(inp):
    return f"a harmonic analysis calculator with frequency {_fmt(inp.get('freq'))}, amplitude {_fmt(inp.get('amp'))} and harmonic number {_fmt(inp.get('n'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The harmonic frequency is {_fmt(res['harmonic_freq'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The harmonic frequency is {_fmt(res['harmonic_freq'])}.", f"The period is {_fmt(res['period'])}.", f"The harmonic amplitude is {_fmt(res['harmonic_amp'])}."]
def alt_line(inp, res):
    return f"Check the harmonic frequency the other way: the harmonic frequency over the harmonic number is {_fmt(_r5(res['harmonic_freq'] / res['n']))}, which is the frequency."
def alt_agrees(inp, res):
    return abs(res["harmonic_freq"] / res["n"] - res["freq"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"harmonic frequency {_fmt(res['harmonic_freq'])}", f"period {_fmt(res['period'])}", f"harmonic amplitude {_fmt(res['harmonic_amp'])}", f"double frequency {_fmt(res['double_freq'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['freq'] = rng.randrange(10, 10000000 + 1) / 100
        inp['amp'] = rng.randrange(0, 10000000 + 1) / 100
        inp['n'] = rng.randrange(1, 100 + 1)
        res = calc_compute(inp)
        if "error" not in res and res['harmonic_freq'] > 1760:
            over += 1
    return f'100 seeded harmonic analysis calculators: {over} with harmonic frequency over 1760 and {100 - over} at or under it.'

inputs = {'freq': 440, 'amp': 2, 'n': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

