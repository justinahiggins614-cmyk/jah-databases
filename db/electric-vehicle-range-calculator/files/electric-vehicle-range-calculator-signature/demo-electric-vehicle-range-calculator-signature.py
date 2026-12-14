"""Demo program for the Electric Vehicle Range Calculator Database (electric-vehicle-range-calculator-signature).
Run: python3 demo-electric-vehicle-range-calculator-signature.py
The calculator computes from the numbers given.
"""
# electric-vehicle-range-calculator-signature record 25: What An Electric Vehicle Range Calculator Is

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

def calc_compute(inp):
    battery = inp.get("battery_kwh")
    eff = inp.get("efficiency")
    if not _is_num(battery) or battery < 0:
        return {"error": "The battery size must be a number that is not negative."}
    if not _is_num(eff) or eff <= 0:
        return {"error": "The efficiency must be a number larger than zero."}
    rng = battery * eff
    return {"battery_kwh": battery, "efficiency": eff,
            "range_miles": _r5(rng), "range_km": _r5(rng * 1.60934),
            "kwh_per_100_miles": _r5(100.0 / eff)}

def _inputs_phrase(inp):
    return (f"battery {_fmt(inp.get('battery_kwh'))} kilowatt-hours at "
            f"{_fmt(inp.get('efficiency'))} miles a kilowatt-hour")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"battery {_fmt(inp.get('battery_kwh'))} kilowatt-hours at "
            f"{_fmt(inp.get('efficiency'))} miles a kilowatt-hour is "
            f"{_fmt(res['range_miles'])} miles.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    b = inp.get("battery_kwh")
    e = inp.get("efficiency")
    return [f"The battery holds {_fmt(b)} kilowatt-hours.",
            f"Each kilowatt-hour carries the car {_fmt(e)} miles.",
            f"The range is {_fmt(b)} times {_fmt(e)}, which is {_fmt(res['range_miles'])} miles.",
            f"The range in kilometres is {_fmt(res['range_miles'])} times the mile-to-kilometre factor, which is {_fmt(res['range_km'])} kilometres.",
            f"The energy for each hundred miles is one hundred over {_fmt(e)}, which is {_fmt(res['kwh_per_100_miles'])} kilowatt-hours."]

def alt_line(inp, res):
    return (f"Work it from the kilometres: {_fmt(res['range_km'])} kilometres over the "
            f"mile-to-kilometre factor is {_fmt(_r5(res['range_km'] / 1.60934))} miles, "
            f"the same range.")

def alt_agrees(inp, res):
    return abs(res["range_km"] / 1.60934 - res["range_miles"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"range {_fmt(res['range_miles'])} miles",
            f"range {_fmt(res['range_km'])} kilometres",
            f"energy {_fmt(res['kwh_per_100_miles'])} kilowatt-hours per hundred miles"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        b = 20 + rng.randrange(0, 131)
        e = 2 + rng.randrange(0, 41) / 10.0
        if b * e > 300:
            over += 1
    return f"100 seeded electric vehicles: {over} with a range over 300 miles and {100 - over} at or under it."

inputs = {'battery_kwh': 75, 'efficiency': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

