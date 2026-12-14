"""Demo program for the Audit Trail Verification Calculator Database (audit-trail-verification-calculator-signature).
Run: python3 demo-audit-trail-verification-calculator-signature.py
The calculator computes from the numbers given.
"""
# audit-trail-verification-calculator-signature record 1: What A Audit Trail Verification Calculator Is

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
    _v = inp.get("total_entries")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The total entries must be a whole number from zero to one million."}
    total_entries = int(_v)
    _v = inp.get("complete_entries")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The complete entries must be a whole number from zero to one million."}
    complete_entries = int(_v)
    if complete_entries > total_entries:
        return {"error": "The complete entries cannot be more than the total entries."}
    gaps = total_entries - complete_entries
    completeness_pct = _r5(_div0(complete_entries, total_entries) * 100)
    gap_rate = 100 - completeness_pct
    verified_ratio = _r5(_div0(complete_entries, total_entries))
    return {"total_entries": total_entries, "complete_entries": complete_entries, "gaps": gaps, "completeness_pct": completeness_pct, "gap_rate": gap_rate, "verified_ratio": verified_ratio}

def _inputs_phrase(inp):
    return f"total entries {_fmt(inp.get("total_entries"))}, complete entries {_fmt(inp.get("complete_entries"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    total_entries = inp.get("total_entries")
    complete_entries = inp.get("complete_entries")
    return f"The completeness percent is the complete entries over the total entries, times a hundred, which is {_fmt(res['completeness_pct'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    total_entries = inp.get("total_entries")
    complete_entries = inp.get("complete_entries")
    return [f"The gaps are {_fmt(total_entries)} minus {_fmt(complete_entries)}, which is {_fmt(res['gaps'])}.", f"The completeness percent is {_fmt(complete_entries)} over {_fmt(total_entries)} times a hundred, which is {_fmt(res['completeness_pct'])}.", f"The gap rate is a hundred minus {_fmt(res['completeness_pct'])}, which is {_fmt(res['gap_rate'])}."]

def alt_line(inp, res):
    total_entries = inp.get("total_entries")
    complete_entries = inp.get("complete_entries")
    gaps = res["gaps"]
    completeness_pct = res["completeness_pct"]
    gap_rate = res["gap_rate"]
    verified_ratio = res["verified_ratio"]
    return f"Add the complete entries and the gaps: they give {_fmt(complete_entries + res['gaps'])}, the total entries."

def alt_agrees(inp, res):
    total_entries = inp.get("total_entries")
    complete_entries = inp.get("complete_entries")
    gaps = res["gaps"]
    completeness_pct = res["completeness_pct"]
    gap_rate = res["gap_rate"]
    verified_ratio = res["verified_ratio"]
    return complete_entries + gaps == total_entries

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"gaps {_fmt(res['gaps'])}", f"completeness percent {_fmt(res['completeness_pct'])}", f"gap rate {_fmt(res['gap_rate'])}", f"verified ratio {_fmt(res['verified_ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total_entries = rng.randrange(0, 1000001)
        complete_entries = rng.randrange(0, 1000001)
        if complete_entries > total_entries: complete_entries = total_entries
        _r = calc_compute({"total_entries": total_entries, "complete_entries": complete_entries})
        if "error" in _r:
            continue
        if _r["completeness_pct"] > 90:
            over += 1
    return f"100 seeded audit trail verification calculators: {over} with more than ninety and {100 - over} at or under it."

inputs = {'total_entries': 200, 'complete_entries': 190}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

