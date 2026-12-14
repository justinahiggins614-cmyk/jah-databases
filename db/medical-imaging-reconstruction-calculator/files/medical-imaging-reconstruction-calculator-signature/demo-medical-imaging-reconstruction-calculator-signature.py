"""Demo program for the Medical Imaging Reconstruction Calculator Database (medical-imaging-reconstruction-calculator-signature).
Run: python3 demo-medical-imaging-reconstruction-calculator-signature.py
The calculator computes from the numbers given.
"""
# medical-imaging-reconstruction-calculator-signature record 1: What A Medical Imaging Reconstruction Calculator Is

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
    proj = inp.get("projections")
    det = inp.get("detectors")
    size = inp.get("image_size")
    if not _is_whole(proj) or proj < 1 or proj > 10000:
        return {"error": "The projections must be a whole number from one to ten thousand."}
    if not _is_whole(det) or det < 1 or det > 10000:
        return {"error": "The detectors must be a whole number from one to ten thousand."}
    if not _is_whole(size) or size < 1 or size > 1024:
        return {"error": "The image size must be a whole number from one to one thousand and twenty-four."}
    total = proj * det
    pixels = size * size
    per_pix = _r5(total / pixels)
    ratio = _r5(pixels / total)
    return {"projections": int(proj), "detectors": int(det),
            "image_size": int(size), "total_measurements": total,
            "pixels": pixels, "measurements_per_pixel": per_pix,
            "reconstruction_ratio": ratio}
def _inputs_phrase(inp):
    return f"a reconstruction of {_fmt(inp.get('projections'))} projections with {_fmt(inp.get('detectors'))} detectors into an image of {_fmt(inp.get('image_size'))} pixels per side" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total measurements are {_fmt(inp.get('projections'))} times {_fmt(inp.get('detectors'))}, which is {_fmt(res['total_measurements'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total measurements are {_fmt(inp.get('projections'))} times {_fmt(inp.get('detectors'))}, which is {_fmt(res['total_measurements'])}." , f"The pixels are {_fmt(inp.get('image_size'))} times {_fmt(inp.get('image_size'))}, which is {_fmt(res['pixels'])}." , f"The measurements per pixel are {_fmt(res['total_measurements'])} over {_fmt(res['pixels'])}, which is {_fmt(res['measurements_per_pixel'])}." ]
def alt_line(inp, res):
    return f"Check the measurements the other way: the measurements per pixel times the pixels is {_fmt(_r5(res['measurements_per_pixel'] * res['pixels']))}, near the total measurements." 
def alt_agrees(inp, res):
    return abs(res["measurements_per_pixel"] * res["pixels"] - res["total_measurements"]) <= 1
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total measurements {_fmt(res['total_measurements'])}", f"pixels {_fmt(res['pixels'])}", f"measurements per pixel {_fmt(res['measurements_per_pixel'])}", f"reconstruction ratio {_fmt(res['reconstruction_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1, 10001)
        d = rng.randrange(1, 10001)
        s = rng.randrange(1, 1025)
        if p * d / (s * s) > 1:
            over += 1
    return f'100 seeded scans: {over} with more measurements than pixels and {100 - over} at or under it.'

inputs = {'projections': 180, 'detectors': 512, 'image_size': 256}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

