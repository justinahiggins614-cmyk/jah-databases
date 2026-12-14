"""Demo program for the Knowledge Gap Calculator Database (knowledge-gap-calculator-signature).
Run: python3 demo-knowledge-gap-calculator-signature.py
The calculator computes from the numbers given.
"""
# knowledge-gap-calculator-signature record 1: What A Knowledge Gap Calculator Is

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
    _v = inp.get("required_skills")
    if not _is_whole(_v) or _v < 0 or _v > 100000:
        return {"error": "The required skills must be a whole number from zero to one hundred thousand."}
    required_skills = int(_v)
    _v = inp.get("mastered_skills")
    if not _is_whole(_v) or _v < 0 or _v > 100000:
        return {"error": "The mastered skills must be a whole number from zero to one hundred thousand."}
    mastered_skills = int(_v)
    _v = inp.get("learning_hours")
    if not _is_num(_v) or _v < 0 or _v > 100000:
        return {"error": "The learning hours must be a number from zero to one hundred thousand."}
    learning_hours = _v
    if mastered_skills > required_skills:
        return {"error": "The mastered skills cannot be more than the required skills."}
    gap_count = required_skills - mastered_skills
    gap_pct = _r5(_div0(gap_count, required_skills) * 100)
    mastery_pct = _r5(_div0(mastered_skills, required_skills) * 100)
    hours_per_gap = _r5(_div0(learning_hours, gap_count))
    return {"required_skills": required_skills, "mastered_skills": mastered_skills, "learning_hours": learning_hours, "gap_count": gap_count, "gap_pct": gap_pct, "mastery_pct": mastery_pct, "hours_per_gap": hours_per_gap}

def _inputs_phrase(inp):
    return f"required skills {_fmt(inp.get("required_skills"))}, mastered skills {_fmt(inp.get("mastered_skills"))}, learning hours {_fmt(inp.get("learning_hours"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    required_skills = inp.get("required_skills")
    mastered_skills = inp.get("mastered_skills")
    learning_hours = inp.get("learning_hours")
    return f"The gap percent is the gap count over the required skills, times a hundred, which is {_fmt(res['gap_pct'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    required_skills = inp.get("required_skills")
    mastered_skills = inp.get("mastered_skills")
    learning_hours = inp.get("learning_hours")
    return [f"The gap count is {_fmt(required_skills)} minus {_fmt(mastered_skills)}, which is {_fmt(res['gap_count'])}.", f"The gap percent is {_fmt(res['gap_count'])} over {_fmt(required_skills)} times a hundred, which is {_fmt(res['gap_pct'])}.", f"The hours per gap are {_fmt(learning_hours)} over {_fmt(res['gap_count'])}, which is {_fmt(res['hours_per_gap'])}."]

def alt_line(inp, res):
    required_skills = inp.get("required_skills")
    mastered_skills = inp.get("mastered_skills")
    learning_hours = inp.get("learning_hours")
    gap_count = res["gap_count"]
    gap_pct = res["gap_pct"]
    mastery_pct = res["mastery_pct"]
    hours_per_gap = res["hours_per_gap"]
    return f"Add the gap percent and the mastery percent: they give {_fmt(res['gap_pct'] + res['mastery_pct'])}, a hundred in all, when the required skills are not zero."

def alt_agrees(inp, res):
    required_skills = inp.get("required_skills")
    mastered_skills = inp.get("mastered_skills")
    learning_hours = inp.get("learning_hours")
    gap_count = res["gap_count"]
    gap_pct = res["gap_pct"]
    mastery_pct = res["mastery_pct"]
    hours_per_gap = res["hours_per_gap"]
    return required_skills == 0 or abs(gap_pct + mastery_pct - 100) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"gap count {_fmt(res['gap_count'])}", f"gap percent {_fmt(res['gap_pct'])}", f"mastery percent {_fmt(res['mastery_pct'])}", f"hours per gap {_fmt(res['hours_per_gap'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        required_skills = rng.randrange(0, 100001)
        mastered_skills = rng.randrange(0, 100001)
        learning_hours = rng.randrange(0, 10000001) / 100.0
        if mastered_skills > required_skills: mastered_skills = required_skills
        _r = calc_compute({"required_skills": required_skills, "mastered_skills": mastered_skills, "learning_hours": learning_hours})
        if "error" in _r:
            continue
        if _r["gap_pct"] > 30:
            over += 1
    return f"100 seeded knowledge gap calculators: {over} with more than thirty and {100 - over} at or under it."

inputs = {'required_skills': 20, 'mastered_skills': 14, 'learning_hours': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

