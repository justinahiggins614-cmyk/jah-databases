"""Demo program for the Database Mathematics Calculator Database (database-mathematics-calculator-signature).
Run: python3 demo-database-mathematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# database-mathematics-calculator-signature record 1: What A Database Mathematics Calculator Is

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
    r = inp.get("records")
    f = inp.get("fields")
    b = inp.get("bytes_per_field")
    if not _is_whole(r) or r < 1 or r > 100000:
        return {"error": "The records must be a whole number from one to one hundred thousand."}
    if not _is_whole(f) or f < 1 or f > 100:
        return {"error": "The fields must be a whole number from one to one hundred."}
    if not _is_whole(b) or b < 1 or b > 1000:
        return {"error": "The bytes per field must be a whole number from one to one thousand."}
    r = int(r)
    f = int(f)
    b = int(b)
    return {"records": r, "fields": f, "bytes_per_field": b,
            "total_fields": r * f,
            "total_size": r * f * b,
            "fields_per_record": f,
            "size_per_record": f * b}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('records'))} records with {_fmt(inp.get('fields'))} fields "
            f"of {_fmt(inp.get('bytes_per_field'))} bytes each")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total fields are {_fmt(inp.get('records'))} times "
            f"{_fmt(inp.get('fields'))}, which is {_fmt(res['total_fields'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total fields are {_fmt(inp.get('records'))} times {_fmt(inp.get('fields'))}, which is {_fmt(res['total_fields'])}.",
            f"The total size is {_fmt(res['total_fields'])} times {_fmt(inp.get('bytes_per_field'))}, which is {_fmt(res['total_size'])}.",
            f"The size per record is {_fmt(inp.get('fields'))} times {_fmt(inp.get('bytes_per_field'))}, which is {_fmt(res['size_per_record'])}."]

def alt_line(inp, res):
    return (f"Divide back: the total size over the total fields are "
            f"{_fmt(res['total_size'])} over {_fmt(res['total_fields'])}, which is "
            f"{_fmt(_r5(res['total_size'] / res['total_fields']))}, the bytes per field.")

def alt_agrees(inp, res):
    return _r5(res["total_size"] / res["total_fields"]) == _r5(inp.get("bytes_per_field"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total fields {_fmt(res['total_fields'])}",
            f"total size {_fmt(res['total_size'])}",
            f"fields per record {_fmt(res['fields_per_record'])}",
            f"size per record {_fmt(res['size_per_record'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(1, 10001)
        f = rng.randrange(1, 51)
        b = rng.randrange(1, 501)
        if r * f * b > 1000000:
            over += 1
    return f"100 seeded databases: {over} with a total size over a million and {100 - over} at or under it."

inputs = {'records': 1000, 'fields': 10, 'bytes_per_field': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

