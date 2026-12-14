"""Demo program for the Database Normalization Calculator Database (database-normalization-calculator-signature).
Run: python3 demo-database-normalization-calculator-signature.py
The calculator computes from the numbers given.
"""
# database-normalization-calculator-signature record 1: What A Database Normalization Calculator Is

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
    columns_per_table = inp.get("columns_per_table")
    redundant_per_table = inp.get("redundant_per_table")
    if not _is_whole(tables) or tables < 1 or tables > 10000:
        return {"error": "The tables must be a whole number from one to ten thousand."}
    if not _is_whole(columns_per_table) or columns_per_table < 1 or columns_per_table > 1000:
        return {"error": "The columns per table must be a whole number from one to one thousand."}
    if not _is_whole(redundant_per_table) or redundant_per_table < 0 or redundant_per_table > 999:
        return {"error": "The redundant columns per table must be a whole number from zero to nine hundred ninety-nine."}
    if redundant_per_table >= columns_per_table:
        return {"error": "The redundant columns per table must be fewer than the columns per table."}
    total_columns = tables * columns_per_table
    redundant_columns = tables * redundant_per_table
    redundancy_pct = _r5(redundant_columns / total_columns * 100)
    normalized_columns = total_columns - redundant_columns
    return {"tables": int(tables), "columns_per_table": int(columns_per_table), "redundant_per_table": int(redundant_per_table), "total_columns": total_columns, "redundant_columns": redundant_columns, "redundancy_pct": redundancy_pct, "normalized_columns": normalized_columns}
def _inputs_phrase(inp):
    return f"a database of {_fmt(inp.get('tables'))} tables with {_fmt(inp.get('columns_per_table'))} columns each and {_fmt(inp.get('redundant_per_table'))} redundant columns each" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total columns are {_fmt(inp.get('tables'))} times {_fmt(inp.get('columns_per_table'))}, which is {_fmt(res['total_columns'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total columns is the tables times the columns per table, which is {_fmt(res['total_columns'])}." , f"The redundant columns is the tables times the redundant columns per table, which is {_fmt(res['redundant_columns'])}." , f"The redundancy is the redundant columns over the total columns, times one hundred, which is {_fmt(res['redundancy_pct'])}." ]
def alt_line(inp, res):
    return f"Check the columns the other way: the normalized columns plus the redundant columns is {_fmt(_r5(res['normalized_columns'] + res['redundant_columns']))}, which is the total columns." 
def alt_agrees(inp, res):
    return abs(_r5(res["normalized_columns"] + res["redundant_columns"]) - res["total_columns"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total columns {_fmt(res['total_columns'])}", f"redundant columns {_fmt(res['redundant_columns'])}", f"redundancy {_fmt(res['redundancy_pct'])}", f"normalized columns {_fmt(res['normalized_columns'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "tables": rng.randrange(1, 10001),
        "columns_per_table": rng.randrange(1, 1001),
        "redundant_per_table": rng.randrange(0, 1000),
        }
        res = calc_compute(inp)
        if "error" not in res and res["total_columns"] > 100:
            over += 1
    return f'100 seeded database normalization calculators: {over} with a total over one hundred columns and {100 - over} at or under it.'

inputs = {'tables': 20, 'columns_per_table': 10, 'redundant_per_table': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

