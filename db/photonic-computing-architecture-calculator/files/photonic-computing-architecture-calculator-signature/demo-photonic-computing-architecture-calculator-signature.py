"""Demo program for the Photonic Computing Architecture Calculator Database (photonic-computing-architecture-calculator-signature).
Run: python3 demo-photonic-computing-architecture-calculator-signature.py
The calculator computes from the numbers given.
"""
# photonic-computing-architecture-calculator-signature record 1: What A Photonic Computing Architecture Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    channels = inp.get("channels")
    wavelengths = inp.get("wavelengths")
    modulators = inp.get("modulators")
    chips = inp.get("chips")
    if not _is_whole(channels) or channels < 2 or channels > 1000:
        return {"error": "The channel count must be a whole number from two to one thousand."}
    if not _is_whole(wavelengths) or wavelengths < 2 or wavelengths > 10000:
        return {"error": "The wavelength count must be a whole number from two to ten thousand."}
    if not _is_whole(modulators) or modulators < 2 or modulators > 100000:
        return {"error": "The modulator count must be a whole number from two to one hundred thousand."}
    if not _is_whole(chips) or chips < 2 or chips > 100:
        return {"error": "The chip count must be a whole number from two to one hundred."}
    wavelengths_per_channel = _r5(inp.get("wavelengths") / inp.get("channels") if inp.get("channels") > 0 else 0)
    modulators_per_channel = _r5(inp.get("modulators") / inp.get("channels") if inp.get("channels") > 0 else 0)
    chips_per_channel = _r5(inp.get("chips") / inp.get("channels") if inp.get("channels") > 0 else 0)
    total_devices = _r5(inp.get("modulators") + inp.get("channels"))
    return {"channels": channels, "wavelengths": wavelengths, "modulators": modulators, "chips": chips, "wavelengths_per_channel": wavelengths_per_channel, "modulators_per_channel": modulators_per_channel, "chips_per_channel": chips_per_channel, "total_devices": total_devices}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('channels'))}, {_fmt(inp.get('wavelengths'))}, {_fmt(inp.get('modulators'))}, and {_fmt(inp.get('chips'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavelengths per channel is {_fmt(res['wavelengths_per_channel'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wavelengths per channel are the wavelengths over the channels, which is {_fmt(res['wavelengths_per_channel'])}." , f"The modulators per channel are the modulators over the channels, which is {_fmt(res['modulators_per_channel'])}." , f"The chips per channel are the chips over the channels, which is {_fmt(res['chips_per_channel'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the wavelengths per channel times the channels gives {_fmt(_r5(res['wavelengths_per_channel'] * (inp.get('channels'))))} which is the wavelength count." 
def alt_agrees(inp, res):
    return abs(_r5(res['wavelengths_per_channel'] * (inp.get('channels'))) - (inp.get('wavelengths'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wavelengths per channel {_fmt(res['wavelengths_per_channel'])}", f"modulators per channel {_fmt(res['modulators_per_channel'])}", f"chips per channel {_fmt(res['chips_per_channel'])}", f"total devices {_fmt(res['total_devices'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'channels': rng.randrange(2, 1001), 'wavelengths': rng.randrange(2, 10001), 'modulators': rng.randrange(2, 100001), 'chips': rng.randrange(2, 101)}
        res = calc_compute(vs)
        if "error" not in res and res["wavelengths_per_channel"] > 2.0:
            over += 1
    return f'100 seeded sets: {over} have a wavelengths per channel above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'channels': 40, 'wavelengths': 80, 'modulators': 160, 'chips': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

