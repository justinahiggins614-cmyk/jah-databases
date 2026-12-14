"""Demo program for the Digital Signal Calculator Database (digital-signal-calculator-signature).
Run: python3 demo-digital-signal-calculator-signature.py
The calculator computes from the numbers given.
"""
# digital-signal-calculator-signature record 1: What A Digital Signal Calculator Is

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
    v = inp.get("sample_rate_hz")
    if not _is_whole(v) or v < 1 or v > 192000:
        return {"error": "The sample rate must be a whole number from one to one hundred and ninety-two thousand hertz."}
    sample_rate_hz = int(v)
    v = inp.get("duration_s")
    if not _is_num(v) or v < 0 or v > 3600:
        return {"error": "The duration must be a number from zero to three thousand six hundred seconds."}
    duration_s = v
    v = inp.get("bits_per_sample")
    if not _is_whole(v) or v < 1 or v > 32:
        return {"error": "The bits per sample must be a whole number from one to thirty-two."}
    bits_per_sample = int(v)
    v = inp.get("channels")
    if not _is_whole(v) or v < 1 or v > 16:
        return {"error": "The channels must be a whole number from one to sixteen."}
    channels = int(v)

    nyquist_hz = sample_rate_hz / 2.0
    samples_per_channel = sample_rate_hz * duration_s
    total_samples = samples_per_channel * channels
    file_size_mb = total_samples * bits_per_sample / 8.0 / 1000000.0

    res = {"sample_rate_hz": sample_rate_hz, "duration_s": duration_s, "bits_per_sample": bits_per_sample, "channels": channels}
    res["nyquist_hz"] = _r5(nyquist_hz)
    res["samples_per_channel"] = _r5(samples_per_channel)
    res["total_samples"] = _r5(total_samples)
    res["file_size_mb"] = _r5(file_size_mb)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("sample rate " + _fmt(res["sample_rate_hz"]) + " hertz")
    parts.append("duration " + _fmt(res["duration_s"]) + " seconds")
    parts.append("bits per sample " + _fmt(res["bits_per_sample"]) + " bits")
    parts.append("channels " + _fmt(res["channels"]) + " channels")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("sample rate " + _fmt(inp.get("sample_rate_hz")) + " hertz")
    parts.append("duration " + _fmt(inp.get("duration_s")) + " seconds")
    parts.append("bits per sample " + _fmt(inp.get("bits_per_sample")) + " bits")
    parts.append("channels " + _fmt(inp.get("channels")) + " channels")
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
    return [f"Nyquist frequency {_fmt(res['nyquist_hz'])} hertz", f"samples per channel {_fmt(res['samples_per_channel'])} samples", f"total samples {_fmt(res['total_samples'])} samples", f"file size {_fmt(res['file_size_mb'])} megabytes"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["nyquist_hz"] > 1000000:
            over += 1
    return f"100 seeded digital signal totals: {over} with Nyquist frequency over 1000000 and {100 - over} at or under it."

TABLES = {'sample_rate_hz': [8000, 22050, 44100, 48000], 'duration_s': [0, 1, 60, 600], 'bits_per_sample': [8, 16, 24, 32], 'channels': [1, 2, 4, 8]}

inputs = {'sample_rate_hz': 44100, 'duration_s': 60, 'bits_per_sample': 16, 'channels': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

