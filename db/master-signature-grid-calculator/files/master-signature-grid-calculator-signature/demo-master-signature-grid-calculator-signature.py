"""Demo program for the Master Signature Grid Calculator Database (master-signature-grid-calculator-signature).
Run: python3 demo-master-signature-grid-calculator-signature.py
The calculator computes from the numbers given.
"""
# master-signature-grid-calculator-signature record 1: What A Master Signature Grid Calculator Is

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
    L = inp.get("layers")
    o = inp.get("ones")
    if not _is_whole(n) or n < 0:
        return {"error": "The side must be a whole number that is not negative."}
    if not _is_num(s) or s <= 0:
        return {"error": "The step must be a number above zero."}
    if not _is_whole(L) or L < 0:
        return {"error": "The layers must be a whole number that is not negative."}
    if not _is_whole(o) or o < 0:
        return {"error": "The ones must be a whole number that is not negative."}
    cells = int(n) * int(n)
    if o > cells:
        return {"error": "The ones cannot pass the cells of the grid."}
    zeros = cells - int(o)
    points = (int(n) + 1) * (int(n) + 1)
    diag = _r5(int(n) * s * math.sqrt(2.0))
    return {"side": int(n), "step": s, "layers": int(L), "ones": int(o),
            "cells": cells, "zeros": zeros, "total_cells": int(L) * cells,
            "points": points, "diagonal": diag,
            "angle_acute": 44.26, "angle_obtuse": 135.74}

def _inputs_phrase(inp):
    return (f"a side of {_fmt(inp.get('side'))}, a step of {_fmt(inp.get('step'))}, "
            f"{_fmt(inp.get('layers'))} layers, and {_fmt(inp.get('ones'))} ones")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total cells are {_fmt(inp.get('layers'))} layers times "
            f"{_fmt(res['cells'])} cells, which is {_fmt(res['total_cells'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = inp.get("side")
    s = inp.get("step")
    return [f"The cells are {_fmt(n)} times {_fmt(n)}, which is {_fmt(res['cells'])}.",
            f"The zeros are {_fmt(res['cells'])} minus {_fmt(inp.get('ones'))}, which is {_fmt(res['zeros'])}.",
            f"The total cells are {_fmt(inp.get('layers'))} layers times {_fmt(res['cells'])}, which is {_fmt(res['total_cells'])}.",
            f"The diagonal is {_fmt(n)} times {_fmt(s)} times the square root of two, which is {_fmt(res['diagonal'])}."]

def alt_line(inp, res):
    return (f"Multiply the layers by the cells: {_fmt(inp.get('layers'))} times "
            f"{_fmt(res['cells'])} is {_fmt(res['total_cells'])}.")

def alt_agrees(inp, res):
    return res["total_cells"] == int(inp.get("layers")) * res["cells"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"cells {_fmt(res['cells'])}",
            f"zeros {_fmt(res['zeros'])}",
            f"total cells {_fmt(res['total_cells'])}",
            f"points {_fmt(res['points'])}",
            f"diagonal {_fmt(res['diagonal'])}",
            f"acute angle {_fmt(res['angle_acute'])}",
            f"obtuse angle {_fmt(res['angle_obtuse'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 21)
        L = rng.randrange(1, 5)
        if L * n * n > 1000:
            over += 1
    return f"100 seeded master grids: {over} with over a thousand total cells and {100 - over} at or under it."

inputs = {'side': 12, 'step': 1, 'layers': 1, 'ones': 13}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

