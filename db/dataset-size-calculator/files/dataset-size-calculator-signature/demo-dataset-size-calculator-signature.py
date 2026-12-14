"""Demo program for the Dataset Size Calculator Database (dataset-size-calculator-signature).
Run: python3 demo-dataset-size-calculator-signature.py
The calculator computes from the numbers given.
"""
# dataset-size-calculator-signature record 1: What A Dataset Size Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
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

def calc_compute(inp):
    rows = inp.get("rows")
    cols = inp.get("columns")
    bpc = inp.get("bytes_per_cell")
    over = inp.get("overhead_percent")
    if not _is_num(rows) or rows < 0:
        return {"error": "The rows must be a number that is not negative."}
    if not _is_num(cols) or cols < 0:
        return {"error": "The columns must be a number that is not negative."}
    if not _is_num(bpc) or bpc <= 0:
        return {"error": "The bytes per cell must be a number larger than zero."}
    if not _is_num(over) or over < 0:
        return {"error": "The overhead must be a number that is not negative."}
    cells = rows * cols
    raw = cells * bpc
    overhead = _r5(raw * over / 100.0)
    total = _r5(raw + overhead)
    return {"rows": rows, "columns": cols, "bytes_per_cell": bpc, "overhead_percent": over,
            "cells": _r5(cells), "raw_bytes": _r5(raw),
            "overhead_bytes": overhead, "total_bytes": total,
            "total_mb": _r5(total / 1048576.0)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('rows'))} rows and {_fmt(inp.get('columns'))} columns at "
            f"{_fmt(inp.get('bytes_per_cell'))} bytes per cell with {_fmt(inp.get('overhead_percent'))} "
            f"in a hundred overhead")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('rows'))} rows times {_fmt(inp.get('columns'))} columns times "
            f"{_fmt(inp.get('bytes_per_cell'))} bytes with {_fmt(inp.get('overhead_percent'))} in a hundred "
            f"overhead is {_fmt(res['total_bytes'])} bytes.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    r = inp.get("rows")
    c = inp.get("columns")
    b = inp.get("bytes_per_cell")
    o = inp.get("overhead_percent")
    return [f"The cells are {_fmt(r)} times {_fmt(c)}, which is {_fmt(res['cells'])} cells.",
            f"The raw bytes are {_fmt(res['cells'])} times {_fmt(b)}, which is {_fmt(res['raw_bytes'])} bytes.",
            f"The overhead is {_fmt(res['raw_bytes'])} times {_fmt(o)} over one hundred, which is {_fmt(res['overhead_bytes'])} bytes.",
            f"The total is the raw bytes plus the overhead, which is {_fmt(res['total_bytes'])} bytes.",
            f"The megabytes are {_fmt(res['total_bytes'])} over one million forty-eight thousand five hundred seventy-six, which is {_fmt(res['total_mb'])} megabytes."]

def alt_line(inp, res):
    return (f"Work it the other way: the raw bytes are {_fmt(res['raw_bytes'])} bytes, the overhead is "
            f"{_fmt(res['overhead_bytes'])} bytes, and the two together are "
            f"{_fmt(_r5(res['raw_bytes'] + res['overhead_bytes']))} bytes, the same total.")

def alt_agrees(inp, res):
    return abs(_r5(res["raw_bytes"] + res["overhead_bytes"]) - res["total_bytes"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"cells {_fmt(res['cells'])}",
            f"raw bytes {_fmt(res['raw_bytes'])}",
            f"overhead {_fmt(res['overhead_bytes'])} bytes",
            f"total {_fmt(res['total_bytes'])} bytes",
            f"total {_fmt(res['total_mb'])} megabytes"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = 1000 + rng.randrange(0, 999001)
        c = 2 + rng.randrange(0, 19)
        b = rng.choice([1, 2, 4, 8])
        o = rng.randrange(0, 21)
        if r * c * b * (1 + o / 100.0) / 1048576.0 > 10:
            over += 1
    return f"100 seeded datasets: {over} larger than 10 megabytes and {100 - over} at or under it."

inputs = {'rows': 1000000, 'columns': 10, 'bytes_per_cell': 8, 'overhead_percent': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

