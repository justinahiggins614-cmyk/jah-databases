"""Demo program for the Video Calculator Database (video-calculator-signature).
Run: python3 demo-video-calculator-signature.py
The calculator computes from the numbers given.
"""
# video-calculator-signature record 1: What A Video Calculator Is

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
    fps = inp.get("fps")
    if not _is_whole(wid) or wid < 320 or wid > 7680:
        return {"error": "The width must be a whole number from three hundred twenty to seven thousand six hundred eighty."}
    if not _is_whole(hei) or hei < 240 or hei > 4320:
        return {"error": "The height must be a whole number from two hundred forty to four thousand three hundred twenty."}
    if not _is_whole(fps) or fps < 1 or fps > 240:
        return {"error": "The frames per second must be a whole number from one to two hundred forty."}
    pixels = wid * hei
    per_second = pixels * fps
    mbps = _r5(per_second * 24 / 1000000)
    aspect = _r5(wid / hei)
    return {"width": wid, "height": hei, "fps": fps,
            "pixels": pixels, "per_second": per_second,
            "mbps_proxy": mbps, "aspect": aspect}
def _inputs_phrase(inp):
    return f"a video of {_fmt(inp.get('width'))} by {_fmt(inp.get('height'))} at {_fmt(inp.get('fps'))} frames per second" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The pixels are {_fmt(inp.get('width'))} times {_fmt(inp.get('height'))}, which is {_fmt(res['pixels'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The pixels are {_fmt(inp.get('width'))} times {_fmt(inp.get('height'))}, which is {_fmt(res['pixels'])}." , f"The per second is {_fmt(res['pixels'])} times {_fmt(inp.get('fps'))}, which is {_fmt(res['per_second'])}." , f"The megabits proxy is {_fmt(res['per_second'])} times twenty-four over one million, which is {_fmt(res['mbps_proxy'])}." ]
def alt_line(inp, res):
    return f"Check the pixels the other way: the per second over the frames per second are {_fmt(_r5(res['per_second'] / res['fps']))}, which is the pixels." 
def alt_agrees(inp, res):
    return abs(res["pixels"] - res["per_second"] / res["fps"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"pixels {_fmt(res['pixels'])}", f"per second {_fmt(res['per_second'])}", f"megabits proxy {_fmt(res['mbps_proxy'])}", f"aspect {_fmt(res['aspect'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"width": rng.randrange(320, 7681), "height": rng.randrange(240, 4321), "fps": rng.randrange(1, 241)}
        res = calc_compute(inp)
        if res["pixels"] > 100000:
            over += 1
    return f'100 seeded video calculators: {over} over one hundred thousand pixels in total and {100 - over} at or under one hundred thousand pixels in total.'

inputs = {'width': 1280, 'height': 720, 'fps': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

