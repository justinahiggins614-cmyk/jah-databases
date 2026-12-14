"""Demo program for the Work Hours Calculator Database (work-hours-calculator-signature).
Run: python3 demo-work-hours-calculator-signature.py
The calculator computes from the numbers given.
"""
# work-hours-calculator-signature record 1: What A Work Hours Calculator Is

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
    v = inp.get("hours_per_day")
    if not _is_num(v) or v < 0 or v > 24:
        return {"error": "The hours per day must be a number from zero to twenty-four."}
    hours_per_day = v
    v = inp.get("days_per_week")
    if not _is_num(v) or v < 0 or v > 7:
        return {"error": "The days per week must be a number from zero to seven."}
    days_per_week = v
    v = inp.get("weeks")
    if not _is_num(v) or v < 0 or v > 52:
        return {"error": "The weeks must be a number from zero to fifty-two."}
    weeks = v
    v = inp.get("hourly_rate")
    if not _is_num(v) or v < 0 or v > 1000:
        return {"error": "The hourly rate must be a number from zero to one thousand."}
    hourly_rate = v

    total_hours = hours_per_day * days_per_week * weeks
    regular_hours = total_hours if total_hours < 40.0 * weeks else 40.0 * weeks
    overtime_hours = total_hours - regular_hours
    gross_pay = regular_hours * hourly_rate + overtime_hours * hourly_rate * 1.5

    res = {"hours_per_day": hours_per_day, "days_per_week": days_per_week, "weeks": weeks, "hourly_rate": hourly_rate}
    res["total_hours"] = _r5(total_hours)
    res["regular_hours"] = _r5(regular_hours)
    res["overtime_hours"] = _r5(overtime_hours)
    res["gross_pay"] = _r5(gross_pay)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("hours per day " + _fmt(res["hours_per_day"]) + " hours")
    parts.append("days per week " + _fmt(res["days_per_week"]) + " days")
    parts.append("weeks " + _fmt(res["weeks"]) + " weeks")
    parts.append("hourly rate " + _fmt(res["hourly_rate"]) + " per hour")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("hours per day " + _fmt(inp.get("hours_per_day")) + " hours")
    parts.append("days per week " + _fmt(inp.get("days_per_week")) + " days")
    parts.append("weeks " + _fmt(inp.get("weeks")) + " weeks")
    parts.append("hourly rate " + _fmt(inp.get("hourly_rate")) + " per hour")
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
    return [f"total hours {_fmt(res['total_hours'])} hours", f"regular hours {_fmt(res['regular_hours'])} hours", f"overtime hours {_fmt(res['overtime_hours'])} hours", f"gross pay {_fmt(res['gross_pay'])} demo pay"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["total_hours"] > 40:
            over += 1
    return f"100 seeded work hour totals: {over} with total hours over 40 and {100 - over} at or under it."

TABLES = {'hours_per_day': [0, 8, 10, 12], 'days_per_week': [0, 3, 5, 6], 'weeks': [1, 2, 4, 52], 'hourly_rate': [10, 20, 25, 50]}

inputs = {'hours_per_day': 8, 'days_per_week': 3, 'weeks': 2, 'hourly_rate': 25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

