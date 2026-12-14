"""Demo program for the Decision Theory Calculator Database (decision-theory-calculator-signature).
Run: python3 demo-decision-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# decision-theory-calculator-signature record 1: What A Decision Theory Calculator Is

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

def calc_compute(inp):
    p = inp.get("chance")
    a = inp.get("value_a")
    b = inp.get("value_b")
    if not _is_num(p) or p < 0 or p > 1:
        return {"error": "The chance must be a number from zero to one."}
    if not _is_num(a):
        return {"error": "The first value must be a number."}
    if not _is_num(b):
        return {"error": "The second value must be a number."}
    ev = _r5(p * a + (1.0 - p) * b)
    best = max(a, b)
    worst = min(a, b)
    return {"chance": p, "value_a": a, "value_b": b,
            "expected_value": ev, "best_value": best, "worst_value": worst,
            "regret": _r5(best - ev)}

def _inputs_phrase(inp):
    return (f"a chance of {_fmt(inp.get('chance'))} for a value of "
            f"{_fmt(inp.get('value_a'))} and a value of {_fmt(inp.get('value_b'))} otherwise")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The expected value is {_fmt(inp.get('chance'))} times {_fmt(inp.get('value_a'))}, "
            f"plus {_fmt(1.0 - inp.get('chance'))} times {_fmt(inp.get('value_b'))}, "
            f"which is {_fmt(res['expected_value'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    p = inp.get("chance")
    return [f"The expected value is {_fmt(p)} times {_fmt(inp.get('value_a'))}, plus {_fmt(1.0 - p)} times {_fmt(inp.get('value_b'))}, which is {_fmt(res['expected_value'])}.",
            f"The best value is {_fmt(res['best_value'])} and the worst value is {_fmt(res['worst_value'])}.",
            f"The regret is {_fmt(res['best_value'])} minus {_fmt(res['expected_value'])}, which is {_fmt(res['regret'])}."]

def alt_line(inp, res):
    a, b = inp.get("value_a"), inp.get("value_b")
    p = inp.get("chance")
    return (f"Work it from the other side: {_fmt(a)} minus {_fmt(1.0 - p)} times "
            f"{_fmt(a - b)} is {_fmt(_r5(a - (1.0 - p) * (a - b)))}, the same expected value.")

def alt_agrees(inp, res):
    a, b = inp.get("value_a"), inp.get("value_b")
    p = inp.get("chance")
    return abs(a - (1.0 - p) * (a - b) - res["expected_value"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"expected value {_fmt(res['expected_value'])}",
            f"best value {_fmt(res['best_value'])}",
            f"worst value {_fmt(res['worst_value'])}",
            f"regret {_fmt(res['regret'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(0, 101) / 100.0
        a = rng.randrange(0, 1001)
        b = rng.randrange(0, a + 1)
        if p * a + (1.0 - p) * b > 500:
            over += 1
    return f"100 seeded decisions: {over} with an expected value over 500 and {100 - over} at or under it."

inputs = {'chance': 0.5, 'value_a': 100, 'value_b': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

