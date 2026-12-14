"""Demo program for the Image Resolution Enhancement Calculator Database (image-resolution-enhancement-calculator-signature).
Run: python3 demo-image-resolution-enhancement-calculator-signature.py
The calculator computes from the numbers given.
"""
# image-resolution-enhancement-calculator-signature record 1: What An Image Resolution Enhancement Calculator Is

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
    w = inp.get("width")
    h = inp.get("height")
    s = inp.get("scale")
    if not _is_whole(w) or w < 1 or w > 100000:
        return {"error": "The width must be a whole number from one to one hundred thousand."}
    if not _is_whole(h) or h < 1 or h > 100000:
        return {"error": "The height must be a whole number from one to one hundred thousand."}
    if not _is_num(s) or s <= 0 or s > 100:
        return {"error": "The scale must be a number greater than zero and no more than one hundred."}
    nw = _r5(w * s)
    nh = _r5(h * s)
    total = _r5(nw * nh)
    af = _r5(s * s)
    return {"width": int(w), "height": int(h), "scale": s,
            "new_width": nw, "new_height": nh, "total_pixels": total, "area_factor": af}
def _inputs_phrase(inp):
    return f"a picture {_fmt(inp.get('width'))} by {_fmt(inp.get('height'))} grown by a scale of {_fmt(inp.get('scale'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The new width is the width times the scale, which is {_fmt(res['new_width'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The new width is the width times the scale, which is {_fmt(res['new_width'])}." , f"The new height is the height times the scale, which is {_fmt(res['new_height'])}." , f"The total pixels are the new width times the new height, which is {_fmt(res['total_pixels'])}." ]
def alt_line(inp, res):
    return f"Check the area factor the other way: the scale squared is {_fmt(_r5(res['scale'] * res['scale']))}, which is the area factor." 
def alt_agrees(inp, res):
    return abs(res["area_factor"] - _r5(res["scale"] * res["scale"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"new width {_fmt(res['new_width'])}", f"new height {_fmt(res['new_height'])}", f"total pixels {_fmt(res['total_pixels'])}", f"area factor {_fmt(res['area_factor'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 10001) / 100
        if s > 1:
            over += 1
    return f'100 seeded scales: {over} grow the picture and {100 - over} shrink it or leave it level.'

inputs = {'width': 100, 'height': 80, 'scale': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

