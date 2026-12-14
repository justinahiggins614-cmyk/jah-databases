"""Demo program for the Orbital Perturbation Calculator Database (orbital-perturbation-calculator-signature).
Run: python3 demo-orbital-perturbation-calculator-signature.py
The calculator computes from the numbers given.
"""
# orbital-perturbation-calculator-signature record 1: What An Orbital Perturbation Calculator Is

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
    inclination_deg = inp.get("inclination_deg")
    eccentricity = inp.get("eccentricity")
    if not _is_num(altitude_km) or altitude_km < 200 or altitude_km > 50000:
        return {"error": "The altitude must be a number from two hundred to fifty thousand."}
    if not _is_num(inclination_deg) or inclination_deg < 0 or inclination_deg > 180:
        return {"error": "The inclination must be a number from zero to one hundred and eighty."}
    if not _is_num(eccentricity) or eccentricity < 0 or eccentricity > 0.9:
        return {"error": "The eccentricity must be a number from zero to nine tenths."}
    semi_major_axis_km = _r5(6378.137 + altitude_km)
    mean_motion = _r5(math.sqrt(398600.4418 / semi_major_axis_km ** 3))
    nodal_regression_deg_day = _r5(-1.5 * 0.00108263 * (6378.137 / (semi_major_axis_km * (1 - eccentricity * eccentricity))) ** 2 * mean_motion * math.cos(inclination_deg * math.pi / 180) * 86400 * 180 / math.pi)
    apsidal_precession_deg_day = _r5(0.75 * 0.00108263 * (6378.137 / (semi_major_axis_km * (1 - eccentricity * eccentricity))) ** 2 * mean_motion * (5 * math.cos(inclination_deg * math.pi / 180) ** 2 - 1) * 86400 * 180 / math.pi)
    return {"altitude_km": altitude_km, "inclination_deg": inclination_deg, "eccentricity": eccentricity, "semi_major_axis_km": semi_major_axis_km, "mean_motion": mean_motion, "nodal_regression_deg_day": nodal_regression_deg_day, "apsidal_precession_deg_day": apsidal_precession_deg_day}
def _inputs_phrase(inp):
    return f"a orbital perturbation calculator with altitude {_fmt(inp.get('altitude_km'))} kilometres, inclination {_fmt(inp.get('inclination_deg'))} degrees and eccentricity {_fmt(inp.get('eccentricity'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From altitude {_fmt(inp.get('altitude_km'))} kilometres, inclination {_fmt(inp.get('inclination_deg'))} degrees and eccentricity {_fmt(inp.get('eccentricity'))}, the nodal regression is {_fmt(res['nodal_regression_deg_day'])} degrees per day." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Semi-major axis is the equatorial radius plus the altitude, which is {_fmt(res['semi_major_axis_km'])} kilometres." , f"Mean motion is the root of the gravitational parameter over the semi-major axis cubed, which is {_fmt(res['mean_motion'])} radians per second." , f"Nodal regression is the flattening term times the mean motion times the cosine of the inclination, over a day, which is {_fmt(res['nodal_regression_deg_day'])} degrees per day." ]
def alt_line(inp, res):
    return f"Check the nodal regression the other way: the flattening term times the mean motion times the cosine of the inclination, over a day, which is {_fmt(-1.5 * 0.00108263 * (6378.137 / (res['semi_major_axis_km'] * (1 - res['eccentricity'] * res['eccentricity']))) ** 2 * res['mean_motion'] * math.cos(res['inclination_deg'] * math.pi / 180) * 86400 * 180 / math.pi)}." 
def alt_agrees(inp, res):
    return abs(res["nodal_regression_deg_day"] - (-1.5 * 0.00108263 * (6378.137 / (res['semi_major_axis_km'] * (1 - res['eccentricity'] * res['eccentricity']))) ** 2 * res['mean_motion'] * math.cos(res['inclination_deg'] * math.pi / 180) * 86400 * 180 / math.pi)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"semi-major axis {_fmt(res['semi_major_axis_km'])}", f"mean motion {_fmt(res['mean_motion'])}", f"nodal regression {_fmt(res['nodal_regression_deg_day'])}", f"apsidal precession {_fmt(res['apsidal_precession_deg_day'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(200, 50001) / 1
        if s > 400:
            over += 1
    return f'100 seeded orbital perturbation calculators: {over} above 400 and {100 - over} at or under it.'

inputs = {'altitude_km': 400, 'inclination_deg': 51.6, 'eccentricity': 0.001}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

