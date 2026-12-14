"""Demo program for the Geographic Information System Calculator Database (geographic-information-system-calculator-signature).
Run: python3 demo-geographic-information-system-calculator-signature.py
The calculator computes from the numbers given.
"""
# geographic-information-system-calculator-signature record 1: What A Geographic Information System Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    w = inp.get("width")
    h = inp.get("height")
    c = inp.get("cell_size")
    if not _is_num(w) or w <= 0 or w > 1000000:
        return {"error": "The width must be a number greater than zero and no more than one million."}
    if not _is_num(h) or h <= 0 or h > 1000000:
        return {"error": "The height must be a number greater than zero and no more than one million."}
    if not _is_num(c) or c <= 0 or c > 10000:
        return {"error": "The cell size must be a number greater than zero and no more than ten thousand."}
    cx = _r5(w / c)
    cy = _r5(h / c)
    total = _r5(cx * cy)
    area = _r5(w * h)
    return {"width": w, "height": h, "cell_size": c,
            "cells_across": cx, "cells_down": cy, "total_cells": total, "area": area}
def _inputs_phrase(inp):
    return f"a field {_fmt(inp.get('width'))} by {_fmt(inp.get('height'))} with cells of {_fmt(inp.get('cell_size'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cells across are the width over the cell size, which is {_fmt(res['cells_across'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cells across are the width over the cell size, which is {_fmt(res['cells_across'])}." , f"The cells down are the height over the cell size, which is {_fmt(res['cells_down'])}." , f"The total cells are the cells across times the cells down, which is {_fmt(res['total_cells'])}." ]
def alt_line(inp, res):
    return f"Check the total cells the other way: the cells across times the cells down is {_fmt(_r5(res['cells_across'] * res['cells_down']))}, which is the total cells." 
def alt_agrees(inp, res):
    return abs(res["total_cells"] - _r5(res["cells_across"] * res["cells_down"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cells across {_fmt(res['cells_across'])}", f"cells down {_fmt(res['cells_down'])}", f"total cells {_fmt(res['total_cells'])}", f"area {_fmt(res['area'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(1, 100001) / 100
        if w / 10 > 100:
            over += 1
    return f'100 seeded fields: {over} hold more than one hundred cells across and {100 - over} hold one hundred or fewer.'

inputs = {'width': 1000, 'height': 500, 'cell_size': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

