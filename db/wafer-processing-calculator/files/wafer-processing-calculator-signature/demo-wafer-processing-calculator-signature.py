"""Demo program for the Wafer Processing Calculator Database (wafer-processing-calculator-signature).
Run: python3 demo-wafer-processing-calculator-signature.py
The calculator computes from the numbers given.
"""
# wafer-processing-calculator-signature record 1: What A Wafer Processing Calculator Is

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
    cycle = inp.get("cycle_minutes")
    up = inp.get("uptime_pct")
    hours = inp.get("run_hours")
    if not _is_num(cycle) or cycle < 1 or cycle > 600:
        return {"error": "The cycle minutes must be a number from one to six hundred."}
    if not _is_num(up) or up < 0 or up > 100:
        return {"error": "The uptime percent must be a number from zero to one hundred."}
    if not _is_num(hours) or hours < 1 or hours > 720:
        return {"error": "The run hours must be a number from one to seven hundred and twenty."}
    wph = _r5(60 / cycle)
    day = _r5(wph * 24 * up / 100)
    shift = _r5(wph * 8 * up / 100)
    run = _r5(wph * hours * up / 100)
    return {"cycle_minutes": cycle, "uptime_pct": up, "run_hours": hours,
            "wafers_per_hour": wph, "wafers_per_day": day, "wafers_per_shift": shift,
            "wafers_per_run": run}
def _inputs_phrase(inp):
    return f"a line with {_fmt(inp.get('cycle_minutes'))} minute cycles, {_fmt(inp.get('uptime_pct'))} percent uptime, and a {_fmt(inp.get('run_hours'))} hour run" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wafers per hour are sixty over the cycle minutes, which is {_fmt(res['wafers_per_hour'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wafers per hour are sixty over the cycle minutes {_fmt(inp.get('cycle_minutes'))}, which is {_fmt(res['wafers_per_hour'])}." , f"The wafers per day are the wafers per hour {_fmt(res['wafers_per_hour'])} times twenty-four times the uptime {_fmt(inp.get('uptime_pct'))} over one hundred, which is {_fmt(res['wafers_per_day'])}." , f"The wafers per shift are the wafers per hour {_fmt(res['wafers_per_hour'])} times eight times the uptime {_fmt(inp.get('uptime_pct'))} over one hundred, which is {_fmt(res['wafers_per_shift'])}." , f"The wafers per run are the wafers per hour {_fmt(res['wafers_per_hour'])} times the run hours {_fmt(inp.get('run_hours'))} times the uptime {_fmt(inp.get('uptime_pct'))} over one hundred, which is {_fmt(res['wafers_per_run'])}." ]
def alt_line(inp, res):
    return f"Check the wafers per day the other way: the wafers per hour times twenty-four times the uptime over one hundred is {_fmt(_r5(res['wafers_per_hour'] * 24 * res['uptime_pct'] / 100))}, which is the wafers per day." 
def alt_agrees(inp, res):
    return abs(res["wafers_per_day"] - _r5(res["wafers_per_hour"] * 24 * res["uptime_pct"] / 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wafers per hour {_fmt(res['wafers_per_hour'])}", f"wafers per day {_fmt(res['wafers_per_day'])}", f"wafers per shift {_fmt(res['wafers_per_shift'])}", f"wafers per run {_fmt(res['wafers_per_run'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        cycle = rng.randrange(100, 60001) / 100
        up = rng.randrange(0, 10001) / 100
        hours = rng.randrange(100, 72001) / 100
        wph = _r5(60 / cycle)
        if wph > 2:
            over += 1
    return f'100 seeded samples: {over} over two wafers per hour and {100 - over} at or under two.'

inputs = {'cycle_minutes': 30, 'uptime_pct': 45, 'run_hours': 24}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

