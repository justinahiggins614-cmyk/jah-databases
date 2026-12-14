"""Demo program for the Preventive Maintenance Calculator Database (preventive-maintenance-calculator-signature).
Run: python3 demo-preventive-maintenance-calculator-signature.py
The calculator computes from the numbers given.
"""
# preventive-maintenance-calculator-signature record 1: What A Preventive Maintenance Calculator Is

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
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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
    iv = inp.get("interval_days")
    t = inp.get("tasks")
    h = inp.get("hours_per_task")
    if not _is_num(iv) or iv < 1 or iv > 3650:
        return {"error": "The interval must be a number from one to three thousand six hundred and fifty days."}
    if not _is_whole(t) or t < 1 or t > 10000:
        return {"error": "The tasks must be a whole number from one to ten thousand."}
    if not _is_num(h) or h < 0.01 or h > 1000:
        return {"error": "The hours per task must be a number from one hundredth to one thousand."}
    per_year = _r5(365 / iv)
    return {"interval_days": iv, "tasks": int(t), "hours_per_task": h,
            "tasks_per_year": per_year,
            "total_hours_per_year": _r5(per_year * h),
            "days_between": _r5(iv / t)}

def _inputs_phrase(inp):
    return (f"every {_fmt(inp.get('interval_days'))} days with {_fmt(inp.get('tasks'))} tasks "
            f"at {_fmt(inp.get('hours_per_task'))} hours each")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The tasks per year are three hundred and sixty-five divided by "
            f"{_fmt(inp.get('interval_days'))}, which is {_fmt(res['tasks_per_year'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The tasks per year are three hundred and sixty-five divided by {_fmt(inp.get('interval_days'))}, which is {_fmt(res['tasks_per_year'])}.",
            f"The hours per year are {_fmt(res['tasks_per_year'])} times {_fmt(inp.get('hours_per_task'))}, which is {_fmt(res['total_hours_per_year'])}.",
            f"The days between tasks are {_fmt(inp.get('interval_days'))} divided by {_fmt(inp.get('tasks'))}, which is {_fmt(res['days_between'])}."]

def alt_line(inp, res):
    return ("Work the hours the other way, by multiplying the tasks per year by the hours "
            "per task, and the hours per year agree.")

def alt_agrees(inp, res):
    return abs(res["total_hours_per_year"] - res["tasks_per_year"] * float(inp.get("hours_per_task"))) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"tasks per year {_fmt(res['tasks_per_year'])}",
            f"hours per year {_fmt(res['total_hours_per_year'])}",
            f"days between tasks {_fmt(res['days_between'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        iv = 1 + rng.randrange(364900) / 100
        t = rng.randrange(1, 10001)
        h = (1 + rng.randrange(100000)) / 100
        res = calc_compute({"interval_days": iv, "tasks": t, "hours_per_task": h})
        if "error" not in res and res["tasks_per_year"] > 10:
            over += 1
    return f"100 seeded schedules: {over} with more than ten tasks a year and {100 - over} at or under it."

inputs = {'interval_days': 90, 'tasks': 4, 'hours_per_task': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

