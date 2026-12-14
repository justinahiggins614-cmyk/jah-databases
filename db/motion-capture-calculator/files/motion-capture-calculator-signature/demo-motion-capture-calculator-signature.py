"""Demo program for the Motion Capture Calculator Database (motion-capture-calculator-signature).
Run: python3 demo-motion-capture-calculator-signature.py
The calculator computes from the numbers given.
"""
# motion-capture-calculator-signature record 1: What A Motion Capture Calculator Is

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
    markers = inp.get("markers")
    frames = inp.get("frames")
    fps = inp.get("fps")
    bpm = inp.get("bytes_per_marker")
    if not _is_whole(markers) or markers < 1 or markers > 10000:
        return {"error": "The markers must be a whole number from one to ten thousand."}
    if not _is_whole(frames) or frames < 1 or frames > 1000000:
        return {"error": "The frames must be a whole number from one to one million."}
    if not _is_whole(fps) or fps < 1 or fps > 1000:
        return {"error": "The frames per second must be a whole number from one to one thousand."}
    if not _is_whole(bpm) or bpm < 1 or bpm > 1000:
        return {"error": "The bytes per marker must be a whole number from one to one thousand."}
    markers = int(markers)
    frames = int(frames)
    fps = int(fps)
    bpm = int(bpm)
    samples = _r5(markers * frames)
    duration = _r5(frames / fps)
    total_bytes = _r5(samples * bpm)
    size_mb = _r5(total_bytes / 1048576)
    return {"markers": markers, "frames": frames, "fps": fps,
            "bytes_per_marker": bpm, "samples": samples, "duration_s": duration,
            "total_bytes": total_bytes, "size_mb": size_mb}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('markers'))} markers, {_fmt(inp.get('frames'))} frames, "
            f"{_fmt(inp.get('fps'))} frames per second, and {_fmt(inp.get('bytes_per_marker'))} bytes per marker")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The samples are the markers times the frames, which is "
            f"{_fmt(res['markers'])} times {_fmt(res['frames'])}, which is "
            f"{_fmt(res['samples'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The samples are {_fmt(inp.get('markers'))} times {_fmt(inp.get('frames'))}, which is {_fmt(res['samples'])}.",
            f"The duration is {_fmt(inp.get('frames'))} over {_fmt(inp.get('fps'))}, which is {_fmt(res['duration_s'])} seconds.",
            f"The size is {_fmt(res['total_bytes'])} bytes over one million forty eight thousand five hundred seventy six, which is {_fmt(res['size_mb'])} megabytes."]

def alt_line(inp, res):
    return (f"Work it from the duration: {_fmt(res['frames'])} over {_fmt(res['fps'])} "
            f"is {_fmt(res['duration_s'])}, the duration in seconds.")

def alt_agrees(inp, res):
    return _r5(res["frames"] / res["fps"]) == res["duration_s"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"samples {_fmt(res['samples'])}",
            f"duration {_fmt(res['duration_s'])} seconds",
            f"total bytes {_fmt(res['total_bytes'])}",
            f"size {_fmt(res['size_mb'])} megabytes"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        markers = rng.randrange(10, 101)
        frames = rng.randrange(1000, 10001)
        bpm = rng.randrange(8, 17)
        samples = _r5(markers * frames)
        if _r5(_r5(samples * bpm) / 1048576) > 10:
            over += 1
    return f"100 seeded captures: {over} use over ten megabytes and {100 - over} use ten megabytes or less."

inputs = {'markers': 40, 'frames': 3600, 'fps': 120, 'bytes_per_marker': 12}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

