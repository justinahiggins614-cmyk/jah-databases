"""Demo program for the Convex Optimization Calculator Database (convex-optimization-calculator-signature).
Run: python3 demo-convex-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# convex-optimization-calculator-signature record 1: What A Convex Optimization Calculator Is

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

def calc_compute(inp):
    a = inp.get("a")
    b = inp.get("b")
    c = inp.get("c")
    if not _is_num(a):
        return {"error": "The first term must be a number."}
    if not _is_num(b):
        return {"error": "The second term must be a number."}
    if not _is_num(c):
        return {"error": "The third term must be a number."}
    if a == 0:
        return {"error": "The first term cannot be zero, since the bowl would be a line."}
    if a < 0:
        return {"error": "The first term must be larger than zero, since the bowl must open upward."}
    xs = _r5(-b / (2 * a))
    return {"a": a, "b": b, "c": c,
            "minimum_point": xs,
            "minimum_value": _r5(a * xs * xs + b * xs + c),
            "second_derivative": _r5(2 * a),
            "value_at_zero": c}

def _inputs_phrase(inp):
    return (f"A bowl of {_fmt(inp.get('a'))} times x squared plus {_fmt(inp.get('b'))} "
            f"times x plus {_fmt(inp.get('c'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The minimum point is minus {_fmt(inp.get('b'))} over two times "
            f"{_fmt(inp.get('a'))}, which is {_fmt(res['minimum_point'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The minimum point is minus {_fmt(inp.get('b'))} over two times {_fmt(inp.get('a'))}, which is {_fmt(res['minimum_point'])}.",
            f"The minimum value is the bowl at the minimum point, which is {_fmt(res['minimum_value'])}.",
            f"The second derivative is twice {_fmt(inp.get('a'))}, which is {_fmt(res['second_derivative'])}."]

def alt_line(inp, res):
    return (f"Work the bowl at the minimum point: {_fmt(inp.get('a'))} times "
            f"{_fmt(res['minimum_point'])} squared plus {_fmt(inp.get('b'))} times "
            f"{_fmt(res['minimum_point'])} plus {_fmt(inp.get('c'))} is {_fmt(res['minimum_value'])}, the minimum value.")

def alt_agrees(inp, res):
    return _r5(res["a"] * res["minimum_point"] * res["minimum_point"] + res["b"] * res["minimum_point"] + res["c"]) == res["minimum_value"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"minimum point {_fmt(res['minimum_point'])}",
            f"minimum value {_fmt(res['minimum_value'])}",
            f"second derivative {_fmt(res['second_derivative'])}",
            f"value at zero {_fmt(res['value_at_zero'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 6)
        b = rng.randrange(-5, 6)
        c = rng.randrange(0, 6)
        mn = c - b * b / (4 * a)
        if mn < 0:
            over += 1
    return f"100 seeded bowls: {over} with a minimum value below zero and {100 - over} at or above it."

inputs = {'a': 1.0, 'b': -4.0, 'c': 3.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

