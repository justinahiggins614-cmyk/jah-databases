"""Demo program for the 3D Rendering Calculator Database (3d-rendering-calculator-signature).
Run: python3 demo-3d-rendering-calculator-signature.py
The calculator computes from the numbers given.
"""
# 3d-rendering-calculator-signature record 1: What A 3D Rendering Calculator Is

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
    v = inp.get("triangles")
    if not _is_whole(v) or v < 1 or v > 10000000:
        return {"error": "The triangles must be a whole number from one to ten million."}
    triangles = int(v)
    v = inp.get("megapixels")
    if not _is_num(v) or v < 0.1 or v > 100:
        return {"error": "The picture size must be a number from one tenth to one hundred megapixels."}
    megapixels = v
    v = inp.get("samples_per_pixel")
    if not _is_whole(v) or v < 1 or v > 1024:
        return {"error": "The samples per pixel must be a whole number from one to one thousand and twenty-four."}
    samples_per_pixel = int(v)
    v = inp.get("target_fps")
    if not _is_num(v) or v < 1 or v > 240:
        return {"error": "The target frame rate must be a number from one to two hundred and forty frames per second."}
    target_fps = v

    total_samples = megapixels * 1000000.0 * samples_per_pixel
    render_time_s = triangles * samples_per_pixel * 0.000001
    frames_per_hour = 3600.0 / render_time_s
    frame_budget_ms = 1000.0 / target_fps

    res = {"triangles": triangles, "megapixels": megapixels, "samples_per_pixel": samples_per_pixel, "target_fps": target_fps}
    res["total_samples"] = _r5(total_samples)
    res["render_time_s"] = _r5(render_time_s)
    res["frames_per_hour"] = _r5(frames_per_hour)
    res["frame_budget_ms"] = _r5(frame_budget_ms)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("triangles " + _fmt(res["triangles"]) + " triangles")
    parts.append("picture size " + _fmt(res["megapixels"]) + " megapixels")
    parts.append("samples per pixel " + _fmt(res["samples_per_pixel"]) + " samples")
    parts.append("target frame rate " + _fmt(res["target_fps"]) + " frames per second")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("triangles " + _fmt(inp.get("triangles")) + " triangles")
    parts.append("picture size " + _fmt(inp.get("megapixels")) + " megapixels")
    parts.append("samples per pixel " + _fmt(inp.get("samples_per_pixel")) + " samples")
    parts.append("target frame rate " + _fmt(inp.get("target_fps")) + " frames per second")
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
    return [f"total samples {_fmt(res['total_samples'])} samples", f"render time {_fmt(res['render_time_s'])} seconds", f"frames per hour {_fmt(res['frames_per_hour'])} frames", f"frame budget {_fmt(res['frame_budget_ms'])} milliseconds"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["total_samples"] > 1000000:
            over += 1
    return f"100 seeded 3d rendering totals: {over} with total samples over 1000000 and {100 - over} at or under it."

TABLES = {'triangles': [1000, 100000, 500000, 1000000], 'megapixels': [0.5, 1, 2, 8], 'samples_per_pixel': [1, 4, 16, 64], 'target_fps': [24, 30, 60, 120]}

inputs = {'triangles': 100000, 'megapixels': 2, 'samples_per_pixel': 16, 'target_fps': 60}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

