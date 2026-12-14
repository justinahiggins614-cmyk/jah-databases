"""Demo program for the Rendering Time Calculator Database (rendering-time-calculator-signature).
Run: python3 demo-rendering-time-calculator-signature.py
The calculator computes from the numbers given.
"""
# rendering-time-calculator-signature record 1: What A Rendering Time Calculator Is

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
    width = inp.get("width_px")
    height = inp.get("height_px")
    spp = inp.get("samples_per_pixel")
    ms = inp.get("ms_per_sample")
    frames = inp.get("frames")
    if not _is_whole(width) or width < 1 or width > 10000:
        return {"error": "The width must be a whole number from one to ten thousand."}
    if not _is_whole(height) or height < 1 or height > 10000:
        return {"error": "The height must be a whole number from one to ten thousand."}
    if not _is_whole(spp) or spp < 1 or spp > 10000:
        return {"error": "The samples per pixel must be a whole number from one to ten thousand."}
    if not _is_num(ms) or ms < 0.00001 or ms > 1000:
        return {"error": "The milliseconds per sample must be a number from one hundred-thousandth to one thousand."}
    if not _is_whole(frames) or frames < 1 or frames > 10000:
        return {"error": "The frames must be a whole number from one to ten thousand."}
    width = int(width)
    height = int(height)
    spp = int(spp)
    frames = int(frames)
    samples = _r5(width * height * spp)
    time_frame = _r5(samples * ms / 1000)
    total_time = _r5(time_frame * frames)
    return {"width_px": width, "height_px": height, "samples_per_pixel": spp,
            "ms_per_sample": _r5(ms), "frames": frames, "total_samples": samples,
            "time_per_frame_s": time_frame, "total_time_s": total_time}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('width_px'))} by {_fmt(inp.get('height_px'))} pixels at "
            f"{_fmt(inp.get('samples_per_pixel'))} samples per pixel, {_fmt(inp.get('ms_per_sample'))} "
            f"milliseconds per sample, and {_fmt(inp.get('frames'))} frames")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total samples are the width times the height times the samples per pixel, which is "
            f"{_fmt(res['width_px'])} times {_fmt(res['height_px'])} times {_fmt(res['samples_per_pixel'])}, "
            f"which is {_fmt(res['total_samples'])} samples.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total samples are {_fmt(inp.get('width_px'))} times {_fmt(inp.get('height_px'))} times {_fmt(inp.get('samples_per_pixel'))}, which is {_fmt(res['total_samples'])} samples.",
            f"The time per frame is {_fmt(res['total_samples'])} times {_fmt(inp.get('ms_per_sample'))} over one thousand, which is {_fmt(res['time_per_frame_s'])} seconds.",
            f"The total time is {_fmt(res['time_per_frame_s'])} times {_fmt(inp.get('frames'))}, which is {_fmt(res['total_time_s'])} seconds."]

def alt_line(inp, res):
    return (f"Work it from the time per frame: {_fmt(res['time_per_frame_s'])} times "
            f"{_fmt(res['frames'])} is {_fmt(res['total_time_s'])}, the total time.")

def alt_agrees(inp, res):
    return _r5(res["time_per_frame_s"] * res["frames"]) == res["total_time_s"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total samples {_fmt(res['total_samples'])}",
            f"time per frame {_fmt(res['time_per_frame_s'])} seconds",
            f"total time {_fmt(res['total_time_s'])} seconds"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        width = rng.randrange(320, 1921)
        height = rng.randrange(240, 1081)
        spp = rng.randrange(1, 65)
        samples = _r5(width * height * spp)
        if samples > 100000000:
            over += 1
    return f"100 seeded frames: {over} with over one hundred million samples and {100 - over} at or under it."

inputs = {'width_px': 1920, 'height_px': 1080, 'samples_per_pixel': 64, 'ms_per_sample': 0.001, 'frames': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

