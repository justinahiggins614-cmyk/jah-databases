"""Demo program for the Planetary Interior Modeling Calculator Database (planetary-interior-modeling-calculator-signature).
Run: python3 demo-planetary-interior-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# planetary-interior-modeling-calculator-signature record 1: What A Planetary Interior Modeling Calculator Is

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
    units = inp.get("mass_units")
    r_km = inp.get("radius_km")
    if not _is_num(units) or units <= 0 or units > 1000:
        return {"error": "The mass must be a number greater than zero and no more than one thousand."}
    if not _is_num(r_km) or r_km < 100 or r_km > 100000:
        return {"error": "The radius must be a number from one hundred to one hundred thousand."}
    mass_kg = units * 1000000000000000000000000
    r_m = r_km * 1000
    volume_m3 = 4 / 3 * math.pi * r_m * r_m * r_m
    density = _r5(mass_kg / volume_m3)
    gravity = _r5(6.674e-11 * mass_kg / (r_m * r_m))
    volume_km3 = _r5(4 / 3 * math.pi * r_km * r_km * r_km)
    return {"mass_units": units, "radius_km": r_km,
            "density_kg_m3": density, "gravity_m_s2": gravity,
            "volume_km3": volume_km3}
def _inputs_phrase(inp):
    return f"a body of {_fmt(inp.get('mass_units'))} mass units with a radius of {_fmt(inp.get('radius_km'))} kilometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The density is the mass over the volume, which is {_fmt(res['density_kg_m3'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The volume is four thirds pi times {_fmt(inp.get('radius_km'))} cubed, which is {_fmt(res['volume_km3'])} cubic kilometres." , f"The density is the mass over the volume, which is {_fmt(res['density_kg_m3'])}." , f"The gravity is the gravitational constant times the mass over the radius squared, which is {_fmt(res['gravity_m_s2'])}." ]
def alt_line(inp, res):
    return f"Check the density the other way: the density times the volume over a thousand trillion is {_fmt(_r5(res['density_kg_m3'] * res['volume_km3'] / 1000000000000000))}, which is the mass units." 
def alt_agrees(inp, res):
    return abs(res["density_kg_m3"] * res["volume_km3"] / 1000000000000000 - res["mass_units"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"density {_fmt(res['density_kg_m3'])}", f"gravity {_fmt(res['gravity_m_s2'])}", f"volume {_fmt(res['volume_km3'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        u = rng.randrange(1, 10001) / 10
        if u > 5:
            over += 1
    return f'100 seeded bodies: {over} over five mass units and {100 - over} at or under it.'

inputs = {'mass_units': 5.97, 'radius_km': 6371}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

