"""Demo program for the Computer Vision Geometry Calculator Database (computer-vision-geometry-calculator-signature).
Run: python3 demo-computer-vision-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# computer-vision-geometry-calculator-signature record 1: What A Computer Vision Geometry Calculator Is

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
    focal = inp.get("focal_px")
    base = inp.get("baseline_m")
    disp = inp.get("disparity_px")
    width = inp.get("image_width_px")
    if not _is_whole(focal) or focal < 1 or focal > 10000:
        return {"error": "The focal length must be a whole number from one to ten thousand."}
    if not _is_num(base) or base < 0 or base > 100:
        return {"error": "The baseline must be a number from zero to one hundred."}
    if not _is_num(disp) or disp <= 0 or disp > 1000:
        return {"error": "The disparity must be a number greater than zero and no more than one thousand."}
    if not _is_whole(width) or width < 1 or width > 10000:
        return {"error": "The image width must be a whole number from one to ten thousand."}
    depth = _r5(focal * base / disp)
    fov = _r5(2 * math.atan(width / (2 * focal)) * 180 / math.pi)
    ppm = _r5(focal / depth) if depth > 0 else 0.0
    double_depth = _r5(depth / 2)
    return {"focal_px": int(focal), "baseline_m": base, "disparity_px": disp,
            "image_width_px": int(width), "depth_m": depth,
            "field_of_view_deg": fov, "pixels_per_metre": ppm,
            "depth_at_double_disparity": double_depth}
def _inputs_phrase(inp):
    return f"a focal length of {_fmt(inp.get('focal_px'))} pixels with a baseline of {_fmt(inp.get('baseline_m'))} metres and a disparity of {_fmt(inp.get('disparity_px'))} pixels" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The depth is the focal length times the baseline over the disparity, which is {_fmt(res['depth_m'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The depth is {_fmt(inp.get('focal_px'))} times {_fmt(inp.get('baseline_m'))} over {_fmt(inp.get('disparity_px'))}, which is {_fmt(res['depth_m'])}." , f"The field of view follows the image width and the focal length, which is {_fmt(res['field_of_view_deg'])}." , f"The depth at double the disparity is half the depth, which is {_fmt(res['depth_at_double_disparity'])}." ]
def alt_line(inp, res):
    return f"Check the depth the other way: the focal length over the pixels per metre is {_fmt(_r5(res['focal_px'] / res['pixels_per_metre'])) if res['pixels_per_metre'] else 'none'}, the depth." 
def alt_agrees(inp, res):
    return res["depth_at_double_disparity"] == _r5(res["depth_m"] / 2)
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"depth {_fmt(res['depth_m'])}", f"field of view {_fmt(res['field_of_view_deg'])}", f"pixels per metre {_fmt(res['pixels_per_metre'])}", f"depth at double disparity {_fmt(res['depth_at_double_disparity'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(100, 1001, 10)
        b = rng.randrange(0, 11) / 10
        d = rng.randrange(1, 101) / 10
        if f * b / d > 10:
            over += 1
    return f'100 seeded vision pairs: {over} with more than ten metres of depth and {100 - over} at or under it.'

inputs = {'focal_px': 1000, 'baseline_m': 0.5, 'disparity_px': 10, 'image_width_px': 2000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

