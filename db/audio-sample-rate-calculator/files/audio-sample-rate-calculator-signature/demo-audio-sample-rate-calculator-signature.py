"""Demo program for the Audio Sample Rate Calculator Database (audio-sample-rate-calculator-signature).
Run: python3 demo-audio-sample-rate-calculator-signature.py
The calculator computes from the numbers given.
"""
# audio-sample-rate-calculator-signature record 1: What An Audio Sample Rate Calculator Is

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
    if not _is_num(v) or v < 8000 or v > 192000:
        return {"error": "The sample rate must be a number from eight thousand to one hundred and ninety-two thousand hertz."}
    sample_rate_hz = v
    v = inp.get("duration_seconds")
    if not _is_num(v) or v < 0 or v > 3600:
        return {"error": "The duration must be a number from zero to three thousand six hundred seconds."}
    duration_seconds = v
    v = inp.get("bit_depth")
    if not _is_num(v) or v < 8 or v > 32:
        return {"error": "The bit depth must be a number from eight to thirty-two bits."}
    bit_depth = v
    v = inp.get("channels")
    if not _is_num(v) or v < 1 or v > 8:
        return {"error": "The channel count must be a number from one to eight."}
    channels = v

    nyquist_hz = sample_rate_hz / 2.0
    total_samples = sample_rate_hz * duration_seconds
    file_size_bytes = sample_rate_hz * duration_seconds * bit_depth / 8.0 * channels
    file_size_mb = file_size_bytes / 1048576.0

    res = {"sample_rate_hz": sample_rate_hz, "duration_seconds": duration_seconds, "bit_depth": bit_depth, "channels": channels}
    res["nyquist_hz"] = _r5(nyquist_hz)
    res["total_samples"] = _r5(total_samples)
    res["file_size_bytes"] = _r5(file_size_bytes)
    res["file_size_mb"] = _r5(file_size_mb)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("sample rate " + _fmt(res["sample_rate_hz"]) + " hertz")
    parts.append("duration " + _fmt(res["duration_seconds"]) + " seconds")
    parts.append("bit depth " + _fmt(res["bit_depth"]) + " bits")
    parts.append("channels " + _fmt(res["channels"]) + " channels")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("sample rate " + _fmt(inp.get("sample_rate_hz")) + " hertz")
    parts.append("duration " + _fmt(inp.get("duration_seconds")) + " seconds")
    parts.append("bit depth " + _fmt(inp.get("bit_depth")) + " bits")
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
    return [f"Nyquist frequency {_fmt(res['nyquist_hz'])} hertz", f"total samples {_fmt(res['total_samples'])} samples", f"file size {_fmt(res['file_size_bytes'])} bytes", f"file size {_fmt(res['file_size_mb'])} megabytes"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["nyquist_hz"] > 10000:
            over += 1
    return f"100 seeded audio sample rates: {over} with Nyquist frequency over 10000 and {100 - over} at or under it."

TABLES = {'sample_rate_hz': [8000, 22050, 44100, 48000], 'duration_seconds': [0, 10, 60, 180], 'bit_depth': [8, 16, 24, 32], 'channels': [1, 2]}

inputs = {'sample_rate_hz': 44100, 'duration_seconds': 180, 'bit_depth': 16, 'channels': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

