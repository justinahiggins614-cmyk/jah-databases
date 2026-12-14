"""Demo program for the Optical Information Processing Calculator Database (optical-information-processing-calculator-signature).
Run: python3 demo-optical-information-processing-calculator-signature.py
The calculator computes from the numbers given.
"""
# optical-information-processing-calculator-signature record 1: What An Optical Information Processing Calculator Is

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
    beams = inp.get("beams")
    pixels = inp.get("pixels")
    frames = inp.get("frames")
    bits = inp.get("bits")
    if not _is_whole(beams) or beams < 2 or beams > 1000:
        return {"error": "The beam count must be a whole number from two to one thousand."}
    if not _is_whole(pixels) or pixels < 2 or pixels > 1000000:
        return {"error": "The pixel count must be a whole number from two to one million."}
    if not _is_whole(frames) or frames < 2 or frames > 10000:
        return {"error": "The frame count must be a whole number from two to ten thousand."}
    if not _is_whole(bits) or bits < 2 or bits > 10000000:
        return {"error": "The bit count must be a whole number from two to ten million."}
    pixels_per_beam = _r5(inp.get("pixels") / inp.get("beams") if inp.get("beams") > 0 else 0)
    bits_per_pixel = _r5(inp.get("bits") / inp.get("pixels") if inp.get("pixels") > 0 else 0)
    frames_per_beam = _r5(inp.get("frames") / inp.get("beams") if inp.get("beams") > 0 else 0)
    total_signals = _r5(inp.get("pixels") + inp.get("bits"))
    return {"beams": beams, "pixels": pixels, "frames": frames, "bits": bits, "pixels_per_beam": pixels_per_beam, "bits_per_pixel": bits_per_pixel, "frames_per_beam": frames_per_beam, "total_signals": total_signals}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('beams'))}, {_fmt(inp.get('pixels'))}, {_fmt(inp.get('frames'))}, and {_fmt(inp.get('bits'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The pixels per beam is {_fmt(res['pixels_per_beam'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The pixels per beam are the pixels over the beams, which is {_fmt(res['pixels_per_beam'])}." , f"The bits per pixel are the bits over the pixels, which is {_fmt(res['bits_per_pixel'])}." , f"The frames per beam are the frames over the beams, which is {_fmt(res['frames_per_beam'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the pixels per beam times the beams gives {_fmt(_r5(res['pixels_per_beam'] * (inp.get('beams'))))} which is the pixel count." 
def alt_agrees(inp, res):
    return abs(_r5(res['pixels_per_beam'] * (inp.get('beams'))) - (inp.get('pixels'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"pixels per beam {_fmt(res['pixels_per_beam'])}", f"bits per pixel {_fmt(res['bits_per_pixel'])}", f"frames per beam {_fmt(res['frames_per_beam'])}", f"total signals {_fmt(res['total_signals'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'beams': rng.randrange(2, 1001), 'pixels': rng.randrange(2, 1000001), 'frames': rng.randrange(2, 10001), 'bits': rng.randrange(2, 10000001)}
        res = calc_compute(vs)
        if "error" not in res and res["pixels_per_beam"] > 1000.0:
            over += 1
    return f'100 seeded sets: {over} have a pixels per beam above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'beams': 10, 'pixels': 10000, 'frames': 100, 'bits': 1000000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

