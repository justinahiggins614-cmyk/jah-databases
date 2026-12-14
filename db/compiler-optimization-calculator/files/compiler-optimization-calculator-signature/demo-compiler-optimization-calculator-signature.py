"""Demo program for the Compiler Optimization Calculator Database (compiler-optimization-calculator-signature).
Run: python3 demo-compiler-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# compiler-optimization-calculator-signature record 1: What A Compiler Optimization Calculator Is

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
    original_time_ms = inp.get("original_time_ms")
    optimized_time_ms = inp.get("optimized_time_ms")
    original_size_kb = inp.get("original_size_kb")
    optimized_size_kb = inp.get("optimized_size_kb")
    if not _is_num(original_time_ms) or original_time_ms <= 0 or original_time_ms > 1000000:
        return {"error": "The original time must be a number greater than zero and no more than one million."}
    if not _is_num(optimized_time_ms) or optimized_time_ms <= 0 or optimized_time_ms > 1000000:
        return {"error": "The optimized time must be a number greater than zero and no more than one million."}
    if not _is_num(original_size_kb) or original_size_kb <= 0 or original_size_kb > 1000000:
        return {"error": "The original size must be a number greater than zero and no more than one million."}
    if not _is_num(optimized_size_kb) or optimized_size_kb <= 0 or optimized_size_kb > 1000000:
        return {"error": "The optimized size must be a number greater than zero and no more than one million."}
    speedup = _r5(original_time_ms / optimized_time_ms)
    time_saved_ms = _r5(original_time_ms - optimized_time_ms)
    improvement_pct = _r5(time_saved_ms / original_time_ms * 100)
    size_change_pct = _r5((optimized_size_kb - original_size_kb) / original_size_kb * 100)
    return {"original_time_ms": original_time_ms, "optimized_time_ms": optimized_time_ms, "original_size_kb": original_size_kb, "optimized_size_kb": optimized_size_kb, "speedup": speedup, "time_saved_ms": time_saved_ms, "improvement_pct": improvement_pct, "size_change_pct": size_change_pct}
def _inputs_phrase(inp):
    return f"a compiler optimization with {_fmt(inp.get('original_time_ms'))} milliseconds, {_fmt(inp.get('optimized_time_ms'))} milliseconds, {_fmt(inp.get('original_size_kb'))} kilobytes and {_fmt(inp.get('optimized_size_kb'))} kilobytes" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The speedup is the original time over the optimized time, which is {_fmt(res['speedup'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The speedup is the original time over the optimized time, which is {_fmt(res['speedup'])}" , f"The time saved is the original time minus the optimized time, which is {_fmt(res['time_saved_ms'])}" , f"The percent improvement is the time saved over the original time times a hundred, which is {_fmt(res['improvement_pct'])}" ]
def alt_line(inp, res):
    return f"Check the percent improvement the other way: the time saved over the original time times a hundred is {_fmt(_r5(res['time_saved_ms'] / res['original_time_ms'] * 100))}, which is the percent improvement." 
def alt_agrees(inp, res):
    return abs(res["improvement_pct"] - res["time_saved_ms"] / res["original_time_ms"] * 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"speedup {_fmt(res['speedup'])}", f"time saved {_fmt(res['time_saved_ms'])}", f"percent improvement {_fmt(res['improvement_pct'])}", f"code size change {_fmt(res['size_change_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['original_time_ms'] = rng.randrange(int(0.1 * 100), int(1000000 * 100) + 1) / 100.0
        d['optimized_time_ms'] = rng.randrange(int(0.1 * 100), int(1000000 * 100) + 1) / 100.0
        d['original_size_kb'] = rng.randrange(int(0.1 * 100), int(1000000 * 100) + 1) / 100.0
        d['optimized_size_kb'] = rng.randrange(int(0.1 * 100), int(1000000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['speedup'] > 2.5:
            over += 1
    return f'100 seeded compiler optimization: {over} with speedup over {_fmt(2.5)} and {100 - over} at or under it.'

inputs = {'original_time_ms': 100, 'optimized_time_ms': 40, 'original_size_kb': 500, 'optimized_size_kb': 400}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

