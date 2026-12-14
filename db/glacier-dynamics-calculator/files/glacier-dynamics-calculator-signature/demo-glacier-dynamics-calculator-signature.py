"""Demo program for the Glacier Dynamics Calculator Database (glacier-dynamics-calculator-signature).
Run: python3 demo-glacier-dynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# glacier-dynamics-calculator-signature record 1: What A Glacier Dynamics Calculator Is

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
    thickness_m = inp.get("thickness_m")
    slope_deg = inp.get("slope_deg")
    width_m = inp.get("width_m")
    if not _is_num(thickness_m) or thickness_m <= 0 or thickness_m > 3000:
        return {"error": "The thickness must be a number greater than zero and no more than three thousand."}
    if not _is_num(slope_deg) or slope_deg <= 0 or slope_deg > 30:
        return {"error": "The slope must be a number greater than zero and no more than thirty."}
    if not _is_num(width_m) or width_m <= 0 or width_m > 10000:
        return {"error": "The width must be a number greater than zero and no more than ten thousand."}
    driving_stress_kpa = _r5(917 * 9.81 * thickness_m * math.sin(math.radians(slope_deg)) / 1000)
    strain_rate_per_year = _r5(2.4e-24 * (driving_stress_kpa * 1000) ** 3 * 31536000)
    surface_velocity_myr = _r5(strain_rate_per_year * thickness_m)
    ice_flux_m3yr = _r5(surface_velocity_myr * thickness_m * width_m)
    return {"thickness_m": thickness_m, "slope_deg": slope_deg, "width_m": width_m, "driving_stress_kpa": driving_stress_kpa, "strain_rate_per_year": strain_rate_per_year, "surface_velocity_myr": surface_velocity_myr, "ice_flux_m3yr": ice_flux_m3yr}
def _inputs_phrase(inp):
    return f"a glacier dynamics with {_fmt(inp.get('thickness_m'))} metres, {_fmt(inp.get('slope_deg'))} degrees and {_fmt(inp.get('width_m'))} metres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The driving stress is the ice density times gravity times the thickness times the sine of the slope, over a thousand, which is {_fmt(res['driving_stress_kpa'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The driving stress is the ice density times gravity times the thickness times the sine of the slope, over a thousand, which is {_fmt(res['driving_stress_kpa'])}" , f"The strain rate is the flow constant times the cube of the driving stress in pascals times the seconds in a year, which is {_fmt(res['strain_rate_per_year'])}" , f"The surface velocity is the strain rate times the thickness, which is {_fmt(res['surface_velocity_myr'])}" ]
def alt_line(inp, res):
    return f"Check the velocity the other way: the strain rate times the thickness is {_fmt(_r5(res['strain_rate_per_year'] * res['thickness_m']))}, which is the surface velocity." 
def alt_agrees(inp, res):
    return abs(res["surface_velocity_myr"] - res["strain_rate_per_year"] * res["thickness_m"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"driving stress {_fmt(res['driving_stress_kpa'])}", f"strain rate {_fmt(res['strain_rate_per_year'])}", f"surface velocity {_fmt(res['surface_velocity_myr'])}", f"ice flux {_fmt(res['ice_flux_m3yr'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['thickness_m'] = rng.randrange(int(10 * 100), int(3000 * 100) + 1) / 100.0
        d['slope_deg'] = rng.randrange(int(0.1 * 100), int(30 * 100) + 1) / 100.0
        d['width_m'] = rng.randrange(int(10 * 100), int(10000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['driving_stress_kpa'] > 78.4033:
            over += 1
    return f'100 seeded glacier dynamics: {over} with driving stress over {_fmt(78.4033)} and {100 - over} at or under it.'

inputs = {'thickness_m': 100, 'slope_deg': 5, 'width_m': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

