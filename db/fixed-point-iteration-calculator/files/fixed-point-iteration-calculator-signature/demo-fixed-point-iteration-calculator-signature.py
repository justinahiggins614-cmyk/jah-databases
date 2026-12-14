"""Demo program for the Fixed-Point Iteration Calculator Database (fixed-point-iteration-calculator-signature).
Run: python3 demo-fixed-point-iteration-calculator-signature.py
The calculator computes from the numbers given.
"""
# fixed-point-iteration-calculator-signature record 1: What A Fixed-Point Iteration Calculator Is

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

def _fp(c, x0, n):
    x = x0
    for _ in range(n):
        x = (2 * x + c / (x * x)) / 3
    return x

def calc_compute(inp):
    c = inp.get("target")
    x0 = inp.get("start")
    n = inp.get("steps")
    if not _is_num(c):
        return {"error": "The target must be a number."}
    if not _is_num(x0):
        return {"error": "The start must be a number."}
    if not _is_whole(n) or n < 1 or n > 10:
        return {"error": "The steps must be a whole number from one to ten."}
    n = int(n)
    if c < 0:
        return {"error": "The target cannot be negative, since a cube root here is taken of a positive number."}
    if x0 == 0:
        return {"error": "The start cannot be zero, since the step divides by the start squared."}
    x1 = _r5((2 * x0 + c / (x0 * x0)) / 3)
    final = _r5(_fp(c, x0, n))
    contraction = _r5(abs((2 - 2 * c / (x0 ** 3)) / 3))
    return {"target": c, "start": x0, "steps": n,
            "first_step": x1, "final": final, "contraction": contraction,
            "final_error": _r5(abs(final - c ** (1 / 3)))}

def _inputs_phrase(inp):
    return (f"A target of {_fmt(inp.get('target'))} from a start of {_fmt(inp.get('start'))} "
            f"over {_fmt(inp.get('steps'))} steps")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The first step is two times {_fmt(inp.get('start'))} plus {_fmt(inp.get('target'))} "
            f"over the start squared, over three, which is {_fmt(res['first_step'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The first step is two times {_fmt(inp.get('start'))} plus {_fmt(inp.get('target'))} over the start squared, over three, which is {_fmt(res['first_step'])}.",
            f"After {_fmt(inp.get('steps'))} steps the value is {_fmt(res['final'])}.",
            f"The contraction at the start is {_fmt(res['contraction'])}."]

def alt_line(inp, res):
    return (f"Work the first step again from the start: two times {_fmt(inp.get('start'))} plus "
            f"{_fmt(inp.get('target'))} over the start squared, over three, is {_fmt(res['first_step'])}, the first step.")

def alt_agrees(inp, res):
    return _r5((2 * res["start"] + res["target"] / (res["start"] * res["start"])) / 3) == res["first_step"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"first step {_fmt(res['first_step'])}",
            f"final value {_fmt(res['final'])}",
            f"contraction {_fmt(res['contraction'])}",
            f"final error {_fmt(res['final_error'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 28)
        x0 = rng.randrange(1, 5)
        n = rng.randrange(1, 4)
        err = abs(_fp(c, x0, n) - c ** (1 / 3))
        if err > 0.1:
            over += 1
    return f"100 seeded fixed points: {over} with a final error above a tenth and {100 - over} at or under it."

inputs = {'target': 8.0, 'start': 3.0, 'steps': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

