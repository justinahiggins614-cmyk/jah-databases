"""Demo program for the Multispectral Imaging Calculator Database (multispectral-imaging-calculator-signature).
Run: python3 demo-multispectral-imaging-calculator-signature.py
The calculator computes from the numbers given.
"""
# multispectral-imaging-calculator-signature record 1: What A Multispectral Imaging Calculator Is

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
    bits = inp.get("bits_per_band")
    images = inp.get("images")
    if not _is_whole(bands) or bands < 1 or bands > 50:
        return {"error": "The bands must be a whole number from one to fifty."}
    if not _is_whole(pixels) or pixels < 1 or pixels > 100000000:
        return {"error": "The pixels must be a whole number from one to one hundred million."}
    if not _is_whole(bits) or bits < 1 or bits > 32:
        return {"error": "The bits per band must be a whole number from one to thirty-two."}
    if not _is_whole(images) or images < 1 or images > 1000:
        return {"error": "The images must be a whole number from one to one thousand."}
    total = _r5(pixels * bands)
    bpp = _r5(bands * bits)
    dbits = _r5(pixels * bands * bits)
    dmb = _r5(dbits / 8000000)
    return {"bands": int(bands), "pixels": int(pixels),
            "bits_per_band": int(bits), "images": int(images),
            "total_band_values": total, "bits_per_pixel": bpp,
            "data_bits": dbits, "data_megabytes": dmb}
def _inputs_phrase(inp):
    return f"a multispectral image of {_fmt(inp.get('pixels'))} pixels in {_fmt(inp.get('bands'))} bands at {_fmt(inp.get('bits_per_band'))} bits per band, one of {_fmt(inp.get('images'))} images" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total band values are {_fmt(inp.get('pixels'))} times {_fmt(inp.get('bands'))}, which is {_fmt(res['total_band_values'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total band values are {_fmt(inp.get('pixels'))} times {_fmt(inp.get('bands'))}, which is {_fmt(res['total_band_values'])}." , f"The bits per pixel are {_fmt(inp.get('bands'))} times {_fmt(inp.get('bits_per_band'))}, which is {_fmt(res['bits_per_pixel'])}." , f"The data bits are {_fmt(inp.get('pixels'))} times {_fmt(inp.get('bands'))} times {_fmt(inp.get('bits_per_band'))}, which is {_fmt(res['data_bits'])}." ]
def alt_line(inp, res):
    return f"Check the data the other way: the bits per pixel times the pixels is {_fmt(_r5(res['bits_per_pixel'] * res['pixels']))}, which is the data bits." 
def alt_agrees(inp, res):
    return abs(_r5(res["bits_per_pixel"] * res["pixels"]) - res["data_bits"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total band values {_fmt(res['total_band_values'])}", f"bits per pixel {_fmt(res['bits_per_pixel'])}", f"data bits {_fmt(res['data_bits'])}", f"data megabytes {_fmt(res['data_megabytes'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1, 100000001)
        b = rng.randrange(1, 51)
        k = rng.randrange(1, 33)
        if p * b * k > 1000000000:
            over += 1
    return f'100 seeded images: {over} with more than one billion data bits and {100 - over} at or under it.'

inputs = {'bands': 4, 'pixels': 1000000, 'bits_per_band': 8, 'images': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

