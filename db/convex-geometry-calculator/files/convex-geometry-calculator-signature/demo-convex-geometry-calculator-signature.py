"""Demo program for the Convex Geometry Calculator Database (convex-geometry-calculator-signature).
Run: python3 demo-convex-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# convex-geometry-calculator-signature record 1: What A Convex Geometry Calculator Is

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
    vertices = inp.get('vertices')
    if not _is_whole(vertices) or vertices < 3 or vertices > 100:
        return {"error": 'The vertices must be a whole number from three to one hundred.'}
    dimension = inp.get('dimension')
    if not _is_whole(dimension) or dimension < 2 or dimension > 40:
        return {"error": 'The dimension must be a whole number from two to forty.'}
    radius = inp.get('radius')
    if not _is_num(radius) or radius < 0.1 or radius > 100:
        return {"error": 'The radius must be a number from one tenth to one hundred.'}
    diam = _r5(2 * radius)
    vol = _r5(4 / 3 * math.pi * radius * radius * radius)
    surf = _r5(4 * math.pi * radius * radius)
    vpd = _r5(vertices / dimension)
    return {"vertices": int(vertices), "dimension": int(dimension),
            "radius": radius, "diameter": diam,
            "ball_volume": vol, "surface_area": surf,
            "vertices_per_dimension": vpd}
def _inputs_phrase(inp):
    return f"a convex geometry of {_fmt(inp.get('vertices'))} vertices, dimension {_fmt(inp.get('dimension'))}, and radius {_fmt(inp.get('radius'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The diameter is twice the radius, which is {_fmt(res['diameter'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The diameter is twice {_fmt(inp.get('radius'))}, which is {_fmt(res['diameter'])}." , f"The ball volume is four thirds times pi times the radius cubed, which is {_fmt(res['ball_volume'])}." , f"The vertices per dimension are {_fmt(inp.get('vertices'))} over {_fmt(inp.get('dimension'))}, which is {_fmt(res['vertices_per_dimension'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the diameter over two is {_fmt(_r5(res['diameter'] / 2))}, which is the radius." 
def alt_agrees(inp, res):
    return abs(res["diameter"] / 2 - res["radius"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"diameter {_fmt(res['diameter'])}", f"ball volume {_fmt(res['ball_volume'])}", f"surface area {_fmt(res['surface_area'])}", f"vertices per dimension {_fmt(res['vertices_per_dimension'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vertices = rng.randrange(3, 101)
        dimension = rng.randrange(2, 41)
        radius = rng.randrange(10, 10001) / 100
        r = calc_compute(dict(vertices=vertices, dimension=dimension, radius=radius))
        if r.get('diameter', 0) > 10.0:
            over += 1
    return f'100 seeded convex Geometry Calculators: {over} with a diameter over {_fmt(10.0)} and {100 - over} at or under it.'

inputs = {'vertices': 10, 'dimension': 4, 'radius': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

