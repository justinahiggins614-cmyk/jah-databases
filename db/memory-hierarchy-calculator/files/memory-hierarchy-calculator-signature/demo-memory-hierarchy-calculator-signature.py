"""Demo program for the Memory Hierarchy Calculator Database (memory-hierarchy-calculator-signature).
Run: python3 demo-memory-hierarchy-calculator-signature.py
The calculator computes from the numbers given.
"""
# memory-hierarchy-calculator-signature record 1: What A Memory Hierarchy Calculator Is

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
    l1_hit_rate = inp.get("l1_hit_rate")
    l1_time_ns = inp.get("l1_time_ns")
    l2_time_ns = inp.get("l2_time_ns")
    mem_time_ns = inp.get("mem_time_ns")
    l1_size_kb = inp.get("l1_size_kb")
    l2_size_mb = inp.get("l2_size_mb")
    if not _is_num(l1_hit_rate) or l1_hit_rate < 0 or l1_hit_rate > 100:
        return {"error": "The level-one hit rate must be a number from zero to one hundred."}
    if not _is_num(l1_time_ns) or l1_time_ns <= 0 or l1_time_ns > 100:
        return {"error": "The level-one time must be a number greater than zero and no more than one hundred."}
    if not _is_num(l2_time_ns) or l2_time_ns <= 0 or l2_time_ns > 1000:
        return {"error": "The level-two time must be a number greater than zero and no more than one thousand."}
    if not _is_num(mem_time_ns) or mem_time_ns <= 0 or mem_time_ns > 10000:
        return {"error": "The memory time must be a number greater than zero and no more than ten thousand."}
    if not _is_num(l1_size_kb) or l1_size_kb <= 0 or l1_size_kb > 100000:
        return {"error": "The level-one size must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(l2_size_mb) or l2_size_mb <= 0 or l2_size_mb > 100000:
        return {"error": "The level-two size must be a number greater than zero and no more than one hundred thousand."}
    effective_access_ns = _r5(l1_hit_rate / 100 * l1_time_ns + (1 - l1_hit_rate / 100) * l2_time_ns + (1 - l1_hit_rate / 100) * mem_time_ns * 0.05)
    total_capacity_mb = _r5(l1_size_kb / 1024 + l2_size_mb + mem_time_ns * 0)
    l1_miss_rate_pct = _r5(100 - l1_hit_rate)
    avg_latency_ns = _r5(effective_access_ns)
    return {"l1_hit_rate": l1_hit_rate, "l1_time_ns": l1_time_ns, "l2_time_ns": l2_time_ns, "mem_time_ns": mem_time_ns, "l1_size_kb": l1_size_kb, "l2_size_mb": l2_size_mb, "effective_access_ns": effective_access_ns, "total_capacity_mb": total_capacity_mb, "l1_miss_rate_pct": l1_miss_rate_pct, "avg_latency_ns": avg_latency_ns}
def _inputs_phrase(inp):
    return f"a memory hierarchy with {_fmt(inp.get('l1_hit_rate'))} percent, {_fmt(inp.get('l1_time_ns'))} nanoseconds, {_fmt(inp.get('l2_time_ns'))} nanoseconds, {_fmt(inp.get('mem_time_ns'))} nanoseconds, {_fmt(inp.get('l1_size_kb'))} kilobytes and {_fmt(inp.get('l2_size_mb'))} megabytes" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The effective access time is the level-one hit share times the level-one time plus the level-one miss share times the level-two time plus the level-one miss share times a twentieth of the memory time, which is {_fmt(res['effective_access_ns'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The effective access time is the level-one hit share times the level-one time plus the level-one miss share times the level-two time plus the level-one miss share times a twentieth of the memory time, which is {_fmt(res['effective_access_ns'])}" , f"The total capacity is the level-one size in megabytes plus the level-two size, which is {_fmt(res['total_capacity_mb'])}" , f"The level-one miss rate is a hundred minus the level-one hit rate, which is {_fmt(res['l1_miss_rate_pct'])}" ]
def alt_line(inp, res):
    return f"Check the level-one miss rate the other way: a hundred minus the level-one hit rate is {_fmt(_r5(100 - res['l1_hit_rate']))}, which is the level-one miss rate." 
def alt_agrees(inp, res):
    return abs(res["l1_miss_rate_pct"] - (100 - res["l1_hit_rate"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"effective access time {_fmt(res['effective_access_ns'])}", f"total capacity {_fmt(res['total_capacity_mb'])}", f"level-one miss rate {_fmt(res['l1_miss_rate_pct'])}", f"average latency {_fmt(res['avg_latency_ns'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['l1_hit_rate'] = rng.randrange(int(0 * 100), int(100 * 100) + 1) / 100.0
        d['l1_time_ns'] = rng.randrange(int(0.1 * 100), int(100 * 100) + 1) / 100.0
        d['l2_time_ns'] = rng.randrange(int(0.1 * 100), int(1000 * 100) + 1) / 100.0
        d['mem_time_ns'] = rng.randrange(int(1 * 100), int(10000 * 100) + 1) / 100.0
        d['l1_size_kb'] = rng.randrange(int(1 * 100), int(100000 * 100) + 1) / 100.0
        d['l2_size_mb'] = rng.randrange(int(0.1 * 100), int(100000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['effective_access_ns'] > 9.4:
            over += 1
    return f'100 seeded memory hierarchy: {over} with effective access time over {_fmt(9.4)} and {100 - over} at or under it.'

inputs = {'l1_hit_rate': 40, 'l1_time_ns': 1, 'l2_time_ns': 10, 'mem_time_ns': 100, 'l1_size_kb': 32, 'l2_size_mb': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

