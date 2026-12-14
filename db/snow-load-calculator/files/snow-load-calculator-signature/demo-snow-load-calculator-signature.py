"""Demo program for the Snow Load Calculator Database (snow-load-calculator-signature).
Run: python3 demo-snow-load-calculator-signature.py
The calculator computes from the numbers given.
"""
# snow-load-calculator-signature record 1: What A Snow Load Calculator Is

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
    pg = inp.get("ground_snow_psf")
    slope = inp.get("roof_slope_deg")
    area = inp.get("roof_area_sqft")
    ce = inp.get("exposure_factor")
    if not _is_num(pg) or pg <= 0 or pg > 200:
        return {"error": "The ground snow must be a number greater than zero and no more than two hundred."}
    if not _is_num(slope) or slope < 0 or slope > 60:
        return {"error": "The roof slope must be a number from zero to sixty."}
    if not _is_num(area) or area <= 0 or area > 100000:
        return {"error": "The roof area must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(ce) or ce < 0.5 or ce > 2:
        return {"error": "The exposure factor must be a number from one half to two."}
    pf = _r5(0.7 * ce * pg)
    cs = _r5(1 - slope / 70)
    ps = _r5(pf * cs)
    total = _r5(ps * area)
    kips = _r5(total / 1000)
    return {"ground_snow_psf": pg, "roof_slope_deg": slope, "roof_area_sqft": area,
            "exposure_factor": ce, "flat_roof_load_psf": pf, "slope_factor": cs,
            "sloped_load_psf": ps, "total_load_lbs": total, "total_load_kips": kips}
def _inputs_phrase(inp):
    return f"ground snow of {_fmt(inp.get('ground_snow_psf'))} pounds per square foot, a roof slope of {_fmt(inp.get('roof_slope_deg'))} degrees, a roof area of {_fmt(inp.get('roof_area_sqft'))} square feet, and an exposure factor of {_fmt(inp.get('exposure_factor'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The flat roof load is seven tenths times {_fmt(inp.get('exposure_factor'))} times {_fmt(inp.get('ground_snow_psf'))}, which is {_fmt(res['flat_roof_load_psf'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The flat roof load is seven tenths times {_fmt(inp.get('exposure_factor'))} times {_fmt(inp.get('ground_snow_psf'))}, which is {_fmt(res['flat_roof_load_psf'])}." , f"The slope factor is one minus {_fmt(inp.get('roof_slope_deg'))} over seventy, which is {_fmt(res['slope_factor'])}." , f"The sloped load is {_fmt(res['flat_roof_load_psf'])} times {_fmt(res['slope_factor'])}, which is {_fmt(res['sloped_load_psf'])}." ]
def alt_line(inp, res):
    return f"Check the sloped load the other way: the flat roof load times the slope factor is {_fmt(_r5(res['flat_roof_load_psf'] * res['slope_factor']))}, which is the sloped load." 
def alt_agrees(inp, res):
    return abs(res["sloped_load_psf"] - res["flat_roof_load_psf"] * res["slope_factor"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"flat roof load {_fmt(res['flat_roof_load_psf'])}", f"slope factor {_fmt(res['slope_factor'])}", f"sloped load {_fmt(res['sloped_load_psf'])}", f"total load {_fmt(res['total_load_lbs'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        pg = rng.randrange(100, 20001) / 100
        if 0.7 * pg > 20:
            over += 1
    return f'100 seeded roofs: {over} with a flat roof load over twenty and {100 - over} at or under it.'

inputs = {'ground_snow_psf': 30, 'roof_slope_deg': 30, 'roof_area_sqft': 2000, 'exposure_factor': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

