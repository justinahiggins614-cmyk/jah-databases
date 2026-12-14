"""Demo program for the Training Load Calculator Database (training-load-calculator-signature).
Run: python3 demo-training-load-calculator-signature.py
The calculator computes from the numbers given.
"""
# training-load-calculator-signature record 1: What A Training Load Calculator Is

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
    v = inp.get("duration_min")
    if not _is_num(v) or v < 0 or v > 600:
        return {"error": "The session duration must be a number from zero to six hundred."}
    duration_min = v
    v = inp.get("rpe")
    if not _is_num(v) or v < 1 or v > 10:
        return {"error": "The perceived effort must be a number from one to ten."}
    rpe = v
    v = inp.get("sessions_per_week")
    if not _is_whole(v) or v < 1 or v > 14:
        return {"error": "The sessions per week must be a whole number from one to fourteen."}
    sessions_per_week = int(v)

    session_load = duration_min * rpe
    weekly_load = session_load * sessions_per_week
    daily_average = weekly_load / 7.0

    res = {"duration_min": duration_min, "rpe": rpe, "sessions_per_week": sessions_per_week}
    res["session_load"] = _r5(session_load)
    res["weekly_load"] = _r5(weekly_load)
    res["daily_average"] = _r5(daily_average)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("session duration " + _fmt(res["duration_min"]) + " minutes")
    parts.append("perceived effort " + _fmt(res["rpe"]) + " RPE points")
    parts.append("sessions per week " + _fmt(res["sessions_per_week"]) + " sessions")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("session duration " + _fmt(inp.get("duration_min")) + " minutes")
    parts.append("perceived effort " + _fmt(inp.get("rpe")) + " RPE points")
    parts.append("sessions per week " + _fmt(inp.get("sessions_per_week")) + " sessions")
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
    return [f"session load {_fmt(res['session_load'])} load units", f"weekly load {_fmt(res['weekly_load'])} load units", f"daily average load {_fmt(res['daily_average'])} load units"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["session_load"] > 300:
            over += 1
    return f"100 seeded training loads: {over} with session load over 300 and {100 - over} at or under it."

TABLES = {'duration_min': [15, 30, 60, 90, 120], 'rpe': [3, 5, 7, 8, 10], 'sessions_per_week': [1, 3, 5, 7]}

inputs = {'duration_min': 60, 'rpe': 7, 'sessions_per_week': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

