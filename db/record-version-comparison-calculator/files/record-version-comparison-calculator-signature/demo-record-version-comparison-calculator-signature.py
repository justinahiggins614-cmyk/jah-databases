"""Demo program for the Record Version Comparison Calculator Database (record-version-comparison-calculator-signature).
Run: python3 demo-record-version-comparison-calculator-signature.py
The calculator computes from the numbers given.
"""
# record-version-comparison-calculator-signature record 1: What A Record Version Comparison Calculator Is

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
    _v = inp.get("fields_total")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The total fields must be a whole number from zero to one million."}
    fields_total = int(_v)
    _v = inp.get("fields_changed")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The changed fields must be a whole number from zero to one million."}
    fields_changed = int(_v)
    _v = inp.get("fields_added")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The added fields must be a whole number from zero to one million."}
    fields_added = int(_v)
    _v = inp.get("fields_removed")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The removed fields must be a whole number from zero to one million."}
    fields_removed = int(_v)
    if fields_changed > fields_total:
        return {"error": "The changed fields cannot be more than the total fields."}
    unchanged = fields_total - fields_changed
    change_pct = _r5(_div0(fields_changed, fields_total) * 100)
    net_change = fields_added - fields_removed
    similarity = _r5(_div0(fields_total - fields_changed, fields_total) * 100)
    return {"fields_total": fields_total, "fields_changed": fields_changed, "fields_added": fields_added, "fields_removed": fields_removed, "unchanged": unchanged, "change_pct": change_pct, "net_change": net_change, "similarity": similarity}

def _inputs_phrase(inp):
    return f"total fields {_fmt(inp.get("fields_total"))}, changed fields {_fmt(inp.get("fields_changed"))}, added fields {_fmt(inp.get("fields_added"))}, removed fields {_fmt(inp.get("fields_removed"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    fields_total = inp.get("fields_total")
    fields_changed = inp.get("fields_changed")
    fields_added = inp.get("fields_added")
    fields_removed = inp.get("fields_removed")
    return f"The similarity is the unchanged fields over the total fields, times a hundred, which is {_fmt(res['similarity'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    fields_total = inp.get("fields_total")
    fields_changed = inp.get("fields_changed")
    fields_added = inp.get("fields_added")
    fields_removed = inp.get("fields_removed")
    return [f"The unchanged fields are {_fmt(fields_total)} minus {_fmt(fields_changed)}, which is {_fmt(res['unchanged'])}.", f"The change percent is {_fmt(fields_changed)} over {_fmt(fields_total)} times a hundred, which is {_fmt(res['change_pct'])}.", f"The net change is {_fmt(fields_added)} minus {_fmt(fields_removed)}, which is {_fmt(res['net_change'])}."]

def alt_line(inp, res):
    fields_total = inp.get("fields_total")
    fields_changed = inp.get("fields_changed")
    fields_added = inp.get("fields_added")
    fields_removed = inp.get("fields_removed")
    unchanged = res["unchanged"]
    change_pct = res["change_pct"]
    net_change = res["net_change"]
    similarity = res["similarity"]
    return f"Add the unchanged fields to the changed fields: they give {_fmt(res['unchanged'] + fields_changed)}, the total fields."

def alt_agrees(inp, res):
    fields_total = inp.get("fields_total")
    fields_changed = inp.get("fields_changed")
    fields_added = inp.get("fields_added")
    fields_removed = inp.get("fields_removed")
    unchanged = res["unchanged"]
    change_pct = res["change_pct"]
    net_change = res["net_change"]
    similarity = res["similarity"]
    return unchanged + fields_changed == fields_total

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"unchanged fields {_fmt(res['unchanged'])}", f"change percent {_fmt(res['change_pct'])}", f"net change {_fmt(res['net_change'])}", f"similarity {_fmt(res['similarity'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        fields_total = rng.randrange(0, 1000001)
        fields_changed = rng.randrange(0, 1000001)
        fields_added = rng.randrange(0, 1000001)
        fields_removed = rng.randrange(0, 1000001)
        if fields_changed > fields_total: fields_changed = fields_total
        _r = calc_compute({"fields_total": fields_total, "fields_changed": fields_changed, "fields_added": fields_added, "fields_removed": fields_removed})
        if "error" in _r:
            continue
        if _r["similarity"] > 80:
            over += 1
    return f"100 seeded record version comparison calculators: {over} with more than eighty and {100 - over} at or under it."

inputs = {'fields_total': 100, 'fields_changed': 16, 'fields_added': 6, 'fields_removed': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

