"""Demo program for the Tournament Bracket Calculator Database (tournament-bracket-calculator-signature).
Run: python3 demo-tournament-bracket-calculator-signature.py
The calculator computes from the numbers given.
"""
# tournament-bracket-calculator-signature record 1: What A Tournament Bracket Calculator Is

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
    players = inp.get("players")
    if not _is_whole(players) or players < 1 or players > 10000:
        return {"error": "The players must be a whole number from one to ten thousand."}
    players = int(players)
    courts = inp.get("courts")
    if not _is_whole(courts) or courts < 1 or courts > 1000:
        return {"error": "The courts must be a whole number from one to one thousand."}
    courts = int(courts)
    rounds = _ceil_log2(players)
    matches = players - 1
    byes = _pow(2, rounds) - players
    matches_per_court = _r5(matches / courts)
    return {"players": players, "courts": courts, "rounds": rounds, "matches": matches, "byes": byes, "matches_per_court": matches_per_court}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('players'))} players on {_fmt(inp.get('courts'))} courts"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The matches are {_fmt(inp.get('players'))} minus one, which is {_fmt(res['matches'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The rounds are the smallest count whose power of two covers {_fmt(inp.get('players'))}, which is {_fmt(res['rounds'])}.",
            f"The matches are {_fmt(inp.get('players'))} minus one, which is {_fmt(res['matches'])}.",
            f"The byes are two to the power of the rounds minus {_fmt(inp.get('players'))}, which is {_fmt(res['byes'])}."]

def alt_line(inp, res):
    return f"Add them back: the players plus the byes are two to the power of the rounds."

def alt_agrees(inp, res):
    return int(inp.get("players")) + res["byes"] == _pow(2, res["rounds"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"rounds {_fmt(res['rounds'])}",
            f"matches {_fmt(res['matches'])}",
            f"byes {_fmt(res['byes'])}",
            f"matches per court {_fmt(res['matches_per_court'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1, 65)
        if (p - 1).bit_length() >= 4:
            over += 1
    return f"100 seeded tournaments: {over} with four rounds or more and {100 - over} with fewer."

inputs = {'players': 32, 'courts': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

