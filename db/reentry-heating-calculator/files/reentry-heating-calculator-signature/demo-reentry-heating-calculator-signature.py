"""Demo program for the Reentry Heating Calculator Database (reentry-heating-calculator-signature).
Run: python3 demo-reentry-heating-calculator-signature.py
The calculator computes from the numbers given.
"""
# reentry-heating-calculator-signature record 1: What A Reentry Heating Calculator Is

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
    velocity_ms = inp.get("velocity_ms")
    nose_radius_m = inp.get("nose_radius_m")
    time_s = inp.get("time_s")
    if not _is_num(velocity_ms) or velocity_ms < 1000 or velocity_ms > 20000:
        return {"error": "The velocity must be a number from one thousand to twenty thousand."}
    if not _is_num(nose_radius_m) or nose_radius_m < 0.01 or nose_radius_m > 10:
        return {"error": "The nose radius must be a number from one hundredth to ten."}
    if not _is_num(time_s) or time_s < 1 or time_s > 10000:
        return {"error": "The time must be a number from one to ten thousand."}
    heat_flux_wcm2 = _r5(1.7415e-8 * math.sqrt(0.00002 / nose_radius_m) * velocity_ms ** 3)
    total_heat_mj = _r5(heat_flux_wcm2 * 10000 * time_s / 1000000)
    heat_load_kjcm2 = _r5(total_heat_mj * 1000 / 10000)
    peak_temp_k = _r5((heat_flux_wcm2 * 10000 / 5.67e-8) ** 0.25)
    return {"velocity_ms": velocity_ms, "nose_radius_m": nose_radius_m, "time_s": time_s, "heat_flux_wcm2": heat_flux_wcm2, "total_heat_mj": total_heat_mj, "heat_load_kjcm2": heat_load_kjcm2, "peak_temp_k": peak_temp_k}
def _inputs_phrase(inp):
    return f"a reentry heating calculator with velocity {_fmt(inp.get('velocity_ms'))} metres per second, nose radius {_fmt(inp.get('nose_radius_m'))} metres and time {_fmt(inp.get('time_s'))} seconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From velocity {_fmt(inp.get('velocity_ms'))} metres per second, nose radius {_fmt(inp.get('nose_radius_m'))} metres and time {_fmt(inp.get('time_s'))} seconds, the heat flux is {_fmt(res['heat_flux_wcm2'])} watts per square centimetre." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Heat flux is the Sutton-Graves constant times the root of the density over the nose radius times the velocity cubed, which is {_fmt(res['heat_flux_wcm2'])} watts per square centimetre." , f"Total heat is the heat flux times the time, in megajoules, which is {_fmt(res['total_heat_mj'])} megajoules." , f"Heat load is the total heat over the area, in kilojoules per square centimetre, which is {_fmt(res['heat_load_kjcm2'])} kilojoules per square centimetre." ]
def alt_line(inp, res):
    return f"Check the heat flux the other way: the Sutton-Graves constant times the root of the density over the nose radius times the velocity cubed, which is {_fmt(1.7415e-8 * math.sqrt(0.00002 / res['nose_radius_m']) * res['velocity_ms'] ** 3)}." 
def alt_agrees(inp, res):
    return abs(res["heat_flux_wcm2"] - (1.7415e-8 * math.sqrt(0.00002 / res['nose_radius_m']) * res['velocity_ms'] ** 3)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"heat flux {_fmt(res['heat_flux_wcm2'])}", f"total heat {_fmt(res['total_heat_mj'])}", f"heat load {_fmt(res['heat_load_kjcm2'])}", f"peak temperature {_fmt(res['peak_temp_k'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1000, 20001) / 1
        if s > 7800:
            over += 1
    return f'100 seeded reentry heating calculators: {over} above 7800 and {100 - over} at or under it.'

inputs = {'velocity_ms': 7800, 'nose_radius_m': 0.5, 'time_s': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

