"""Demo program for the Geographic Density Calculator Database (geographic-density-calculator-signature).
Run: python3 demo-geographic-density-calculator-signature.py
The calculator computes from the numbers given.
"""
# geographic-density-calculator-signature record 1: What A Geographic Density Calculator Is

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
    c = inp.get("count")
    A = inp.get("area")
    cells = inp.get("cells")
    if not _is_whole(c) or c < 1 or c > 1000000:
        return {"error": "The count must be a whole number from one to one million."}
    if not _is_num(A) or A <= 0 or A > 1000000:
        return {"error": "The area must be a number greater than zero and no more than one million."}
    if not _is_whole(cells) or cells < 1 or cells > 1000000:
        return {"error": "The cells must be a whole number from one to one million."}
    dens = _r5(c / A)
    spacing = _r5(math.sqrt(A / c))
    nn = _r5(1 / (2 * math.sqrt(dens)))
    per = _r5(c / cells)
    return {"count": int(c), "area": A, "cells": int(cells),
            "density": dens, "spacing": spacing, "nearest_neighbour": nn, "per_cell": per}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('count'))} points over an area of {_fmt(inp.get('area'))} in {_fmt(inp.get('cells'))} cells" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The density is the count over the area, which is {_fmt(res['density'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The density is the count over the area, which is {_fmt(res['density'])}." , f"The spacing is the root of the area over the count, which is {_fmt(res['spacing'])}." , f"The nearest neighbour distance is one over twice the root of the density, which is {_fmt(res['nearest_neighbour'])}." ]
def alt_line(inp, res):
    return f"Check the points per cell the other way: the count over the cells is {_fmt(_r5(res['count'] / res['cells']))}, which is the points per cell." 
def alt_agrees(inp, res):
    return abs(res["per_cell"] - _r5(res["count"] / res["cells"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"density {_fmt(res['density'])}", f"spacing {_fmt(res['spacing'])}", f"nearest neighbour distance {_fmt(res['nearest_neighbour'])}", f"points per cell {_fmt(res['per_cell'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 1000001)
        if c / 25 > 10:
            over += 1
    return f'100 seeded maps: {over} hold more than ten points per unit and {100 - over} hold ten or fewer.'

inputs = {'count': 100, 'area': 25, 'cells': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

