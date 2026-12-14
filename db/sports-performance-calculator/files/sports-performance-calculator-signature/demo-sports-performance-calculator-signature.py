"""Demo program for the Sports Performance Calculator Database (sports-performance-calculator-signature).
Run: python3 demo-sports-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# sports-performance-calculator-signature record 1: What A Sports Performance Calculator Is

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
    points = inp.get("points")
    if not _is_whole(points) or points < 0 or points > 10000:
        return {"error": "The points must be a whole number from zero to ten thousand."}
    points = int(points)
    assists = inp.get("assists")
    if not _is_whole(assists) or assists < 0 or assists > 10000:
        return {"error": "The assists must be a whole number from zero to ten thousand."}
    assists = int(assists)
    games = inp.get("games")
    if not _is_whole(games) or games < 1 or games > 1000:
        return {"error": "The games must be a whole number from one to one thousand."}
    games = int(games)
    points_per_game = _r5(points / games)
    assists_per_game = _r5(assists / games)
    combined_per_game = _r5((points + assists) / games)
    points_per_assist = _r5(points / assists) if assists > 0 else 0.0
    return {"points": points, "assists": assists, "games": games, "points_per_game": points_per_game, "assists_per_game": assists_per_game, "combined_per_game": combined_per_game, "points_per_assist": points_per_assist}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('points'))} points and {_fmt(inp.get('assists'))} assists over {_fmt(inp.get('games'))} games"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The points per game are {_fmt(inp.get('points'))} over {_fmt(inp.get('games'))}, which is {_fmt(res['points_per_game'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The points per game are {_fmt(inp.get('points'))} over {_fmt(inp.get('games'))}, which is {_fmt(res['points_per_game'])}.",
            f"The assists per game are {_fmt(inp.get('assists'))} over {_fmt(inp.get('games'))}, which is {_fmt(res['assists_per_game'])}.",
            f"The combined per game are the points plus the assists over {_fmt(inp.get('games'))}, which is {_fmt(res['combined_per_game'])}."]

def alt_line(inp, res):
    return f"Work it again from the inputs: the points plus the assists over the games are {_fmt(res['combined_per_game'])} combined per game."

def alt_agrees(inp, res):
    return _r5((int(inp.get("points")) + int(inp.get("assists"))) / int(inp.get("games"))) == res["combined_per_game"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"points per game {_fmt(res['points_per_game'])}",
            f"assists per game {_fmt(res['assists_per_game'])}",
            f"combined per game {_fmt(res['combined_per_game'])}",
            f"points per assist {_fmt(res['points_per_assist'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(0, 301)
        g = rng.randrange(10, 21)
        if p / g > 15:
            over += 1
    return f"100 seeded seasons: {over} over fifteen points per game and {100 - over} at or under it."

inputs = {'points': 240, 'assists': 60, 'games': 12}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

