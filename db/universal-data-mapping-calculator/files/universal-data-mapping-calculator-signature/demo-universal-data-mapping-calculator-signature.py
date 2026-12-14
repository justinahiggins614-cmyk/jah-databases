"""Demo program for the Universal Data Mapping Calculator Database (universal-data-mapping-calculator-signature).
Run: python3 demo-universal-data-mapping-calculator-signature.py
The calculator computes from the numbers given.
"""
# universal-data-mapping-calculator-signature record 1: What A Universal Data Mapping Calculator Is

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
    s = inp.get("source_fields")
    m = inp.get("mapped_fields")
    t = inp.get("target_fields")
    if not _is_whole(s) or s < 1 or s > 1000:
        return {"error": "The source fields must be a whole number from one to one thousand."}
    if not _is_whole(m) or m < 0 or m > 1000:
        return {"error": "The mapped fields must be a whole number from zero to one thousand."}
    if not _is_whole(t) or t < 1 or t > 1000:
        return {"error": "The target fields must be a whole number from one to one thousand."}
    s = int(s)
    m = int(m)
    t = int(t)
    if m > s:
        return {"error": "The mapped fields cannot be more than the source fields."}
    if m > t:
        return {"error": "The mapped fields cannot be more than the target fields."}
    return {"source_fields": s, "mapped_fields": m, "target_fields": t,
            "coverage": _r5(m / s),
            "unmapped_source": s - m,
            "unmapped_target": t - m,
            "mapping_ratio": _r5(m / t)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('source_fields'))} source fields with {_fmt(inp.get('mapped_fields'))} mapped fields "
            f"to {_fmt(inp.get('target_fields'))} target fields")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The coverage is {_fmt(inp.get('mapped_fields'))} over "
            f"{_fmt(inp.get('source_fields'))}, which is {_fmt(res['coverage'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The coverage is {_fmt(inp.get('mapped_fields'))} over {_fmt(inp.get('source_fields'))}, which is {_fmt(res['coverage'])}.",
            f"The unmapped source fields are {_fmt(inp.get('source_fields'))} minus {_fmt(inp.get('mapped_fields'))}, which is {_fmt(res['unmapped_source'])}.",
            f"The mapping ratio is {_fmt(inp.get('mapped_fields'))} over {_fmt(inp.get('target_fields'))}, which is {_fmt(res['mapping_ratio'])}."]

def alt_line(inp, res):
    return (f"Add them back: the mapped fields plus the unmapped source fields are "
            f"{_fmt(inp.get('mapped_fields'))} plus {_fmt(res['unmapped_source'])}, which is "
            f"{_fmt(int(inp.get('mapped_fields')) + res['unmapped_source'])}, the source fields.")

def alt_agrees(inp, res):
    return int(inp.get("mapped_fields")) + res["unmapped_source"] == int(inp.get("source_fields"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"coverage {_fmt(res['coverage'])}",
            f"unmapped source fields {_fmt(res['unmapped_source'])}",
            f"unmapped target fields {_fmt(res['unmapped_target'])}",
            f"mapping ratio {_fmt(res['mapping_ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 501)
        m = rng.randrange(0, s + 1)
        if m / s > 0.8:
            over += 1
    return f"100 seeded mappings: {over} with a coverage over four fifths and {100 - over} at or under it."

inputs = {'source_fields': 100, 'mapped_fields': 80, 'target_fields': 90}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

