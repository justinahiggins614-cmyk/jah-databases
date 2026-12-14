"""Demo program for the Skill Assessment Calculator Database (skill-assessment-calculator-signature).
Run: python3 demo-skill-assessment-calculator-signature.py
The calculator computes from the numbers given.
"""
# skill-assessment-calculator-signature record 1: What A Skill Assessment Calculator Is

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
    correct = inp.get("correct")
    if not _is_whole(correct) or correct < 0 or correct > 1000:
        return {"error": "The correct answers must be a whole number from zero to one thousand."}
    correct = int(correct)
    total = inp.get("total")
    if not _is_whole(total) or total < 1 or total > 1000:
        return {"error": "The total questions must be a whole number from one to one thousand."}
    total = int(total)
    time = inp.get("time")
    if not _is_num(time) or time < 0 or time > 10000:
        return {"error": "The minutes taken must be a number from zero to ten thousand."}
    time = float(time)
    if correct > total:
        return {"error": "The correct answers cannot be more than the total questions."}
    score_percent = _r5(100 * correct / total)
    questions_remaining = total - correct
    correct_per_minute = _r5(correct / time) if time > 0 else 0.0
    time_per_question = _r5(time / total)
    return {"correct": correct, "total": total, "time": time, "score_percent": score_percent, "questions_remaining": questions_remaining, "correct_per_minute": correct_per_minute, "time_per_question": time_per_question}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('correct'))} of {_fmt(inp.get('total'))} questions in {_fmt(inp.get('time'))} minutes"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The score is {_fmt(inp.get('correct'))} of {_fmt(inp.get('total'))}, which is {_fmt(res['score_percent'])} percent."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The score is {_fmt(inp.get('correct'))} of {_fmt(inp.get('total'))}, which is {_fmt(res['score_percent'])} percent.",
            f"The questions remaining are {_fmt(inp.get('total'))} minus {_fmt(inp.get('correct'))}, which is {_fmt(res['questions_remaining'])}.",
            f"The correct answers per minute are {_fmt(inp.get('correct'))} over {_fmt(inp.get('time'))}, which is {_fmt(res['correct_per_minute'])}."]

def alt_line(inp, res):
    return f"Add them back: the correct answers plus the questions remaining are {_fmt(inp.get('total'))} questions in all."

def alt_agrees(inp, res):
    return int(inp.get("correct")) + res["questions_remaining"] == int(inp.get("total"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"score percent {_fmt(res['score_percent'])}",
            f"questions remaining {_fmt(res['questions_remaining'])}",
            f"correct per minute {_fmt(res['correct_per_minute'])}",
            f"time per question {_fmt(res['time_per_question'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(0, 101)
        t = rng.randrange(50, 101)
        if c * 100 // t > 80:
            over += 1
    return f"100 seeded assessments: {over} over eighty percent and {100 - over} at or under it."

inputs = {'correct': 40, 'total': 50, 'time': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

