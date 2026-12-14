"""Demo program for the Two-Body Orbital Mechanics Calculator Database (two-body-orbital-mechanics-calculator-signature).
Run: python3 demo-two-body-orbital-mechanics-calculator-signature.py
The calculator computes from the numbers given.
"""
# two-body-orbital-mechanics-calculator-signature record 1: What A Two-Body Orbital Mechanics Calculator Is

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
    semi_major_axis_km = inp.get("semi_major_axis_km")
    eccentricity = inp.get("eccentricity")
    if not _is_whole(semi_major_axis_km) or semi_major_axis_km < 7000 or semi_major_axis_km > 500000:
        return {"error": "The semi-major axis must be a whole number from seven thousand to five hundred thousand."}
    if not _is_num(eccentricity) or eccentricity < 0 or eccentricity > 0.9:
        return {"error": "The eccentricity must be a number from zero to nine tenths."}
    periapsis_km = _r5(semi_major_axis_km * (1 - eccentricity))
    apoapsis_km = _r5(semi_major_axis_km * (1 + eccentricity))
    period_hours = _r5(2 * math.pi * math.sqrt(semi_major_axis_km ** 3 / 398600.4418) / 3600)
    mean_motion = _r5(2 * math.pi / (period_hours * 3600))
    return {"semi_major_axis_km": int(semi_major_axis_km), "eccentricity": eccentricity, "periapsis_km": periapsis_km, "apoapsis_km": apoapsis_km, "period_hours": period_hours, "mean_motion": mean_motion}
def _inputs_phrase(inp):
    return f"a two-body orbital mechanics calculator with semi-major axis {_fmt(inp.get('semi_major_axis_km'))} kilometres and eccentricity {_fmt(inp.get('eccentricity'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From semi-major axis {_fmt(inp.get('semi_major_axis_km'))} kilometres and eccentricity {_fmt(inp.get('eccentricity'))}, the period is {_fmt(res['period_hours'])} hours." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Periapsis is the semi-major axis times one minus the eccentricity, which is {_fmt(res['periapsis_km'])} kilometres." , f"Apoapsis is the semi-major axis times one plus the eccentricity, which is {_fmt(res['apoapsis_km'])} kilometres." , f"Period is two pi times the root of the semi-major axis cubed over the gravitational parameter, over thirty-six hundred, which is {_fmt(res['period_hours'])} hours." ]
def alt_line(inp, res):
    return f"Check the period the other way: two pi times the root of the semi-major axis cubed over the gravitational parameter, over thirty-six hundred, which is {_fmt(2 * math.pi * math.sqrt(res['semi_major_axis_km'] ** 3 / 398600.4418) / 3600)}." 
def alt_agrees(inp, res):
    return abs(res["period_hours"] - (2 * math.pi * math.sqrt(res['semi_major_axis_km'] ** 3 / 398600.4418) / 3600)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"periapsis {_fmt(res['periapsis_km'])}", f"apoapsis {_fmt(res['apoapsis_km'])}", f"period {_fmt(res['period_hours'])}", f"mean motion {_fmt(res['mean_motion'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(7000, 500001)
        if s > 42164:
            over += 1
    return f'100 seeded two-body orbital mechanics calculators: {over} above 42164 and {100 - over} at or under it.'

inputs = {'semi_major_axis_km': 42164, 'eccentricity': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

