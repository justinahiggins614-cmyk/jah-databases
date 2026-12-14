"""Demo program for the Level Progression Calculator Database (level-progression-calculator-signature).
Run: python3 demo-level-progression-calculator-signature.py
The calculator computes from the numbers given.
"""
# level-progression-calculator-signature record 1: What A Level Progression Calculator Is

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
    current_level = inp.get("current_level")
    if not _is_whole(current_level) or current_level < 0 or current_level > 100:
        return {"error": "The current level must be a whole number from zero to one hundred."}
    current_level = int(current_level)
    target_level = inp.get("target_level")
    if not _is_whole(target_level) or target_level < 0 or target_level > 100:
        return {"error": "The target level must be a whole number from zero to one hundred."}
    target_level = int(target_level)
    xp_per_level = inp.get("xp_per_level")
    if not _is_whole(xp_per_level) or xp_per_level < 1 or xp_per_level > 100000:
        return {"error": "The experience per level must be a whole number from one to one hundred thousand."}
    xp_per_level = int(xp_per_level)
    if target_level < current_level:
        return {"error": "The target level cannot be below the current level."}
    levels_remaining = target_level - current_level
    total_xp_needed = levels_remaining * xp_per_level
    xp_at_target = target_level * xp_per_level
    xp_at_current = current_level * xp_per_level
    return {"current_level": current_level, "target_level": target_level, "xp_per_level": xp_per_level, "levels_remaining": levels_remaining, "total_xp_needed": total_xp_needed, "xp_at_target": xp_at_target, "xp_at_current": xp_at_current}

def _inputs_phrase(inp):
    return f"level {_fmt(inp.get('current_level'))} rising to level {_fmt(inp.get('target_level'))} at {_fmt(inp.get('xp_per_level'))} experience per level"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The levels remaining are {_fmt(inp.get('target_level'))} minus {_fmt(inp.get('current_level'))}, which is {_fmt(res['levels_remaining'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The levels remaining are {_fmt(inp.get('target_level'))} minus {_fmt(inp.get('current_level'))}, which is {_fmt(res['levels_remaining'])}.",
            f"The total experience needed is the levels remaining times the per-level amount, which is {_fmt(res['total_xp_needed'])}.",
            f"The experience at target is {_fmt(inp.get('target_level'))} times the per-level amount, which is {_fmt(res['xp_at_target'])}."]

def alt_line(inp, res):
    return f"Add them back: the current level plus the levels remaining are {_fmt(inp.get('target_level'))} in all."

def alt_agrees(inp, res):
    return int(inp.get("current_level")) + res["levels_remaining"] == int(inp.get("target_level"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"levels remaining {_fmt(res['levels_remaining'])}",
            f"total experience needed {_fmt(res['total_xp_needed'])}",
            f"experience at target {_fmt(res['xp_at_target'])}",
            f"experience at current {_fmt(res['xp_at_current'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(0, 11)
        t = c + rng.randrange(0, 11)
        if t - c > 5:
            over += 1
    return f"100 seeded climbs: {over} longer than five levels and {100 - over} five or shorter."

inputs = {'current_level': 4, 'target_level': 10, 'xp_per_level': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

