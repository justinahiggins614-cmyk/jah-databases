"""Demo program for the Bisection Method Calculator Database (bisection-method-calculator-signature).
Run: python3 demo-bisection-method-calculator-signature.py
The calculator computes from the numbers given.
"""
# bisection-method-calculator-signature record 1: What A Bisection Method Calculator Is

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

def _bisect(c, a, b, n):
    for _ in range(n):
        mid = (a + b) / 2
        fm = mid * mid - c
        if fm == 0:
            return mid, mid, mid
        if (a * a - c) * fm < 0:
            b = mid
        else:
            a = mid
    return (a + b) / 2, a, b

def calc_compute(inp):
    c = inp.get("target")
    a = inp.get("low")
    b = inp.get("high")
    n = inp.get("steps")
    if not _is_num(c):
        return {"error": "The target must be a number."}
    if not _is_num(a):
        return {"error": "The low end must be a number."}
    if not _is_num(b):
        return {"error": "The high end must be a number."}
    if not _is_whole(n) or n < 1 or n > 20:
        return {"error": "The steps must be a whole number from one to twenty."}
    n = int(n)
    if c < 0:
        return {"error": "The target cannot be negative, since a square has no negative root."}
    if a >= b:
        return {"error": "The low end must be smaller than the high end."}
    if (a * a - c) * (b * b - c) > 0:
        return {"error": "The bracket must hold a sign change: the ends squared minus the target must have opposite signs."}
    mid, lo, hi = _bisect(c, a, b, n)
    mid = _r5(mid)
    return {"target": c, "low": a, "high": b, "steps": n,
            "midpoint": mid, "midpoint_value": _r5(mid * mid - c),
            "final_width": _r5(hi - lo), "steps_taken": n}

def _inputs_phrase(inp):
    return (f"A target of {_fmt(inp.get('target'))} bracketed from {_fmt(inp.get('low'))} "
            f"to {_fmt(inp.get('high'))} over {_fmt(inp.get('steps'))} steps")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The final width is {_fmt(inp.get('high'))} minus {_fmt(inp.get('low'))}, "
            f"over two to the power of {_fmt(inp.get('steps'))}, which is {_fmt(res['final_width'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    first = _r5((inp.get("low") + inp.get("high")) / 2)
    return [f"The first midpoint is {_fmt(inp.get('low'))} plus {_fmt(inp.get('high'))}, over two, which is {_fmt(first)}.",
            f"After {_fmt(inp.get('steps'))} halvings the midpoint is {_fmt(res['midpoint'])}.",
            f"The final width is {_fmt(res['final_width'])}."]

def alt_line(inp, res):
    return (f"Halve the bracket width step by step: {_fmt(inp.get('high'))} minus "
            f"{_fmt(inp.get('low'))}, over two to the power of {_fmt(inp.get('steps'))}, is "
            f"{_fmt(res['final_width'])}, the final width.")

def alt_agrees(inp, res):
    return _r5((res["high"] - res["low"]) / (2 ** res["steps"])) == res["final_width"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"midpoint {_fmt(res['midpoint'])}",
            f"midpoint value {_fmt(res['midpoint_value'])}",
            f"final width {_fmt(res['final_width'])}",
            f"steps {_fmt(res['steps'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(1, 4)
        c = m * m + rng.randrange(1, 2 * m + 1)
        n = rng.randrange(1, 5)
        mid, lo, hi = _bisect(c, float(m), float(m + 1), n)
        if abs(mid * mid - c) > 0.1:
            over += 1
    return f"100 seeded bisections: {over} with a midpoint value above a tenth in size and {100 - over} at or under it."

inputs = {'target': 2.0, 'low': 1.0, 'high': 2.0, 'steps': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

