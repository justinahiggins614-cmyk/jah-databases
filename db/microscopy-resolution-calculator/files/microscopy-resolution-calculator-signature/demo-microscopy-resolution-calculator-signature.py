"""Demo program for the Microscopy Resolution Calculator Database (microscopy-resolution-calculator-signature).
Run: python3 demo-microscopy-resolution-calculator-signature.py
The calculator computes from the numbers given.
"""
# microscopy-resolution-calculator-signature record 1: What A Microscopy Resolution Calculator Is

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
    w = inp.get("wavelength_nm")
    na = inp.get("numerical_aperture")
    mag = inp.get("magnification")
    f = inp.get("fields")
    if not _is_num(w) or w < 0 or w > 1000000:
        return {"error": "The wavelength must be a number from zero to one million."}
    if not _is_num(na) or na < 0 or na > 2:
        return {"error": "The numerical aperture must be a number from zero to two."}
    if not _is_num(mag) or mag <= 0 or mag > 1000000:
        return {"error": "The magnification must be a number greater than zero and no more than one million."}
    if not _is_whole(f) or f < 1 or f > 1000000:
        return {"error": "The fields must be a whole number from one to one million."}
    res = _r5(0.61 * w / na) if na != 0 else 0.0
    res_um = _r5(res / 1000)
    field = _r5(res * mag)
    rpf = _r5(res / f)
    return {"wavelength_nm": w, "numerical_aperture": na,
            "magnification": mag, "fields": int(f),
            "resolution_nm": res, "resolution_um": res_um,
            "field_resolution": field, "resolution_per_field": rpf}
def _inputs_phrase(inp):
    return f"a microscopy resolution of wavelength {_fmt(inp.get('wavelength_nm'))} nanometres and numerical aperture {_fmt(inp.get('numerical_aperture'))} at magnification {_fmt(inp.get('magnification'))} over {_fmt(inp.get('fields'))} fields" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The resolution is zero point six one times {_fmt(inp.get('wavelength_nm'))} over {_fmt(inp.get('numerical_aperture'))}, which is {_fmt(res['resolution_nm'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The resolution is zero point six one times {_fmt(inp.get('wavelength_nm'))} over {_fmt(inp.get('numerical_aperture'))}, which is {_fmt(res['resolution_nm'])}." , f"The resolution in micrometres is {_fmt(res['resolution_nm'])} over one thousand, which is {_fmt(res['resolution_um'])}." , f"The field resolution is {_fmt(res['resolution_nm'])} times {_fmt(inp.get('magnification'))}, which is {_fmt(res['field_resolution'])}." ]
def alt_line(inp, res):
    return f"Check the field the other way: the field resolution over the magnification is {_fmt(_r5(res['field_resolution'] / res['magnification']))}, which is the resolution." 
def alt_agrees(inp, res):
    return abs(_r5(res["field_resolution"] / res["magnification"]) - res["resolution_nm"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"resolution {_fmt(res['resolution_nm'])}", f"resolution in micrometres {_fmt(res['resolution_um'])}", f"field resolution {_fmt(res['field_resolution'])}", f"resolution per field {_fmt(res['resolution_per_field'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(0, 100000001) / 100
        na = rng.randrange(1, 201) / 100
        if 0.61 * w / na > 1000:
            over += 1
    return f'100 seeded lenses: {over} with a resolution over one thousand and {100 - over} at or under it.'

inputs = {'wavelength_nm': 550, 'numerical_aperture': 1.0, 'magnification': 100, 'fields': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

