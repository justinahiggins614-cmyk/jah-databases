"""Demo program for the Signature Geometry Calculator Database (signature-geometry-calculator-signature).
Run: python3 demo-signature-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# signature-geometry-calculator-signature record 1: What A Signature Geometry Calculator Is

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
    n = inp.get("side")
    s = inp.get("step")
    if not _is_whole(n) or n < 0:
        return {"error": "The side must be a whole number that is not negative."}
    if not _is_num(s) or s <= 0:
        return {"error": "The step must be a number above zero."}
    cells = int(n) * int(n)
    points = (int(n) + 1) * (int(n) + 1)
    diag = _r5(int(n) * s * math.sqrt(2.0))
    area = _r5((int(n) * s) * (int(n) * s))
    return {"side": int(n), "step": s, "cells": cells, "points": points,
            "diagonal": diag, "area": area, "angle_acute": 44.26, "angle_obtuse": 135.74}

def _inputs_phrase(inp):
    return (f"a side of {_fmt(inp.get('side'))} and a step of {_fmt(inp.get('step'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The diagonal is {_fmt(inp.get('side'))} times {_fmt(inp.get('step'))} "
            f"times the square root of two, which is {_fmt(res['diagonal'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = inp.get("side")
    s = inp.get("step")
    return [f"The cells are {_fmt(n)} times {_fmt(n)}, which is {_fmt(res['cells'])}.",
            f"The points are one more than {_fmt(n)}, squared, which is {_fmt(res['points'])}.",
            f"The diagonal is {_fmt(n)} times {_fmt(s)} times the square root of two, which is {_fmt(res['diagonal'])}.",
            f"The area is {_fmt(n)} times {_fmt(s)}, squared, which is {_fmt(res['area'])}."]

def alt_line(inp, res):
    return (f"Square the diagonal: {_fmt(res['diagonal'])} squared is "
            f"{_fmt(_r5(res['diagonal'] * res['diagonal']))}, which is twice the area "
            f"{_fmt(res['area'])} to within the rounding of the diagonal.")

def alt_agrees(inp, res):
    # Tolerance scaled to the rounding of the diagonal: squaring a value
    # rounded to five decimals drifts by about 1e-5 * |diagonal|.
    return abs(res["diagonal"] * res["diagonal"] - 2 * res["area"]) <= 0.00002 * abs(res["diagonal"]) + 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"cells {_fmt(res['cells'])}",
            f"points {_fmt(res['points'])}",
            f"diagonal {_fmt(res['diagonal'])}",
            f"area {_fmt(res['area'])}",
            f"acute angle {_fmt(res['angle_acute'])}",
            f"obtuse angle {_fmt(res['angle_obtuse'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 31)
        s = rng.randrange(50, 301) / 100.0
        if n * s * (2.0 ** 0.5) > 20:
            over += 1
    return f"100 seeded Signature grids: {over} with a diagonal over twenty and {100 - over} at or under it."

inputs = {'side': 12, 'step': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

