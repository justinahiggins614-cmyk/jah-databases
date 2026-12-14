"""Demo program for the Arithmetic Geometry Calculator Database (arithmetic-geometry-calculator-signature).
Run: python3 demo-arithmetic-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# arithmetic-geometry-calculator-signature record 1: What An Arithmetic Geometry Calculator Is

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
    prime = inp.get('prime')
    if not _is_whole(prime) or prime < 2 or prime > 100:
        return {"error": 'The prime must be a whole number from two to one hundred.'}
    degree = inp.get('degree')
    if not _is_whole(degree) or degree < 1 or degree > 20:
        return {"error": 'The degree must be a whole number from one to twenty.'}
    points = inp.get('points')
    if not _is_whole(points) or points < 1 or points > 1000:
        return {"error": 'The points must be a whole number from one to one thousand.'}
    field = prime ** degree
    dens = _r5(points / field)
    return {"prime": int(prime), "degree": int(degree),
            "points": int(points), "point_density": dens,
            "field_size": field, "extension_degree": int(degree),
            "point_count": int(points)}
def _inputs_phrase(inp):
    return f"an arithmetic geometry of prime {_fmt(inp.get('prime'))}, degree {_fmt(inp.get('degree'))}, and {_fmt(inp.get('points'))} points" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The point density is {_fmt(inp.get('points'))} over the field size, which is {_fmt(res['point_density'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The field size is {_fmt(inp.get('prime'))} to the power of {_fmt(inp.get('degree'))}, which is {_fmt(res['field_size'])}." , f"The point density is {_fmt(inp.get('points'))} over {_fmt(res['field_size'])}, which is {_fmt(res['point_density'])}." , f"The point count is {_fmt(inp.get('points'))}, and the extension degree is {_fmt(inp.get('degree'))}." ]
def alt_line(inp, res):
    return f"Check the other way: the point density times the field size is {_fmt(_r5(res['point_density'] * res['field_size']))}, which is the points." 
def alt_agrees(inp, res):
    return abs(res["point_density"] * res["field_size"] - res["points"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"point density {_fmt(res['point_density'])}", f"field size {_fmt(res['field_size'])}", f"extension degree {_fmt(res['extension_degree'])}", f"point count {_fmt(res['point_count'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        prime = rng.randrange(2, 101)
        degree = rng.randrange(1, 21)
        points = rng.randrange(1, 1001)
        r = calc_compute(dict(prime=prime, degree=degree, points=points))
        if r.get('point_density', 0) > 4.0:
            over += 1
    return f'100 seeded arithmetic Geometry Calculators: {over} with a point density over {_fmt(4.0)} and {100 - over} at or under it.'

inputs = {'prime': 5, 'degree': 2, 'points': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

