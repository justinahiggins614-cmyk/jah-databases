"""Demo program for the Signature To Application Calculator Database (signature-to-application-calculator-signature).
Run: python3 demo-signature-to-application-calculator-signature.py
The calculator computes from the numbers given.
"""
# signature-to-application-calculator-signature record 1: What A Signature To Application Calculator Is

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

def _letter_sum(v):
    total = 0
    for ch in str(v):
        if "A" <= ch <= "Z":
            total += ord(ch) - 64
        elif "a" <= ch <= "z":
            total += ord(ch) - 96
    return total

def _count_letters(v):
    return sum(1 for ch in str(v) if ("A" <= ch <= "Z") or ("a" <= ch <= "z"))

def _count_vowels(v):
    return sum(1 for ch in str(v) if ch in "aeiouAEIOU")

def calc_compute(inp):
    code = inp.get("code_number")
    fields = inp.get("field_count")
    per = inp.get("applications_per_field")
    if not _is_whole(code) or code < 0:
        return {"error": "The code number must be a whole number that is not negative."}
    if not _is_whole(fields) or fields < 1:
        return {"error": "The field count must be a whole number of one or more."}
    if not _is_num(per) or per < 0:
        return {"error": "The applications per field must be a number that is not negative."}
    total = _r5(int(fields) * per)
    remainder = int(code) % int(fields)
    return {"code_number": int(code), "field_count": int(fields),
            "applications_per_field": per,
            "total_applications": total, "remainder": remainder,
            "valid": remainder == 0,
            "code_per_field": _r5(int(code) / int(fields))}

def _inputs_phrase(inp):
    return (f"code {_fmt(inp.get('code_number'))} over {_fmt(inp.get('field_count'))} "
            f"fields at {_fmt(inp.get('applications_per_field'))} applications each")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total applications are {_fmt(inp.get('field_count'))} times "
            f"{_fmt(inp.get('applications_per_field'))}, which is {_fmt(res['total_applications'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total applications are {_fmt(inp.get('field_count'))} times {_fmt(inp.get('applications_per_field'))}, which is {_fmt(res['total_applications'])}.",
            f"The remainder is {_fmt(inp.get('code_number'))} over {_fmt(inp.get('field_count'))}, which leaves {_fmt(res['remainder'])}.",
            f"The code per field is {_fmt(res['code_per_field'])}, and the mapping is valid {_fmt(res['valid'])}."]

def alt_line(inp, res):
    return (f"Work it back: the total applications over the fields is "
            f"{_fmt(_r5(res['total_applications'] / res['field_count']))}, the same applications per field.")

def alt_agrees(inp, res):
    return abs(res["total_applications"] / res["field_count"] - res["applications_per_field"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total applications {_fmt(res['total_applications'])}",
            f"remainder {_fmt(res['remainder'])}",
            f"valid {_fmt(res['valid'])}",
            f"code per field {_fmt(res['code_per_field'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        code = rng.randrange(0, 1000)
        fields = rng.randrange(1, 21)
        if code % fields == 0:
            over += 1
    return f"100 seeded code mappings: {over} valid and {100 - over} not valid."

inputs = {'code_number': 567, 'field_count': 9, 'applications_per_field': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

