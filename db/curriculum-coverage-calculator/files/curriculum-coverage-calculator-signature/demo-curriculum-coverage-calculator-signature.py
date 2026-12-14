"""Demo program for the Curriculum Coverage Calculator Database (curriculum-coverage-calculator-signature).
Run: python3 demo-curriculum-coverage-calculator-signature.py
The calculator computes from the numbers given.
"""
# curriculum-coverage-calculator-signature record 1: What A Curriculum Coverage Calculator Is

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
    _v = inp.get("total_topics")
    if not _is_whole(_v) or _v < 0 or _v > 100000:
        return {"error": "The total topics must be a whole number from zero to one hundred thousand."}
    total_topics = int(_v)
    _v = inp.get("covered_topics")
    if not _is_whole(_v) or _v < 0 or _v > 100000:
        return {"error": "The covered topics must be a whole number from zero to one hundred thousand."}
    covered_topics = int(_v)
    _v = inp.get("hours_available")
    if not _is_num(_v) or _v < 0 or _v > 100000:
        return {"error": "The hours available must be a number from zero to one hundred thousand."}
    hours_available = _v
    if covered_topics > total_topics:
        return {"error": "The covered topics cannot be more than the total topics."}
    uncovered = total_topics - covered_topics
    coverage_pct = _r5(_div0(covered_topics, total_topics) * 100)
    hours_per_topic = _r5(_div0(hours_available, total_topics))
    coverage_ratio = _r5(_div0(covered_topics, total_topics))
    return {"total_topics": total_topics, "covered_topics": covered_topics, "hours_available": hours_available, "uncovered": uncovered, "coverage_pct": coverage_pct, "hours_per_topic": hours_per_topic, "coverage_ratio": coverage_ratio}

def _inputs_phrase(inp):
    return f"total topics {_fmt(inp.get("total_topics"))}, covered topics {_fmt(inp.get("covered_topics"))}, hours available {_fmt(inp.get("hours_available"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    total_topics = inp.get("total_topics")
    covered_topics = inp.get("covered_topics")
    hours_available = inp.get("hours_available")
    return f"The coverage percent is the covered topics over the total topics, times a hundred, which is {_fmt(res['coverage_pct'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    total_topics = inp.get("total_topics")
    covered_topics = inp.get("covered_topics")
    hours_available = inp.get("hours_available")
    return [f"The uncovered topics are {_fmt(total_topics)} minus {_fmt(covered_topics)}, which is {_fmt(res['uncovered'])}.", f"The coverage percent is {_fmt(covered_topics)} over {_fmt(total_topics)} times a hundred, which is {_fmt(res['coverage_pct'])}.", f"The hours per topic are {_fmt(hours_available)} over {_fmt(total_topics)}, which is {_fmt(res['hours_per_topic'])}."]

def alt_line(inp, res):
    total_topics = inp.get("total_topics")
    covered_topics = inp.get("covered_topics")
    hours_available = inp.get("hours_available")
    uncovered = res["uncovered"]
    coverage_pct = res["coverage_pct"]
    hours_per_topic = res["hours_per_topic"]
    coverage_ratio = res["coverage_ratio"]
    return f"Add the covered and uncovered topics: they give {_fmt(covered_topics + res['uncovered'])}, the total topics."

def alt_agrees(inp, res):
    total_topics = inp.get("total_topics")
    covered_topics = inp.get("covered_topics")
    hours_available = inp.get("hours_available")
    uncovered = res["uncovered"]
    coverage_pct = res["coverage_pct"]
    hours_per_topic = res["hours_per_topic"]
    coverage_ratio = res["coverage_ratio"]
    return covered_topics + uncovered == total_topics

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"uncovered topics {_fmt(res['uncovered'])}", f"coverage percent {_fmt(res['coverage_pct'])}", f"hours per topic {_fmt(res['hours_per_topic'])}", f"coverage ratio {_fmt(res['coverage_ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total_topics = rng.randrange(0, 100001)
        covered_topics = rng.randrange(0, 100001)
        hours_available = rng.randrange(0, 10000001) / 100.0
        if covered_topics > total_topics: covered_topics = total_topics
        _r = calc_compute({"total_topics": total_topics, "covered_topics": covered_topics, "hours_available": hours_available})
        if "error" in _r:
            continue
        if _r["coverage_pct"] > 80:
            over += 1
    return f"100 seeded curriculum coverage calculators: {over} with more than eighty and {100 - over} at or under it."

inputs = {'total_topics': 40, 'covered_topics': 32, 'hours_available': 80}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

