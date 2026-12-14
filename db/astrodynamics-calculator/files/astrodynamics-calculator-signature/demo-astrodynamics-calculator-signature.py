"""Demo program for the Astrodynamics Calculator Database (astrodynamics-calculator-signature).
Run: python3 demo-astrodynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# astrodynamics-calculator-signature record 1: What An Astrodynamics Calculator Is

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
    altitude_km = inp.get("altitude_km")
    velocity_kms = inp.get("velocity_kms")
    if not _is_num(altitude_km) or altitude_km < 200 or altitude_km > 100000:
        return {"error": "The altitude must be a number from two hundred to one hundred thousand."}
    if not _is_num(velocity_kms) or velocity_kms < 1 or velocity_kms > 20:
        return {"error": "The velocity must be a number from one to twenty."}
    radius_km = _r5(6371 + altitude_km)
    specific_energy = _r5(velocity_kms * velocity_kms / 2 - 398600.4418 / radius_km)
    angular_momentum = _r5(radius_km * velocity_kms)
    period_hours = _r5(2 * math.pi * math.sqrt(radius_km ** 3 / 398600.4418) / 3600)
    escape_velocity = _r5(math.sqrt(2 * 398600.4418 / radius_km))
    return {"altitude_km": altitude_km, "velocity_kms": velocity_kms, "radius_km": radius_km, "specific_energy": specific_energy, "angular_momentum": angular_momentum, "period_hours": period_hours, "escape_velocity": escape_velocity}
def _inputs_phrase(inp):
    return f"a astrodynamics calculator with altitude {_fmt(inp.get('altitude_km'))} kilometres and velocity {_fmt(inp.get('velocity_kms'))} kilometres per second" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From altitude {_fmt(inp.get('altitude_km'))} kilometres and velocity {_fmt(inp.get('velocity_kms'))} kilometres per second, the period is {_fmt(res['period_hours'])} hours." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Radius is the radius of the Earth plus the altitude, which is {_fmt(res['radius_km'])} kilometres." , f"Specific energy is half the velocity squared minus the gravitational parameter over the radius, which is {_fmt(res['specific_energy'])} square kilometres per square second." , f"Angular momentum is the radius times the velocity, which is {_fmt(res['angular_momentum'])} square kilometres per second." ]
def alt_line(inp, res):
    return f"Check the period the other way: two pi times the root of the radius cubed over the gravitational parameter, over thirty-six hundred, which is {_fmt(2 * math.pi * math.sqrt(res['radius_km'] ** 3 / 398600.4418) / 3600)}." 
def alt_agrees(inp, res):
    return abs(res["period_hours"] - (2 * math.pi * math.sqrt(res['radius_km'] ** 3 / 398600.4418) / 3600)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"radius {_fmt(res['radius_km'])}", f"specific energy {_fmt(res['specific_energy'])}", f"angular momentum {_fmt(res['angular_momentum'])}", f"period {_fmt(res['period_hours'])}", f"escape velocity {_fmt(res['escape_velocity'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(200, 100001) / 1
        if s > 400:
            over += 1
    return f'100 seeded astrodynamics calculators: {over} above 400 and {100 - over} at or under it.'

inputs = {'altitude_km': 400, 'velocity_kms': 7.67}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

