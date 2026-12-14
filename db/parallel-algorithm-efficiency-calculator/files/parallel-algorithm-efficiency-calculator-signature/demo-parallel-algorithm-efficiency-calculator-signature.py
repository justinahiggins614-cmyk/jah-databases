"""Demo program for the Parallel Algorithm Efficiency Calculator Database (parallel-algorithm-efficiency-calculator-signature).
Run: python3 demo-parallel-algorithm-efficiency-calculator-signature.py
The calculator computes from the numbers given.
"""
# parallel-algorithm-efficiency-calculator-signature record 1: What A Parallel Algorithm Efficiency Calculator Is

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
    serial_time_ms = inp.get("serial_time_ms")
    parallel_time_ms = inp.get("parallel_time_ms")
    processors = inp.get("processors")
    if not _is_num(serial_time_ms) or serial_time_ms < 0.01 or serial_time_ms > 10000000:
        return {"error": "The serial time must be a number greater than zero and no more than ten million."}
    if not _is_num(parallel_time_ms) or parallel_time_ms < 0.01 or parallel_time_ms > 10000000:
        return {"error": "The parallel time must be a number greater than zero and no more than ten million."}
    if not _is_whole(processors) or processors < 1 or processors > 100000:
        return {"error": "The processors must be a whole number from one to one hundred thousand."}
    if parallel_time_ms > serial_time_ms:
        return {"error": "The parallel time must not exceed the serial time."}
    speedup = _r5(serial_time_ms / parallel_time_ms)
    efficiency_pct = _r5(speedup / processors * 100)
    overhead_ms = _r5(parallel_time_ms * processors - serial_time_ms)
    time_saved_ms = _r5(serial_time_ms - parallel_time_ms)
    return {"serial_time_ms": serial_time_ms, "parallel_time_ms": parallel_time_ms, "processors": int(processors), "speedup": speedup, "efficiency_pct": efficiency_pct, "overhead_ms": overhead_ms, "time_saved_ms": time_saved_ms}
def _inputs_phrase(inp):
    return f"an algorithm taking {_fmt(inp.get('serial_time_ms'))} milliseconds alone and {_fmt(inp.get('parallel_time_ms'))} milliseconds on {_fmt(inp.get('processors'))} processors" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The speedup is {_fmt(inp.get('serial_time_ms'))} over {_fmt(inp.get('parallel_time_ms'))}, which is {_fmt(res['speedup'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The speedup is the serial time over the parallel time, which is {_fmt(res['speedup'])}." , f"The efficiency is the speedup over the processors, times one hundred, which is {_fmt(res['efficiency_pct'])}." , f"The overhead is the parallel time times the processors minus the serial time, which is {_fmt(res['overhead_ms'])}." ]
def alt_line(inp, res):
    return f"Check the time the other way: the serial time minus the parallel time is {_fmt(_r5(res['serial_time_ms'] - res['parallel_time_ms']))}, which is the time saved." 
def alt_agrees(inp, res):
    return abs(_r5(res["serial_time_ms"] - res["parallel_time_ms"]) - res["time_saved_ms"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"speedup {_fmt(res['speedup'])}", f"efficiency {_fmt(res['efficiency_pct'])}", f"overhead {_fmt(res['overhead_ms'])}", f"time saved {_fmt(res['time_saved_ms'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "serial_time_ms": rng.randrange(1, 1000000001) / 100.0,
        "parallel_time_ms": rng.randrange(1, 1000000001) / 100.0,
        "processors": rng.randrange(1, 100001),
        }
        res = calc_compute(inp)
        if "error" not in res and res["speedup"] > 5:
            over += 1
    return f'100 seeded parallel algorithm efficiency calculators: {over} with a speedup over five and {100 - over} at or under it.'

inputs = {'serial_time_ms': 10000, 'parallel_time_ms': 1000, 'processors': 16}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

