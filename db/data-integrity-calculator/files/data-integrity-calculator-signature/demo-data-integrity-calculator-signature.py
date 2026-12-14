"""Demo program for the Data Integrity Calculator Database (data-integrity-calculator-signature).
Run: python3 demo-data-integrity-calculator-signature.py
The calculator computes from the numbers given.
"""
# data-integrity-calculator-signature record 1: What A Data Integrity Calculator Is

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

def _div0(a, b):
    return 0.0 if b == 0 else a / b

def calc_compute(inp):
    _v = inp.get("total_records")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The total records must be a whole number from zero to one million."}
    total_records = int(_v)
    _v = inp.get("corrupted")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The corrupted records must be a whole number from zero to one million."}
    corrupted = int(_v)
    _v = inp.get("repaired")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The repaired records must be a whole number from zero to one million."}
    repaired = int(_v)
    if corrupted > total_records:
        return {"error": "The corrupted records cannot be more than the total records."}
    if repaired > corrupted:
        return {"error": "The repaired records cannot be more than the corrupted records."}
    clean_records = total_records - corrupted
    corruption_rate = _r5(_div0(corrupted, total_records) * 100)
    repair_rate = _r5(_div0(repaired, corrupted) * 100)
    integrity_pct = _r5(_div0(total_records - corrupted + repaired, total_records) * 100)
    return {"total_records": total_records, "corrupted": corrupted, "repaired": repaired, "clean_records": clean_records, "corruption_rate": corruption_rate, "repair_rate": repair_rate, "integrity_pct": integrity_pct}

def _inputs_phrase(inp):
    return f"total records {_fmt(inp.get("total_records"))}, corrupted records {_fmt(inp.get("corrupted"))}, repaired records {_fmt(inp.get("repaired"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    total_records = inp.get("total_records")
    corrupted = inp.get("corrupted")
    repaired = inp.get("repaired")
    return f"The integrity percent is the clean records plus the repaired records over the total records, times a hundred, which is {_fmt(res['integrity_pct'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    total_records = inp.get("total_records")
    corrupted = inp.get("corrupted")
    repaired = inp.get("repaired")
    return [f"The clean records are {_fmt(total_records)} minus {_fmt(corrupted)}, which is {_fmt(res['clean_records'])}.", f"The corruption rate is {_fmt(corrupted)} over {_fmt(total_records)} times a hundred, which is {_fmt(res['corruption_rate'])}.", f"The repair rate is {_fmt(repaired)} over {_fmt(corrupted)} times a hundred, which is {_fmt(res['repair_rate'])}."]

def alt_line(inp, res):
    total_records = inp.get("total_records")
    corrupted = inp.get("corrupted")
    repaired = inp.get("repaired")
    clean_records = res["clean_records"]
    corruption_rate = res["corruption_rate"]
    repair_rate = res["repair_rate"]
    integrity_pct = res["integrity_pct"]
    return f"Add the clean records to the corrupted records: they give {_fmt(res['clean_records'] + corrupted)}, the total records."

def alt_agrees(inp, res):
    total_records = inp.get("total_records")
    corrupted = inp.get("corrupted")
    repaired = inp.get("repaired")
    clean_records = res["clean_records"]
    corruption_rate = res["corruption_rate"]
    repair_rate = res["repair_rate"]
    integrity_pct = res["integrity_pct"]
    return clean_records + corrupted == total_records

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"clean records {_fmt(res['clean_records'])}", f"corruption rate {_fmt(res['corruption_rate'])}", f"repair rate {_fmt(res['repair_rate'])}", f"integrity percent {_fmt(res['integrity_pct'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total_records = rng.randrange(0, 1000001)
        corrupted = rng.randrange(0, 1000001)
        repaired = rng.randrange(0, 1000001)
        if corrupted > total_records: corrupted = total_records
        if repaired > corrupted: repaired = corrupted
        _r = calc_compute({"total_records": total_records, "corrupted": corrupted, "repaired": repaired})
        if "error" in _r:
            continue
        if _r["integrity_pct"] > 90:
            over += 1
    return f"100 seeded data integrity calculators: {over} with more than ninety and {100 - over} at or under it."

inputs = {'total_records': 1000, 'corrupted': 20, 'repaired': 16}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

