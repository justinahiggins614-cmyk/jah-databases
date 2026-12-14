"""Demo program for the Any Question Calculator Database (any-question-calculator-signature).
Run: python3 demo-any-question-calculator-signature.py
The calculator computes from the numbers given.
"""
# any-question-calculator-signature record 1: What An Any Question Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    que = inp.get("questions")
    ans = inp.get("answers")
    top = inp.get("topics")
    if not _is_whole(que) or que < 1 or que > 100:
        return {"error": "The questions must be a whole number from one to one hundred."}
    if not _is_whole(ans) or ans < 0 or ans > 100:
        return {"error": "The answers must be a whole number from zero to one hundred."}
    if not _is_whole(top) or top < 1 or top > 50:
        return {"error": "The topics must be a whole number from one to fifty."}
    total = que + ans
    per_topic = _r5(total / top)
    answered = min(ans, que)
    rate = _r5(answered / que * 100)
    return {"questions": que, "answers": ans, "topics": top,
            "total_qa": total, "per_topic": per_topic,
            "answered": answered, "answer_rate_pct": rate}
def _inputs_phrase(inp):
    return f"a session of {_fmt(inp.get('questions'))} questions with {_fmt(inp.get('answers'))} answers over {_fmt(inp.get('topics'))} topics" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total pairs are {_fmt(inp.get('questions'))} plus {_fmt(inp.get('answers'))}, which is {_fmt(res['total_qa'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total pairs are {_fmt(inp.get('questions'))} plus {_fmt(inp.get('answers'))}, which is {_fmt(res['total_qa'])}." , f"The per topic is {_fmt(res['total_qa'])} over {_fmt(inp.get('topics'))}, which is {_fmt(res['per_topic'])}." , f"The rate is {_fmt(res['answered'])} over {_fmt(inp.get('questions'))} times one hundred, which is {_fmt(res['answer_rate_pct'])}." ]
def alt_line(inp, res):
    return f"Check the total pairs the other way: the per topic times the topics are {_fmt(_r5(res['per_topic'] * res['topics']))}, which is the total pairs." 
def alt_agrees(inp, res):
    return abs(res["total_qa"] - res["per_topic"] * res["topics"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total pairs {_fmt(res['total_qa'])}", f"per topic {_fmt(res['per_topic'])}", f"answered {_fmt(res['answered'])}", f"answer rate {_fmt(res['answer_rate_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"questions": rng.randrange(1, 101), "answers": rng.randrange(0, 101), "topics": rng.randrange(1, 51)}
        res = calc_compute(inp)
        if res["total_qa"] > 30:
            over += 1
    return f'100 seeded any question calculators: {over} over thirty pairs in total and {100 - over} at or under thirty pairs in total.'

inputs = {'questions': 20, 'answers': 16, 'topics': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

