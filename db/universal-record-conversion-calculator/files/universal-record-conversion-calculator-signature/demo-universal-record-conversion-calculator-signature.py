"""Demo program for the Universal Record Conversion Calculator Database (universal-record-conversion-calculator-signature).
Run: python3 demo-universal-record-conversion-calculator-signature.py
The calculator computes from the numbers given.
"""
# universal-record-conversion-calculator-signature record 1: What A Universal Record Conversion Calculator Is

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
    f = inp.get("fields_per_record")
    s = inp.get("seconds")
    if not _is_whole(r) or r < 1 or r > 100000:
        return {"error": "The records must be a whole number from one to one hundred thousand."}
    if not _is_whole(f) or f < 1 or f > 100:
        return {"error": "The fields per record must be a whole number from one to one hundred."}
    if not _is_whole(s) or s < 1 or s > 10000:
        return {"error": "The seconds must be a whole number from one to ten thousand."}
    r = int(r)
    f = int(f)
    s = int(s)
    total = r * f
    return {"records": r, "fields_per_record": f, "seconds": s,
            "total_fields": total,
            "conversion_rate": _r5(total / s),
            "time_per_record": _r5(s / r),
            "records_per_second": _r5(r / s)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('records'))} records with {_fmt(inp.get('fields_per_record'))} fields each "
            f"in {_fmt(inp.get('seconds'))} seconds")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total fields are {_fmt(inp.get('records'))} times "
            f"{_fmt(inp.get('fields_per_record'))}, which is {_fmt(res['total_fields'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total fields are {_fmt(inp.get('records'))} times {_fmt(inp.get('fields_per_record'))}, which is {_fmt(res['total_fields'])}.",
            f"The conversion rate is {_fmt(res['total_fields'])} over {_fmt(inp.get('seconds'))}, which is {_fmt(res['conversion_rate'])}.",
            f"The time per record is {_fmt(inp.get('seconds'))} over {_fmt(inp.get('records'))}, which is {_fmt(res['time_per_record'])}."]

def alt_line(inp, res):
    return (f"Multiply back: the records per second times the seconds are "
            f"{_fmt(res['records_per_second'])} times {_fmt(inp.get('seconds'))}, which is "
            f"{_fmt(_r5(res['records_per_second'] * int(inp.get('seconds'))))}, the records.")

def alt_agrees(inp, res):
    return _r5(res["records_per_second"] * int(inp.get("seconds"))) == _r5(inp.get("records"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total fields {_fmt(res['total_fields'])}",
            f"conversion rate {_fmt(res['conversion_rate'])}",
            f"time per record {_fmt(res['time_per_record'])}",
            f"records per second {_fmt(res['records_per_second'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(1, 10001)
        f = rng.randrange(1, 51)
        s = rng.randrange(1, 1001)
        if r * f / s > 1000:
            over += 1
    return f"100 seeded conversions: {over} with a conversion rate over a thousand and {100 - over} at or under it."

inputs = {'records': 1000, 'fields_per_record': 10, 'seconds': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

