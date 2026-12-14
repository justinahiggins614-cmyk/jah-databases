"""Demo program for the Cache Performance Calculator Database (cache-performance-calculator-signature).
Run: python3 demo-cache-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# cache-performance-calculator-signature record 1: What A Cache Performance Calculator Is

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
    accesses = inp.get("accesses")
    hits = inp.get("hits")
    hit_time_ns = inp.get("hit_time_ns")
    miss_penalty_ns = inp.get("miss_penalty_ns")
    if not _is_whole(accesses) or accesses < 1 or accesses > 100000000:
        return {"error": "The accesses must be a whole number from one to one hundred million."}
    if not _is_whole(hits) or hits < 0 or hits > 100000000:
        return {"error": "The hits must be a whole number from zero to one hundred million."}
    if not _is_num(hit_time_ns) or hit_time_ns <= 0 or hit_time_ns > 1000:
        return {"error": "The hit time must be a number greater than zero and no more than one thousand."}
    if not _is_num(miss_penalty_ns) or miss_penalty_ns <= 0 or miss_penalty_ns > 10000:
        return {"error": "The miss penalty must be a number greater than zero and no more than ten thousand."}
    if not (hits <= accesses):
        return {"error": "The hits must not exceed the accesses."}
    hit_rate_pct = _r5(hits / accesses * 100)
    miss_rate_pct = _r5(100 - hit_rate_pct)
    avg_access_time_ns = _r5(hit_time_ns + miss_rate_pct / 100 * miss_penalty_ns)
    misses = _r5(accesses - hits)
    return {"accesses": int(accesses), "hits": int(hits), "hit_time_ns": hit_time_ns, "miss_penalty_ns": miss_penalty_ns, "hit_rate_pct": hit_rate_pct, "miss_rate_pct": miss_rate_pct, "avg_access_time_ns": avg_access_time_ns, "misses": misses}
def _inputs_phrase(inp):
    return f"a cache performance with {_fmt(inp.get('accesses'))} accesses, {_fmt(inp.get('hits'))} hits, {_fmt(inp.get('hit_time_ns'))} nanoseconds and {_fmt(inp.get('miss_penalty_ns'))} nanoseconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The hit rate is the hits over the accesses times a hundred, which is {_fmt(res['hit_rate_pct'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The hit rate is the hits over the accesses times a hundred, which is {_fmt(res['hit_rate_pct'])}" , f"The miss rate is a hundred minus the hit rate, which is {_fmt(res['miss_rate_pct'])}" , f"The average access time is the hit time plus the miss rate over a hundred times the miss penalty, which is {_fmt(res['avg_access_time_ns'])}" ]
def alt_line(inp, res):
    return f"Check the misses the other way: the accesses minus the hits is {_fmt(_r5(res['accesses'] - res['hits']))}, which is the misses." 
def alt_agrees(inp, res):
    return abs(res["misses"] - (res["accesses"] - res["hits"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"hit rate {_fmt(res['hit_rate_pct'])}", f"miss rate {_fmt(res['miss_rate_pct'])}", f"average access time {_fmt(res['avg_access_time_ns'])}", f"misses {_fmt(res['misses'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['accesses'] = rng.randrange(1, 100000000 + 1)
        d['hits'] = rng.randrange(0, 100000000 + 1)
        d['hit_time_ns'] = rng.randrange(int(0.1 * 100), int(1000 * 100) + 1) / 100.0
        d['miss_penalty_ns'] = rng.randrange(int(1 * 100), int(10000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['hit_rate_pct'] > 95.0:
            over += 1
    return f'100 seeded cache performance: {over} with hit rate over {_fmt(95.0)} and {100 - over} at or under it.'

inputs = {'accesses': 1000, 'hits': 950, 'hit_time_ns': 1, 'miss_penalty_ns': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

