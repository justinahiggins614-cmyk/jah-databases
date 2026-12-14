"""Demo program for the Data Deduplication Calculator Database (data-deduplication-calculator-signature).
Run: python3 demo-data-deduplication-calculator-signature.py
The calculator computes from the numbers given.
"""
# data-deduplication-calculator-signature record 1: What A Data Deduplication Calculator Is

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
    total_records = inp.get("total_records")
    duplicate_pct = inp.get("duplicate_pct")
    record_size_kb = inp.get("record_size_kb")
    if not _is_whole(total_records) or total_records < 1 or total_records > 100000000:
        return {"error": "The total records must be a whole number from one to one hundred million."}
    if not _is_num(duplicate_pct) or duplicate_pct < 0 or duplicate_pct > 99.99:
        return {"error": "The duplicate rate must be a number from zero to under one hundred."}
    if not _is_num(record_size_kb) or record_size_kb < 0.01 or record_size_kb > 100000:
        return {"error": "The record size must be a number greater than zero and no more than one hundred thousand."}
    duplicates = _r5(total_records * duplicate_pct / 100)
    unique_records = _r5(total_records - duplicates)
    saved_kb = _r5(duplicates * record_size_kb)
    dedup_ratio = _r5(total_records / unique_records)
    return {"total_records": int(total_records), "duplicate_pct": duplicate_pct, "record_size_kb": record_size_kb, "duplicates": duplicates, "unique_records": unique_records, "saved_kb": saved_kb, "dedup_ratio": dedup_ratio}
def _inputs_phrase(inp):
    return f"a store of {_fmt(inp.get('total_records'))} records with a duplicate rate of {_fmt(inp.get('duplicate_pct'))} and a record size of {_fmt(inp.get('record_size_kb'))} kilobytes" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The duplicates are {_fmt(inp.get('total_records'))} times {_fmt(inp.get('duplicate_pct'))} over one hundred, which is {_fmt(res['duplicates'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The duplicates is the total records times the duplicate rate over one hundred, which is {_fmt(res['duplicates'])}." , f"The unique records is the total records minus the duplicates, which is {_fmt(res['unique_records'])}." , f"The saved space is the duplicates times the record size, which is {_fmt(res['saved_kb'])}." ]
def alt_line(inp, res):
    return f"Check the records the other way: the unique records plus the duplicates is {_fmt(_r5(res['unique_records'] + res['duplicates']))}, which is the total records." 
def alt_agrees(inp, res):
    return abs(_r5(res["unique_records"] + res["duplicates"]) - res["total_records"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"duplicates {_fmt(res['duplicates'])}", f"unique records {_fmt(res['unique_records'])}", f"saved space {_fmt(res['saved_kb'])}", f"dedup ratio {_fmt(res['dedup_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "total_records": rng.randrange(1, 100000001),
        "duplicate_pct": rng.randrange(0, 10000) / 100.0,
        "record_size_kb": rng.randrange(1, 10000001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["duplicates"] > 10000:
            over += 1
    return f'100 seeded data deduplication calculators: {over} with duplicates over ten thousand and {100 - over} at or under it.'

inputs = {'total_records': 100000, 'duplicate_pct': 25, 'record_size_kb': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

