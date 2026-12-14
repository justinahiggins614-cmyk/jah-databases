"""Demo program for the Satellite Image Measurement Calculator Database (satellite-image-measurement-calculator-signature).
Run: python3 demo-satellite-image-measurement-calculator-signature.py
The calculator computes from the numbers given.
"""
# satellite-image-measurement-calculator-signature record 1: What A Satellite Image Measurement Calculator Is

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
    width = inp.get("image_width_px")
    height = inp.get("image_height_px")
    res = inp.get("ground_resolution_m")
    images = inp.get("images")
    if not _is_whole(width) or width < 1 or width > 100000:
        return {"error": "The image width must be a whole number from one to one hundred thousand."}
    if not _is_whole(height) or height < 1 or height > 100000:
        return {"error": "The image height must be a whole number from one to one hundred thousand."}
    if not _is_num(res) or res <= 0 or res > 1000:
        return {"error": "The ground resolution must be a number greater than zero and no more than one thousand."}
    if not _is_whole(images) or images < 1 or images > 10000:
        return {"error": "The images must be a whole number from one to ten thousand."}
    pixels = _r5(width * height)
    gw = _r5(width * res)
    gh = _r5(height * res)
    area = _r5(width * height * res * res / 1000000)
    return {"image_width_px": int(width), "image_height_px": int(height),
            "ground_resolution_m": res, "images": int(images),
            "total_pixels": pixels, "ground_width_m": gw,
            "ground_height_m": gh, "ground_area_km2": area}
def _inputs_phrase(inp):
    return f"a satellite image {_fmt(inp.get('image_width_px'))} pixels wide and {_fmt(inp.get('image_height_px'))} pixels high at {_fmt(inp.get('ground_resolution_m'))} metres, one of {_fmt(inp.get('images'))} images" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total pixels are {_fmt(inp.get('image_width_px'))} times {_fmt(inp.get('image_height_px'))}, which is {_fmt(res['total_pixels'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total pixels are {_fmt(inp.get('image_width_px'))} times {_fmt(inp.get('image_height_px'))}, which is {_fmt(res['total_pixels'])}." , f"The ground width is {_fmt(inp.get('image_width_px'))} times {_fmt(inp.get('ground_resolution_m'))}, which is {_fmt(res['ground_width_m'])}." , f"The ground height is {_fmt(inp.get('image_height_px'))} times {_fmt(inp.get('ground_resolution_m'))}, which is {_fmt(res['ground_height_m'])}." ]
def alt_line(inp, res):
    return f"Check the area the other way: the ground width times the ground height over one million is {_fmt(_r5(res['ground_width_m'] * res['ground_height_m'] / 1000000))}, which is the ground area." 
def alt_agrees(inp, res):
    return abs(_r5(res["ground_width_m"] * res["ground_height_m"] / 1000000) - res["ground_area_km2"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total pixels {_fmt(res['total_pixels'])}", f"ground width {_fmt(res['ground_width_m'])}", f"ground height {_fmt(res['ground_height_m'])}", f"ground area {_fmt(res['ground_area_km2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(1, 100001)
        h = rng.randrange(1, 100001)
        if w * h > 1000000000:
            over += 1
    return f'100 seeded images: {over} with more than one billion pixels and {100 - over} at or under it.'

inputs = {'image_width_px': 1000, 'image_height_px': 800, 'ground_resolution_m': 2, 'images': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

