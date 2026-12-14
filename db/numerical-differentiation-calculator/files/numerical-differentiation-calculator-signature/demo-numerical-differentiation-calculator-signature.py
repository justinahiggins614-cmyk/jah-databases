"""Demo program for the Numerical Differentiation Calculator Database (numerical-differentiation-calculator-signature).
Run: python3 demo-numerical-differentiation-calculator-signature.py
The calculator computes from the numbers given.
"""
# numerical-differentiation-calculator-signature record 1: What A Numerical Differentiation Calculator Is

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
    x = inp.get("point")
    h = inp.get("step")
    if not _is_num(x):
        return {"error": "The point must be a number."}
    if not _is_num(h):
        return {"error": "The step must be a number."}
    if h <= 0 or h > 10:
        return {"error": "The step must be larger than zero and no larger than ten."}
    fwd = _r5(((x + h) ** 2 - x ** 2) / h)
    bwd = _r5((x ** 2 - (x - h) ** 2) / h)
    cen = _r5(((x + h) ** 2 - (x - h) ** 2) / (2 * h))
    exact = _r5(2 * x)
    return {"point": x, "step": h, "forward": fwd, "backward": bwd,
            "central": cen, "exact": exact,
            "central_error": _r5(abs(cen - exact))}

def _inputs_phrase(inp):
    return (f"A point of {_fmt(inp.get('point'))} with a step of {_fmt(inp.get('step'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The central difference is {_fmt(inp.get('point'))} squared, stepped forward and back, "
            f"over twice the step, which is {_fmt(res['central'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The forward difference is twice the point plus the step, which is {_fmt(res['forward'])}.",
            f"The backward difference is twice the point minus the step, which is {_fmt(res['backward'])}.",
            f"The central difference is twice the point, which is {_fmt(res['central'])}."]

def alt_line(inp, res):
    return (f"Average the forward and backward differences: {_fmt(res['forward'])} plus "
            f"{_fmt(res['backward'])}, over two, is {_fmt(res['central'])}, the central difference.")

def alt_agrees(inp, res):
    return _r5((res["forward"] + res["backward"]) / 2) == res["central"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"forward difference {_fmt(res['forward'])}",
            f"backward difference {_fmt(res['backward'])}",
            f"central difference {_fmt(res['central'])}",
            f"exact derivative {_fmt(res['exact'])}",
            f"central error {_fmt(res['central_error'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        h = rng.choice([0.1, 0.25, 0.5, 1.0, 2.0])
        if 2 * h > 1:
            over += 1
    return f"100 seeded differences: {over} with a forward-backward spread above one and {100 - over} at or under it."

inputs = {'point': 3.0, 'step': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

