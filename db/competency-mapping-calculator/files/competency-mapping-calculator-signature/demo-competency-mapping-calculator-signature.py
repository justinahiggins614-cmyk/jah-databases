"""Demo program for the Competency Mapping Calculator Database (competency-mapping-calculator-signature).
Run: python3 demo-competency-mapping-calculator-signature.py
The calculator computes from the numbers given.
"""
# competency-mapping-calculator-signature record 1: What A Competency Mapping Calculator Is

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
    mastered = inp.get("mastered")
    if not _is_whole(mastered) or mastered < 0 or mastered > 100:
        return {"error": "The skills mastered must be a whole number from zero to one hundred."}
    mastered = int(mastered)
    total = inp.get("total")
    if not _is_whole(total) or total < 1 or total > 100:
        return {"error": "The total skills must be a whole number from one to one hundred."}
    total = int(total)
    points = inp.get("points")
    if not _is_whole(points) or points < 0 or points > 500:
        return {"error": "The proficiency points must be a whole number from zero to five hundred."}
    points = int(points)
    if mastered > total:
        return {"error": "The skills mastered cannot be more than the total skills."}
    if points > mastered * 5:
        return {"error": "The proficiency points cannot be more than five per mastered skill."}
    coverage_percent = _r5(100 * mastered / total)
    skills_gap = total - mastered
    average_proficiency = _r5(points / mastered) if mastered > 0 else 0.0
    points_percent = _r5(100 * points / (total * 5))
    return {"mastered": mastered, "total": total, "points": points, "coverage_percent": coverage_percent, "skills_gap": skills_gap, "average_proficiency": average_proficiency, "points_percent": points_percent}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('mastered'))} of {_fmt(inp.get('total'))} skills with {_fmt(inp.get('points'))} proficiency points"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The coverage is {_fmt(inp.get('mastered'))} of {_fmt(inp.get('total'))}, which is {_fmt(res['coverage_percent'])} percent."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The coverage is {_fmt(inp.get('mastered'))} of {_fmt(inp.get('total'))}, which is {_fmt(res['coverage_percent'])} percent.",
            f"The skills gap is {_fmt(inp.get('total'))} minus {_fmt(inp.get('mastered'))}, which is {_fmt(res['skills_gap'])}.",
            f"The average proficiency is {_fmt(inp.get('points'))} over {_fmt(inp.get('mastered'))}, which is {_fmt(res['average_proficiency'])}."]

def alt_line(inp, res):
    return f"Add them back: the skills mastered plus the skills gap are {_fmt(inp.get('total'))} skills in all."

def alt_agrees(inp, res):
    return int(inp.get("mastered")) + res["skills_gap"] == int(inp.get("total"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"coverage percent {_fmt(res['coverage_percent'])}",
            f"skills gap {_fmt(res['skills_gap'])}",
            f"average proficiency {_fmt(res['average_proficiency'])}",
            f"points percent {_fmt(res['points_percent'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(0, 11)
        t = rng.randrange(10, 21)
        if m * 100 // t > 80:
            over += 1
    return f"100 seeded mappings: {over} over eighty percent and {100 - over} at or under it."

inputs = {'mastered': 8, 'total': 10, 'points': 32}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

