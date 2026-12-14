"""Demo program for the Riemannian Geometry Calculator Database (riemannian-geometry-calculator-signature).
Run: python3 demo-riemannian-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# riemannian-geometry-calculator-signature record 1: What A Riemannian Geometry Calculator Is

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
    radius = inp.get('radius')
    if not _is_num(radius) or radius < 0.1 or radius > 100:
        return {"error": 'The radius must be a number from one tenth to one hundred.'}
    angle_deg = inp.get('angle_deg')
    if not _is_num(angle_deg) or angle_deg < 0 or angle_deg > 360:
        return {"error": 'The angle (degrees) must be a number from zero to three hundred sixty.'}
    dimension = inp.get('dimension')
    if not _is_whole(dimension) or dimension < 1 or dimension > 20:
        return {"error": 'The dimension must be a whole number from one to twenty.'}
    arc = _r5(radius * angle_deg * math.pi / 180)
    area = _r5(4 * math.pi * radius * radius)
    volume = _r5(4 / 3 * math.pi * radius * radius * radius)
    curv = _r5(1 / (radius * radius))
    return {"radius": radius, "angle_deg": angle_deg,
            "dimension": int(dimension), "geodesic_arc": arc,
            "sphere_area": area, "sphere_volume": volume,
            "sectional_curvature": curv}
def _inputs_phrase(inp):
    return f"a riemannian geometry of radius {_fmt(inp.get('radius'))}, angle {_fmt(inp.get('angle_deg'))} degrees, and dimension {_fmt(inp.get('dimension'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The geodesic arc is the radius times the angle in radians, which is {_fmt(res['geodesic_arc'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The geodesic arc is {_fmt(inp.get('radius'))} times {_fmt(inp.get('angle_deg'))} degrees in radians, which is {_fmt(res['geodesic_arc'])}." , f"The sphere area is four times pi times the radius squared, which is {_fmt(res['sphere_area'])}." , f"The sectional curvature is one over the radius squared, which is {_fmt(res['sectional_curvature'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the sphere area over four times pi times the radius is {_fmt(_r5(res['sphere_area'] / (4 * math.pi * res['radius'])))}, which is the radius." 
def alt_agrees(inp, res):
    return abs(res["sphere_area"] / (4 * math.pi * res["radius"]) - res["radius"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"geodesic arc {_fmt(res['geodesic_arc'])}", f"sphere area {_fmt(res['sphere_area'])}", f"sphere volume {_fmt(res['sphere_volume'])}", f"sectional curvature {_fmt(res['sectional_curvature'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        radius = rng.randrange(10, 10001) / 100
        angle_deg = rng.randrange(0, 36001) / 100
        dimension = rng.randrange(1, 21)
        r = calc_compute(dict(radius=radius, angle_deg=angle_deg, dimension=dimension))
        if r.get('geodesic_arc', 0) > 5.23599:
            over += 1
    return f'100 seeded riemannian Geometry Calculators: {over} with a geodesic arc over {_fmt(5.23599)} and {100 - over} at or under it.'

inputs = {'radius': 10, 'angle_deg': 30, 'dimension': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

