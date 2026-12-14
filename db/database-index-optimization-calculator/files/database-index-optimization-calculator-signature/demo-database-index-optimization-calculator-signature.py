"""Demo program for the Database Index Optimization Calculator Database (database-index-optimization-calculator-signature).
Run: python3 demo-database-index-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# database-index-optimization-calculator-signature record 1: What A Database Index Optimization Calculator Is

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
    total_indexes = inp.get("total_indexes")
    queries_per_day = inp.get("queries_per_day")
    avg_query_ms = inp.get("avg_query_ms")
    index_hit_pct = inp.get("index_hit_pct")
    if not _is_whole(total_indexes) or total_indexes < 1 or total_indexes > 10000:
        return {"error": "The total indexes must be a whole number from one to ten thousand."}
    if not _is_whole(queries_per_day) or queries_per_day < 1 or queries_per_day > 10000000:
        return {"error": "The queries per day must be a whole number from one to ten million."}
    if not _is_num(avg_query_ms) or avg_query_ms < 0.01 or avg_query_ms > 60000:
        return {"error": "The average query time must be a number greater than zero and no more than sixty thousand."}
    if not _is_num(index_hit_pct) or index_hit_pct < 0 or index_hit_pct > 100:
        return {"error": "The index hit rate must be a number from zero to one hundred."}
    indexed_queries = _r5(queries_per_day * index_hit_pct / 100)
    time_before_ms = _r5(queries_per_day * avg_query_ms)
    time_saved_ms = _r5(indexed_queries * avg_query_ms * 0.8)
    new_avg_ms = _r5(avg_query_ms * (1 - index_hit_pct / 100 * 0.8))
    return {"total_indexes": int(total_indexes), "queries_per_day": int(queries_per_day), "avg_query_ms": avg_query_ms, "index_hit_pct": index_hit_pct, "indexed_queries": indexed_queries, "time_before_ms": time_before_ms, "time_saved_ms": time_saved_ms, "new_avg_ms": new_avg_ms}
def _inputs_phrase(inp):
    return f"a database with {_fmt(inp.get('total_indexes'))} indexes, {_fmt(inp.get('queries_per_day'))} queries a day at {_fmt(inp.get('avg_query_ms'))} milliseconds and a hit rate of {_fmt(inp.get('index_hit_pct'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The indexed queries are {_fmt(inp.get('queries_per_day'))} times {_fmt(inp.get('index_hit_pct'))} over one hundred, which is {_fmt(res['indexed_queries'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The indexed queries is the queries per day times the hit rate over one hundred, which is {_fmt(res['indexed_queries'])}." , f"The time before is the queries per day times the average query time, which is {_fmt(res['time_before_ms'])}." , f"The time saved is the indexed queries times the average query time times four fifths, which is {_fmt(res['time_saved_ms'])}." ]
def alt_line(inp, res):
    return f"Check the average the other way: the average times one minus the hit rate over one hundred times four fifths is {_fmt(_r5(res['avg_query_ms'] * (1 - res['index_hit_pct'] / 100 * 0.8)))}, which is the new average." 
def alt_agrees(inp, res):
    return abs(_r5(res["avg_query_ms"] * (1 - res["index_hit_pct"] / 100 * 0.8)) - res["new_avg_ms"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"indexed queries {_fmt(res['indexed_queries'])}", f"time before {_fmt(res['time_before_ms'])}", f"time saved {_fmt(res['time_saved_ms'])}", f"new average {_fmt(res['new_avg_ms'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "total_indexes": rng.randrange(1, 10001),
        "queries_per_day": rng.randrange(1, 10000001),
        "avg_query_ms": rng.randrange(1, 6000001) / 100.0,
        "index_hit_pct": rng.randrange(0, 10001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["indexed_queries"] > 1000:
            over += 1
    return f'100 seeded database index optimization calculators: {over} with indexed queries over one thousand and {100 - over} at or under it.'

inputs = {'total_indexes': 6, 'queries_per_day': 10000, 'avg_query_ms': 50, 'index_hit_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

