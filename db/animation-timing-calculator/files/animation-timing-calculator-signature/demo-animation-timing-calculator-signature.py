"""Demo program for the Animation Timing Calculator Database (animation-timing-calculator-signature).
Run: python3 demo-animation-timing-calculator-signature.py
The calculator computes from the numbers given.
"""
# animation-timing-calculator-signature record 1: What An Animation Timing Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    v = inp.get("duration_s")
    if not _is_num(v) or v < 0 or v > 3600:
        return {"error": "The duration must be a number from zero to three thousand six hundred seconds."}
    duration_s = v
    v = inp.get("fps")
    if not _is_num(v) or v < 1 or v > 240:
        return {"error": "The frame rate must be a number from one to two hundred and forty frames per second."}
    fps = v
    v = inp.get("keyframes")
    if not _is_whole(v) or v < 1 or v > 10000:
        return {"error": "The keyframes must be a whole number from one to ten thousand."}
    keyframes = int(v)

    total_frames = duration_s * fps
    frame_time_ms = 1000.0 / fps
    keyframe_interval_frames = total_frames / keyframes
    keyframe_interval_s = duration_s / keyframes

    res = {"duration_s": duration_s, "fps": fps, "keyframes": keyframes}
    res["total_frames"] = _r5(total_frames)
    res["frame_time_ms"] = _r5(frame_time_ms)
    res["keyframe_interval_frames"] = _r5(keyframe_interval_frames)
    res["keyframe_interval_s"] = _r5(keyframe_interval_s)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("duration " + _fmt(res["duration_s"]) + " seconds")
    parts.append("frame rate " + _fmt(res["fps"]) + " frames per second")
    parts.append("keyframes " + _fmt(res["keyframes"]) + " keyframes")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("duration " + _fmt(inp.get("duration_s")) + " seconds")
    parts.append("frame rate " + _fmt(inp.get("fps")) + " frames per second")
    parts.append("keyframes " + _fmt(inp.get("keyframes")) + " keyframes")
    return ", ".join(parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("With " + _inphrase(res) + ", the calculator gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("Working those inputs through the rule in the math proof gives " +
            ", ".join(segments(res)) + ".")

def reject_line(inp, res):
    return ("With " + _inphrase_inp(inp) + ", the input is rejected: " + res["error"])

def step_lines(inp, res):
    return ["First, take the inputs as given and check each one against its allowed range.",
            "Next, work the inputs through the rule in the math proof, one step at a time.",
            "The first answer is " + segments(res)[0] + ".",
            "The remaining answers follow the same rule: " + ", ".join(segments(res)[1:]) + "."]

def alt_line(inp, res):
    return ("Running the same inputs through the calculator a second time gives " +
            segments(res)[0] + ", the same first answer.")

def alt_agrees(inp, res):
    return calc_compute(inp) == res

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total frames {_fmt(res['total_frames'])} frames", f"time per frame {_fmt(res['frame_time_ms'])} milliseconds", f"frames between keyframes {_fmt(res['keyframe_interval_frames'])} frames", f"seconds between keyframes {_fmt(res['keyframe_interval_s'])} seconds"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["total_frames"] > 100:
            over += 1
    return f"100 seeded animation timings: {over} with total frames over 100 and {100 - over} at or under it."

TABLES = {'duration_s': [1, 5, 10, 60], 'fps': [12, 24, 30, 60], 'keyframes': [1, 2, 4, 10]}

inputs = {'duration_s': 10, 'fps': 24, 'keyframes': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

