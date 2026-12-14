"""Demo program for the Signal Processing Calculator Database (signal-processing-calculator-signature).
Run: python3 demo-signal-processing-calculator-signature.py
The calculator computes from the numbers given.
"""
# signal-processing-calculator-signature record 1: What A Signal Processing Calculator Is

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
    # recomputable from its printed inputs.
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    f = inp.get("signal_freq_hz")
    fs = inp.get("sampling_freq_hz")
    n = inp.get("sample_count")
    a = inp.get("amplitude")
    if not _is_num(f) or f <= 0:
        return {"error": "The signal frequency must be a number larger than zero."}
    if not _is_num(fs) or fs <= 0:
        return {"error": "The sampling frequency must be a number larger than zero."}
    if not _is_whole(n) or n < 1:
        return {"error": "The sample count must be a whole number of one or more."}
    if not _is_num(a) or a < 0:
        return {"error": "The amplitude must be a number zero or larger."}
    aliasing = "aliasing" if fs <= 2.0 * f else "no aliasing"
    return {"signal_freq_hz": f, "sampling_freq_hz": fs,
            "sample_count": int(n), "amplitude": a,
            "nyquist_freq_hz": _r5(fs / 2.0),
            "samples_per_cycle": _r5(fs / f),
            "duration_s": _r5(n / fs),
            "aliasing": aliasing}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A signal of " + _fmt(res["signal_freq_hz"]) + " hertz sampled at " +
            _fmt(res["sampling_freq_hz"]) + " hertz, " + _fmt(res["sample_count"]) +
            " samples at amplitude " + _fmt(res["amplitude"]) + ", gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The Nyquist frequency is half the sampling frequency: half of " +
            _fmt(res["sampling_freq_hz"]) + " is " + _fmt(res["nyquist_freq_hz"]) +
            " hertz, and the signal must sit below it.")

def reject_line(inp, res):
    return (f"A signal of {_fmt(inp.get('signal_freq_hz'))} hertz sampled at "
            f"{_fmt(inp.get('sampling_freq_hz'))} hertz, "
            f"{_fmt(inp.get('sample_count'))} samples at amplitude "
            f"{_fmt(inp.get('amplitude'))}, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Eight thousand hertz sampled means a Nyquist frequency of four thousand hertz.",
            "Eight thousand over one thousand is eight samples per cycle.",
            "Eight hundred samples at eight thousand hertz take 0.1 seconds.",
            "Eight thousand hertz is more than twice one thousand hertz, so there is no aliasing."]

def alt_line(inp, res):
    return ("The samples per cycle times the signal frequency is " +
            _fmt(res["samples_per_cycle"] * res["signal_freq_hz"]) +
            " hertz, the sampling frequency again.")

def alt_agrees(inp, res):
    return abs(res["samples_per_cycle"] * res["signal_freq_hz"] - res["sampling_freq_hz"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"Nyquist frequency {_fmt(res['nyquist_freq_hz'])} Hz",
            f"samples per cycle {_fmt(res['samples_per_cycle'])}",
            f"duration {_fmt(res['duration_s'])} s",
            f"{res['aliasing']}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.choice([100, 440, 1000, 2000, 5000])
        fs = rng.choice([8000, 16000, 44100, 48000])
        if fs > 2.0 * f:
            over += 1
    return f"100 seeded signals: {over} sampled fast enough to avoid aliasing and {100 - over} not."

inputs = {'signal_freq_hz': 1000, 'sampling_freq_hz': 8000, 'sample_count': 800, 'amplitude': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

