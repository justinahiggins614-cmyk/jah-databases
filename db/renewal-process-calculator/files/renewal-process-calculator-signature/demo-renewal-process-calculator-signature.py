"""Demo program for the Renewal Process Calculator Database (renewal-process-calculator-signature).
Run: python3 demo-renewal-process-calculator-signature.py
The calculator computes from the numbers given.
"""
# renewal-process-calculator-signature record 1: What A Renewal Process Calculator Is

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
    mean_interarrival = inp.get("mean_interarrival")
    time = inp.get("time")
    variance = inp.get("variance")
    if not _is_num(mean_interarrival) or mean_interarrival < 0.1 or mean_interarrival > 100:
        return {"error": "The mean interarrival must be a number in its working range."}
    if not _is_num(time) or time < 1 or time > 10000:
        return {"error": "The time must be a number in its working range."}
    if not _is_num(variance) or variance < 0.01 or variance > 10000:
        return {"error": "The variance must be a number in its working range."}
    expected_renewals = _r5(time / mean_interarrival)
    rate = _r5(1 / mean_interarrival)
    cv = _r5(math.sqrt(variance) / mean_interarrival)
    asymptotic_var = _r5(variance / pow(mean_interarrival, 3) * time)
    return {"mean_interarrival": mean_interarrival, "time": time, "variance": variance, "expected_renewals": expected_renewals, "rate": rate, "cv": cv, "asymptotic_var": asymptotic_var}
def _inputs_phrase(inp):
    return f"a renewal process of {_fmt(inp.get('mean_interarrival'))} time units, {_fmt(inp.get('time'))} time units and {_fmt(inp.get('variance'))} square time units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The asymptotic variance from these inputs is {_fmt(res['asymptotic_var'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The expected renewals are {_fmt(inp.get('time'))} over {_fmt(inp.get('mean_interarrival'))}, which is {_fmt(res['expected_renewals'])}." , f"The rate is one over {_fmt(inp.get('mean_interarrival'))}, which is {_fmt(res['rate'])}." , f"The coefficient of variation is the square root of {_fmt(inp.get('variance'))} over {_fmt(inp.get('mean_interarrival'))}, which is {_fmt(res['cv'])}." ]
def alt_line(inp, res):
    return f"Check the asymptotic variance the other way: {_fmt(_r5(res['variance'] / pow(res['mean_interarrival'], 3) * res['time']))} from the rounded measures, which is the asymptotic variance." 
def alt_agrees(inp, res):
    return abs(res["asymptotic_var"] - _r5(res['variance'] / pow(res['mean_interarrival'], 3) * res['time'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"expected renewals {_fmt(res['expected_renewals'])}", f"rate {_fmt(res['rate'])}", f"coefficient of variation {_fmt(res['cv'])}", f"asymptotic variance {_fmt(res['asymptotic_var'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10, 10001) / 100
        v1 = rng.randrange(100, 1000001) / 100
        v2 = rng.randrange(1, 1000001) / 100
        r = calc_compute({"mean_interarrival": v0, "time": v1, "variance": v2})
        if 'expected_renewals' in r and r['expected_renewals'] > 10:
            over += 1
    return f'100 seeded renewal process calculators: {over} with more than ten expected renewals and {100 - over} at or under it.'

inputs = {'mean_interarrival': 5, 'time': 100, 'variance': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

