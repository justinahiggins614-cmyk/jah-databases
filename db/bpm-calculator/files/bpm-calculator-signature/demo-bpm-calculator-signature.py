"""Demo program for the BPM Calculator Database (bpm-calculator-signature).
Run: python3 demo-bpm-calculator-signature.py
The calculator computes from the numbers given.
"""
# bpm-calculator-signature record 1: What A BPM Calculator Is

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

def _mround(v):
    # JS Math.round as an integer: round half up, toward +infinity on a tie.
    # Never use Python round() here (banker's rounding diverges on .5).
    return int(math.floor(float(v) + 0.5))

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

def _segline(label, val, unit):
    s = f"{label} {_fmt(val)}"
    return s + (" " + unit if unit else "")


def calc_compute(inp):
    v = inp.get("bpm")
    if not _is_num(v) or v < 20 or v > 300:
        return {"error": "The tempo must be a number from twenty to three hundred beats per minute."}
    bpm = v
    v = inp.get("beats")
    if not _is_whole(v) or v < 0 or v > 10000:
        return {"error": "The beats must be a whole number from zero to ten thousand."}
    beats = int(v)

    seconds_per_beat = 60.0 / bpm
    ms_per_beat = 60000.0 / bpm
    beats_per_hour = bpm * 60.0
    total_seconds = beats * 60.0 / bpm
    seconds_per_bar = 4.0 * 60.0 / bpm

    res = {"bpm": bpm, "beats": beats}
    res["seconds_per_beat"] = _r5(seconds_per_beat)
    res["ms_per_beat"] = _r5(ms_per_beat)
    res["beats_per_hour"] = _r5(beats_per_hour)
    res["total_seconds"] = _r5(total_seconds)
    res["seconds_per_bar"] = _r5(seconds_per_bar)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("tempo " + _fmt(res["bpm"]) + " beats per minute")
    parts.append("beats " + _fmt(res["beats"]) + " beats")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("tempo " + _fmt(inp.get("bpm")) + " beats per minute")
    parts.append("beats " + _fmt(inp.get("beats")) + " beats")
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
    return [_segline("seconds per beat", res['seconds_per_beat'], "seconds"), _segline("milliseconds per beat", res['ms_per_beat'], "milliseconds"), _segline("beats per hour", res['beats_per_hour'], "beats"), _segline("total time", res['total_seconds'], "seconds"), _segline("seconds per bar", res['seconds_per_bar'], "seconds")]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["seconds_per_beat"] > 0.5:
            over += 1
    return f"100 seeded bpm beat times: {over} with seconds per beat over 0.5 and {100 - over} at or under it."

TABLES = {'bpm': [60, 120, 180, 240], 'beats': [0, 32, 240, 480]}

inputs = {'bpm': 120, 'beats': 240}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

