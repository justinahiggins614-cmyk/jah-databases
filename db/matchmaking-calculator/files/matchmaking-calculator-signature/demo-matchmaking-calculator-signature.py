"""Demo program for the Matchmaking Calculator Database (matchmaking-calculator-signature).
Run: python3 demo-matchmaking-calculator-signature.py
The calculator computes from the numbers given.
"""
# matchmaking-calculator-signature record 1: What A Matchmaking Calculator Is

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
    if not _is_whole(players) or players < 0 or players > 10000:
        return {"error": "The players waiting must be a whole number from zero to ten thousand."}
    players = int(players)
    team_size = inp.get("team_size")
    if not _is_whole(team_size) or team_size < 1 or team_size > 100:
        return {"error": "The team size must be a whole number from one to one hundred."}
    team_size = int(team_size)
    skill_range = inp.get("skill_range")
    if not _is_num(skill_range) or skill_range < 0 or skill_range > 1000:
        return {"error": "The skill range must be a number from zero to one thousand."}
    skill_range = float(skill_range)
    teams = _fdiv(players, team_size)
    leftover = players - teams * team_size
    matches = _fdiv(teams, 2)
    players_matched = matches * 2 * team_size
    skill_spread = _r5(skill_range / teams) if teams > 0 else 0.0
    return {"players": players, "team_size": team_size, "skill_range": skill_range, "teams": teams, "leftover": leftover, "matches": matches, "players_matched": players_matched, "skill_spread": skill_spread}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('players'))} players waiting, teams of {_fmt(inp.get('team_size'))}, skill range {_fmt(inp.get('skill_range'))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The teams are {_fmt(inp.get('players'))} over {_fmt(inp.get('team_size'))}, which is {_fmt(res['teams'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The teams are {_fmt(inp.get('players'))} over {_fmt(inp.get('team_size'))}, which is {_fmt(res['teams'])}.",
            f"The leftover players are {_fmt(inp.get('players'))} minus the teams times the team size, which is {_fmt(res['leftover'])}.",
            f"The matches are the teams over two, which is {_fmt(res['matches'])}."]

def alt_line(inp, res):
    return f"Add them back: the teams times the team size plus the leftover players are {_fmt(inp.get('players'))} players in all."

def alt_agrees(inp, res):
    return res["teams"] * int(inp.get("team_size")) + res["leftover"] == int(inp.get("players"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"teams {_fmt(res['teams'])}",
            f"leftover players {_fmt(res['leftover'])}",
            f"matches {_fmt(res['matches'])}",
            f"players matched {_fmt(res['players_matched'])}",
            f"skill spread {_fmt(res['skill_spread'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(0, 201)
        t = rng.randrange(2, 11)
        if p // t > 10:
            over += 1
    return f"100 seeded lobbies: {over} over ten teams and {100 - over} at or under it."

inputs = {'players': 100, 'team_size': 4, 'skill_range': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

