"""Demo program for the Path Tracing Calculator Database (path-tracing-calculator-signature).
Run: python3 demo-path-tracing-calculator-signature.py
The calculator computes from the numbers given.
"""
# path-tracing-calculator-signature record 1: What A Path Tracing Calculator Is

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
    pixels = inp.get("pixels")
    spp = inp.get("samples_per_pixel")
    bounces = inp.get("bounces")
    if not _is_whole(pixels) or pixels < 1 or pixels > 10000000:
        return {"error": "The pixels must be a whole number from one to ten million."}
    if not _is_whole(spp) or spp < 1 or spp > 10000:
        return {"error": "The samples per pixel must be a whole number from one to ten thousand."}
    if not _is_whole(bounces) or bounces < 0 or bounces > 100:
        return {"error": "The bounces must be a whole number from zero to one hundred."}
    pixels = int(pixels)
    spp = int(spp)
    bounces = int(bounces)
    paths = _r5(pixels * spp)
    segments = _r5(paths * (bounces + 1))
    bounces_total = _r5(paths * bounces)
    return {"pixels": pixels, "samples_per_pixel": spp, "bounces": bounces,
            "total_paths": paths, "segments": segments, "total_bounces": bounces_total}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('pixels'))} pixels at {_fmt(inp.get('samples_per_pixel'))} samples per pixel "
            f"with {_fmt(inp.get('bounces'))} bounces")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total paths are the pixels times the samples per pixel, which is "
            f"{_fmt(res['pixels'])} times {_fmt(res['samples_per_pixel'])}, which is "
            f"{_fmt(res['total_paths'])} paths.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total paths are {_fmt(inp.get('pixels'))} times {_fmt(inp.get('samples_per_pixel'))}, which is {_fmt(res['total_paths'])} paths.",
            f"The segments are {_fmt(res['total_paths'])} times {_fmt(inp.get('bounces'))} plus one, which is {_fmt(res['segments'])} segments.",
            f"The total bounces are {_fmt(res['total_paths'])} times {_fmt(inp.get('bounces'))}, which is {_fmt(res['total_bounces'])} bounces."]

def alt_line(inp, res):
    return (f"Work it from the paths: {_fmt(res['total_paths'])} times {_fmt(res['bounces'])} plus one "
            f"is {_fmt(res['segments'])}, the segments.")

def alt_agrees(inp, res):
    return _r5(res["total_paths"] * (res["bounces"] + 1)) == res["segments"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total paths {_fmt(res['total_paths'])}",
            f"segments {_fmt(res['segments'])}",
            f"total bounces {_fmt(res['total_bounces'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        pixels = rng.randrange(100, 10001)
        spp = rng.randrange(1, 257)
        paths = _r5(pixels * spp)
        if paths > 1000000:
            over += 1
    return f"100 seeded scenes: {over} with over one million total paths and {100 - over} at or under it."

inputs = {'pixels': 1000, 'samples_per_pixel': 256, 'bounces': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

