"""Demo program for the Clock Synchronization Calculator Database (clock-synchronization-calculator-signature).
Run: python3 demo-clock-synchronization-calculator-signature.py
The calculator computes from the numbers given.
"""
# clock-synchronization-calculator-signature record 1: What A Clock Synchronization Calculator Is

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
    freq_mhz = inp.get("freq_mhz")
    skew_ns = inp.get("skew_ns")
    jitter_ns = inp.get("jitter_ns")
    if not _is_num(freq_mhz) or freq_mhz <= 0 or freq_mhz > 10000:
        return {"error": "The frequency must be a number greater than zero and no more than ten thousand."}
    if not _is_num(skew_ns) or skew_ns < 0 or skew_ns > 1000:
        return {"error": "The skew must be a number from zero to one thousand."}
    if not _is_num(jitter_ns) or jitter_ns < 0 or jitter_ns > 1000:
        return {"error": "The jitter must be a number from zero to one thousand."}
    period_ns = _r5(1000 / freq_mhz)
    skew_pct = _r5(skew_ns / period_ns * 100)
    jitter_pct = _r5(jitter_ns / period_ns * 100)
    effective_period_ns = _r5(period_ns - skew_ns - jitter_ns)
    return {"freq_mhz": freq_mhz, "skew_ns": skew_ns, "jitter_ns": jitter_ns, "period_ns": period_ns, "skew_pct": skew_pct, "jitter_pct": jitter_pct, "effective_period_ns": effective_period_ns}
def _inputs_phrase(inp):
    return f"a clock synchronization with {_fmt(inp.get('freq_mhz'))} megahertz, {_fmt(inp.get('skew_ns'))} nanoseconds and {_fmt(inp.get('jitter_ns'))} nanoseconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The period is a thousand over the frequency, which is {_fmt(res['period_ns'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The period is a thousand over the frequency, which is {_fmt(res['period_ns'])}" , f"The skew percent is the skew over the period times a hundred, which is {_fmt(res['skew_pct'])}" , f"The jitter percent is the jitter over the period times a hundred, which is {_fmt(res['jitter_pct'])}" ]
def alt_line(inp, res):
    return f"Check the effective period the other way: the period minus the skew minus the jitter is {_fmt(_r5(res['period_ns'] - res['skew_ns'] - res['jitter_ns']))}, which is the effective period." 
def alt_agrees(inp, res):
    return abs(res["effective_period_ns"] - (res["period_ns"] - res["skew_ns"] - res["jitter_ns"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"period {_fmt(res['period_ns'])}", f"skew percent {_fmt(res['skew_pct'])}", f"jitter percent {_fmt(res['jitter_pct'])}", f"effective period {_fmt(res['effective_period_ns'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['freq_mhz'] = rng.randrange(int(0.1 * 100), int(10000 * 100) + 1) / 100.0
        d['skew_ns'] = rng.randrange(int(0 * 100), int(1000 * 100) + 1) / 100.0
        d['jitter_ns'] = rng.randrange(int(0 * 100), int(1000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['period_ns'] > 4.0:
            over += 1
    return f'100 seeded clock synchronization: {over} with period over {_fmt(4.0)} and {100 - over} at or under it.'

inputs = {'freq_mhz': 250, 'skew_ns': 0.5, 'jitter_ns': 0.2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

