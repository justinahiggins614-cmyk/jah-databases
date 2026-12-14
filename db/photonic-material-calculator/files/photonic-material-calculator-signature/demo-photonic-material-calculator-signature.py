"""Demo program for the Photonic Material Calculator Database (photonic-material-calculator-signature).
Run: python3 demo-photonic-material-calculator-signature.py
The calculator computes from the numbers given.
"""
# photonic-material-calculator-signature record 1: What A Photonic Material Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    wavelength_nm = inp.get("wavelength_nm")
    if not _is_whole(wavelength_nm) or wavelength_nm < 100 or wavelength_nm > 2000:
        return {"error": "The wavelength must be a whole number from one hundred to two thousand."}
    index = inp.get("index")
    if not _is_num(index) or index < 1 or index > 5:
        return {"error": "The refractive index must be a number from one to five."}
    thickness_nm = inp.get("thickness_nm")
    if not _is_whole(thickness_nm) or thickness_nm < 10 or thickness_nm > 10000:
        return {"error": "The thickness must be a whole number from ten to ten thousand."}
    layers = inp.get("layers")
    if not _is_whole(layers) or layers < 1 or layers > 1000:
        return {"error": "The layers must be a whole number from one to one thousand."}
    optical_path = _r5(index * thickness_nm)
    phase = _r5(2 * math.pi * optical_path / wavelength_nm)
    total_thickness = _r5(thickness_nm * layers)
    bragg = _r5(wavelength_nm / (2 * index))
    return {"wavelength_nm": int(wavelength_nm), "index": index, "thickness_nm": int(thickness_nm), "layers": int(layers), "optical_path": optical_path, "phase": phase, "total_thickness": total_thickness, "bragg": bragg}
def _inputs_phrase(inp):
    return f"a photonic material calculator with wavelength {_fmt(inp.get('wavelength_nm'))} nanometres, refractive index {_fmt(inp.get('index'))} index, thickness {_fmt(inp.get('thickness_nm'))} nanometres and layers {_fmt(inp.get('layers'))} layers"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The optical path is the index times the thickness, which is {_fmt(res['optical_path'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The optical path is the index times the thickness, which is {_fmt(res['optical_path'])}.", f"The phase is two pi times the optical path over the wavelength, which is {_fmt(res['phase'])}.", f"The total thickness is the thickness times the layers, which is {_fmt(res['total_thickness'])}."]
def alt_line(inp, res):
    return f"Check the optical path the other way: the index times the thickness, which is {_fmt(_r5(res['index'] * res['thickness_nm']))}."
def alt_agrees(inp, res):
    return abs(res['optical_path'] - (_r5(res['index'] * res['thickness_nm']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"optical path {_fmt(res['optical_path'])}", f"phase {_fmt(res['phase'])}", f"total thickness {_fmt(res['total_thickness'])}", f"Bragg period {_fmt(res['bragg'])}"]
def seeded_hundred():
    rng = random.Random(1384)
    over = 0
    for _ in range(100):
        wavelength_nm = rng.randrange(100, 2001)
        index = rng.randrange(100, 501) / 100
        thickness_nm = rng.randrange(10, 10001)
        layers = rng.randrange(1, 1001)
        s = calc_compute({'wavelength_nm': wavelength_nm, 'index': index, 'thickness_nm': thickness_nm, 'layers': layers})
        if s['optical_path'] > 1000:
            over += 1
    return f'100 seeded photonic material calculators: {over} with optical path over one thousand and {100 - over} at or under it.'

inputs = {'wavelength_nm': 500, 'index': 2, 'thickness_nm': 1000, 'layers': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

