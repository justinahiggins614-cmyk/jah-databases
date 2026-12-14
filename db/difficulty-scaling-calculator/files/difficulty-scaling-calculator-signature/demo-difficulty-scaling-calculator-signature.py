"""Demo program for the Difficulty Scaling Calculator Database (difficulty-scaling-calculator-signature).
Run: python3 demo-difficulty-scaling-calculator-signature.py
The calculator computes from the numbers given.
"""
# difficulty-scaling-calculator-signature record 1: What A Difficulty Scaling Calculator Is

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

def _div0(a, b):
    return 0.0 if b == 0 else a / b

def calc_compute(inp):
    _v = inp.get("base_difficulty")
    if not _is_num(_v) or _v < 0 or _v > 10:
        return {"error": "The base difficulty must be a number from zero to ten."}
    base_difficulty = _v
    _v = inp.get("skill_level")
    if not _is_whole(_v) or _v < 1 or _v > 10:
        return {"error": "The skill level must be a whole number from one to ten."}
    skill_level = int(_v)
    _v = inp.get("scaling_factor")
    if not _is_num(_v) or _v < 0 or _v > 5:
        return {"error": "The scaling factor must be a number from zero to five."}
    scaling_factor = _v
    scaled_difficulty = _r5(base_difficulty + (5 - skill_level) * scaling_factor)
    difficulty_change = _r5(scaled_difficulty - base_difficulty)
    difficulty_ratio = _r5(_div0(scaled_difficulty, base_difficulty))
    skill_gap = 5 - skill_level
    return {"base_difficulty": base_difficulty, "skill_level": skill_level, "scaling_factor": scaling_factor, "scaled_difficulty": scaled_difficulty, "difficulty_change": difficulty_change, "difficulty_ratio": difficulty_ratio, "skill_gap": skill_gap}

def _inputs_phrase(inp):
    return f"base difficulty {_fmt(inp.get("base_difficulty"))}, skill level {_fmt(inp.get("skill_level"))}, scaling factor {_fmt(inp.get("scaling_factor"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    base_difficulty = inp.get("base_difficulty")
    skill_level = inp.get("skill_level")
    scaling_factor = inp.get("scaling_factor")
    return f"The scaled difficulty is the base difficulty plus the skill gap times the scaling factor, which is {_fmt(res['scaled_difficulty'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    base_difficulty = inp.get("base_difficulty")
    skill_level = inp.get("skill_level")
    scaling_factor = inp.get("scaling_factor")
    return [f"The scaled difficulty is {_fmt(base_difficulty)} plus five minus {_fmt(skill_level)} times {_fmt(scaling_factor)}, which is {_fmt(res['scaled_difficulty'])}.", f"The difficulty change is {_fmt(res['scaled_difficulty'])} minus {_fmt(base_difficulty)}, which is {_fmt(res['difficulty_change'])}.", f"The skill gap is five minus {_fmt(skill_level)}, which is {_fmt(res['skill_gap'])}."]

def alt_line(inp, res):
    base_difficulty = inp.get("base_difficulty")
    skill_level = inp.get("skill_level")
    scaling_factor = inp.get("scaling_factor")
    scaled_difficulty = res["scaled_difficulty"]
    difficulty_change = res["difficulty_change"]
    difficulty_ratio = res["difficulty_ratio"]
    skill_gap = res["skill_gap"]
    return f"Add the difficulty change to the base difficulty: it gives {_fmt(res['difficulty_change'] + base_difficulty)}, the scaled difficulty."

def alt_agrees(inp, res):
    base_difficulty = inp.get("base_difficulty")
    skill_level = inp.get("skill_level")
    scaling_factor = inp.get("scaling_factor")
    scaled_difficulty = res["scaled_difficulty"]
    difficulty_change = res["difficulty_change"]
    difficulty_ratio = res["difficulty_ratio"]
    skill_gap = res["skill_gap"]
    return abs(difficulty_change + base_difficulty - scaled_difficulty) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"scaled difficulty {_fmt(res['scaled_difficulty'])}", f"difficulty change {_fmt(res['difficulty_change'])}", f"difficulty ratio {_fmt(res['difficulty_ratio'])}", f"skill gap {_fmt(res['skill_gap'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        base_difficulty = rng.randrange(0, 1001) / 100.0
        skill_level = rng.randrange(1, 11)
        scaling_factor = rng.randrange(0, 501) / 100.0
        _r = calc_compute({"base_difficulty": base_difficulty, "skill_level": skill_level, "scaling_factor": scaling_factor})
        if "error" in _r:
            continue
        if _r["scaled_difficulty"] > 5:
            over += 1
    return f"100 seeded difficulty scaling calculators: {over} with more than five and {100 - over} at or under it."

inputs = {'base_difficulty': 5, 'skill_level': 4, 'scaling_factor': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

