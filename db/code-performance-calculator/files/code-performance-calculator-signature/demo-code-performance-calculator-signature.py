"""Demo program for the Code Performance Calculator Database (code-performance-calculator-signature).
Run: python3 demo-code-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# code-performance-calculator-signature record 1: What A Code Performance Calculator Is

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
    operations = inp.get("operations")
    time_ms = inp.get("time_ms")
    cpu_pct = inp.get("cpu_pct")
    if not _is_whole(operations) or operations < 1 or operations > 1000000000:
        return {"error": "The operations must be a whole number from one to one billion."}
    if not _is_num(time_ms) or time_ms < 0.01 or time_ms > 3600000:
        return {"error": "The time must be a number greater than zero and no more than three million six hundred thousand."}
    if not _is_num(cpu_pct) or cpu_pct < 0.01 or cpu_pct > 100:
        return {"error": "The processor share must be a number greater than zero and no more than one hundred."}
    ops_per_sec = _r5(operations / time_ms * 1000)
    cpu_time_ms = _r5(time_ms * cpu_pct / 100)
    ops_per_cpu_sec = _r5(operations / cpu_time_ms * 1000)
    mops = _r5(ops_per_sec / 1000000)
    return {"operations": int(operations), "time_ms": time_ms, "cpu_pct": cpu_pct, "ops_per_sec": ops_per_sec, "cpu_time_ms": cpu_time_ms, "ops_per_cpu_sec": ops_per_cpu_sec, "mops": mops}
def _inputs_phrase(inp):
    return f"a run of {_fmt(inp.get('operations'))} operations in {_fmt(inp.get('time_ms'))} milliseconds at {_fmt(inp.get('cpu_pct'))} processor share" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The operations per second are {_fmt(inp.get('operations'))} over {_fmt(inp.get('time_ms'))} times one thousand, which is {_fmt(res['ops_per_sec'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The operations per second is the operations over the time, times one thousand, which is {_fmt(res['ops_per_sec'])}." , f"The processor time is the time times the processor share over one hundred, which is {_fmt(res['cpu_time_ms'])}." , f"The operations per processor second is the operations over the processor time, times one thousand, which is {_fmt(res['ops_per_cpu_sec'])}." ]
def alt_line(inp, res):
    return f"Check the speed the other way: the operations over the time, times one thousand, is {_fmt(_r5(res['operations'] / res['time_ms'] * 1000))}, which is the operations per second." 
def alt_agrees(inp, res):
    return abs(_r5(res["operations"] / res["time_ms"] * 1000) - res["ops_per_sec"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"operations per second {_fmt(res['ops_per_sec'])}", f"processor time {_fmt(res['cpu_time_ms'])}", f"operations per processor second {_fmt(res['ops_per_cpu_sec'])}", f"millions of operations per second {_fmt(res['mops'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "operations": rng.randrange(1, 1000000001),
        "time_ms": rng.randrange(1, 360000001) / 100.0,
        "cpu_pct": rng.randrange(1, 10001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["ops_per_sec"] > 100000:
            over += 1
    return f'100 seeded code performance calculators: {over} with operations per second over one hundred thousand and {100 - over} at or under it.'

inputs = {'operations': 1000000, 'time_ms': 500, 'cpu_pct': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

