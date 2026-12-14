"""Demo program for the Fuzzy Logic Calculator Database (fuzzy-logic-calculator-signature).
Run: python3 demo-fuzzy-logic-calculator-signature.py
The calculator computes from the numbers given.
"""
# fuzzy-logic-calculator-signature record 1: What A Fuzzy Logic Calculator Is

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
    a = inp.get("a")
    b = inp.get("b")
    if not _is_num(a) or a < 0 or a > 1:
        return {"error": "The first truth value must be a number from zero to one."}
    if not _is_num(b) or b < 0 or b > 1:
        return {"error": "The second truth value must be a number from zero to one."}
    return {"a": a, "b": b,
            "and_value": _r5(min(a, b)), "or_value": _r5(max(a, b)),
            "not_a": _r5(1.0 - a), "not_b": _r5(1.0 - b)}

def _inputs_phrase(inp):
    return (f"truth values {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} give {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The AND is the smaller of {_fmt(inp.get('a'))} and {_fmt(inp.get('b'))}, "
            f"which is {_fmt(res['and_value'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    a = inp.get("a")
    b = inp.get("b")
    return [f"The AND is the smaller of {_fmt(a)} and {_fmt(b)}, which is {_fmt(res['and_value'])}.",
            f"The OR is the larger of {_fmt(a)} and {_fmt(b)}, which is {_fmt(res['or_value'])}.",
            f"The NOT of the first is 1 minus {_fmt(a)}, which is {_fmt(res['not_a'])}."]

def alt_line(inp, res):
    a = inp.get("a")
    b = inp.get("b")
    return (f"Work it from the OR: the larger of {_fmt(a)} and {_fmt(b)} "
            f"is {_fmt(res['or_value'])}, the same OR.")

def alt_agrees(inp, res):
    return abs(max(inp.get("a"), inp.get("b")) - res["or_value"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"and {_fmt(res['and_value'])}",
            f"or {_fmt(res['or_value'])}",
            f"not of the first {_fmt(res['not_a'])}",
            f"not of the second {_fmt(res['not_b'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 101) / 100.0
        b = rng.randrange(0, 101) / 100.0
        if min(a, b) > 0.5:
            over += 1
    return f"100 seeded fuzzy pairs: {over} with an AND over 0.5 and {100 - over} at or under it."

inputs = {'a': 0.7, 'b': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

