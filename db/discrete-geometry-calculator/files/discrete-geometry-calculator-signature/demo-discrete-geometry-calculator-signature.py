"""Demo program for the Discrete Geometry Calculator Database (discrete-geometry-calculator-signature).
Run: python3 demo-discrete-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# discrete-geometry-calculator-signature record 1: What A Discrete Geometry Calculator Is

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
    points = inp.get('points')
    if not _is_whole(points) or points < 1 or points > 1000:
        return {"error": 'The points must be a whole number from one to one thousand.'}
    dimension = inp.get('dimension')
    if not _is_whole(dimension) or dimension < 1 or dimension > 30:
        return {"error": 'The dimension must be a whole number from one to thirty.'}
    grid = inp.get('grid')
    if not _is_whole(grid) or grid < 1 or grid > 100:
        return {"error": 'The grid must be a whole number from one to one hundred.'}
    pairs = points * (points - 1) // 2
    hull = min(points, 2 * dimension)
    cells = grid * dimension
    density = _r5(points / grid)
    return {"points": int(points), "dimension": int(dimension),
            "grid": int(grid), "point_pairs": pairs,
            "hull_vertices": hull, "grid_cells": cells,
            "point_density": density}
def _inputs_phrase(inp):
    return f"a discrete geometry of {_fmt(inp.get('points'))} points, dimension {_fmt(inp.get('dimension'))}, and grid {_fmt(inp.get('grid'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The point pairs are {_fmt(inp.get('points'))} times {_fmt(inp.get('points') - 1)} over two, which is {_fmt(res['point_pairs'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The point pairs are {_fmt(inp.get('points'))} times {_fmt(inp.get('points') - 1)} over two, which is {_fmt(res['point_pairs'])}." , f"The hull vertices are the smaller of the points and twice the dimension, which is {_fmt(res['hull_vertices'])}." , f"The point density is {_fmt(inp.get('points'))} over {_fmt(inp.get('grid'))}, which is {_fmt(res['point_density'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the point density times the grid is {_fmt(_r5(res['point_density'] * res['grid']))}, which is the points." 
def alt_agrees(inp, res):
    return abs(res["point_density"] * res["grid"] - res["points"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"point pairs {_fmt(res['point_pairs'])}", f"hull vertices {_fmt(res['hull_vertices'])}", f"grid cells {_fmt(res['grid_cells'])}", f"point density {_fmt(res['point_density'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        points = rng.randrange(1, 1001)
        dimension = rng.randrange(1, 31)
        grid = rng.randrange(1, 101)
        r = calc_compute(dict(points=points, dimension=dimension, grid=grid))
        if r.get('point_pairs', 0) > 190:
            over += 1
    return f'100 seeded discrete Geometry Calculators: {over} with a point pairs over {_fmt(190)} and {100 - over} at or under it.'

inputs = {'points': 20, 'dimension': 3, 'grid': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

