"""Demo program for the Laser Resonator Calculator Database (laser-resonator-calculator-signature).
Run: python3 demo-laser-resonator-calculator-signature.py
The calculator computes from the numbers given.
"""
# laser-resonator-calculator-signature record 1: What A Laser Resonator Calculator Is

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
    L = inp.get("length_m")
    R = inp.get("radius_m")
    lam = inp.get("wavelength_nm")
    mode = inp.get("mode")
    if not _is_num(L) or L < 0.1 or L > 10:
        return {"error": "The length must be a number from one tenth to ten."}
    if not _is_num(R) or R < 0.1 or R > 20:
        return {"error": "The mirror radius must be a number from one tenth to twenty."}
    if not _is_num(lam) or lam < 100 or lam > 10000:
        return {"error": "The wavelength must be a number from one hundred to ten thousand."}
    if not _is_whole(mode) or mode < 0 or mode > 10:
        return {"error": "The mode must be a whole number from zero to ten."}
    if R <= L:
        return {"error": "The mirror radius must be above the length."}
    g = _r5(1 - L / R)
    waist = _r5(math.sqrt(lam * 0.000000001 * L / math.pi) * 1000000)
    rayleigh = _r5(math.pi * (waist * 0.000001) ** 2 / (lam * 0.000000001))
    spacing = _r5(299792458 / (2 * L) / 1000000000)
    mode_waist = _r5(waist * math.sqrt(2 * mode + 1))
    return {"length_m": L, "radius_m": R, "wavelength_nm": lam, "mode": int(mode),
            "stability_g": g, "waist_um": waist, "rayleigh_range_m": rayleigh,
            "mode_spacing_ghz": spacing, "mode_waist_um": mode_waist}
def _inputs_phrase(inp):
    return f"a resonator {_fmt(inp.get('length_m'))} long with a mirror radius of {_fmt(inp.get('radius_m'))} at {_fmt(inp.get('wavelength_nm'))} nanometres in mode {_fmt(inp.get('mode'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The stability is one minus the length over the radius, which is {_fmt(res['stability_g'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The stability is one minus {_fmt(inp.get('length_m'))} over {_fmt(inp.get('radius_m'))}, which is {_fmt(res['stability_g'])}." , f"The waist is the root of {_fmt(inp.get('wavelength_nm'))} nanometres times {_fmt(inp.get('length_m'))} over pi, in micrometres, which is {_fmt(res['waist_um'])}." , f"The mode waist is {_fmt(res['waist_um'])} times the root of twice {_fmt(inp.get('mode'))} plus one, which is {_fmt(res['mode_waist_um'])}." ]
def alt_line(inp, res):
    return f"Check the Rayleigh range the other way: pi times the waist squared over the wavelength is {_fmt(_r5(math.pi * (res['waist_um'] * 0.000001) ** 2 / (inp.get('wavelength_nm') * 0.000000001)))}, which is the Rayleigh range." 
def alt_agrees(inp, res):
    return abs(res["rayleigh_range_m"] - math.pi * (res["waist_um"] * 0.000001) ** 2 / (inp["wavelength_nm"] * 0.000000001)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"stability {_fmt(res['stability_g'])}", f"waist {_fmt(res['waist_um'])}", f"Rayleigh range {_fmt(res['rayleigh_range_m'])}", f"mode spacing {_fmt(res['mode_spacing_ghz'])}", f"mode waist {_fmt(res['mode_waist_um'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        lam = rng.randrange(100, 10001)
        L = rng.randrange(1, 101) / 10
        if math.sqrt(lam * 0.000000001 * L / math.pi) * 1000000 > 1000:
            over += 1
    return f'100 seeded resonators: {over} with a waist over one thousand and {100 - over} at or under it.'

inputs = {'length_m': 1, 'radius_m': 2, 'wavelength_nm': 632.8, 'mode': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

