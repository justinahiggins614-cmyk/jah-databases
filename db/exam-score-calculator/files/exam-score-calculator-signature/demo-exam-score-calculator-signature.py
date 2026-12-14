"""Demo program for the Exam Score Calculator Database (exam-score-calculator-signature).
Run: python3 demo-exam-score-calculator-signature.py
The calculator computes from the numbers given.
"""
# exam-score-calculator-signature record 1: What A Exam Score Calculator Is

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
    _v = inp.get("correct")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The correct answers must be a whole number from zero to one million."}
    correct = int(_v)
    _v = inp.get("total_questions")
    if not _is_whole(_v) or _v < 1 or _v > 1000000:
        return {"error": "The total questions must be a whole number from one to one million."}
    total_questions = int(_v)
    _v = inp.get("points_per_question")
    if not _is_num(_v) or _v < 0 or _v > 100:
        return {"error": "The points per question must be a number from zero to one hundred."}
    points_per_question = _v
    if correct > total_questions:
        return {"error": "The correct answers cannot be more than the total questions."}
    wrong = total_questions - correct
    score_pct = _r5(_div0(correct, total_questions) * 100)
    points_earned = _r5(correct * points_per_question)
    points_possible = _r5(total_questions * points_per_question)
    return {"correct": correct, "total_questions": total_questions, "points_per_question": points_per_question, "wrong": wrong, "score_pct": score_pct, "points_earned": points_earned, "points_possible": points_possible}

def _inputs_phrase(inp):
    return f"correct answers {_fmt(inp.get("correct"))}, total questions {_fmt(inp.get("total_questions"))}, points per question {_fmt(inp.get("points_per_question"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    correct = inp.get("correct")
    total_questions = inp.get("total_questions")
    points_per_question = inp.get("points_per_question")
    return f"The score percent is the correct answers over the total questions, times a hundred, which is {_fmt(res['score_pct'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    correct = inp.get("correct")
    total_questions = inp.get("total_questions")
    points_per_question = inp.get("points_per_question")
    return [f"The wrong answers are {_fmt(total_questions)} minus {_fmt(correct)}, which is {_fmt(res['wrong'])}.", f"The score percent is {_fmt(correct)} over {_fmt(total_questions)} times a hundred, which is {_fmt(res['score_pct'])}.", f"The points earned are {_fmt(correct)} times {_fmt(points_per_question)}, which is {_fmt(res['points_earned'])}."]

def alt_line(inp, res):
    correct = inp.get("correct")
    total_questions = inp.get("total_questions")
    points_per_question = inp.get("points_per_question")
    wrong = res["wrong"]
    score_pct = res["score_pct"]
    points_earned = res["points_earned"]
    points_possible = res["points_possible"]
    return f"Add the correct and wrong answers: they give {_fmt(correct + res['wrong'])}, the total questions."

def alt_agrees(inp, res):
    correct = inp.get("correct")
    total_questions = inp.get("total_questions")
    points_per_question = inp.get("points_per_question")
    wrong = res["wrong"]
    score_pct = res["score_pct"]
    points_earned = res["points_earned"]
    points_possible = res["points_possible"]
    return correct + wrong == total_questions

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"wrong answers {_fmt(res['wrong'])}", f"score percent {_fmt(res['score_pct'])}", f"points earned {_fmt(res['points_earned'])}", f"points possible {_fmt(res['points_possible'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        correct = rng.randrange(0, 1000001)
        total_questions = rng.randrange(1, 1000001)
        points_per_question = rng.randrange(0, 10001) / 100.0
        if correct > total_questions: correct = total_questions
        _r = calc_compute({"correct": correct, "total_questions": total_questions, "points_per_question": points_per_question})
        if "error" in _r:
            continue
        if _r["score_pct"] > 80:
            over += 1
    return f"100 seeded exam score calculators: {over} with more than eighty and {100 - over} at or under it."

inputs = {'correct': 46, 'total_questions': 50, 'points_per_question': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

