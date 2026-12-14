"""Demo program for the Boundless Database Capacity Calculator Database (boundless-database-capacity-calculator-signature).
Run: python3 demo-boundless-database-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# boundless-database-capacity-calculator-signature record 1: What A Boundless Database Capacity Calculator Is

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
    size = inp.get("row_size_bytes")
    rows = inp.get("row_count")
    ov = inp.get("index_overhead_percent")
    cap = inp.get("capacity_gb")
    if not _is_num(size) or size <= 0:
        return {"error": "The row size must be a number larger than zero."}
    if not _is_whole(rows) or rows < 0:
        return {"error": "The row count must be a whole number zero or larger."}
    if not _is_num(ov) or ov < 0 or ov > 100:
        return {"error": "The index overhead must be a number from zero to one hundred."}
    if not _is_num(cap) or cap <= 0:
        return {"error": "The capacity must be a number larger than zero."}
    table = rows * size / 1000000000.0
    index = table * ov / 100.0
    return {"row_size_bytes": size, "row_count": rows,
            "index_overhead_percent": ov, "capacity_gb": cap,
            "table_size_gb": _r5(table),
            "index_size_gb": _r5(index),
            "total_size_gb": _r5(table + index),
            "rows_per_gb": _r5(1000000000.0 / size),
            "capacity_rows": _r5(cap * 1000000000.0 / size)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A table of " + _fmt(res["row_count"]) + " rows at " +
            _fmt(res["row_size_bytes"]) + " bytes each, with " +
            _fmt(res["index_overhead_percent"]) + " percent index overhead and " +
            _fmt(res["capacity_gb"]) + " gigabytes of capacity, gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The table size is the rows times the row size, over one billion: " +
            _fmt(res["row_count"]) + " times " + _fmt(res["row_size_bytes"]) +
            ", over one billion, is " + _fmt(res["table_size_gb"]) + " gigabytes.")

def reject_line(inp, res):
    return (f"A table of {_fmt(inp.get('row_count'))} rows at "
            f"{_fmt(inp.get('row_size_bytes'))} bytes each, with "
            f"{_fmt(inp.get('index_overhead_percent'))} percent index overhead and "
            f"{_fmt(inp.get('capacity_gb'))} gigabytes of capacity, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A table of " + _fmt(inp["row_count"]) + " rows at " +
            _fmt(inp["row_size_bytes"]) + " bytes each holds " +
            _fmt(res["table_size_gb"]) + " gigabytes.",
            "The index overhead of " + _fmt(inp["index_overhead_percent"]) +
            " percent adds " + _fmt(res["index_size_gb"]) + " gigabytes.",
            "The total is " + _fmt(res["total_size_gb"]) + " gigabytes, and the capacity holds " +
            _fmt(res["capacity_rows"]) + " rows."]

def alt_line(inp, res):
    return ("The table size plus the index size is " +
            _fmt(_r5(res["table_size_gb"] + res["index_size_gb"])) +
            " gigabytes, the same total size.")

def alt_agrees(inp, res):
    return abs(res["table_size_gb"] + res["index_size_gb"] - res["total_size_gb"]) <= 0.00002

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"table size {_fmt(res['table_size_gb'])} GB",
            f"index size {_fmt(res['index_size_gb'])} GB",
            f"total size {_fmt(res['total_size_gb'])} GB",
            f"rows per GB {_fmt(res['rows_per_gb'])}",
            f"capacity rows {_fmt(res['capacity_rows'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        size = rng.choice([64, 128, 256, 512, 1024])
        rows = rng.choice([100000, 1000000, 10000000])
        ov = rng.uniform(0.0, 50.0)
        if rows * size / 1000000000.0 * (1.0 + ov / 100.0) > 10.0:
            over += 1
    return f"100 seeded tables: {over} with a total over 10 and {100 - over} at or under it."

inputs = {'row_size_bytes': 256, 'row_count': 10000000, 'index_overhead_percent': 20, 'capacity_gb': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

