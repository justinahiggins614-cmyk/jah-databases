"""Demo program for the Media Encoding Calculator Database (media-encoding-calculator-signature).
Run: python3 demo-media-encoding-calculator-signature.py
The calculator computes from the numbers given.
"""
# media-encoding-calculator-signature record 1: What A Media Encoding Calculator Is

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
    if not _is_num(v) or v < 0 or v > 36000:
        return {"error": "The duration must be a number from zero to thirty-six thousand seconds."}
    duration_s = v
    v = inp.get("video_bitrate_kbps")
    if not _is_num(v) or v < 1 or v > 100000:
        return {"error": "The video bitrate must be a number from one to one hundred thousand kilobits per second."}
    video_bitrate_kbps = v
    v = inp.get("audio_bitrate_kbps")
    if not _is_num(v) or v < 1 or v > 1000:
        return {"error": "The audio bitrate must be a number from one to one thousand kilobits per second."}
    audio_bitrate_kbps = v
    v = inp.get("overhead_percent")
    if not _is_num(v) or v < 0 or v > 50:
        return {"error": "The overhead must be a number from zero to fifty percent."}
    overhead_percent = v

    video_size_mb = duration_s * video_bitrate_kbps / 8.0 / 1000.0
    audio_size_mb = duration_s * audio_bitrate_kbps / 8.0 / 1000.0
    total_size_mb = (video_size_mb + audio_size_mb) * (1.0 + overhead_percent / 100.0)
    total_bitrate_kbps = video_bitrate_kbps + audio_bitrate_kbps

    res = {"duration_s": duration_s, "video_bitrate_kbps": video_bitrate_kbps, "audio_bitrate_kbps": audio_bitrate_kbps, "overhead_percent": overhead_percent}
    res["video_size_mb"] = _r5(video_size_mb)
    res["audio_size_mb"] = _r5(audio_size_mb)
    res["total_size_mb"] = _r5(total_size_mb)
    res["total_bitrate_kbps"] = _r5(total_bitrate_kbps)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("duration " + _fmt(res["duration_s"]) + " seconds")
    parts.append("video bitrate " + _fmt(res["video_bitrate_kbps"]) + " kilobits per second")
    parts.append("audio bitrate " + _fmt(res["audio_bitrate_kbps"]) + " kilobits per second")
    parts.append("overhead " + _fmt(res["overhead_percent"]) + " percent")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("duration " + _fmt(inp.get("duration_s")) + " seconds")
    parts.append("video bitrate " + _fmt(inp.get("video_bitrate_kbps")) + " kilobits per second")
    parts.append("audio bitrate " + _fmt(inp.get("audio_bitrate_kbps")) + " kilobits per second")
    parts.append("overhead " + _fmt(inp.get("overhead_percent")) + " percent")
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
    return [f"video size {_fmt(res['video_size_mb'])} megabytes", f"audio size {_fmt(res['audio_size_mb'])} megabytes", f"total size {_fmt(res['total_size_mb'])} megabytes", f"total bitrate {_fmt(res['total_bitrate_kbps'])} kilobits per second"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["video_size_mb"] > 100:
            over += 1
    return f"100 seeded media encoding sizes: {over} with video size over 100 and {100 - over} at or under it."

TABLES = {'duration_s': [0, 60, 600, 3600], 'video_bitrate_kbps': [1000, 2500, 5000, 10000], 'audio_bitrate_kbps': [64, 128, 192, 320], 'overhead_percent': [0, 2, 5, 10]}

inputs = {'duration_s': 600, 'video_bitrate_kbps': 5000, 'audio_bitrate_kbps': 192, 'overhead_percent': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

