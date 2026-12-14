"""Demo program for the Heat Treatment Calculator Database (heat-treatment-calculator-signature).
Run: python3 demo-heat-treatment-calculator-signature.py
The calculator computes from the numbers given.
"""
# heat-treatment-calculator-signature record 1: What A Heat Treatment Calculator Is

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
    t1 = inp.get("temp_start_c")
    t2 = inp.get("temp_end_c")
    time = inp.get("time_min")
    hold = inp.get("hold_hours")
    if not _is_num(t1) or t1 < 100 or t1 > 2000:
        return {"error": "The start temperature must be a number from one hundred to two thousand."}
    if not _is_num(t2) or t2 < 0 or t2 > 1000 or t2 >= t1:
        return {"error": "The end temperature must be a number from zero to below the start temperature."}
    if not _is_num(time) or time < 1 or time > 10000:
        return {"error": "The time must be a number from one to ten thousand."}
    if not _is_num(hold) or hold < 0.1 or hold > 100:
        return {"error": "The hold hours must be a number from one tenth to one hundred."}
    cool = _r5((t1 - t2) / time)
    par = _r5((t2 + 273.15) * (20 + math.log10(hold)))
    return {"temp_start_c": t1, "temp_end_c": t2, "time_min": time, "hold_hours": hold,
            "cooling_rate": cool, "tempering_parameter": par}
def _inputs_phrase(inp):
    return f"a metal cooling from {_fmt(inp.get('temp_start_c'))} to {_fmt(inp.get('temp_end_c'))} over {_fmt(inp.get('time_min'))} minutes, held {_fmt(inp.get('hold_hours'))} hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cooling rate is the start temperature minus the end temperature, over the time, which is {_fmt(res['cooling_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cooling rate is the start temperature {_fmt(inp.get('temp_start_c'))} minus the end temperature {_fmt(inp.get('temp_end_c'))}, over the time {_fmt(inp.get('time_min'))}, which is {_fmt(res['cooling_rate'])}." , f"The tempering parameter is the end temperature {_fmt(inp.get('temp_end_c'))} plus two hundred seventy-three point one five, times twenty plus the log of the hold hours {_fmt(inp.get('hold_hours'))}, which is {_fmt(res['tempering_parameter'])}." ]
def alt_line(inp, res):
    return f"Check the cooling rate the other way: the cooling rate times the time is {_fmt(_r5(res['cooling_rate'] * res['time_min']))}, which is the start minus the end." 
def alt_agrees(inp, res):
    return abs((res["temp_start_c"] - res["temp_end_c"]) - _r5(res["cooling_rate"] * res["time_min"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cooling rate {_fmt(res['cooling_rate'])}", f"tempering parameter {_fmt(res['tempering_parameter'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t1 = rng.randrange(10000, 200001) / 100
        t2 = rng.randrange(0, int(t1 * 100)) / 100
        time = rng.randrange(100, 1000001) / 100
        hold = rng.randrange(10, 10001) / 100
        cool = _r5((t1 - t2) / time)
        if cool > 20:
            over += 1
    return f'100 seeded samples: {over} over twenty cooling rate and {100 - over} at or under twenty.'

inputs = {'temp_start_c': 800, 'temp_end_c': 200, 'time_min': 30, 'hold_hours': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

