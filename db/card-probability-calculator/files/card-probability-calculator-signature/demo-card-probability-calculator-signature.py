"""Demo program for the Card Probability Calculator Database (card-probability-calculator-signature).
Run: python3 demo-card-probability-calculator-signature.py
The calculator computes from the numbers given.
"""
# card-probability-calculator-signature record 1: What A Card Probability Calculator Is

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
    deck = inp.get("deck")
    if not _is_whole(deck) or deck < 1 or deck > 500:
        return {"error": "The deck size must be a whole number from one to five hundred."}
    deck = int(deck)
    wanted = inp.get("wanted")
    if not _is_whole(wanted) or wanted < 0 or wanted > 500:
        return {"error": "The wanted cards must be a whole number from zero to five hundred."}
    wanted = int(wanted)
    draws = inp.get("draws")
    if not _is_whole(draws) or draws < 0 or draws > 1000:
        return {"error": "The draws must be a whole number from zero to one thousand."}
    draws = int(draws)
    if wanted > deck:
        return {"error": "The wanted cards cannot be more than the deck size."}
    probability = _r5(wanted / deck)
    percent = _r5(100 * wanted / deck)
    expected_wanted = _r5(draws * wanted / deck)
    draws_to_expect_one = _r5(deck / wanted) if wanted > 0 else 0.0
    return {"deck": deck, "wanted": wanted, "draws": draws, "probability": probability, "percent": percent, "expected_wanted": expected_wanted, "draws_to_expect_one": draws_to_expect_one}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('wanted'))} wanted cards in a deck of {_fmt(inp.get('deck'))} over {_fmt(inp.get('draws'))} draws"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The probability is {_fmt(inp.get('wanted'))} of {_fmt(inp.get('deck'))}, which is {_fmt(res['probability'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The probability is {_fmt(inp.get('wanted'))} over {_fmt(inp.get('deck'))}, which is {_fmt(res['probability'])}.",
            f"The percent is the probability times one hundred, which is {_fmt(res['percent'])}.",
            f"The expected wanted cards are {_fmt(inp.get('draws'))} times the probability, which is {_fmt(res['expected_wanted'])}."]

def alt_line(inp, res):
    return f"Work it again from the percent: a hundred times the wanted cards over the deck are {_fmt(res['percent'])} percent."

def alt_agrees(inp, res):
    return _r5(100 * int(inp.get("wanted")) / int(inp.get("deck"))) == res["percent"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"probability {_fmt(res['probability'])}",
            f"percent {_fmt(res['percent'])}",
            f"expected wanted {_fmt(res['expected_wanted'])}",
            f"draws to expect one {_fmt(res['draws_to_expect_one'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(0, 9)
        d = rng.randrange(8, 53)
        if w * 100 // d > 10:
            over += 1
    return f"100 seeded decks: {over} over ten percent and {100 - over} at or under it."

inputs = {'deck': 52, 'wanted': 4, 'draws': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

