"""Demo program for the Database Generation Calculator Database (database-generation-calculator-signature).
Run: python3 demo-database-generation-calculator-signature.py
The calculator computes from the numbers given.
"""
# database-generation-calculator-signature record 1: What A Database Generation Calculator Is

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
    rate = inp.get("records_per_second")
    target = inp.get("target_records")
    size = inp.get("row_size_bytes")
    ov = inp.get("index_overhead_percent")
    if not _is_num(rate) or rate <= 0:
        return {"error": "The records per second must be a number larger than zero."}
    if not _is_whole(target) or target < 0:
        return {"error": "The target records must be a whole number that is not negative."}
    if not _is_num(size) or size <= 0:
        return {"error": "The row size must be a number larger than zero."}
    if not _is_num(ov) or ov < 0 or ov > 100:
        return {"error": "The index overhead must be a number from zero to one hundred."}
    seconds = _r5(int(target) / rate)
    total_bytes = _r5(int(target) * size)
    table = _r5(total_bytes / 1000000000.0)
    index = _r5(table * ov / 100.0)
    return {"records_per_second": rate, "target_records": int(target),
            "row_size_bytes": size, "index_overhead_percent": ov,
            "seconds": seconds, "minutes": _r5(seconds / 60.0),
            "records_per_minute": _r5(rate * 60),
            "total_bytes": total_bytes,
            "table_gb": table, "index_gb": index,
            "total_gb": _r5(table + index)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('records_per_second'))} records a second toward "
            f"{_fmt(inp.get('target_records'))} records at {_fmt(inp.get('row_size_bytes'))} "
            f"bytes each with {_fmt(inp.get('index_overhead_percent'))} percent index overhead")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The seconds are {_fmt(inp.get('target_records'))} over "
            f"{_fmt(inp.get('records_per_second'))}, which is {_fmt(res['seconds'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The seconds are {_fmt(inp.get('target_records'))} over {_fmt(inp.get('records_per_second'))}, which is {_fmt(res['seconds'])}.",
            f"The minutes are {_fmt(res['seconds'])} over sixty, which is {_fmt(res['minutes'])}, and the records per minute are {_fmt(res['records_per_minute'])}.",
            f"The total bytes are {_fmt(res['total_bytes'])}, so the table is {_fmt(res['table_gb'])} gigabytes and the total is {_fmt(res['total_gb'])} gigabytes."]

def alt_line(inp, res):
    return (f"Work it back: the total bytes over one billion are "
            f"{_fmt(_r5(res['total_bytes'] / 1000000000.0))}, the same table size.")

def alt_agrees(inp, res):
    return abs(res["total_bytes"] / 1000000000.0 - res["table_gb"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"seconds {_fmt(res['seconds'])}",
            f"minutes {_fmt(res['minutes'])}",
            f"records per minute {_fmt(res['records_per_minute'])}",
            f"total bytes {_fmt(res['total_bytes'])}",
            f"table size {_fmt(res['table_gb'])} GB",
            f"total size {_fmt(res['total_gb'])} GB"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rate = rng.choice([100, 1000, 10000, 100000])
        target = rng.choice([100000, 1000000, 10000000])
        if target / rate < 1000:
            over += 1
    return f"100 seeded generations: {over} finish under 1000 seconds and {100 - over} take 1000 seconds or more."

inputs = {'records_per_second': 10000, 'target_records': 10000000, 'row_size_bytes': 256, 'index_overhead_percent': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

