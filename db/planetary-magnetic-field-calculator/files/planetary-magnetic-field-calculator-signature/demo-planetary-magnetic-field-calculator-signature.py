"""Demo program for the Planetary Magnetic Field Calculator Database (planetary-magnetic-field-calculator-signature).
Run: python3 demo-planetary-magnetic-field-calculator-signature.py
The calculator computes from the numbers given.
"""
# planetary-magnetic-field-calculator-signature record 1: What A Planetary Magnetic Field Calculator Is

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
    surf = inp.get("surface_field_nt")
    radius = inp.get("radius_km")
    alt = inp.get("altitude_km")
    if not _is_num(surf) or surf <= 0 or surf > 1000000:
        return {"error": "The surface field must be a number greater than zero and no more than one million."}
    if not _is_num(radius) or radius < 100 or radius > 100000:
        return {"error": "The radius must be a number from one hundred to one hundred thousand."}
    if not _is_num(alt) or alt < 0 or alt > 100000:
        return {"error": "The altitude must be a number from zero to one hundred thousand."}
    ratio = _r5((radius + alt) / radius)
    field = _r5(surf / (ratio * ratio * ratio))
    moment = _r5(surf * radius * radius * radius / 1000000000)
    return {"surface_field_nt": surf, "radius_km": radius, "altitude_km": alt,
            "distance_ratio": ratio, "field_nt": field,
            "dipole_moment": moment}
def _inputs_phrase(inp):
    return f"a surface field of {_fmt(inp.get('surface_field_nt'))} nanotesla on a body of radius {_fmt(inp.get('radius_km'))} kilometres, {_fmt(inp.get('altitude_km'))} kilometres up" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The distance ratio is {_fmt(inp.get('radius_km'))} plus {_fmt(inp.get('altitude_km'))} over {_fmt(inp.get('radius_km'))}, which is {_fmt(res['distance_ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The distance ratio is {_fmt(inp.get('radius_km'))} plus {_fmt(inp.get('altitude_km'))} over {_fmt(inp.get('radius_km'))}, which is {_fmt(res['distance_ratio'])}." , f"The field is {_fmt(inp.get('surface_field_nt'))} over the distance ratio cubed, which is {_fmt(res['field_nt'])}." , f"The dipole moment is {_fmt(inp.get('surface_field_nt'))} times the radius cubed over one billion, which is {_fmt(res['dipole_moment'])}." ]
def alt_line(inp, res):
    return f"Check the field the other way: the field times the distance ratio cubed is {_fmt(_r5(res['field_nt'] * res['distance_ratio'] * res['distance_ratio'] * res['distance_ratio']))}, which is the surface field." 
def alt_agrees(inp, res):
    return abs(res["field_nt"] * res["distance_ratio"] * res["distance_ratio"] * res["distance_ratio"] - res["surface_field_nt"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"distance ratio {_fmt(res['distance_ratio'])}", f"field {_fmt(res['field_nt'])}", f"dipole moment {_fmt(res['dipole_moment'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 100001)
        if a > 400:
            over += 1
    return f'100 seeded altitudes: {over} over four hundred kilometres and {100 - over} at or under it.'

inputs = {'surface_field_nt': 30000, 'radius_km': 6371, 'altitude_km': 400}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

