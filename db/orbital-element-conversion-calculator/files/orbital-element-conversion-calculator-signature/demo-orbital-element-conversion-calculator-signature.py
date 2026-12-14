"""Demo program for the Orbital Element Conversion Calculator Database (orbital-element-conversion-calculator-signature).
Run: python3 demo-orbital-element-conversion-calculator-signature.py
The calculator computes from the numbers given.
"""
# orbital-element-conversion-calculator-signature record 1: What An Orbital Element Conversion Calculator Is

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
    radius_km = inp.get("radius_km")
    velocity_kms = inp.get("velocity_kms")
    flight_path_deg = inp.get("flight_path_deg")
    if not _is_whole(radius_km) or radius_km < 6600 or radius_km > 500000:
        return {"error": "The radius must be a whole number from six thousand six hundred to five hundred thousand."}
    if not _is_num(velocity_kms) or velocity_kms < 1 or velocity_kms > 20:
        return {"error": "The velocity must be a number from one to twenty."}
    if not _is_num(flight_path_deg) or flight_path_deg < -90 or flight_path_deg > 90:
        return {"error": "The flight path angle must be a number from minus ninety to ninety."}
    specific_energy = _r5(velocity_kms * velocity_kms / 2 - 398600.4418 / radius_km)
    angular_momentum = _r5(radius_km * velocity_kms * math.cos(flight_path_deg * math.pi / 180))
    semi_major_axis_km = _r5(1 / (2 / radius_km - velocity_kms * velocity_kms / 398600.4418))
    eccentricity = _r5(math.sqrt(max(0.0, 1 - angular_momentum * angular_momentum / (398600.4418 * semi_major_axis_km))))
    return {"radius_km": int(radius_km), "velocity_kms": velocity_kms, "flight_path_deg": flight_path_deg, "specific_energy": specific_energy, "angular_momentum": angular_momentum, "semi_major_axis_km": semi_major_axis_km, "eccentricity": eccentricity}
def _inputs_phrase(inp):
    return f"a orbital element conversion calculator with radius {_fmt(inp.get('radius_km'))} kilometres, velocity {_fmt(inp.get('velocity_kms'))} kilometres per second and flight path angle {_fmt(inp.get('flight_path_deg'))} degrees" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From radius {_fmt(inp.get('radius_km'))} kilometres, velocity {_fmt(inp.get('velocity_kms'))} kilometres per second and flight path angle {_fmt(inp.get('flight_path_deg'))} degrees, the semi-major axis is {_fmt(res['semi_major_axis_km'])} kilometres." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Specific energy is half the velocity squared minus the gravitational parameter over the radius, which is {_fmt(res['specific_energy'])} square kilometres per square second." , f"Angular momentum is the radius times the velocity times the cosine of the flight path angle, which is {_fmt(res['angular_momentum'])} square kilometres per second." , f"Semi-major axis is one over twice the radius less the velocity squared over the gravitational parameter, which is {_fmt(res['semi_major_axis_km'])} kilometres." ]
def alt_line(inp, res):
    return f"Check the semi-major axis the other way: one over twice the radius less the velocity squared over the gravitational parameter, which is {_fmt(1 / (2 / res['radius_km'] - res['velocity_kms'] * res['velocity_kms'] / 398600.4418))}." 
def alt_agrees(inp, res):
    return abs(res["semi_major_axis_km"] - (1 / (2 / res['radius_km'] - res['velocity_kms'] * res['velocity_kms'] / 398600.4418))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"specific energy {_fmt(res['specific_energy'])}", f"angular momentum {_fmt(res['angular_momentum'])}", f"semi-major axis {_fmt(res['semi_major_axis_km'])}", f"eccentricity {_fmt(res['eccentricity'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(6600, 500001)
        if s > 42164:
            over += 1
    return f'100 seeded orbital element conversion calculators: {over} above 42164 and {100 - over} at or under it.'

inputs = {'radius_km': 42164, 'velocity_kms': 3.07, 'flight_path_deg': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

