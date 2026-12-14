"""Demo program for the Thread Synchronization Calculator Database (thread-synchronization-calculator-signature).
Run: python3 demo-thread-synchronization-calculator-signature.py
The calculator computes from the numbers given.
"""
# thread-synchronization-calculator-signature record 1: What A Thread Synchronization Calculator Is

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
    threads = inp.get("threads")
    section_ms = inp.get("section_ms")
    locks = inp.get("locks")
    lock_time_us = inp.get("lock_time_us")
    serial_ms = inp.get("serial_ms")
    parallel_ms = inp.get("parallel_ms")
    if not _is_whole(threads) or threads < 1 or threads > 1000:
        return {"error": "The threads must be a whole number from one to one thousand."}
    if not _is_num(section_ms) or section_ms <= 0 or section_ms > 10000:
        return {"error": "The critical section time must be a number greater than zero and no more than ten thousand."}
    if not _is_whole(locks) or locks < 1 or locks > 10000:
        return {"error": "The locks must be a whole number from one to ten thousand."}
    if not _is_num(lock_time_us) or lock_time_us <= 0 or lock_time_us > 10000:
        return {"error": "The lock time must be a number greater than zero and no more than ten thousand."}
    if not _is_num(serial_ms) or serial_ms <= 0 or serial_ms > 1000000:
        return {"error": "The serial time must be a number greater than zero and no more than one million."}
    if not _is_num(parallel_ms) or parallel_ms <= 0 or parallel_ms > 1000000:
        return {"error": "The parallel time must be a number greater than zero and no more than one million."}
    critical_total_ms = _r5(threads * section_ms)
    overhead_ms = _r5(locks * lock_time_us / 1000)
    speedup = _r5(serial_ms / parallel_ms)
    efficiency_pct = _r5(speedup / threads * 100)
    return {"threads": int(threads), "section_ms": section_ms, "locks": int(locks), "lock_time_us": lock_time_us, "serial_ms": serial_ms, "parallel_ms": parallel_ms, "critical_total_ms": critical_total_ms, "overhead_ms": overhead_ms, "speedup": speedup, "efficiency_pct": efficiency_pct}
def _inputs_phrase(inp):
    return f"a thread synchronization with {_fmt(inp.get('threads'))} threads, {_fmt(inp.get('section_ms'))} milliseconds, {_fmt(inp.get('locks'))} locks, {_fmt(inp.get('lock_time_us'))} microseconds, {_fmt(inp.get('serial_ms'))} milliseconds and {_fmt(inp.get('parallel_ms'))} milliseconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The critical section total is the threads times the critical section time, which is {_fmt(res['critical_total_ms'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The critical section total is the threads times the critical section time, which is {_fmt(res['critical_total_ms'])}" , f"The total overhead is the locks times the lock time over a thousand, which is {_fmt(res['overhead_ms'])}" , f"The speedup is the serial time over the parallel time, which is {_fmt(res['speedup'])}" ]
def alt_line(inp, res):
    return f"Check the efficiency the other way: the speedup over the threads times a hundred is {_fmt(_r5(res['speedup'] / res['threads'] * 100))}, which is the efficiency." 
def alt_agrees(inp, res):
    return abs(res["efficiency_pct"] - res["speedup"] / res["threads"] * 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"critical section total {_fmt(res['critical_total_ms'])}", f"total overhead {_fmt(res['overhead_ms'])}", f"speedup {_fmt(res['speedup'])}", f"efficiency {_fmt(res['efficiency_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['threads'] = rng.randrange(1, 1000 + 1)
        d['section_ms'] = rng.randrange(int(0.01 * 100), int(10000 * 100) + 1) / 100.0
        d['locks'] = rng.randrange(1, 10000 + 1)
        d['lock_time_us'] = rng.randrange(int(0.01 * 100), int(10000 * 100) + 1) / 100.0
        d['serial_ms'] = rng.randrange(int(0.1 * 100), int(1000000 * 100) + 1) / 100.0
        d['parallel_ms'] = rng.randrange(int(0.1 * 100), int(1000000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['critical_total_ms'] > 40.0:
            over += 1
    return f'100 seeded thread synchronization: {over} with critical section total over {_fmt(40.0)} and {100 - over} at or under it.'

inputs = {'threads': 4, 'section_ms': 10, 'locks': 100, 'lock_time_us': 5, 'serial_ms': 400, 'parallel_ms': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

