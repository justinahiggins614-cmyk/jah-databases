"""Demo program for the Slope Stability Calculator Database (slope-stability-calculator-signature).
Run: python3 demo-slope-stability-calculator-signature.py
The calculator computes from the numbers given.
"""
# slope-stability-calculator-signature record 1: What A Slope Stability Calculator Is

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
    c = inp.get("cohesion_psf")
    g = inp.get("unit_weight_pcf")
    z = inp.get("depth_ft")
    beta = inp.get("slope_angle_deg")
    phi = inp.get("friction_angle_deg")
    if not _is_num(c) or c < 0 or c > 10000:
        return {"error": "The cohesion must be a number from zero to ten thousand."}
    if not _is_num(g) or g < 25 or g > 150:
        return {"error": "The unit weight must be a number from twenty-five to one hundred fifty."}
    if not _is_num(z) or z < 1 or z > 100:
        return {"error": "The depth must be a number from one to one hundred."}
    if not _is_num(beta) or beta < 1 or beta > 60:
        return {"error": "The slope angle must be a number from one to sixty."}
    if not _is_num(phi) or phi < 1 or phi > 45:
        return {"error": "The friction angle must be a number from one to forty-five."}
    br = math.radians(beta)
    pr = math.radians(phi)
    cb = math.cos(br)
    sb = math.sin(br)
    driving = _r5(g * z * sb * cb)
    resisting = _r5(c + g * z * cb * cb * math.tan(pr))
    fs = _r5(resisting / driving)
    margin = _r5(fs - 1)
    return {"cohesion_psf": c, "unit_weight_pcf": g, "depth_ft": z,
            "slope_angle_deg": beta, "friction_angle_deg": phi,
            "driving_stress_psf": driving, "resisting_stress_psf": resisting,
            "factor_of_safety": fs, "safety_margin": margin}
def _inputs_phrase(inp):
    return f"a cohesion of {_fmt(inp.get('cohesion_psf'))} psf, a unit weight of {_fmt(inp.get('unit_weight_pcf'))} pcf, a depth of {_fmt(inp.get('depth_ft'))} feet, a slope angle of {_fmt(inp.get('slope_angle_deg'))} degrees, and a friction angle of {_fmt(inp.get('friction_angle_deg'))} degrees" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The factor of safety is {_fmt(res['factor_of_safety'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The driving stress is {_fmt(inp.get('unit_weight_pcf'))} times {_fmt(inp.get('depth_ft'))} times the sine and cosine of the slope angle, which is {_fmt(res['driving_stress_psf'])} psf." , f"The resisting stress is the cohesion plus the unit weight times the depth times the cosine squared of the slope angle times the tangent of the friction angle, which is {_fmt(res['resisting_stress_psf'])} psf." , f"The factor of safety is the resisting stress over the driving stress, which is {_fmt(res['factor_of_safety'])}, so the safety margin is {_fmt(res['safety_margin'])}." ]
def alt_line(inp, res):
    return f"Check the factor of safety the other way: the resisting stress over the driving stress is {_fmt(_r5(res['resisting_stress_psf'] / res['driving_stress_psf']))}, which is the factor of safety." 
def alt_agrees(inp, res):
    return abs(res["factor_of_safety"] - res["resisting_stress_psf"] / res["driving_stress_psf"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"factor of safety {_fmt(res['factor_of_safety'])}", f"driving stress {_fmt(res['driving_stress_psf'])}", f"resisting stress {_fmt(res['resisting_stress_psf'])}", f"safety margin {_fmt(res['safety_margin'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(0, 10001)
        g = rng.randrange(25, 151)
        z = rng.randrange(1, 101)
        beta = rng.randrange(1, 61)
        phi = rng.randrange(1, 46)
        br = math.radians(beta)
        pr = math.radians(phi)
        driving = g * z * math.sin(br) * math.cos(br)
        resisting = c + g * z * math.cos(br) ** 2 * math.tan(pr)
        if resisting / driving > 1.5:
            over += 1
    return f'100 seeded slopes: {over} stand with a factor of safety over one and a half and {100 - over} stand below it.'

inputs = {'cohesion_psf': 100, 'unit_weight_pcf': 60, 'depth_ft': 10, 'slope_angle_deg': 30, 'friction_angle_deg': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

