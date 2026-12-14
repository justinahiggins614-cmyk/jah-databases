"""Demo program for the Signature Grid Calculator Database (signature-grid-calculator-signature).
Run: python3 demo-signature-grid-calculator-signature.py
The calculator computes from the numbers given.
"""
# signature-grid-calculator-signature record 1: What A Signature Grid Calculator Is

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
    o = inp.get("ones")
    k = inp.get("cell")
    if not _is_whole(n) or n < 1:
        return {"error": "The side must be a whole number of at least one."}
    if not _is_num(s) or s <= 0:
        return {"error": "The step must be a number above zero."}
    if not _is_whole(o) or o < 0:
        return {"error": "The ones must be a whole number that is not negative."}
    if not _is_whole(k) or k < 0:
        return {"error": "The cell must be a whole number that is not negative."}
    cells = int(n) * int(n)
    if o > cells:
        return {"error": "The ones cannot pass the cells of the grid."}
    if k >= cells:
        return {"error": "The cell must lie inside the grid."}
    row = int(k) // int(n)
    col = int(k) % int(n)
    return {"side": int(n), "step": s, "ones": int(o), "cell": int(k),
            "cells": cells, "zeros": cells - int(o), "row": row, "column": col,
            "x": _r5(col * s), "y": _r5(row * s),
            "angle_acute": 44.26, "angle_obtuse": 135.74}

def _inputs_phrase(inp):
    return (f"a side of {_fmt(inp.get('side'))}, a step of {_fmt(inp.get('step'))}, "
            f"{_fmt(inp.get('ones'))} ones, and cell {_fmt(inp.get('cell'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Cell {_fmt(inp.get('cell'))} is row {_fmt(res['row'])} and column "
            f"{_fmt(res['column'])}, so its coordinates are {_fmt(res['x'])} and {_fmt(res['y'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = inp.get("side")
    s = inp.get("step")
    k = inp.get("cell")
    return [f"The cells are {_fmt(n)} times {_fmt(n)}, which is {_fmt(res['cells'])}.",
            f"The zeros are {_fmt(res['cells'])} minus {_fmt(inp.get('ones'))}, which is {_fmt(res['zeros'])}.",
            f"The row is {_fmt(k)} over {_fmt(n)}, which is {_fmt(res['row'])}, and the column is what is left, {_fmt(res['column'])}.",
            f"The coordinates are {_fmt(res['column'])} times {_fmt(s)} and {_fmt(res['row'])} times {_fmt(s)}, which are {_fmt(res['x'])} and {_fmt(res['y'])}."]

def alt_line(inp, res):
    return (f"Check the cell: {_fmt(res['row'])} times {_fmt(inp.get('side'))} plus "
            f"{_fmt(res['column'])} is {_fmt(res['row'] * int(inp.get('side')) + res['column'])}, the cell.")

def alt_agrees(inp, res):
    return res["row"] * int(inp.get("side")) + res["column"] == int(inp.get("cell"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"cells {_fmt(res['cells'])}",
            f"zeros {_fmt(res['zeros'])}",
            f"row {_fmt(res['row'])}",
            f"column {_fmt(res['column'])}",
            f"x {_fmt(res['x'])}",
            f"y {_fmt(res['y'])}",
            f"acute angle {_fmt(res['angle_acute'])}",
            f"obtuse angle {_fmt(res['angle_obtuse'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 13)
        k = rng.randrange(0, n * n)
        row = k // n
        col = k % n
        if row + col > 10:
            over += 1
    return f"100 seeded grid cells: {over} with a row and column over ten together and {100 - over} at or under it."

inputs = {'side': 12, 'step': 1, 'ones': 13, 'cell': 13}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

