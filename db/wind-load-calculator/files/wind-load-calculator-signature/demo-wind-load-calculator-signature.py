"""Demo program for the Wind Load Calculator Database (wind-load-calculator-signature).
Run: python3 demo-wind-load-calculator-signature.py
The calculator computes from the numbers given.
"""
# wind-load-calculator-signature record 1: What A Wind Load Calculator Is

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
    v = inp.get("wind_speed_mph")
    area = inp.get("area_sqft")
    kz = inp.get("exposure_factor")
    h = inp.get("height_ft")
    if not _is_num(v) or v <= 0 or v > 250:
        return {"error": "The wind speed must be a number greater than zero and no more than two hundred and fifty."}
    if not _is_num(area) or area <= 0 or area > 100000:
        return {"error": "The area must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(kz) or kz <= 0 or kz > 2:
        return {"error": "The exposure factor must be a number greater than zero and no more than two."}
    if not _is_num(h) or h <= 0 or h > 1000:
        return {"error": "The height must be a number greater than zero and no more than one thousand."}
    q = _r5(0.00256 * kz * v * v)
    force = _r5(q * area * 0.8)
    kips = _r5(force / 1000)
    moment = _r5(force * h / 2)
    return {"wind_speed_mph": v, "area_sqft": area, "exposure_factor": kz,
            "height_ft": h, "velocity_pressure_psf": q, "wind_force_lbs": force,
            "wind_force_kips": kips, "overturning_moment_ftlbs": moment}
def _inputs_phrase(inp):
    return f"a wind of {_fmt(inp.get('wind_speed_mph'))} miles per hour on {_fmt(inp.get('area_sqft'))} square feet, an exposure factor of {_fmt(inp.get('exposure_factor'))}, and a height of {_fmt(inp.get('height_ft'))} feet" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The velocity pressure is twenty-five hundred and sixty millionths times {_fmt(inp.get('exposure_factor'))} times {_fmt(inp.get('wind_speed_mph'))} squared, which is {_fmt(res['velocity_pressure_psf'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The velocity pressure is twenty-five hundred and sixty millionths times {_fmt(inp.get('exposure_factor'))} times {_fmt(inp.get('wind_speed_mph'))} squared, which is {_fmt(res['velocity_pressure_psf'])}." , f"The wind force is {_fmt(res['velocity_pressure_psf'])} times {_fmt(inp.get('area_sqft'))} times eight tenths, which is {_fmt(res['wind_force_lbs'])}." , f"The overturning moment is {_fmt(res['wind_force_lbs'])} times {_fmt(inp.get('height_ft'))} over two, which is {_fmt(res['overturning_moment_ftlbs'])}." ]
def alt_line(inp, res):
    return f"Check the wind force the other way: the velocity pressure times the area times eight tenths is {_fmt(_r5(res['velocity_pressure_psf'] * res['area_sqft'] * 0.8))}, which is the wind force." 
def alt_agrees(inp, res):
    return abs(res["wind_force_lbs"] - res["velocity_pressure_psf"] * res["area_sqft"] * 0.8) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"velocity pressure {_fmt(res['velocity_pressure_psf'])}", f"wind force {_fmt(res['wind_force_lbs'])}", f"wind force in kips {_fmt(res['wind_force_kips'])}", f"overturning moment {_fmt(res['overturning_moment_ftlbs'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.randrange(100, 25001) / 100
        if 0.00256 * v * v > 20:
            over += 1
    return f'100 seeded winds: {over} with a velocity pressure over twenty and {100 - over} at or under it.'

inputs = {'wind_speed_mph': 100, 'area_sqft': 500, 'exposure_factor': 1, 'height_ft': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

