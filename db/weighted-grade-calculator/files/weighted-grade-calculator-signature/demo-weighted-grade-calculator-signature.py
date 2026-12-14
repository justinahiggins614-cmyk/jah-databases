"""Demo program for the Weighted Grade Calculator Database (weighted-grade-calculator-signature).
Run: python3 demo-weighted-grade-calculator-signature.py
The calculator computes from the numbers given.
"""
# weighted-grade-calculator-signature record 1: What A Weighted Grade Calculator Is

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
    _v = inp.get("score_a")
    if not _is_num(_v) or _v < 0 or _v > 100:
        return {"error": "The first score must be a number from zero to one hundred."}
    score_a = _v
    _v = inp.get("weight_a")
    if not _is_num(_v) or _v < 0 or _v > 100:
        return {"error": "The first weight must be a number from zero to one hundred."}
    weight_a = _v
    _v = inp.get("score_b")
    if not _is_num(_v) or _v < 0 or _v > 100:
        return {"error": "The second score must be a number from zero to one hundred."}
    score_b = _v
    _v = inp.get("weight_b")
    if not _is_num(_v) or _v < 0 or _v > 100:
        return {"error": "The second weight must be a number from zero to one hundred."}
    weight_b = _v
    if weight_a + weight_b > 100:
        return {"error": "The weights cannot add to more than a hundred."}
    if weight_a + weight_b == 0:
        return {"error": "The weights cannot both be zero."}
    total_weight = weight_a + weight_b
    weighted_grade = _r5(_div0(score_a * weight_a + score_b * weight_b, total_weight))
    contribution_a = _r5(_div0(score_a * weight_a, total_weight))
    contribution_b = _r5(_div0(score_b * weight_b, total_weight))
    return {"score_a": score_a, "weight_a": weight_a, "score_b": score_b, "weight_b": weight_b, "total_weight": total_weight, "weighted_grade": weighted_grade, "contribution_a": contribution_a, "contribution_b": contribution_b}

def _inputs_phrase(inp):
    return f"first score {_fmt(inp.get("score_a"))}, first weight {_fmt(inp.get("weight_a"))}, second score {_fmt(inp.get("score_b"))}, second weight {_fmt(inp.get("weight_b"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    score_a = inp.get("score_a")
    weight_a = inp.get("weight_a")
    score_b = inp.get("score_b")
    weight_b = inp.get("weight_b")
    return f"The weighted grade is the scores times their weights over the total weight, which is {_fmt(res['weighted_grade'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    score_a = inp.get("score_a")
    weight_a = inp.get("weight_a")
    score_b = inp.get("score_b")
    weight_b = inp.get("weight_b")
    return [f"The total weight is {_fmt(weight_a)} plus {_fmt(weight_b)}, which is {_fmt(res['total_weight'])}.", f"The weighted grade is {_fmt(score_a)} times {_fmt(weight_a)} plus {_fmt(score_b)} times {_fmt(weight_b)}, over {_fmt(res['total_weight'])}, which is {_fmt(res['weighted_grade'])}.", f"The first contribution is {_fmt(score_a)} times {_fmt(weight_a)} over {_fmt(res['total_weight'])}, which is {_fmt(res['contribution_a'])}."]

def alt_line(inp, res):
    score_a = inp.get("score_a")
    weight_a = inp.get("weight_a")
    score_b = inp.get("score_b")
    weight_b = inp.get("weight_b")
    total_weight = res["total_weight"]
    weighted_grade = res["weighted_grade"]
    contribution_a = res["contribution_a"]
    contribution_b = res["contribution_b"]
    return f"Add the two contributions: they give {_fmt(res['contribution_a'] + res['contribution_b'])}, the weighted grade, to the nearest rounding."

def alt_agrees(inp, res):
    score_a = inp.get("score_a")
    weight_a = inp.get("weight_a")
    score_b = inp.get("score_b")
    weight_b = inp.get("weight_b")
    total_weight = res["total_weight"]
    weighted_grade = res["weighted_grade"]
    contribution_a = res["contribution_a"]
    contribution_b = res["contribution_b"]
    return abs(contribution_a + contribution_b - weighted_grade) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total weight {_fmt(res['total_weight'])}", f"weighted grade {_fmt(res['weighted_grade'])}", f"first contribution {_fmt(res['contribution_a'])}", f"second contribution {_fmt(res['contribution_b'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        score_a = rng.randrange(0, 10001) / 100.0
        weight_a = rng.randrange(0, 10001) / 100.0
        score_b = rng.randrange(0, 10001) / 100.0
        weight_b = rng.randrange(0, 10001) / 100.0
        if weight_a + weight_b > 100: weight_b = 100 - weight_a
        if weight_a + weight_b == 0: weight_a = 50
        _r = calc_compute({"score_a": score_a, "weight_a": weight_a, "score_b": score_b, "weight_b": weight_b})
        if "error" in _r:
            continue
        if _r["weighted_grade"] > 80:
            over += 1
    return f"100 seeded weighted grade calculators: {over} with more than eighty and {100 - over} at or under it."

inputs = {'score_a': 45, 'weight_a': 30, 'score_b': 40, 'weight_b': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

