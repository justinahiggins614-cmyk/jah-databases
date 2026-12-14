"""Demo program for the Sports Statistics Calculator Database (sports-statistics-calculator-signature).
Run: python3 demo-sports-statistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# sports-statistics-calculator-signature record 1: What A Sports Statistics Calculator Is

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
    wins = inp.get("wins")
    if not _is_whole(wins) or wins < 0 or wins > 10000:
        return {"error": "The wins must be a whole number from zero to ten thousand."}
    wins = int(wins)
    losses = inp.get("losses")
    if not _is_whole(losses) or losses < 0 or losses > 10000:
        return {"error": "The losses must be a whole number from zero to ten thousand."}
    losses = int(losses)
    draws = inp.get("draws")
    if not _is_whole(draws) or draws < 0 or draws > 10000:
        return {"error": "The draws must be a whole number from zero to ten thousand."}
    draws = int(draws)
    games = wins + losses + draws
    win_percent = _r5(100 * wins / games) if games > 0 else 0.0
    points = 3 * wins + draws
    points_per_game = _r5(points / games) if games > 0 else 0.0
    return {"wins": wins, "losses": losses, "draws": draws, "games": games, "win_percent": win_percent, "points": points, "points_per_game": points_per_game}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('wins'))} wins, {_fmt(inp.get('losses'))} losses, and {_fmt(inp.get('draws'))} draws"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The games are {_fmt(inp.get('wins'))} plus {_fmt(inp.get('losses'))} plus {_fmt(inp.get('draws'))}, which is {_fmt(res['games'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The games are {_fmt(inp.get('wins'))} plus {_fmt(inp.get('losses'))} plus {_fmt(inp.get('draws'))}, which is {_fmt(res['games'])}.",
            f"The win percent is {_fmt(inp.get('wins'))} over the games, times one hundred, which is {_fmt(res['win_percent'])}.",
            f"The points are three times the wins plus the draws, which is {_fmt(res['points'])}."]

def alt_line(inp, res):
    return f"Add them back: the wins plus the losses plus the draws are {_fmt(res['games'])} games in all."

def alt_agrees(inp, res):
    return int(inp.get("wins")) + int(inp.get("losses")) + int(inp.get("draws")) == res["games"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"games {_fmt(res['games'])}",
            f"win percent {_fmt(res['win_percent'])}",
            f"points {_fmt(res['points'])}",
            f"points per game {_fmt(res['points_per_game'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(0, 21)
        l = rng.randrange(0, 21)
        d = rng.randrange(0, 11)
        if w * 100 // (w + l + d) > 50:
            over += 1
    return f"100 seeded seasons: {over} over fifty percent wins and {100 - over} at or under it."

inputs = {'wins': 20, 'losses': 8, 'draws': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

