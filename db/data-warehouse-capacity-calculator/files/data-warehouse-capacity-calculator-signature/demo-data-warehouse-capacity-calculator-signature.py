"""Demo program for the Data Warehouse Capacity Calculator Database (data-warehouse-capacity-calculator-signature).
Run: python3 demo-data-warehouse-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# data-warehouse-capacity-calculator-signature record 1: What A Data Warehouse Capacity Calculator Is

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
    tables = inp.get("tables")
    if not _is_whole(tables) or tables < 1 or tables > 10000:
        return {"error": "The tables must be a whole number from one to ten thousand."}
    tables = int(tables)
    rows_per_table = inp.get("rows_per_table")
    if not _is_whole(rows_per_table) or rows_per_table < 1 or rows_per_table > 100000:
        return {"error": "The rows per table must be a whole number from one to one hundred thousand."}
    rows_per_table = int(rows_per_table)
    bytes_per_row = inp.get("bytes_per_row")
    if not _is_num(bytes_per_row) or bytes_per_row < 1 or bytes_per_row > 1000:
        return {"error": "The bytes per row must be a number from one to one thousand."}
    total_rows = _r5(tables * rows_per_table)
    total_bytes = _r5(total_rows * bytes_per_row)
    total_gb = _r5(total_bytes / 1000000000)
    bytes_per_table = _r5(rows_per_table * bytes_per_row)
    return {"tables": tables, "rows_per_table": rows_per_table, "bytes_per_row": bytes_per_row, "total_rows": total_rows, "total_bytes": total_bytes, "total_gb": total_gb, "bytes_per_table": bytes_per_table}
def _inputs_phrase(inp):
    return f"a data warehouse capacity calculator of {_fmt(inp.get('tables'))} tables, {_fmt(inp.get('rows_per_table'))} rows, and {_fmt(inp.get('bytes_per_row'))} bytes"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total rows are {_fmt(inp.get('tables'))} times {_fmt(inp.get('rows_per_table'))}, which is {_fmt(res['total_rows'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total rows are {_fmt(inp.get('tables'))} times {_fmt(inp.get('rows_per_table'))}, which is {_fmt(res['total_rows'])}." , f"The total bytes are {_fmt(res['total_rows'])} times {_fmt(inp.get('bytes_per_row'))}, which is {_fmt(res['total_bytes'])}." , f"The total gigabytes are {_fmt(res['total_bytes'])} over one billion, which is {_fmt(res['total_gb'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the bytes per table times the tables is {_fmt(_r5(res['bytes_per_table'] * res['tables']))}, which is the total bytes." 
def alt_agrees(inp, res):
    return abs(res["bytes_per_table"] * res["tables"] - res["total_bytes"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total rows {_fmt(res['total_rows'])}", f"total bytes {_fmt(res['total_bytes'])}", f"total gigabytes {_fmt(res['total_gb'])}", f"bytes per table {_fmt(res['bytes_per_table'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        tables = rng.randrange(1, 10001)
        rows_per_table = rng.randrange(1, 100001)
        bytes_per_row = rng.randrange(100, 100001) / 100
        res = calc_compute({"tables": tables, "rows_per_table": rows_per_table, "bytes_per_row": bytes_per_row})
        if "error" not in res and res["total_rows"] > 10000.0:
            over += 1
    return f'100 seeded data warehouse capacity calculators: {over} with total rows over 10000 and {100 - over} at or under it.'

inputs = {'tables': 10, 'rows_per_table': 1000, 'bytes_per_row': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

