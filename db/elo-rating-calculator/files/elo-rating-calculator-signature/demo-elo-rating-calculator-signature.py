"""Demo program for the Elo Rating Calculator Database (elo-rating-calculator-signature).
Run: python3 demo-elo-rating-calculator-signature.py
The calculator computes from the numbers given.
"""
# elo-rating-calculator-signature record 1: What A Elo Rating Calculator Is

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
    rating_a = inp.get("rating_a")
    if not _is_whole(rating_a) or rating_a < 0 or rating_a > 4000:
        return {"error": "The rating of player A must be a whole number from zero to four thousand."}
    rating_a = int(rating_a)
    rating_b = inp.get("rating_b")
    if not _is_whole(rating_b) or rating_b < 0 or rating_b > 4000:
        return {"error": "The rating of player B must be a whole number from zero to four thousand."}
    rating_b = int(rating_b)
    score = inp.get("score")
    if score not in [0, 0.5, 1]:
        return {"error": "The score of player A must be zero, a half, or one."}
    k = inp.get("k")
    if not _is_whole(k) or k < 1 or k > 100:
        return {"error": "The K factor must be a whole number from one to one hundred."}
    k = int(k)
    expected_a = _r5(1 / (1 + _pow(10, (rating_b - rating_a) / 400)))
    rating_change = _r5(k * (score - expected_a))
    new_rating_a = _r5(rating_a + rating_change)
    new_rating_b = _r5(rating_b - rating_change)
    return {"rating_a": rating_a, "rating_b": rating_b, "score": score, "k": k, "expected_a": expected_a, "rating_change": rating_change, "new_rating_a": new_rating_a, "new_rating_b": new_rating_b}

def _inputs_phrase(inp):
    return f"player A at {_fmt(inp.get('rating_a'))} against player B at {_fmt(inp.get('rating_b'))}, score {_fmt(inp.get('score'))}, K factor {_fmt(inp.get('k'))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The rating change is the K factor times the score minus the expected score, which is {_fmt(res['rating_change'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The expected score is one over one plus ten to the power of the rating gap over four hundred, which is {_fmt(res['expected_a'])}.",
            f"The rating change is {_fmt(inp.get('k'))} times the score minus the expected score, which is {_fmt(res['rating_change'])}.",
            f"The new rating of A is {_fmt(inp.get('rating_a'))} plus the change, which is {_fmt(res['new_rating_a'])}."]

def alt_line(inp, res):
    return f"Work it again from the change: the K factor times the score minus the expected score is {_fmt(res['rating_change'])}."

def alt_agrees(inp, res):
    return _r5(int(inp.get("k")) * (float(inp.get("score")) - res["expected_a"])) == res["rating_change"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"expected score of A {_fmt(res['expected_a'])}",
            f"rating change {_fmt(res['rating_change'])}",
            f"new rating of A {_fmt(res['new_rating_a'])}",
            f"new rating of B {_fmt(res['new_rating_b'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1000, 2001)
        b = rng.randrange(1000, 2001)
        if a > b:
            over += 1
    return f"100 seeded pairings: {over} with player A ahead and {100 - over} with player A behind or tied."

inputs = {'rating_a': 1600, 'rating_b': 1500, 'score': 0, 'k': 32}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

