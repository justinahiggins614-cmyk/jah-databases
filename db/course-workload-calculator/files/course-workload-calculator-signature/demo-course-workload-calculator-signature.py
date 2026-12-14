"""Demo program for the Course Workload Calculator Database (course-workload-calculator-signature).
Run: python3 demo-course-workload-calculator-signature.py
The calculator computes from the numbers given.
"""
# course-workload-calculator-signature record 1: What A Course Workload Calculator Is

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

def _fdiv(a, b):
    return a // b

def _pow(a, b):
    return pow(a, b)

def _isqrt(n):
    return math.isqrt(n)

def _sind(d):
    return math.sin(math.radians(d))

def _cosd(d):
    return math.cos(math.radians(d))

def calc_compute(inp):
    weeks = inp.get("weeks")
    if not _is_whole(weeks) or weeks < 1 or weeks > 52:
        return {"error": "The weeks must be a whole number from one to fifty-two."}
    weeks = int(weeks)
    hours_per_week = inp.get("hours_per_week")
    if not _is_num(hours_per_week) or hours_per_week < 0 or hours_per_week > 168:
        return {"error": "The hours per week must be a number from zero to one hundred and sixty-eight."}
    hours_per_week = float(hours_per_week)
    assignments = inp.get("assignments")
    if not _is_whole(assignments) or assignments < 0 or assignments > 1000:
        return {"error": "The assignments must be a whole number from zero to one thousand."}
    assignments = int(assignments)
    total_hours = _r5(weeks * hours_per_week)
    hours_per_assignment = _r5(total_hours / assignments) if assignments > 0 else 0.0
    assignments_per_week = _r5(assignments / weeks)
    daily_hours = _r5(total_hours / (weeks * 7))
    return {"weeks": weeks, "hours_per_week": hours_per_week, "assignments": assignments, "total_hours": total_hours, "hours_per_assignment": hours_per_assignment, "assignments_per_week": assignments_per_week, "daily_hours": daily_hours}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('weeks'))} weeks at {_fmt(inp.get('hours_per_week'))} hours per week with {_fmt(inp.get('assignments'))} assignments"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The total hours are {_fmt(inp.get('weeks'))} weeks times {_fmt(inp.get('hours_per_week'))} hours, which is {_fmt(res['total_hours'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total hours are {_fmt(inp.get('weeks'))} times {_fmt(inp.get('hours_per_week'))}, which is {_fmt(res['total_hours'])}.",
            f"The hours per assignment are {_fmt(res['total_hours'])} over {_fmt(inp.get('assignments'))}, which is {_fmt(res['hours_per_assignment'])}.",
            f"The assignments per week are {_fmt(inp.get('assignments'))} over {_fmt(inp.get('weeks'))}, which is {_fmt(res['assignments_per_week'])}."]

def alt_line(inp, res):
    return f"Multiply back: the weeks times the hours per week are {_fmt(res['total_hours'])} hours in all."

def alt_agrees(inp, res):
    return _r5(int(inp.get("weeks")) * float(inp.get("hours_per_week"))) == res["total_hours"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total hours {_fmt(res['total_hours'])}",
            f"hours per assignment {_fmt(res['hours_per_assignment'])}",
            f"assignments per week {_fmt(res['assignments_per_week'])}",
            f"daily hours {_fmt(res['daily_hours'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(1, 13)
        h = rng.randrange(0, 21)
        if w * h > 100:
            over += 1
    return f"100 seeded courses: {over} over one hundred hours and {100 - over} at or under it."

inputs = {'weeks': 12, 'hours_per_week': 10, 'assignments': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

