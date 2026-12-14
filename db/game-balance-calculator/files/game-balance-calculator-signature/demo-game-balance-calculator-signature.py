"""Demo program for the Game Balance Calculator Database (game-balance-calculator-signature).
Run: python3 demo-game-balance-calculator-signature.py
The calculator computes from the numbers given.
"""
# game-balance-calculator-signature record 1: What A Game Balance Calculator Is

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
    player_power = inp.get("player_power")
    if not _is_whole(player_power) or player_power < 0 or player_power > 10000:
        return {"error": "The player power must be a whole number from zero to ten thousand."}
    player_power = int(player_power)
    enemy_power = inp.get("enemy_power")
    if not _is_whole(enemy_power) or enemy_power < 0 or enemy_power > 10000:
        return {"error": "The enemy power must be a whole number from zero to ten thousand."}
    enemy_power = int(enemy_power)
    level = inp.get("level")
    if not _is_whole(level) or level < 1 or level > 100:
        return {"error": "The level must be a whole number from one to one hundred."}
    level = int(level)
    power_ratio = _r5(player_power / enemy_power) if enemy_power > 0 else 0.0
    player_per_level = _r5(player_power / level)
    enemy_per_level = _r5(enemy_power / level)
    power_difference = player_power - enemy_power
    return {"player_power": player_power, "enemy_power": enemy_power, "level": level, "power_ratio": power_ratio, "player_per_level": player_per_level, "enemy_per_level": enemy_per_level, "power_difference": power_difference}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('player_power'))} player power against {_fmt(inp.get('enemy_power'))} enemy power at level {_fmt(inp.get('level'))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The power ratio is {_fmt(inp.get('player_power'))} over {_fmt(inp.get('enemy_power'))}, which is {_fmt(res['power_ratio'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The power ratio is {_fmt(inp.get('player_power'))} over {_fmt(inp.get('enemy_power'))}, which is {_fmt(res['power_ratio'])}.",
            f"The player power per level is {_fmt(inp.get('player_power'))} over {_fmt(inp.get('level'))}, which is {_fmt(res['player_per_level'])}.",
            f"The power difference is {_fmt(inp.get('player_power'))} minus {_fmt(inp.get('enemy_power'))}, which is {_fmt(res['power_difference'])}."]

def alt_line(inp, res):
    return f"Work it again from the ratio: the enemy power times the power ratio is {_fmt(inp.get('player_power'))} player power."

def alt_agrees(inp, res):
    return abs(float(inp.get("enemy_power")) * res["power_ratio"] - int(inp.get("player_power"))) < 0.001 if int(inp.get("enemy_power")) > 0 else res["power_ratio"] == 0.0

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"power ratio {_fmt(res['power_ratio'])}",
            f"player per level {_fmt(res['player_per_level'])}",
            f"enemy per level {_fmt(res['enemy_per_level'])}",
            f"power difference {_fmt(res['power_difference'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(0, 201)
        e = rng.randrange(50, 201)
        if p > e:
            over += 1
    return f"100 seeded matches: {over} with the player ahead and {100 - over} with the player behind or tied."

inputs = {'player_power': 120, 'enemy_power': 100, 'level': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

