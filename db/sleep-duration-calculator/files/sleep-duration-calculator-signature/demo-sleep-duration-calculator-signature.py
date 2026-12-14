"""Demo program for the Sleep Duration Calculator Database (sleep-duration-calculator-signature).
Run: python3 demo-sleep-duration-calculator-signature.py
The calculator computes from the numbers given.
"""
# sleep-duration-calculator-signature record 1: What A Sleep Duration Calculator Is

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
    v = inp.get("bedtime_hour")
    if not _is_num(v) or v < 0 or v > 24:
        return {"error": "The bedtime must be a number from zero to twenty-four."}
    bedtime_hour = v
    v = inp.get("wake_hour")
    if not _is_num(v) or v < 0 or v > 24:
        return {"error": "The waking time must be a number from zero to twenty-four."}
    wake_hour = v
    v = inp.get("latency_min")
    if not _is_num(v) or v < 0 or v > 180:
        return {"error": "The time to fall asleep must be a number from zero to one hundred and eighty."}
    latency_min = v

    time_in_bed_hours = (wake_hour - bedtime_hour) % 24.0
    sleep_hours = max(0.0, time_in_bed_hours - latency_min / 60.0)
    sleep_minutes = sleep_hours * 60.0
    sleep_cycles = sleep_hours / 1.5

    res = {"bedtime_hour": bedtime_hour, "wake_hour": wake_hour, "latency_min": latency_min}
    res["time_in_bed_hours"] = _r5(time_in_bed_hours)
    res["sleep_hours"] = _r5(sleep_hours)
    res["sleep_minutes"] = _r5(sleep_minutes)
    res["sleep_cycles"] = _r5(sleep_cycles)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("bedtime " + _fmt(res["bedtime_hour"]) + " hours after midnight")
    parts.append("waking time " + _fmt(res["wake_hour"]) + " hours after midnight")
    parts.append("time to fall asleep " + _fmt(res["latency_min"]) + " minutes")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("bedtime " + _fmt(inp.get("bedtime_hour")) + " hours after midnight")
    parts.append("waking time " + _fmt(inp.get("wake_hour")) + " hours after midnight")
    parts.append("time to fall asleep " + _fmt(inp.get("latency_min")) + " minutes")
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
    return [f"time in bed {_fmt(res['time_in_bed_hours'])} hours", f"sleep {_fmt(res['sleep_hours'])} hours", f"sleep {_fmt(res['sleep_minutes'])} minutes", f"sleep cycles {_fmt(res['sleep_cycles'])} cycles"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["time_in_bed_hours"] > 6:
            over += 1
    return f"100 seeded sleep durations: {over} with time in bed over 6 and {100 - over} at or under it."

TABLES = {'bedtime_hour': [0, 6, 22, 23], 'wake_hour': [6, 7, 8, 12], 'latency_min': [0, 15, 30, 60]}

inputs = {'bedtime_hour': 23, 'wake_hour': 7, 'latency_min': 15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

