"""Demo program for the Curriculum Mapping Calculator Database (curriculum-mapping-calculator-signature).
Run: python3 demo-curriculum-mapping-calculator-signature.py
The calculator computes from the numbers given.
"""
# curriculum-mapping-calculator-signature record 1: What A Curriculum Mapping Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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

def calc_compute(inp):
    total = inp.get("outcomes_total")
    mapped = inp.get("outcomes_mapped")
    courses = inp.get("courses")
    if not _is_whole(total) or total < 1 or total > 10000:
        return {"error": "The total outcomes must be a whole number from one to ten thousand."}
    if not _is_whole(mapped) or mapped < 0 or mapped > 10000 or mapped > total:
        return {"error": "The mapped outcomes must be a whole number from zero to the total outcomes."}
    if not _is_whole(courses) or courses < 1 or courses > 1000:
        return {"error": "The courses must be a whole number from one to one thousand."}
    cov = _r5(mapped / total * 100)
    pc = _r5(mapped / courses)
    unm = _r5(total - mapped)
    return {"outcomes_total": int(total), "outcomes_mapped": int(mapped), "courses": int(courses),
            "coverage_pct": cov, "mapped_per_course": pc, "outcomes_unmapped": unm}
def _inputs_phrase(inp):
    return f"a curriculum with {_fmt(inp.get('outcomes_total'))} outcomes, {_fmt(inp.get('outcomes_mapped'))} of them mapped, across {_fmt(inp.get('courses'))} courses" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The coverage is the mapped outcomes over the total outcomes, times one hundred, which is {_fmt(res['coverage_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The coverage is the mapped outcomes {_fmt(inp.get('outcomes_mapped'))} over the total outcomes {_fmt(inp.get('outcomes_total'))}, times one hundred, which is {_fmt(res['coverage_pct'])}." , f"The mapped per course is the mapped outcomes {_fmt(inp.get('outcomes_mapped'))} over the courses {_fmt(inp.get('courses'))}, which is {_fmt(res['mapped_per_course'])}." , f"The unmapped outcomes are the total outcomes {_fmt(inp.get('outcomes_total'))} minus the mapped outcomes {_fmt(inp.get('outcomes_mapped'))}, which is {_fmt(res['outcomes_unmapped'])}." ]
def alt_line(inp, res):
    return f"Check the coverage the other way: the mapped outcomes plus the unmapped outcomes is {_fmt(_r5(res['outcomes_mapped'] + res['outcomes_unmapped']))}, which is the total outcomes." 
def alt_agrees(inp, res):
    return abs(res["outcomes_total"] - _r5(res["outcomes_mapped"] + res["outcomes_unmapped"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"coverage {_fmt(res['coverage_pct'])}", f"mapped per course {_fmt(res['mapped_per_course'])}", f"unmapped outcomes {_fmt(res['outcomes_unmapped'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total = rng.randrange(1, 10001)
        mapped = rng.randrange(0, total + 1)
        courses = rng.randrange(1, 1001)
        if _r5(mapped / total * 100) >= 80:
            over += 1
    return f'100 seeded curricula: {over} with a coverage of eighty percent or more and {100 - over} below it.'

inputs = {'outcomes_total': 40, 'outcomes_mapped': 32, 'courses': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

