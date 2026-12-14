"""Demo program for the Database Federation Calculator Database (database-federation-calculator-signature).
Run: python3 demo-database-federation-calculator-signature.py
The calculator computes from the numbers given.
"""
# database-federation-calculator-signature record 1: What A Database Federation Calculator Is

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
    d = inp.get("databases")
    r = inp.get("records_per_database")
    s = inp.get("shared_records")
    if not _is_whole(d) or d < 1 or d > 100:
        return {"error": "The databases must be a whole number from one to one hundred."}
    if not _is_whole(r) or r < 1 or r > 100000:
        return {"error": "The records per database must be a whole number from one to one hundred thousand."}
    if not _is_whole(s) or s < 0 or s > 100000:
        return {"error": "The shared records must be a whole number from zero to one hundred thousand."}
    d = int(d)
    r = int(r)
    s = int(s)
    if s > r:
        return {"error": "The shared records cannot be more than the records per database."}
    total = d * r
    dup = s * (d - 1)
    return {"databases": d, "records_per_database": r, "shared_records": s,
            "total_records": total,
            "unique_records": total - dup,
            "duplication": dup,
            "shared_fraction": _r5(s / r)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('databases'))} databases with {_fmt(inp.get('records_per_database'))} records each "
            f"and {_fmt(inp.get('shared_records'))} shared records")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total records are {_fmt(inp.get('databases'))} times "
            f"{_fmt(inp.get('records_per_database'))}, which is {_fmt(res['total_records'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    d = int(inp.get("databases"))
    return [f"The total records are {_fmt(d)} times {_fmt(inp.get('records_per_database'))}, which is {_fmt(res['total_records'])}.",
            f"The duplication is {_fmt(inp.get('shared_records'))} times {_fmt(d - 1)}, which is {_fmt(res['duplication'])}.",
            f"The unique records are {_fmt(res['total_records'])} minus {_fmt(res['duplication'])}, which is {_fmt(res['unique_records'])}."]

def alt_line(inp, res):
    return (f"Add them back: the unique records plus the duplication are "
            f"{_fmt(res['unique_records'])} plus {_fmt(res['duplication'])}, which is "
            f"{_fmt(res['unique_records'] + res['duplication'])}, the total records.")

def alt_agrees(inp, res):
    return res["unique_records"] + res["duplication"] == res["total_records"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total records {_fmt(res['total_records'])}",
            f"unique records {_fmt(res['unique_records'])}",
            f"duplication {_fmt(res['duplication'])}",
            f"shared fraction {_fmt(res['shared_fraction'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(1, 21)
        r = rng.randrange(1, 10001)
        s = rng.randrange(0, r + 1)
        if s * (d - 1) > r:
            over += 1
    return f"100 seeded federations: {over} with a duplication over one database's records and {100 - over} at or under it."

inputs = {'databases': 4, 'records_per_database': 1000, 'shared_records': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

