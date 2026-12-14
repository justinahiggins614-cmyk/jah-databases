"""Demo program for the Gaussian Beam Calculator Database (gaussian-beam-calculator-signature).
Run: python3 demo-gaussian-beam-calculator-signature.py
The calculator computes from the numbers given.
"""
# gaussian-beam-calculator-signature record 1: What A Gaussian Beam Calculator Is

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
    w0 = inp.get("waist_um")
    lam = inp.get("wavelength_nm")
    P = inp.get("power_w")
    d = inp.get("distance_m")
    if not _is_num(w0) or w0 < 1 or w0 > 1000:
        return {"error": "The waist must be a number from one to one thousand."}
    if not _is_num(lam) or lam < 100 or lam > 10000:
        return {"error": "The wavelength must be a number from one hundred to ten thousand."}
    if not _is_num(P) or P < 0 or P > 10000:
        return {"error": "The power must be a number from zero to ten thousand."}
    if not _is_num(d) or d < 0 or d > 1000:
        return {"error": "The distance must be a number from zero to one thousand."}
    zr = _r5(math.pi * (w0 * 0.000001) ** 2 / (lam * 0.000000001))
    peak = _r5(2 * P / (math.pi * (w0 * 0.000001) ** 2) / 10000)
    at = _r5(peak / (1 + (d / zr) ** 2))
    radius = _r5(w0 * math.sqrt(1 + (d / zr) ** 2))
    diameter = _r5(2 * radius)
    return {"waist_um": w0, "wavelength_nm": lam, "power_w": P, "distance_m": d,
            "rayleigh_range_m": zr, "peak_intensity_w_cm2": peak, "intensity_at_d_w_cm2": at,
            "radius_um": radius, "diameter_um": diameter}
def _inputs_phrase(inp):
    return f"a Gaussian beam with a waist of {_fmt(inp.get('waist_um'))} at {_fmt(inp.get('wavelength_nm'))} nanometres, carrying {_fmt(inp.get('power_w'))} watts, seen at {_fmt(inp.get('distance_m'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The peak intensity is twice the power over pi times the waist squared, per square centimetre, which is {_fmt(res['peak_intensity_w_cm2'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Rayleigh range is pi times {_fmt(inp.get('waist_um'))} micrometres squared over {_fmt(inp.get('wavelength_nm'))} nanometres, which is {_fmt(res['rayleigh_range_m'])}." , f"The peak intensity is twice {_fmt(inp.get('power_w'))} over pi times {_fmt(inp.get('waist_um'))} micrometres squared, per square centimetre, which is {_fmt(res['peak_intensity_w_cm2'])}." , f"The intensity at distance is {_fmt(res['peak_intensity_w_cm2'])} over one plus {_fmt(inp.get('distance_m'))} over {_fmt(res['rayleigh_range_m'])} squared, which is {_fmt(res['intensity_at_d_w_cm2'])}." ]
def alt_line(inp, res):
    return f"Check the diameter the other way: twice the radius is {_fmt(_r5(2 * res['radius_um']))}, which is the diameter." 
def alt_agrees(inp, res):
    return abs(res["diameter_um"] - 2 * res["radius_um"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Rayleigh range {_fmt(res['rayleigh_range_m'])}", f"peak intensity {_fmt(res['peak_intensity_w_cm2'])}", f"intensity at distance {_fmt(res['intensity_at_d_w_cm2'])}", f"radius {_fmt(res['radius_um'])}", f"diameter {_fmt(res['diameter_um'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w0 = rng.randrange(1, 1001)
        P = rng.randrange(0, 100001) / 10
        if 2 * P / (math.pi * (w0 * 0.000001) ** 2) / 10000 > 100000:
            over += 1
    return f'100 seeded beams: {over} with a peak intensity over one hundred thousand and {100 - over} at or under it.'

inputs = {'waist_um': 50, 'wavelength_nm': 532, 'power_w': 5, 'distance_m': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

