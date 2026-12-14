"""Demo program for the Boundless Record Scaling Calculator Database (boundless-record-scaling-calculator-signature).
Run: python3 demo-boundless-record-scaling-calculator-signature.py
The calculator computes from the numbers given.
"""
# boundless-record-scaling-calculator-signature record 1: What A Boundless Record Scaling Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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

def _letter_sum(v):
    total = 0
    for ch in str(v):
        if "A" <= ch <= "Z":
            total += ord(ch) - 64
        elif "a" <= ch <= "z":
            total += ord(ch) - 96
    return total

def _count_letters(v):
    return sum(1 for ch in str(v) if ("A" <= ch <= "Z") or ("a" <= ch <= "z"))

def _count_vowels(v):
    return sum(1 for ch in str(v) if ch in "aeiouAEIOU")

def calc_compute(inp):
    cur = inp.get("current_rows")
    growth = inp.get("growth_rows_per_day")
    days = inp.get("days")
    shards = inp.get("shard_count")
    size = inp.get("row_size_bytes")
    ov = inp.get("index_overhead_percent")
    if not _is_whole(cur) or cur <= 0:
        return {"error": "The current rows must be a whole number larger than zero."}
    if not _is_whole(growth) or growth < 0:
        return {"error": "The growth per day must be a whole number that is not negative."}
    if not _is_whole(days) or days < 0:
        return {"error": "The days must be a whole number that is not negative."}
    if not _is_whole(shards) or shards < 1:
        return {"error": "The shard count must be a whole number of one or more."}
    if not _is_num(size) or size <= 0:
        return {"error": "The row size must be a number larger than zero."}
    if not _is_num(ov) or ov < 0 or ov > 100:
        return {"error": "The index overhead must be a number from zero to one hundred."}
    grown = int(growth) * int(days)
    projected = int(cur) + grown
    ptable = _r5(projected * size / 1000000000.0)
    pindex = _r5(ptable * ov / 100.0)
    return {"current_rows": int(cur), "growth_rows_per_day": int(growth),
            "days": int(days), "shard_count": int(shards),
            "row_size_bytes": size, "index_overhead_percent": ov,
            "growth_rows": grown, "projected_rows": projected,
            "growth_factor": _r5(projected / int(cur)),
            "rows_per_shard": _r5(projected / int(shards)),
            "days_to_double": _r5(int(cur) / int(growth)) if int(growth) > 0 else 0,
            "projected_table_gb": ptable, "projected_index_gb": pindex,
            "projected_total_gb": _r5(ptable + pindex)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('current_rows'))} rows growing by "
            f"{_fmt(inp.get('growth_rows_per_day'))} a day for {_fmt(inp.get('days'))} days "
            f"over {_fmt(inp.get('shard_count'))} shards at {_fmt(inp.get('row_size_bytes'))} "
            f"bytes each with {_fmt(inp.get('index_overhead_percent'))} percent index overhead")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The growth is {_fmt(inp.get('growth_rows_per_day'))} times "
            f"{_fmt(inp.get('days'))}, which is {_fmt(res['growth_rows'])}, so the "
            f"projected rows are {_fmt(res['projected_rows'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The growth is {_fmt(inp.get('growth_rows_per_day'))} times {_fmt(inp.get('days'))}, which is {_fmt(res['growth_rows'])}.",
            f"The projected rows are {_fmt(inp.get('current_rows'))} plus {_fmt(res['growth_rows'])}, which is {_fmt(res['projected_rows'])}, and the growth factor is {_fmt(res['growth_factor'])}.",
            f"The rows per shard are {_fmt(res['rows_per_shard'])}, the days to double are {_fmt(res['days_to_double'])}, and the projected total is {_fmt(res['projected_total_gb'])} gigabytes."]

def alt_line(inp, res):
    return (f"Work it back: the rows per shard times the shards are "
            f"{_fmt(_r5(res['rows_per_shard'] * res['shard_count']))}, the same projected rows.")

def alt_agrees(inp, res):
    return abs(res["rows_per_shard"] * res["shard_count"] - res["projected_rows"]) <= 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"growth rows {_fmt(res['growth_rows'])}",
            f"projected rows {_fmt(res['projected_rows'])}",
            f"growth factor {_fmt(res['growth_factor'])}",
            f"rows per shard {_fmt(res['rows_per_shard'])}",
            f"days to double {_fmt(res['days_to_double'])}",
            f"projected total {_fmt(res['projected_total_gb'])} GB"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        cur = rng.choice([100000, 1000000, 10000000])
        growth = rng.choice([10000, 50000, 100000])
        days = rng.choice([10, 30, 60])
        if cur + growth * days > 10000000:
            over += 1
    return f"100 seeded scalings: {over} with projected rows over 10000000 and {100 - over} at or under it."

inputs = {'current_rows': 10000000, 'growth_rows_per_day': 500000, 'days': 30, 'shard_count': 4, 'row_size_bytes': 256, 'index_overhead_percent': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

