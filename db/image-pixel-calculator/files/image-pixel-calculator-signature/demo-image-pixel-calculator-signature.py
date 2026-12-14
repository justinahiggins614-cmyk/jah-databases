"""Demo program for the Image Pixel Calculator Database (image-pixel-calculator-signature).
Run: python3 demo-image-pixel-calculator-signature.py
The calculator computes from the numbers given.
"""
# image-pixel-calculator-signature record 1: What An Image Pixel Calculator Is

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
    wid = inp.get("width")
    hei = inp.get("height")
    bpp = inp.get("bpp")
    if not _is_whole(wid) or wid < 1 or wid > 8000:
        return {"error": "The width must be a whole number from one to eight thousand."}
    if not _is_whole(hei) or hei < 1 or hei > 8000:
        return {"error": "The height must be a whole number from one to eight thousand."}
    if not _is_whole(bpp) or bpp < 1 or bpp > 32:
        return {"error": "The bits per pixel must be a whole number from one to thirty-two."}
    pixels = wid * hei
    bytes_ = _r5(pixels * bpp / 8)
    mega = _r5(pixels / 1000000)
    aspect = _r5(wid / hei)
    return {"width": wid, "height": hei, "bpp": bpp,
            "pixels": pixels, "bytes": bytes_,
            "megapixels": mega, "aspect": aspect}
def _inputs_phrase(inp):
    return f"an image of {_fmt(inp.get('width'))} by {_fmt(inp.get('height'))} at {_fmt(inp.get('bpp'))} bits per pixel" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The pixels are {_fmt(inp.get('width'))} times {_fmt(inp.get('height'))}, which is {_fmt(res['pixels'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The pixels are {_fmt(inp.get('width'))} times {_fmt(inp.get('height'))}, which is {_fmt(res['pixels'])}." , f"The bytes are {_fmt(res['pixels'])} times {_fmt(inp.get('bpp'))} over eight, which is {_fmt(res['bytes'])}." , f"The megapixels are {_fmt(res['pixels'])} over one million, which is {_fmt(res['megapixels'])}." ]
def alt_line(inp, res):
    return f"Check the pixels the other way: the bytes times eight over the bits per pixel are {_fmt(_r5(res['bytes'] * 8 / res['bpp']))}, which is the pixels." 
def alt_agrees(inp, res):
    return abs(res["pixels"] - res["bytes"] * 8 / res["bpp"]) <= 1
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"pixels {_fmt(res['pixels'])}", f"bytes {_fmt(res['bytes'])}", f"megapixels {_fmt(res['megapixels'])}", f"aspect {_fmt(res['aspect'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"width": rng.randrange(1, 8001), "height": rng.randrange(1, 8001), "bpp": rng.randrange(1, 33)}
        res = calc_compute(inp)
        if res["pixels"] > 100000:
            over += 1
    return f'100 seeded image pixel calculators: {over} over one hundred thousand pixels in total and {100 - over} at or under one hundred thousand pixels in total.'

inputs = {'width': 800, 'height': 600, 'bpp': 16}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

