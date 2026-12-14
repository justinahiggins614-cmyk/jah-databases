"""Demo program for the Universal Database Mathematics Engine Database (universal-database-mathematics-engine-signature).
Run: python3 demo-universal-database-mathematics-engine-signature.py
The calculator computes from the numbers given.
"""
# universal-database-mathematics-engine-signature record 1: What An Universal Database Mathematics Engine Is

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
    databases = inp.get("databases")
    tables = inp.get("tables")
    records = inp.get("records")
    queries = inp.get("queries")
    if not _is_whole(databases) or databases < 2 or databases > 1000:
        return {"error": "The database count must be a whole number from two to one thousand."}
    if not _is_whole(tables) or tables < 2 or tables > 10000:
        return {"error": "The table count must be a whole number from two to ten thousand."}
    if not _is_whole(records) or records < 2 or records > 10000000:
        return {"error": "The record count must be a whole number from two to ten million."}
    if not _is_whole(queries) or queries < 2 or queries > 100000:
        return {"error": "The query count must be a whole number from two to one hundred thousand."}
    tables_per_database = _r5(inp.get("tables") / inp.get("databases") if inp.get("databases") > 0 else 0)
    records_per_table = _r5(inp.get("records") / inp.get("tables") if inp.get("tables") > 0 else 0)
    queries_per_database = _r5(inp.get("queries") / inp.get("databases") if inp.get("databases") > 0 else 0)
    total_items = _r5(inp.get("tables") + inp.get("records"))
    return {"databases": databases, "tables": tables, "records": records, "queries": queries, "tables_per_database": tables_per_database, "records_per_table": records_per_table, "queries_per_database": queries_per_database, "total_items": total_items}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('databases'))}, {_fmt(inp.get('tables'))}, {_fmt(inp.get('records'))}, and {_fmt(inp.get('queries'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tables per database is {_fmt(res['tables_per_database'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tables per database are the tables over the databases, which is {_fmt(res['tables_per_database'])}." , f"The records per table are the records over the tables, which is {_fmt(res['records_per_table'])}." , f"The queries per database are the queries over the databases, which is {_fmt(res['queries_per_database'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the tables per database times the databases gives {_fmt(_r5(res['tables_per_database'] * (inp.get('databases'))))} which is the table count." 
def alt_agrees(inp, res):
    return abs(_r5(res['tables_per_database'] * (inp.get('databases'))) - (inp.get('tables'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tables per database {_fmt(res['tables_per_database'])}", f"records per table {_fmt(res['records_per_table'])}", f"queries per database {_fmt(res['queries_per_database'])}", f"total items {_fmt(res['total_items'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'databases': rng.randrange(2, 1001), 'tables': rng.randrange(2, 10001), 'records': rng.randrange(2, 10000001), 'queries': rng.randrange(2, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["tables_per_database"] > 20.0:
            over += 1
    return f'100 seeded sets: {over} have a tables per database above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'databases': 10, 'tables': 200, 'records': 100000, 'queries': 5000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

