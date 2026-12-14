"""Demo program for the Cardiovascular Hemodynamics Calculator Database (cardiovascular-hemodynamics-calculator-signature).
Run: python3 demo-cardiovascular-hemodynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# cardiovascular-hemodynamics-calculator-signature record 1: What A Cardiovascular Hemodynamics Calculator Is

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
    s = inp.get("systolic")
    d = inp.get("diastolic")
    hr = inp.get("heart_rate")
    co = inp.get("cardiac_output")
    for k, val, lo, hi in (("systolic pressure", s, 50, 300), ("diastolic pressure", d, 20, 200), ("heart rate", hr, 20, 250), ("cardiac output", co, 1, 20)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    if s <= d:
        return {"error": "The systolic pressure must be above the diastolic pressure."}
    mean = _r5((s + 2 * d) / 3)
    pulse = _r5(s - d)
    sv = _r5(co * 1000 / hr)
    svr = _r5(80 * mean / co)
    return {"systolic": s, "diastolic": d, "heart_rate": hr, "cardiac_output": co,
            "mean_pressure": mean, "pulse_pressure": pulse, "stroke_volume": sv, "svr": svr}
def _inputs_phrase(inp):
    return f"pressures {_fmt(inp.get('systolic'))} over {_fmt(inp.get('diastolic'))}, heart rate {_fmt(inp.get('heart_rate'))}, and output {_fmt(inp.get('cardiac_output'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mean pressure is the systolic pressure plus twice the diastolic pressure over three, which is {_fmt(res['mean_pressure'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mean pressure is the systolic pressure plus twice the diastolic pressure over three, which is {_fmt(res['mean_pressure'])}." , f"The pulse pressure is the systolic pressure less the diastolic pressure, which is {_fmt(res['pulse_pressure'])}." , f"The stroke volume is the output times one thousand over the heart rate, which is {_fmt(res['stroke_volume'])}." ]
def alt_line(inp, res):
    return f"Check the resistance the other way: eighty times the mean pressure over the output is {_fmt(res['svr'])}." 
def alt_agrees(inp, res):
    return abs(_r5(80 * res["mean_pressure"] / res["cardiac_output"]) - res["svr"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mean pressure {_fmt(res['mean_pressure'])}", f"pulse pressure {_fmt(res['pulse_pressure'])}", f"stroke volume {_fmt(res['stroke_volume'])}", f"resistance {_fmt(res['svr'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(5000, 30001) / 100
        d = rng.randrange(2000, 20001) / 100
        if s <= d:
            continue
        mean = (s + 2 * d) / 3
        if mean > 100:
            over += 1
    return f'100 seeded readings: {over} have a mean pressure above one hundred and {100 - over} have it at or below one hundred.'

inputs = {'systolic': 120, 'diastolic': 70, 'heart_rate': 72, 'cardiac_output': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

