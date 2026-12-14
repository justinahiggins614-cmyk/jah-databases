"""Demo program for the Digital Timing Calculator Database (digital-timing-calculator-signature).
Run: python3 demo-digital-timing-calculator-signature.py
The calculator computes from the numbers given.
"""
# digital-timing-calculator-signature record 1: What A Digital Timing Calculator Is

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
    clock_mhz = inp.get("clock_mhz")
    stages = inp.get("stages")
    delay_ns = inp.get("delay_ns")
    if not _is_num(clock_mhz) or clock_mhz <= 0 or clock_mhz > 10000:
        return {"error": "The clock must be a number greater than zero and no more than ten thousand."}
    if not _is_whole(stages) or stages < 1 or stages > 1000:
        return {"error": "The stages must be a whole number from one to one thousand."}
    if not _is_num(delay_ns) or delay_ns <= 0 or delay_ns > 10000:
        return {"error": "The delay per stage must be a number greater than zero and no more than ten thousand."}
    period_ns = _r5(1000 / clock_mhz)
    total_delay_ns = _r5(stages * delay_ns)
    max_freq_mhz = _r5(1000 / total_delay_ns)
    slack_ns = _r5(period_ns - total_delay_ns)
    return {"clock_mhz": clock_mhz, "stages": int(stages), "delay_ns": delay_ns, "period_ns": period_ns, "total_delay_ns": total_delay_ns, "max_freq_mhz": max_freq_mhz, "slack_ns": slack_ns}
def _inputs_phrase(inp):
    return f"a digital timing with {_fmt(inp.get('clock_mhz'))} megahertz, {_fmt(inp.get('stages'))} stages and {_fmt(inp.get('delay_ns'))} nanoseconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The period is a thousand over the clock, which is {_fmt(res['period_ns'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The period is a thousand over the clock, which is {_fmt(res['period_ns'])}" , f"The total delay is the stages times the delay per stage, which is {_fmt(res['total_delay_ns'])}" , f"The maximum frequency is a thousand over the total delay, which is {_fmt(res['max_freq_mhz'])}" ]
def alt_line(inp, res):
    return f"Check the slack the other way: the period minus the total delay is {_fmt(_r5(res['period_ns'] - res['total_delay_ns']))}, which is the slack." 
def alt_agrees(inp, res):
    return abs(res["slack_ns"] - (res["period_ns"] - res["total_delay_ns"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"period {_fmt(res['period_ns'])}", f"total delay {_fmt(res['total_delay_ns'])}", f"maximum frequency {_fmt(res['max_freq_mhz'])}", f"slack {_fmt(res['slack_ns'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['clock_mhz'] = rng.randrange(int(0.1 * 100), int(10000 * 100) + 1) / 100.0
        d['stages'] = rng.randrange(1, 1000 + 1)
        d['delay_ns'] = rng.randrange(int(0.01 * 100), int(10000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['period_ns'] > 10.0:
            over += 1
    return f'100 seeded digital timing: {over} with period over {_fmt(10.0)} and {100 - over} at or under it.'

inputs = {'clock_mhz': 100, 'stages': 4, 'delay_ns': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

