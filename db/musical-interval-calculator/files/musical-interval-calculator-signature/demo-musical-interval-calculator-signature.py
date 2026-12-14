"""Demo program for the Musical Interval Calculator Database (musical-interval-calculator-signature).
Run: python3 demo-musical-interval-calculator-signature.py
The calculator computes from the numbers given.
"""
# musical-interval-calculator-signature record 1: What A Musical Interval Calculator Is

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
    v = inp.get("freq_low_hz")
    if not _is_num(v) or v < 20 or v > 20000:
        return {"error": "The lower frequency must be a number from twenty to twenty thousand hertz."}
    freq_low_hz = v
    v = inp.get("freq_high_hz")
    if not _is_num(v) or v < 20 or v > 20000:
        return {"error": "The higher frequency must be a number from twenty to twenty thousand hertz."}
    freq_high_hz = v

    ratio = freq_high_hz / freq_low_hz
    cents = 1200.0 * math.log2(ratio)
    semitones = cents / 100.0
    octaves = math.log2(ratio)

    res = {"freq_low_hz": freq_low_hz, "freq_high_hz": freq_high_hz}
    res["ratio"] = _r5(ratio)
    res["cents"] = _r5(cents)
    res["semitones"] = _r5(semitones)
    res["octaves"] = _r5(octaves)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("lower frequency " + _fmt(res["freq_low_hz"]) + " hertz")
    parts.append("higher frequency " + _fmt(res["freq_high_hz"]) + " hertz")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("lower frequency " + _fmt(inp.get("freq_low_hz")) + " hertz")
    parts.append("higher frequency " + _fmt(inp.get("freq_high_hz")) + " hertz")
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
    return [f"frequency ratio {_fmt(res['ratio'])} to one", f"interval in cents {_fmt(res['cents'])} cents", f"interval in semitones {_fmt(res['semitones'])} semitones", f"interval in octaves {_fmt(res['octaves'])} octaves"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["ratio"] > 1:
            over += 1
    return f"100 seeded musical intervals: {over} with frequency ratio over 1 and {100 - over} at or under it."

TABLES = {'freq_low_hz': [110, 220, 440, 880], 'freq_high_hz': [110, 220, 440, 880, 1320]}

inputs = {'freq_low_hz': 440, 'freq_high_hz': 880}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

