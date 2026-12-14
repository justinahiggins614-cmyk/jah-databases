"""Demo program for the Learning Progress Calculator Database (learning-progress-calculator-signature).
Run: python3 demo-learning-progress-calculator-signature.py
The calculator computes from the numbers given.
"""
# learning-progress-calculator-signature record 1: What A Learning Progress Calculator Is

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
    completed = inp.get("completed")
    if not _is_whole(completed) or completed < 0 or completed > 1000:
        return {"error": "The completed lessons must be a whole number from zero to one thousand."}
    completed = int(completed)
    total = inp.get("total")
    if not _is_whole(total) or total < 1 or total > 1000:
        return {"error": "The total lessons must be a whole number from one to one thousand."}
    total = int(total)
    hours = inp.get("hours")
    if not _is_num(hours) or hours < 0 or hours > 10000:
        return {"error": "The hours studied must be a number from zero to ten thousand."}
    hours = float(hours)
    if completed > total:
        return {"error": "The completed lessons cannot be more than the total lessons."}
    progress_percent = _r5(100 * completed / total)
    lessons_remaining = total - completed
    hours_per_lesson = _r5(hours / completed) if completed > 0 else 0.0
    projected_hours = _r5(hours * total / completed) if completed > 0 else 0.0
    return {"completed": completed, "total": total, "hours": hours, "progress_percent": progress_percent, "lessons_remaining": lessons_remaining, "hours_per_lesson": hours_per_lesson, "projected_hours": projected_hours}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('completed'))} of {_fmt(inp.get('total'))} lessons and {_fmt(inp.get('hours'))} hours studied"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The progress is {_fmt(inp.get('completed'))} of {_fmt(inp.get('total'))}, which is {_fmt(res['progress_percent'])} percent."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The progress is {_fmt(inp.get('completed'))} of {_fmt(inp.get('total'))}, which is {_fmt(res['progress_percent'])} percent.",
            f"The lessons remaining are {_fmt(inp.get('total'))} minus {_fmt(inp.get('completed'))}, which is {_fmt(res['lessons_remaining'])}.",
            f"The hours per lesson are {_fmt(inp.get('hours'))} over {_fmt(inp.get('completed'))}, which is {_fmt(res['hours_per_lesson'])}."]

def alt_line(inp, res):
    return f"Add them back: the completed lessons plus the lessons remaining are {_fmt(inp.get('total'))} lessons in all."

def alt_agrees(inp, res):
    return int(inp.get("completed")) + res["lessons_remaining"] == int(inp.get("total"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"progress percent {_fmt(res['progress_percent'])}",
            f"lessons remaining {_fmt(res['lessons_remaining'])}",
            f"hours per lesson {_fmt(res['hours_per_lesson'])}",
            f"projected hours {_fmt(res['projected_hours'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(0, 101)
        t = rng.randrange(50, 101)
        if c * 100 // t > 80:
            over += 1
    return f"100 seeded progress checks: {over} over eighty percent and {100 - over} at or under it."

inputs = {'completed': 80, 'total': 100, 'hours': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

