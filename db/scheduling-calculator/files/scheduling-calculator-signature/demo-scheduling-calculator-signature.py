"""Demo program for the Scheduling Calculator Database (scheduling-calculator-signature).
Run: python3 demo-scheduling-calculator-signature.py
The calculator computes from the numbers given.
"""
# scheduling-calculator-signature record 1: What A Scheduling Calculator Is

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
    v = inp.get("tasks")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The task count must be a number from zero to ten thousand."}
    tasks = v
    v = inp.get("hours_per_task")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The hours per task must be a number from zero to one hundred."}
    hours_per_task = v
    v = inp.get("workers")
    if not _is_num(v) or v < 1 or v > 100:
        return {"error": "The worker count must be a number from one to one hundred."}
    workers = v
    v = inp.get("start_day")
    if not _is_num(v) or v < 0 or v > 36525:
        return {"error": "The start day must be a number from zero to thirty-six thousand five hundred and twenty-five."}
    start_day = v

    total_hours = tasks * hours_per_task
    days_needed = math.ceil(total_hours / (workers * 8.0))
    if days_needed < 1:
        days_needed = 1
    finish_day = start_day + days_needed - 1
    finish_weekday = (finish_day + 4) % 7

    res = {"tasks": tasks, "hours_per_task": hours_per_task, "workers": workers, "start_day": start_day}
    res["total_hours"] = _r5(total_hours)
    res["days_needed"] = _r5(days_needed)
    res["finish_day"] = _r5(finish_day)
    res["finish_weekday"] = _r5(finish_weekday)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("tasks " + _fmt(res["tasks"]) + " tasks")
    parts.append("hours per task " + _fmt(res["hours_per_task"]) + " hours")
    parts.append("workers " + _fmt(res["workers"]) + " workers")
    parts.append("start day " + _fmt(res["start_day"]) + " days after the first of January")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("tasks " + _fmt(inp.get("tasks")) + " tasks")
    parts.append("hours per task " + _fmt(inp.get("hours_per_task")) + " hours")
    parts.append("workers " + _fmt(inp.get("workers")) + " workers")
    parts.append("start day " + _fmt(inp.get("start_day")) + " days after the first of January")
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
    return [f"total hours {_fmt(res['total_hours'])} hours", f"days needed {_fmt(res['days_needed'])} days", f"finish day {_fmt(res['finish_day'])} days after the first of January", f"finish weekday {_fmt(res['finish_weekday'])} Sunday is zero"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["total_hours"] > 40:
            over += 1
    return f"100 seeded schedules: {over} with total hours over 40 and {100 - over} at or under it."

TABLES = {'tasks': [0, 10, 40, 100], 'hours_per_task': [1, 2, 4, 8], 'workers': [1, 2, 4, 8], 'start_day': [0, 30, 90, 365]}

inputs = {'tasks': 10, 'hours_per_task': 2, 'workers': 2, 'start_day': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

