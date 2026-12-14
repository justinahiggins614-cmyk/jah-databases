"""Demo program for the Industrial Engineering Calculator Database (industrial-engineering-calculator-signature).
Run: python3 demo-industrial-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# industrial-engineering-calculator-signature record 1: What An Industrial Engineering Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries (e.g. 0.015625
    # -> 0.01562 in Python, 0.01563 in JS).
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs (needed for solubility-product
    # constants and beam inertias, where 5-decimal printing loses precision).
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


_TABS = {'units_produced': [100, 500, 1200, 5000], 'time_hours': [1, 4, 8, 10], 'workers': [1, 5, 10, 25]}
def calc_compute(inp):
    units_produced = inp.get("units_produced")
    time_hours = inp.get("time_hours")
    workers = inp.get("workers")
    if not _is_num(units_produced) or units_produced < 0:
        return {"error": "The units made must be a number of zero or more."}
    if not _is_num(time_hours) or time_hours <= 0:
        return {"error": "The hours must be a number larger than zero."}
    if not _is_whole(workers) or workers < 1 or workers > 1000:
        return {"error": "The workers must be a whole number from one to one thousand."}
    _ph = units_produced / time_hours
    _pw = units_produced / (time_hours * workers)
    _mpu = (time_hours * 60.0 / units_produced) if units_produced > 0 else 0.0
    return {"units_produced": units_produced, "time_hours": time_hours, "workers": int(workers), "rate_per_hour": _r5(_ph), "rate_per_worker_hour": _r5(_pw), "minutes_per_unit": _r5(_mpu)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    parts = []
    parts.append("units made " + _fmt(res["units_produced"]) + " units".rstrip())
    parts.append("hours " + _fmt(res["time_hours"]) + " hours".rstrip())
    parts.append("workers " + _fmt(res["workers"]) + " workers".rstrip())
    head = "A " + "industrial engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " gives " + ", ".join(segments(res)) + "."

def record_equation(inp, res):
    _parts = []
    _parts.append("the rate per hour " + _fmt(res["rate_per_hour"]) + (" units per hour" if "units per hour" else ""))
    _parts.append("the rate per worker hour " + _fmt(res["rate_per_worker_hour"]) + (" units per worker hour" if "units per worker hour" else ""))
    _parts.append("the minutes per unit " + _fmt(res["minutes_per_unit"]) + (" minutes" if "minutes" else ""))
    return "The " + _parts[0] + ", with " + _parts[1] + " and " + _parts[2] + "."

def reject_line(inp, res):
    parts = []
    parts.append("units made " + _fmt(inp.get("units_produced")) + " units".rstrip())
    parts.append("hours " + _fmt(inp.get("time_hours")) + " hours".rstrip())
    parts.append("workers " + _fmt(inp.get("workers")) + " workers".rstrip())
    head = "A " + "industrial engineering calculator" + " with "
    if len(parts) == 2:
        head += parts[0] + " and " + parts[1]
    else:
        head += ", ".join(parts[:-1]) + ", and " + parts[-1]
    return head + " is rejected: " + res["error"]

def step_lines(inp, res):
    return ["The rate per hour is 1200 over 8, which is 150 units per hour.", "The rate per worker hour is 1200 over 80, which is 15 units per worker hour.", "The minutes per unit are 480 over 1200, which is 0.4 minutes.", "Each step uses the same three numbers, so the whole answer can be checked in order."]

def alt_line(inp, res):
    return "The rate per hour times the hours is " + _fmt(res["rate_per_hour"] * res["time_hours"]) + " units, the same count."

def alt_agrees(inp, res):
    return abs((res["rate_per_hour"] * res["time_hours"]) - res["units_produced"]) <= 0.0001 * max(1.0, abs(res["units_produced"]))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [(f"rate per hour {_fmt(res['rate_per_hour'])} units per hour").rstrip(), (f"rate per worker hour {_fmt(res['rate_per_worker_hour'])} units per worker hour").rstrip(), (f"minutes per unit {_fmt(res['minutes_per_unit'])} minutes").rstrip()]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        _inp = {
            "units_produced": rng.choice(_TABS["units_produced"]),
            "time_hours": rng.choice(_TABS["time_hours"]),
            "workers": rng.choice(_TABS["workers"]),
        }
        _res = calc_compute(_inp)
        if "error" not in _res and _res["rate_per_hour"] > 200:
            over += 1
    return f"100 seeded industrial engineering calculators: {over} with rate per hour over {_fmt(200)} and {100 - over} at or under it."

inputs = {'units_produced': 1200, 'time_hours': 8, 'workers': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

