"""Demo program for the Hyperspectral Imaging Calculator Database (hyperspectral-imaging-calculator-signature).
Run: python3 demo-hyperspectral-imaging-calculator-signature.py
The calculator computes from the numbers given.
"""
# hyperspectral-imaging-calculator-signature record 1: What A Hyperspectral Imaging Calculator Is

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
    bands = inp.get("bands")
    pixels = inp.get("pixels")
    res = inp.get("spectral_resolution_nm")
    images = inp.get("images")
    if not _is_whole(bands) or bands < 1 or bands > 500:
        return {"error": "The bands must be a whole number from one to five hundred."}
    if not _is_whole(pixels) or pixels < 1 or pixels > 100000000:
        return {"error": "The pixels must be a whole number from one to one hundred million."}
    if not _is_num(res) or res < 0 or res > 100:
        return {"error": "The spectral resolution must be a number from zero to one hundred."}
    if not _is_whole(images) or images < 1 or images > 1000:
        return {"error": "The images must be a whole number from one to one thousand."}
    total = _r5(pixels * bands)
    srange = _r5(bands * res)
    dbits = _r5(total * 16)
    dgb = _r5(dbits / 8000000000)
    return {"bands": int(bands), "pixels": int(pixels),
            "spectral_resolution_nm": res, "images": int(images),
            "total_band_values": total, "spectral_range_nm": srange,
            "data_bits": dbits, "data_gigabytes": dgb}
def _inputs_phrase(inp):
    return f"a hyperspectral image of {_fmt(inp.get('pixels'))} pixels in {_fmt(inp.get('bands'))} bands at {_fmt(inp.get('spectral_resolution_nm'))} nanometres, one of {_fmt(inp.get('images'))} images" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total band values are {_fmt(inp.get('pixels'))} times {_fmt(inp.get('bands'))}, which is {_fmt(res['total_band_values'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total band values are {_fmt(inp.get('pixels'))} times {_fmt(inp.get('bands'))}, which is {_fmt(res['total_band_values'])}." , f"The spectral range is {_fmt(inp.get('bands'))} times {_fmt(inp.get('spectral_resolution_nm'))}, which is {_fmt(res['spectral_range_nm'])}." , f"The data bits are {_fmt(res['total_band_values'])} times sixteen, which is {_fmt(res['data_bits'])}." ]
def alt_line(inp, res):
    return f"Check the data the other way: the total band values times sixteen is {_fmt(_r5(res['total_band_values'] * 16))}, which is the data bits." 
def alt_agrees(inp, res):
    return abs(_r5(res["total_band_values"] * 16) - res["data_bits"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total band values {_fmt(res['total_band_values'])}", f"spectral range {_fmt(res['spectral_range_nm'])}", f"data bits {_fmt(res['data_bits'])}", f"data gigabytes {_fmt(res['data_gigabytes'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        b = rng.randrange(1, 501)
        if b >= 200:
            over += 1
    return f'100 seeded images: {over} with two hundred bands or more and {100 - over} under it.'

inputs = {'bands': 100, 'pixels': 100000, 'spectral_resolution_nm': 5, 'images': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

