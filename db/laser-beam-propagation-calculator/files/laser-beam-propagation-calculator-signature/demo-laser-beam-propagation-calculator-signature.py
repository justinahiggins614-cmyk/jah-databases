"""Demo program for the Laser Beam Propagation Calculator Database (laser-beam-propagation-calculator-signature).
Run: python3 demo-laser-beam-propagation-calculator-signature.py
The calculator computes from the numbers given.
"""
# laser-beam-propagation-calculator-signature record 1: What A Laser Beam Propagation Calculator Is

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
    d = inp.get("distance_m")
    m2 = inp.get("m2_factor")
    if not _is_num(w0) or w0 < 1 or w0 > 1000:
        return {"error": "The waist must be a number from one to one thousand."}
    if not _is_num(lam) or lam < 100 or lam > 10000:
        return {"error": "The wavelength must be a number from one hundred to ten thousand."}
    if not _is_num(d) or d < 0 or d > 1000:
        return {"error": "The distance must be a number from zero to one thousand."}
    if not _is_num(m2) or m2 < 0.5 or m2 > 5:
        return {"error": "The beam quality must be a number from one half to five."}
    zr = _r5(math.pi * (w0 * 0.000001) ** 2 / (lam * 0.000000001))
    div = _r5(m2 * (lam * 0.000000001) / (math.pi * (w0 * 0.000001)) * 1000)
    radius = _r5(w0 * math.sqrt(1 + (d / zr) ** 2))
    area = _r5(math.pi * (radius / 1000) ** 2)
    return {"waist_um": w0, "wavelength_nm": lam, "distance_m": d, "m2_factor": m2,
            "rayleigh_range_m": zr, "divergence_mrad": div, "radius_um": radius,
            "area_mm2": area}
def _inputs_phrase(inp):
    return f"a beam with a waist of {_fmt(inp.get('waist_um'))} at {_fmt(inp.get('wavelength_nm'))} nanometres, travelling {_fmt(inp.get('distance_m'))} with a quality of {_fmt(inp.get('m2_factor'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The Rayleigh range is pi times the waist squared over the wavelength, which is {_fmt(res['rayleigh_range_m'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Rayleigh range is pi times {_fmt(inp.get('waist_um'))} micrometres squared over {_fmt(inp.get('wavelength_nm'))} nanometres, which is {_fmt(res['rayleigh_range_m'])}." , f"The divergence is {_fmt(inp.get('m2_factor'))} times {_fmt(inp.get('wavelength_nm'))} nanometres over pi times {_fmt(inp.get('waist_um'))} micrometres, in milliradians, which is {_fmt(res['divergence_mrad'])}." , f"The radius is {_fmt(inp.get('waist_um'))} times the root of one plus {_fmt(inp.get('distance_m'))} over {_fmt(res['rayleigh_range_m'])} squared, which is {_fmt(res['radius_um'])}." ]
def alt_line(inp, res):
    return f"Check the area the other way: pi times the radius over one thousand squared is {_fmt(_r5(math.pi * (res['radius_um'] / 1000) ** 2))}, which is the area." 
def alt_agrees(inp, res):
    return abs(res["area_mm2"] - math.pi * (res["radius_um"] / 1000) ** 2) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Rayleigh range {_fmt(res['rayleigh_range_m'])}", f"divergence {_fmt(res['divergence_mrad'])}", f"radius {_fmt(res['radius_um'])}", f"area {_fmt(res['area_mm2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w0 = rng.randrange(1, 1001)
        lam = rng.randrange(100, 10001)
        if math.pi * (w0 * 0.000001) ** 2 / (lam * 0.000000001) > 1:
            over += 1
    return f'100 seeded beams: {over} with a Rayleigh range over one and {100 - over} at or under it.'

inputs = {'waist_um': 100, 'wavelength_nm': 1064, 'distance_m': 10, 'm2_factor': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

