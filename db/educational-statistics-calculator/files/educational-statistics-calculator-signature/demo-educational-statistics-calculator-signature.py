"""Demo program for the Educational Statistics Calculator Database (educational-statistics-calculator-signature).
Run: python3 demo-educational-statistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# educational-statistics-calculator-signature record 1: What A Educational Statistics Calculator Is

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
    _v = inp.get("total_students")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The total students must be a whole number from zero to one million."}
    total_students = int(_v)
    _v = inp.get("passed")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The passed students must be a whole number from zero to one million."}
    passed = int(_v)
    _v = inp.get("sum_scores")
    if not _is_num(_v) or _v < 0 or _v > 100000000:
        return {"error": "The sum of scores must be a number from zero to 100000000."}
    sum_scores = _v
    if passed > total_students:
        return {"error": "The passed students cannot be more than the total students."}
    failed = total_students - passed
    pass_rate = _r5(_div0(passed, total_students) * 100)
    average_score = _r5(_div0(sum_scores, total_students))
    fail_rate = 100 - pass_rate
    return {"total_students": total_students, "passed": passed, "sum_scores": sum_scores, "failed": failed, "pass_rate": pass_rate, "average_score": average_score, "fail_rate": fail_rate}

def _inputs_phrase(inp):
    return f"total students {_fmt(inp.get("total_students"))}, passed students {_fmt(inp.get("passed"))}, sum of scores {_fmt(inp.get("sum_scores"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    total_students = inp.get("total_students")
    passed = inp.get("passed")
    sum_scores = inp.get("sum_scores")
    return f"The average score is the sum of scores over the total students, which is {_fmt(res['average_score'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    total_students = inp.get("total_students")
    passed = inp.get("passed")
    sum_scores = inp.get("sum_scores")
    return [f"The failed students are {_fmt(total_students)} minus {_fmt(passed)}, which is {_fmt(res['failed'])}.", f"The pass rate is {_fmt(passed)} over {_fmt(total_students)} times a hundred, which is {_fmt(res['pass_rate'])}.", f"The average score is {_fmt(sum_scores)} over {_fmt(total_students)}, which is {_fmt(res['average_score'])}."]

def alt_line(inp, res):
    total_students = inp.get("total_students")
    passed = inp.get("passed")
    sum_scores = inp.get("sum_scores")
    failed = res["failed"]
    pass_rate = res["pass_rate"]
    average_score = res["average_score"]
    fail_rate = res["fail_rate"]
    return f"Add the passed and failed students: they give {_fmt(passed + res['failed'])}, the total students."

def alt_agrees(inp, res):
    total_students = inp.get("total_students")
    passed = inp.get("passed")
    sum_scores = inp.get("sum_scores")
    failed = res["failed"]
    pass_rate = res["pass_rate"]
    average_score = res["average_score"]
    fail_rate = res["fail_rate"]
    return passed + failed == total_students

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"failed students {_fmt(res['failed'])}", f"pass rate {_fmt(res['pass_rate'])}", f"average score {_fmt(res['average_score'])}", f"fail rate {_fmt(res['fail_rate'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total_students = rng.randrange(0, 1000001)
        passed = rng.randrange(0, 1000001)
        sum_scores = rng.randrange(0, 10000000001) / 100.0
        if passed > total_students: passed = total_students
        _r = calc_compute({"total_students": total_students, "passed": passed, "sum_scores": sum_scores})
        if "error" in _r:
            continue
        if _r["pass_rate"] > 80:
            over += 1
    return f"100 seeded educational statistics calculators: {over} with more than eighty and {100 - over} at or under it."

inputs = {'total_students': 100, 'passed': 86, 'sum_scores': 7500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

