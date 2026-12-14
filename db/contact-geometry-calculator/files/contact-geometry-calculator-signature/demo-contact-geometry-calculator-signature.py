"""Demo program for the Contact Geometry Calculator Database (contact-geometry-calculator-signature).
Run: python3 demo-contact-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# contact-geometry-calculator-signature record 1: What A Contact Geometry Calculator Is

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
    dimension = inp.get('dimension')
    if not _is_whole(dimension) or dimension < 1 or dimension > 40:
        return {"error": 'The dimension must be a whole number from one to forty.'}
    radius = inp.get('radius')
    if not _is_num(radius) or radius < 0.1 or radius > 50:
        return {"error": 'The radius must be a number from one tenth to fifty.'}
    angle_deg = inp.get('angle_deg')
    if not _is_num(angle_deg) or angle_deg < 0 or angle_deg > 360:
        return {"error": 'The angle (degrees) must be a number from zero to three hundred sixty.'}
    reeb = _r5(radius * angle_deg * math.pi / 180)
    area = _r5(2 * math.pi * radius * radius)
    pairs = (dimension - 1) // 2
    vol = _r5(radius * radius * radius * dimension)
    return {"dimension": int(dimension), "radius": radius,
            "angle_deg": angle_deg, "reeb_length": reeb,
            "contact_area": area, "dimension_pairs": pairs,
            "contact_volume": vol}
def _inputs_phrase(inp):
    return f"a contact geometry of dimension {_fmt(inp.get('dimension'))}, radius {_fmt(inp.get('radius'))}, and angle {_fmt(inp.get('angle_deg'))} degrees" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The reeb length is the radius times the angle in radians, which is {_fmt(res['reeb_length'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The reeb length is {_fmt(inp.get('radius'))} times {_fmt(inp.get('angle_deg'))} degrees in radians, which is {_fmt(res['reeb_length'])}." , f"The contact area is two times pi times the radius squared, which is {_fmt(res['contact_area'])}." , f"The contact volume is the radius cubed times the dimension, which is {_fmt(res['contact_volume'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the contact area over two times pi times the radius is {_fmt(_r5(res['contact_area'] / (2 * math.pi * res['radius'])))}, which is the radius." 
def alt_agrees(inp, res):
    return abs(res["contact_area"] / (2 * math.pi * res["radius"]) - res["radius"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"reeb length {_fmt(res['reeb_length'])}", f"contact area {_fmt(res['contact_area'])}", f"dimension pairs {_fmt(res['dimension_pairs'])}", f"contact volume {_fmt(res['contact_volume'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        dimension = rng.randrange(1, 41)
        radius = rng.randrange(10, 5001) / 100
        angle_deg = rng.randrange(0, 36001) / 100
        r = calc_compute(dict(dimension=dimension, radius=radius, angle_deg=angle_deg))
        if r.get('reeb_length', 0) > 2.0944:
            over += 1
    return f'100 seeded contact Geometry Calculators: {over} with a reeb length over {_fmt(2.0944)} and {100 - over} at or under it.'

inputs = {'dimension': 3, 'radius': 4, 'angle_deg': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

