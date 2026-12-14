"""Demo program for the Optical Computing Calculator Database (optical-computing-calculator-signature).
Run: python3 demo-optical-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# optical-computing-calculator-signature record 1: What An Optical Computing Calculator Is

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
    l = inp.get("wavelength")
    c = inp.get("channels")
    p = inp.get("power")
    if not _is_whole(l) or l < 380 or l > 2000:
        return {"error": "The wavelength must be a whole number from three hundred and eighty to two thousand."}
    if not _is_whole(c) or c < 1 or c > 1000:
        return {"error": "The channels must be a whole number from one to one thousand."}
    if not _is_whole(p) or p < 1 or p > 100000:
        return {"error": "The power must be a whole number from one to one hundred thousand."}
    l = int(l)
    c = int(c)
    p = int(p)
    freq = _r5(299792.458 / l)
    return {"wavelength": l, "channels": c, "power": p,
            "frequency_thz": freq,
            "photon_energy_ev": _r5(1239.842 / l),
            "throughput": _r5(c * freq),
            "power_per_channel": _r5(p / c)}

def _inputs_phrase(inp):
    return (f"wavelength {_fmt(inp.get('wavelength'))} with {_fmt(inp.get('channels'))} channels "
            f"and power {_fmt(inp.get('power'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The frequency is 299792.458 over {_fmt(inp.get('wavelength'))}, "
            f"which is {_fmt(res['frequency_thz'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The frequency is 299792.458 over {_fmt(inp.get('wavelength'))}, which is {_fmt(res['frequency_thz'])}.",
            f"The photon energy is 1239.842 over {_fmt(inp.get('wavelength'))}, which is {_fmt(res['photon_energy_ev'])}.",
            f"The throughput is {_fmt(inp.get('channels'))} times {_fmt(res['frequency_thz'])}, which is {_fmt(res['throughput'])}."]

def alt_line(inp, res):
    return (f"Divide back: the throughput over the channels are "
            f"{_fmt(res['throughput'])} over {_fmt(inp.get('channels'))}, which is "
            f"{_fmt(_r5(res['throughput'] / int(inp.get('channels'))))}, the frequency.")

def alt_agrees(inp, res):
    return _r5(res["throughput"] / int(inp.get("channels"))) == res["frequency_thz"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"frequency {_fmt(res['frequency_thz'])}",
            f"photon energy {_fmt(res['photon_energy_ev'])}",
            f"throughput {_fmt(res['throughput'])}",
            f"power per channel {_fmt(res['power_per_channel'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        l = rng.randrange(380, 2001)
        if 299792.458 / l > 500:
            over += 1
    return f"100 seeded optical runs: {over} with a frequency over five hundred and {100 - over} at or under it."

inputs = {'wavelength': 800, 'channels': 100, 'power': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

