"""Demo program for the Precision Timekeeping Calculator Database (precision-timekeeping-calculator-signature).
Run: python3 demo-precision-timekeeping-calculator-signature.py
The calculator computes from the numbers given.
"""
# precision-timekeeping-calculator-signature record 1: What A Precision Timekeeping Calculator Is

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
    fq = inp.get("frequency")
    dr = inp.get("drift")
    dy = inp.get("days")
    if not _is_num(fq) or fq < 0 or fq > 20000000:
        return {"error": "The oscillator frequency must be a number from zero to twenty million."}
    if not _is_num(dr) or dr < 0 or dr > 1:
        return {"error": "The drift per day must be a number from zero to one."}
    if not _is_num(dy) or dy < 0 or dy > 3650:
        return {"error": "The days must be a number from zero to three thousand six hundred and fifty."}
    total = _r5(dr * dy)
    error_us = _r5(dr * dy * 1000000)
    cycles = _r5(fq * dy * 86400)
    return {"frequency": fq, "drift": dr, "days": dy,
            "drift_total": total, "error_us": error_us, "cycles": cycles}
def _inputs_phrase(inp):
    return f"an oscillator frequency of {_fmt(inp.get('frequency'))}, a drift per day of {_fmt(inp.get('drift'))}, and {_fmt(inp.get('days'))} days" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total drift is the drift per day times the days, which is {_fmt(res['drift_total'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total drift is the drift per day times the days, which is {_fmt(res['drift_total'])}." , f"The error in microseconds is the total drift times one million, which is {_fmt(res['error_us'])}." , f"The cycles are the frequency times the days times the seconds in a day, which is {_fmt(res['cycles'])}." ]
def alt_line(inp, res):
    return f"Check the error in microseconds the other way: the drift per day times the days times one million is {_fmt(_r5(inp.get('drift') * inp.get('days') * 1000000))}, which is the error in microseconds." 
def alt_agrees(inp, res):
    return abs(res["error_us"] - _r5(inp["drift"] * inp["days"] * 1000000)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total drift {_fmt(res['drift_total'])}", f"error in microseconds {_fmt(res['error_us'])}", f"cycles {_fmt(res['cycles'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'frequency': 10000000, 'drift': 0.0001, 'days': 30}
    ref = calc_compute(tb)['drift_total']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'frequency': round(rng.uniform(0, 20000000), 2), 'drift': round(rng.uniform(0, 1), 2), 'days': rng.randrange(0, 3651)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['drift_total'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a total drift above the textbook set and {100 - over} give one at or below it.'

inputs = {'frequency': 10000000, 'drift': 0.0001, 'days': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

