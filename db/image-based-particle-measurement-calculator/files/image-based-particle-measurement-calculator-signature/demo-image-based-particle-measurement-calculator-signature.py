"""Demo program for the Image-Based Particle Measurement Calculator Database (image-based-particle-measurement-calculator-signature).
Run: python3 demo-image-based-particle-measurement-calculator-signature.py
The calculator computes from the numbers given.
"""
# image-based-particle-measurement-calculator-signature record 1: What An Image-Based Particle Measurement Calculator Is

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
    p = inp.get("particles")
    a = inp.get("image_area_um2")
    d = inp.get("mean_diameter")
    n = inp.get("images")
    if not _is_whole(p) or p < 1 or p > 1000000:
        return {"error": "The particles must be a whole number from one to one million."}
    if not _is_num(a) or a <= 0 or a > 1000000:
        return {"error": "The image area must be a number greater than zero and no more than one million."}
    if not _is_num(d) or d < 0 or d > 1000000:
        return {"error": "The mean diameter must be a number from zero to one million."}
    if not _is_whole(n) or n < 1 or n > 100000:
        return {"error": "The images must be a whole number from one to one hundred thousand."}
    density = _r5(p / a)
    covered = _r5(p * math.pi * (d / 2) ** 2)
    cov = _r5(covered / a * 100)
    ppi = _r5(p / n)
    return {"particles": int(p), "image_area_um2": a,
            "mean_diameter": d, "images": int(n),
            "density": density, "total_area_covered_um2": covered,
            "coverage_pct": cov, "particles_per_image": ppi}
def _inputs_phrase(inp):
    return f"an image-based particle measurement of {_fmt(inp.get('particles'))} particles over {_fmt(inp.get('image_area_um2'))} square micrometres with mean diameter {_fmt(inp.get('mean_diameter'))} across {_fmt(inp.get('images'))} images" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The density is {_fmt(inp.get('particles'))} over {_fmt(inp.get('image_area_um2'))}, which is {_fmt(res['density'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The density is {_fmt(inp.get('particles'))} over {_fmt(inp.get('image_area_um2'))}, which is {_fmt(res['density'])}." , f"The total area covered is {_fmt(inp.get('particles'))} times pi times half of {_fmt(inp.get('mean_diameter'))} squared, which is {_fmt(res['total_area_covered_um2'])}." , f"The coverage is {_fmt(res['total_area_covered_um2'])} over {_fmt(inp.get('image_area_um2'))} times one hundred, which is {_fmt(res['coverage_pct'])}." ]
def alt_line(inp, res):
    return f"Check the density the other way: the particles per image times the images is {_fmt(_r5(res['particles_per_image'] * res['images']))}, which is the particles." 
def alt_agrees(inp, res):
    return abs(_r5(res["particles_per_image"] * res["images"]) - res["particles"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"density {_fmt(res['density'])}", f"total area covered {_fmt(res['total_area_covered_um2'])}", f"coverage {_fmt(res['coverage_pct'])}", f"particles per image {_fmt(res['particles_per_image'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1, 1000001)
        a = rng.randrange(1, 100000001) / 100
        if p / a > 1:
            over += 1
    return f'100 seeded images: {over} with a density over one and {100 - over} at or under it.'

inputs = {'particles': 1000, 'image_area_um2': 10000, 'mean_diameter': 10, 'images': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

