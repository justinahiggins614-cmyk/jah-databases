"""Demo program for the Duration Calculator Database (duration-calculator-signature).
Run: python3 demo-duration-calculator-signature.py
The calculator computes from the numbers given.
"""
# duration-calculator-signature record 1: What A Duration Calculator Is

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
    v = inp.get("start_minutes")
    if not _is_num(v) or v < 0 or v > 1439:
        return {"error": "The start time must be a number from zero to one thousand four hundred and thirty-nine minutes after midnight."}
    start_minutes = v
    v = inp.get("end_minutes")
    if not _is_num(v) or v < 0 or v > 1439:
        return {"error": "The end time must be a number from zero to one thousand four hundred and thirty-nine minutes after midnight."}
    end_minutes = v

    total_minutes = (end_minutes - start_minutes + 1440.0) % 1440.0
    duration_hours = total_minutes / 60.0
    duration_seconds = total_minutes * 60.0
    wraps_next_day = 1.0 if end_minutes < start_minutes else 0.0

    res = {"start_minutes": start_minutes, "end_minutes": end_minutes}
    res["total_minutes"] = _r5(total_minutes)
    res["duration_hours"] = _r5(duration_hours)
    res["duration_seconds"] = _r5(duration_seconds)
    res["wraps_next_day"] = _r5(wraps_next_day)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("start time " + _fmt(res["start_minutes"]) + " minutes after midnight")
    parts.append("end time " + _fmt(res["end_minutes"]) + " minutes after midnight")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("start time " + _fmt(inp.get("start_minutes")) + " minutes after midnight")
    parts.append("end time " + _fmt(inp.get("end_minutes")) + " minutes after midnight")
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
    return [f"total minutes {_fmt(res['total_minutes'])} minutes", f"duration in hours {_fmt(res['duration_hours'])} hours", f"duration in seconds {_fmt(res['duration_seconds'])} seconds", f"wraps past midnight {_fmt(res['wraps_next_day'])} one for yes, zero for no"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["total_minutes"] > 60:
            over += 1
    return f"100 seeded durations: {over} with total minutes over 60 and {100 - over} at or under it."

TABLES = {'start_minutes': [0, 300, 600, 1200], 'end_minutes': [0, 300, 600, 1439]}

inputs = {'start_minutes': 300, 'end_minutes': 600}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

