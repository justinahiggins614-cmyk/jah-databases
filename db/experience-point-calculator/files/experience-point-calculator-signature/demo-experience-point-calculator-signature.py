"""Demo program for the Experience Point Calculator Database (experience-point-calculator-signature).
Run: python3 demo-experience-point-calculator-signature.py
The calculator computes from the numbers given.
"""
# experience-point-calculator-signature record 1: What A Experience Point Calculator Is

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
    xp_earned = inp.get("xp_earned")
    if not _is_whole(xp_earned) or xp_earned < 0 or xp_earned > 1000000:
        return {"error": "The experience earned must be a whole number from zero to one million."}
    xp_earned = int(xp_earned)
    xp_per_level = inp.get("xp_per_level")
    if not _is_whole(xp_per_level) or xp_per_level < 1 or xp_per_level > 100000:
        return {"error": "The experience per level must be a whole number from one to one hundred thousand."}
    xp_per_level = int(xp_per_level)
    quests = inp.get("quests")
    if not _is_whole(quests) or quests < 1 or quests > 1000:
        return {"error": "The quests done must be a whole number from one to one thousand."}
    quests = int(quests)
    levels_gained = _fdiv(xp_earned, xp_per_level)
    xp_remaining = xp_earned - levels_gained * xp_per_level
    xp_per_quest = _r5(xp_earned / quests)
    progress_percent = _r5(100 * xp_remaining / xp_per_level)
    return {"xp_earned": xp_earned, "xp_per_level": xp_per_level, "quests": quests, "levels_gained": levels_gained, "xp_remaining": xp_remaining, "xp_per_quest": xp_per_quest, "progress_percent": progress_percent}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('xp_earned'))} experience earned at {_fmt(inp.get('xp_per_level'))} per level over {_fmt(inp.get('quests'))} quests"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The levels gained are {_fmt(inp.get('xp_earned'))} over {_fmt(inp.get('xp_per_level'))}, which is {_fmt(res['levels_gained'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The levels gained are {_fmt(inp.get('xp_earned'))} over {_fmt(inp.get('xp_per_level'))}, which is {_fmt(res['levels_gained'])}.",
            f"The experience remaining is {_fmt(inp.get('xp_earned'))} minus the levels times the per-level amount, which is {_fmt(res['xp_remaining'])}.",
            f"The experience per quest is {_fmt(inp.get('xp_earned'))} over {_fmt(inp.get('quests'))}, which is {_fmt(res['xp_per_quest'])}."]

def alt_line(inp, res):
    return f"Add them back: the levels times the per-level amount plus the remaining experience are {_fmt(inp.get('xp_earned'))} in all."

def alt_agrees(inp, res):
    return res["levels_gained"] * int(inp.get("xp_per_level")) + res["xp_remaining"] == int(inp.get("xp_earned"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"levels gained {_fmt(res['levels_gained'])}",
            f"experience remaining {_fmt(res['xp_remaining'])}",
            f"experience per quest {_fmt(res['xp_per_quest'])}",
            f"progress percent {_fmt(res['progress_percent'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        e = rng.randrange(0, 2001)
        p = rng.randrange(100, 1001)
        if e // p >= 2:
            over += 1
    return f"100 seeded hauls: {over} worth two levels or more and {100 - over} worth less."

inputs = {'xp_earned': 1250, 'xp_per_level': 500, 'quests': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

