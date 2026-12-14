"""Demo program for the AI Explainability Calculator Database (ai-explainability-calculator-signature).
Run: python3 demo-ai-explainability-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-explainability-calculator-signature record 1: What A AI Explainability Calculator Is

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

def _ceil_log2(n):
    return (n - 1).bit_length() if n > 1 else 0

def calc_compute(inp):
    decisions = inp.get("decisions")
    if not _is_whole(decisions) or decisions < 0 or decisions > 100000:
        return {"error": "The decisions must be a whole number from zero to one hundred thousand."}
    decisions = int(decisions)
    explained_decisions = inp.get("explained_decisions")
    if not _is_whole(explained_decisions) or explained_decisions < 0 or explained_decisions > 100000:
        return {"error": "The explained decisions must be a whole number from zero to one hundred thousand."}
    explained_decisions = int(explained_decisions)
    words_per_explanation = inp.get("words_per_explanation")
    if not _is_whole(words_per_explanation) or words_per_explanation < 0 or words_per_explanation > 10000:
        return {"error": "The words per explanation must be a whole number from zero to ten thousand."}
    words_per_explanation = int(words_per_explanation)
    if explained_decisions > decisions:
        return {"error": "The explained decisions cannot be more than the decisions."}
    explanation_rate = _r5(100 * explained_decisions / decisions) if decisions > 0 else 0.0
    unexplained_decisions = decisions - explained_decisions
    total_words = explained_decisions * words_per_explanation
    words_per_decision = _r5(total_words / decisions) if decisions > 0 else 0.0
    return {"decisions": decisions, "explained_decisions": explained_decisions, "words_per_explanation": words_per_explanation, "explanation_rate": explanation_rate, "unexplained_decisions": unexplained_decisions, "total_words": total_words, "words_per_decision": words_per_decision}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('decisions'))} decisions, {_fmt(inp.get('explained_decisions'))} explained, {_fmt(inp.get('words_per_explanation'))} words per explanation"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The explanation rate is {_fmt(inp.get('explained_decisions'))} over {_fmt(inp.get('decisions'))}, times one hundred, which is {_fmt(res['explanation_rate'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The explanation rate is {_fmt(inp.get('explained_decisions'))} over {_fmt(inp.get('decisions'))}, times one hundred, which is {_fmt(res['explanation_rate'])}.",
            f"The unexplained decisions are {_fmt(inp.get('decisions'))} minus {_fmt(inp.get('explained_decisions'))}, which is {_fmt(res['unexplained_decisions'])}.",
            f"The total words are {_fmt(inp.get('explained_decisions'))} times {_fmt(inp.get('words_per_explanation'))}, which is {_fmt(res['total_words'])}."]

def alt_line(inp, res):
    return f"Add them back: the explained decisions plus the unexplained decisions are {_fmt(inp.get('decisions'))} decisions in all."

def alt_agrees(inp, res):
    return int(inp.get("explained_decisions")) + res["unexplained_decisions"] == int(inp.get("decisions"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"explanation rate {_fmt(res['explanation_rate'])}",
            f"unexplained decisions {_fmt(res['unexplained_decisions'])}",
            f"total words {_fmt(res['total_words'])}",
            f"words per decision {_fmt(res['words_per_decision'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(10, 101)
        e = rng.randrange(0, d + 1)
        if e * 100 // d > 50:
            over += 1
    return f"100 seeded models: {over} over fifty percent explained and {100 - over} at or under it."

inputs = {'decisions': 80, 'explained_decisions': 64, 'words_per_explanation': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

