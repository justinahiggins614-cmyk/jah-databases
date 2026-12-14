"""Demo program for the Plate Tectonics Calculator Database (plate-tectonics-calculator-signature).
Run: python3 demo-plate-tectonics-calculator-signature.py
The calculator computes from the numbers given.
"""
# plate-tectonics-calculator-signature record 1: What A Plate Tectonics Calculator Is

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
    rate_cm_yr = inp.get("rate_cm_yr")
    time_myr = inp.get("time_myr")
    ridge_length_km = inp.get("ridge_length_km")
    if not _is_num(rate_cm_yr) or rate_cm_yr <= 0 or rate_cm_yr > 20:
        return {"error": "The rate must be a number greater than zero and no more than twenty."}
    if not _is_num(time_myr) or time_myr <= 0 or time_myr > 500:
        return {"error": "The time must be a number greater than zero and no more than five hundred."}
    if not _is_num(ridge_length_km) or ridge_length_km <= 0 or ridge_length_km > 10000:
        return {"error": "The ridge length must be a number greater than zero and no more than ten thousand."}
    displacement_km = _r5(rate_cm_yr * 10 * time_myr)
    displacement_m = _r5(displacement_km * 1000)
    new_crust_km2 = _r5(displacement_km * ridge_length_km)
    rate_mm_yr = _r5(rate_cm_yr * 10)
    return {"rate_cm_yr": rate_cm_yr, "time_myr": time_myr, "ridge_length_km": ridge_length_km, "displacement_km": displacement_km, "displacement_m": displacement_m, "new_crust_km2": new_crust_km2, "rate_mm_yr": rate_mm_yr}
def _inputs_phrase(inp):
    return f"a plate tectonics with {_fmt(inp.get('rate_cm_yr'))} centimetres per year, {_fmt(inp.get('time_myr'))} millions of years and {_fmt(inp.get('ridge_length_km'))} kilometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The displacement is the rate times ten times the time, which is {_fmt(res['displacement_km'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The displacement is the rate times ten times the time, which is {_fmt(res['displacement_km'])}" , f"The displacement in metres is the displacement times a thousand, which is {_fmt(res['displacement_m'])}" , f"The new crust is the displacement times the ridge length, which is {_fmt(res['new_crust_km2'])}" ]
def alt_line(inp, res):
    return f"Check the displacement the other way: the new crust over the ridge length is {_fmt(_r5(res['new_crust_km2'] / res['ridge_length_km']))}, which is the displacement." 
def alt_agrees(inp, res):
    return abs(res["displacement_km"] - res["new_crust_km2"] / res["ridge_length_km"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"displacement {_fmt(res['displacement_km'])}", f"displacement in metres {_fmt(res['displacement_m'])}", f"new crust {_fmt(res['new_crust_km2'])}", f"rate in millimetres {_fmt(res['rate_mm_yr'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['rate_cm_yr'] = rng.randrange(int(0.1 * 100), int(20 * 100) + 1) / 100.0
        d['time_myr'] = rng.randrange(int(0.1 * 100), int(500 * 100) + 1) / 100.0
        d['ridge_length_km'] = rng.randrange(int(10 * 100), int(10000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['displacement_km'] > 500.0:
            over += 1
    return f'100 seeded plate tectonics: {over} with displacement over {_fmt(500.0)} and {100 - over} at or under it.'

inputs = {'rate_cm_yr': 5, 'time_myr': 10, 'ridge_length_km': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

