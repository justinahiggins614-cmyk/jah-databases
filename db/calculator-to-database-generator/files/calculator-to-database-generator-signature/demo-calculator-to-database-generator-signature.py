"""Demo program for the Calculator-to-Database Generator Database (calculator-to-database-generator-signature).
Run: python3 demo-calculator-to-database-generator-signature.py
The calculator computes from the numbers given.
"""
# calculator-to-database-generator-signature record 1: What A Calculator-to-Database Generator Is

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
    rows = inp.get("rows")
    fields = inp.get("fields")
    seconds = inp.get("seconds")
    if not _is_whole(inp.get("tables")) or inp.get("tables") < 1 or inp.get("tables") > 1000:
        return {"error": "The table count must be a whole number from one to one thousand."}
    if not _is_whole(inp.get("rows")) or inp.get("rows") < 1 or inp.get("rows") > 1000000:
        return {"error": "The row count must be a whole number from one to one million."}
    if not _is_whole(inp.get("fields")) or inp.get("fields") < 1 or inp.get("fields") > 500:
        return {"error": "The field count must be a whole number from one to five hundred."}
    if not _is_whole(inp.get("seconds")) or inp.get("seconds") < 1 or inp.get("seconds") > 3600:
        return {"error": "The second count must be a whole number from one to three thousand six hundred."}
    total = _r5(tables * rows)
    per_c = _r5(total / fields)
    per_d = _r5(total / seconds)
    combined = _r5(fields * seconds)
    return {"tables": tables, "rows": rows, "fields": fields, "seconds": seconds, "total": total, "per_c": per_c, "per_d": per_d, "combined": combined}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('tables'))}, {_fmt(inp.get('rows'))}, {_fmt(inp.get('fields'))}, and {_fmt(inp.get('seconds'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The table rows per field is {_fmt(res['per_c'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is {_fmt(inp.get('tables'))} times {_fmt(inp.get('rows'))}, which is {_fmt(res['total'])}." , f"The table rows per field is the total over {_fmt(inp.get('fields'))}, which is {_fmt(res['per_c'])}." , f"The table rows per second is the total over {_fmt(inp.get('seconds'))}, which is {_fmt(res['per_d'])}." ]
def alt_line(inp, res):
    return f"Check the table rows per field the other way: the total over {_fmt(inp.get('fields'))} is {_fmt(_r5(res['total'] / inp.get('fields')))}, which is the table rows per field." 
def alt_agrees(inp, res):
    return abs(res["per_c"] - res["total"] / res["fields"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"table rows {_fmt(res['total'])}", f"table rows per field {_fmt(res['per_c'])}", f"table rows per second {_fmt(res['per_d'])}", f"field seconds {_fmt(res['combined'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"tables": rng.randrange(1, 1001), "rows": rng.randrange(1, 1000001), "fields": rng.randrange(1, 501), "seconds": rng.randrange(1, 3601)}
        res = calc_compute(inp)
        if res["total"] > 1000:
            over += 1
    return f'100 seeded calculator-to-database generators: {over} over one thousand in total and {100 - over} at or under one thousand in total.'

inputs = {'tables': 10, 'rows': 4, 'fields': 8, 'seconds': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

