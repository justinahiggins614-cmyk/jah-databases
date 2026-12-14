"""Demo program for the Radiation Exposure Calculator Database (radiation-exposure-calculator-signature).
Run: python3 demo-radiation-exposure-calculator-signature.py
The calculator computes from the numbers given.
"""
# radiation-exposure-calculator-signature record 1: What A Radiation Exposure Calculator Is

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
    v = inp.get("dose_rate_msv_per_h")
    if not _is_num(v) or v < 0 or v > 10:
        return {"error": "The dose rate must be a number from zero to ten millisieverts per hour."}
    dose_rate_msv_per_h = v
    v = inp.get("hours_per_day")
    if not _is_num(v) or v < 0 or v > 24:
        return {"error": "The hours per day must be a number from zero to twenty-four."}
    hours_per_day = v
    v = inp.get("days")
    if not _is_num(v) or v < 0 or v > 365:
        return {"error": "The days must be a number from zero to three hundred and sixty-five."}
    days = v

    total_hours = hours_per_day * days
    total_dose_msv = dose_rate_msv_per_h * total_hours
    total_dose_microsv = total_dose_msv * 1000.0
    dose_per_day_msv = dose_rate_msv_per_h * hours_per_day

    res = {"dose_rate_msv_per_h": dose_rate_msv_per_h, "hours_per_day": hours_per_day, "days": days}
    res["total_hours"] = _r5(total_hours)
    res["total_dose_msv"] = _r5(total_dose_msv)
    res["total_dose_microsv"] = _r5(total_dose_microsv)
    res["dose_per_day_msv"] = _r5(dose_per_day_msv)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("dose rate " + _fmt(res["dose_rate_msv_per_h"]) + " millisieverts per hour")
    parts.append("hours per day " + _fmt(res["hours_per_day"]) + " hours")
    parts.append("days " + _fmt(res["days"]) + " days")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("dose rate " + _fmt(inp.get("dose_rate_msv_per_h")) + " millisieverts per hour")
    parts.append("hours per day " + _fmt(inp.get("hours_per_day")) + " hours")
    parts.append("days " + _fmt(inp.get("days")) + " days")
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
    return [f"total hours {_fmt(res['total_hours'])} hours", f"total dose {_fmt(res['total_dose_msv'])} millisieverts", f"total dose {_fmt(res['total_dose_microsv'])} microsieverts", f"dose per day {_fmt(res['dose_per_day_msv'])} millisieverts"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["total_hours"] > 100:
            over += 1
    return f"100 seeded radiation exposure totals: {over} with total hours over 100 and {100 - over} at or under it."

TABLES = {'dose_rate_msv_per_h': [0, 0.1, 0.5, 2], 'hours_per_day': [0, 4, 8, 12], 'days': [0, 30, 90, 365]}

inputs = {'dose_rate_msv_per_h': 0.1, 'hours_per_day': 8, 'days': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

