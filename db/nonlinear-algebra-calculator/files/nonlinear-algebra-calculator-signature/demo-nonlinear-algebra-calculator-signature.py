"""Demo program for the Nonlinear Algebra Calculator Database (nonlinear-algebra-calculator-signature).
Run: python3 demo-nonlinear-algebra-calculator-signature.py
The calculator computes from the numbers given.
"""
# nonlinear-algebra-calculator-signature record 1: What A Nonlinear Algebra Calculator Is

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
    r = inp.get("radius")
    s = inp.get("sum")
    if not _is_num(r) or r < 0:
        return {"error": "The radius must be a number that is not negative."}
    if not _is_num(s):
        return {"error": "The sum must be a number."}
    d = 2.0 * r * r - s * s
    if d < 0:
        return {"error": "No real pair fits: twice the radius squared is smaller than the sum squared."}
    root = math.sqrt(d)
    x1 = _r5((s + root) / 2.0)
    y1 = _r5((s - root) / 2.0)
    return {"radius": r, "sum": s, "discriminant": _r5(d), "solutions": 1 if d == 0 else 2,
            "x1": x1, "y1": y1, "x2": y1, "y2": x1}

def _inputs_phrase(inp):
    return (f"a radius of {_fmt(inp.get('radius'))} and a sum of {_fmt(inp.get('sum'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The discriminant is twice {_fmt(inp.get('radius'))} squared minus "
            f"{_fmt(inp.get('sum'))} squared, which is {_fmt(res['discriminant'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    r = inp.get("radius")
    s = inp.get("sum")
    d = 2.0 * r * r - s * s
    root = _r5(math.sqrt(d)) if d >= 0 else 0.0
    return [f"The discriminant is twice {_fmt(r)} squared minus {_fmt(s)} squared, which is {_fmt(res['discriminant'])}.",
            f"The square root of the discriminant is {_fmt(root)}.",
            f"The first pair is the sum plus the root, over two, and the sum minus the root, over two: {_fmt(res['x1'])}, {_fmt(res['y1'])}."]

def alt_line(inp, res):
    r = inp.get("radius")
    x1 = res["x1"]
    y1 = res["y1"]
    return (f"Check the first pair: {_fmt(x1)} squared plus {_fmt(y1)} squared is "
            f"{_fmt(_r5(x1 * x1 + y1 * y1))}, the radius squared, and {_fmt(x1)} plus "
            f"{_fmt(y1)} is {_fmt(_r5(x1 + y1))}, the sum.")

def alt_agrees(inp, res):
    r = inp.get("radius")
    s = inp.get("sum")
    # Tolerance scaled to the rounding of the pair: each of x1, y1 is rounded
    # to five decimals, so the squares can drift by about 1e-5 * (|x1|+|y1|).
    return (abs(res["x1"] * res["x1"] + res["y1"] * res["y1"] - r * r)
            <= 0.00002 * (abs(res["x1"]) + abs(res["y1"]) + 1)
            and abs(res["x1"] + res["y1"] - s) <= 0.00002)

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"discriminant {_fmt(res['discriminant'])}",
            f"solutions {_fmt(res['solutions'])}",
            f"first pair {_fmt(res['x1'])}, {_fmt(res['y1'])}",
            f"second pair {_fmt(res['x2'])}, {_fmt(res['y2'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(1, 11)
        s = rng.randrange(-10, 11)
        if 2 * r * r - s * s > 0:
            over += 1
    return f"100 seeded nonlinear pairs: {over} with two solutions and {100 - over} with one solution or none."

inputs = {'radius': 5, 'sum': 7}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

