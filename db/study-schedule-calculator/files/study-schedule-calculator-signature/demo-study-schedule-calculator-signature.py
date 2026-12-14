"""Demo program for the Study Schedule Calculator Database (study-schedule-calculator-signature).
Run: python3 demo-study-schedule-calculator-signature.py
The calculator computes from the numbers given.
"""
# study-schedule-calculator-signature record 1: What A Study Schedule Calculator Is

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
    _v = inp.get("total_hours")
    if not _is_num(_v) or _v < 0 or _v > 10000:
        return {"error": "The total hours must be a number from zero to ten thousand."}
    total_hours = _v
    _v = inp.get("days")
    if not _is_whole(_v) or _v < 1 or _v > 365:
        return {"error": "The days must be a whole number from one to three hundred and sixty-five."}
    days = int(_v)
    _v = inp.get("subjects")
    if not _is_whole(_v) or _v < 1 or _v > 100:
        return {"error": "The subjects must be a whole number from one to one hundred."}
    subjects = int(_v)
    hours_per_day = _r5(_div0(total_hours, days))
    hours_per_subject = _r5(_div0(total_hours, subjects))
    minutes_per_day = _r5(hours_per_day * 60)
    days_per_subject = _r5(_div0(days, subjects))
    return {"total_hours": total_hours, "days": days, "subjects": subjects, "hours_per_day": hours_per_day, "hours_per_subject": hours_per_subject, "minutes_per_day": minutes_per_day, "days_per_subject": days_per_subject}

def _inputs_phrase(inp):
    return f"total hours {_fmt(inp.get("total_hours"))}, days {_fmt(inp.get("days"))}, subjects {_fmt(inp.get("subjects"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    total_hours = inp.get("total_hours")
    days = inp.get("days")
    subjects = inp.get("subjects")
    return f"The hours per day are the total hours over the days, which is {_fmt(res['hours_per_day'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    total_hours = inp.get("total_hours")
    days = inp.get("days")
    subjects = inp.get("subjects")
    return [f"The hours per day are {_fmt(total_hours)} over {_fmt(days)}, which is {_fmt(res['hours_per_day'])}.", f"The hours per subject are {_fmt(total_hours)} over {_fmt(subjects)}, which is {_fmt(res['hours_per_subject'])}.", f"The minutes per day are {_fmt(res['hours_per_day'])} times sixty, which is {_fmt(res['minutes_per_day'])}."]

def alt_line(inp, res):
    total_hours = inp.get("total_hours")
    days = inp.get("days")
    subjects = inp.get("subjects")
    hours_per_day = res["hours_per_day"]
    hours_per_subject = res["hours_per_subject"]
    minutes_per_day = res["minutes_per_day"]
    days_per_subject = res["days_per_subject"]
    return f"Multiply the hours per day by the days: it gives {_fmt(res['hours_per_day'] * days)}, the total hours, to the nearest rounding."

def alt_agrees(inp, res):
    total_hours = inp.get("total_hours")
    days = inp.get("days")
    subjects = inp.get("subjects")
    hours_per_day = res["hours_per_day"]
    hours_per_subject = res["hours_per_subject"]
    minutes_per_day = res["minutes_per_day"]
    days_per_subject = res["days_per_subject"]
    return abs(hours_per_day * days - total_hours) < 0.01

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"hours per day {_fmt(res['hours_per_day'])}", f"hours per subject {_fmt(res['hours_per_subject'])}", f"minutes per day {_fmt(res['minutes_per_day'])}", f"days per subject {_fmt(res['days_per_subject'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total_hours = rng.randrange(0, 1000001) / 100.0
        days = rng.randrange(1, 366)
        subjects = rng.randrange(1, 101)
        _r = calc_compute({"total_hours": total_hours, "days": days, "subjects": subjects})
        if "error" in _r:
            continue
        if _r["hours_per_day"] > 4:
            over += 1
    return f"100 seeded study schedule calculators: {over} with more than four and {100 - over} at or under it."

inputs = {'total_hours': 40, 'days': 10, 'subjects': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

