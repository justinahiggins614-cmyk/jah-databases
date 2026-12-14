"""Demo program for the Digital Elevation Model Calculator Database (digital-elevation-model-calculator-signature).
Run: python3 demo-digital-elevation-model-calculator-signature.py
The calculator computes from the numbers given.
"""
# digital-elevation-model-calculator-signature record 1: What A Digital Elevation Model Calculator Is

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
    cols = inp.get("grid_columns")
    rows = inp.get("grid_rows")
    size = inp.get("cell_size_m")
    if not _is_whole(cols) or cols < 1 or cols > 100000:
        return {"error": "The grid columns must be a whole number from one to one hundred thousand."}
    if not _is_whole(rows) or rows < 1 or rows > 100000:
        return {"error": "The grid rows must be a whole number from one to one hundred thousand."}
    if not _is_num(size) or size <= 0 or size > 10000:
        return {"error": "The cell size must be a number greater than zero and no more than ten thousand."}
    cells = _r5(cols * rows)
    width = _r5(cols * size)
    height = _r5(rows * size)
    area = _r5(cols * rows * size * size / 1000000)
    return {"grid_columns": int(cols), "grid_rows": int(rows),
            "cell_size_m": size, "cells": cells,
            "width_m": width, "height_m": height, "area_km2": area}
def _inputs_phrase(inp):
    return f"a digital elevation model of {_fmt(inp.get('grid_columns'))} columns by {_fmt(inp.get('grid_rows'))} rows at {_fmt(inp.get('cell_size_m'))} metres per cell" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cells are {_fmt(inp.get('grid_columns'))} times {_fmt(inp.get('grid_rows'))}, which is {_fmt(res['cells'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cells are {_fmt(inp.get('grid_columns'))} times {_fmt(inp.get('grid_rows'))}, which is {_fmt(res['cells'])}." , f"The width is {_fmt(inp.get('grid_columns'))} times {_fmt(inp.get('cell_size_m'))}, which is {_fmt(res['width_m'])}." , f"The height is {_fmt(inp.get('grid_rows'))} times {_fmt(inp.get('cell_size_m'))}, which is {_fmt(res['height_m'])}." ]
def alt_line(inp, res):
    return f"Check the area the other way: the width times the height over one million is {_fmt(_r5(res['width_m'] * res['height_m'] / 1000000))}, which is the area." 
def alt_agrees(inp, res):
    return abs(_r5(res["width_m"] * res["height_m"] / 1000000) - res["area_km2"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cells {_fmt(res['cells'])}", f"width {_fmt(res['width_m'])}", f"height {_fmt(res['height_m'])}", f"area {_fmt(res['area_km2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 100001)
        r = rng.randrange(1, 100001)
        if c * r > 1000000000:
            over += 1
    return f'100 seeded models: {over} with more than one billion cells and {100 - over} at or under it.'

inputs = {'grid_columns': 100, 'grid_rows': 80, 'cell_size_m': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

