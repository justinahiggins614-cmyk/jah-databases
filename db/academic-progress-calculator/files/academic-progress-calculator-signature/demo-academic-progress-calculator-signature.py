"""Demo program for the Academic Progress Calculator Database (academic-progress-calculator-signature).
Run: python3 demo-academic-progress-calculator-signature.py
The calculator computes from the numbers given.
"""
# academic-progress-calculator-signature record 1: What A Academic Progress Calculator Is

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
    _v = inp.get("credits_earned")
    if not _is_whole(_v) or _v < 0 or _v > 1000:
        return {"error": "The credits earned must be a whole number from zero to one thousand."}
    credits_earned = int(_v)
    _v = inp.get("credits_required")
    if not _is_whole(_v) or _v < 1 or _v > 1000:
        return {"error": "The credits required must be a whole number from one to one thousand."}
    credits_required = int(_v)
    _v = inp.get("semesters")
    if not _is_whole(_v) or _v < 0 or _v > 50:
        return {"error": "The semesters must be a whole number from zero to fifty."}
    semesters = int(_v)
    if credits_earned > credits_required:
        return {"error": "The credits earned cannot be more than the credits required."}
    credits_remaining = credits_required - credits_earned
    progress_pct = _r5(_div0(credits_earned, credits_required) * 100)
    credits_per_semester = _r5(_div0(credits_earned, semesters))
    semesters_remaining = _r5(_div0(credits_remaining, credits_per_semester))
    return {"credits_earned": credits_earned, "credits_required": credits_required, "semesters": semesters, "credits_remaining": credits_remaining, "progress_pct": progress_pct, "credits_per_semester": credits_per_semester, "semesters_remaining": semesters_remaining}

def _inputs_phrase(inp):
    return f"credits earned {_fmt(inp.get("credits_earned"))}, credits required {_fmt(inp.get("credits_required"))}, semesters {_fmt(inp.get("semesters"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    credits_earned = inp.get("credits_earned")
    credits_required = inp.get("credits_required")
    semesters = inp.get("semesters")
    return f"The progress percent is the credits earned over the credits required, times a hundred, which is {_fmt(res['progress_pct'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    credits_earned = inp.get("credits_earned")
    credits_required = inp.get("credits_required")
    semesters = inp.get("semesters")
    return [f"The credits remaining are {_fmt(credits_required)} minus {_fmt(credits_earned)}, which is {_fmt(res['credits_remaining'])}.", f"The progress percent is {_fmt(credits_earned)} over {_fmt(credits_required)} times a hundred, which is {_fmt(res['progress_pct'])}.", f"The credits per semester are {_fmt(credits_earned)} over {_fmt(semesters)}, which is {_fmt(res['credits_per_semester'])}."]

def alt_line(inp, res):
    credits_earned = inp.get("credits_earned")
    credits_required = inp.get("credits_required")
    semesters = inp.get("semesters")
    credits_remaining = res["credits_remaining"]
    progress_pct = res["progress_pct"]
    credits_per_semester = res["credits_per_semester"]
    semesters_remaining = res["semesters_remaining"]
    return f"Add the credits earned and the credits remaining: they give {_fmt(credits_earned + res['credits_remaining'])}, the credits required."

def alt_agrees(inp, res):
    credits_earned = inp.get("credits_earned")
    credits_required = inp.get("credits_required")
    semesters = inp.get("semesters")
    credits_remaining = res["credits_remaining"]
    progress_pct = res["progress_pct"]
    credits_per_semester = res["credits_per_semester"]
    semesters_remaining = res["semesters_remaining"]
    return credits_earned + credits_remaining == credits_required

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"credits remaining {_fmt(res['credits_remaining'])}", f"progress percent {_fmt(res['progress_pct'])}", f"credits per semester {_fmt(res['credits_per_semester'])}", f"semesters remaining {_fmt(res['semesters_remaining'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        credits_earned = rng.randrange(0, 1001)
        credits_required = rng.randrange(1, 1001)
        semesters = rng.randrange(0, 51)
        if credits_earned > credits_required: credits_earned = credits_required
        _r = calc_compute({"credits_earned": credits_earned, "credits_required": credits_required, "semesters": semesters})
        if "error" in _r:
            continue
        if _r["progress_pct"] > 50:
            over += 1
    return f"100 seeded academic progress calculators: {over} with more than fifty and {100 - over} at or under it."

inputs = {'credits_earned': 60, 'credits_required': 120, 'semesters': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

