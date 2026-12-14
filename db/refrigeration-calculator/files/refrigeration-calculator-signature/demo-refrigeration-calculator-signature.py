"""Demo program for the Refrigeration Calculator Database (refrigeration-calculator-signature).
Run: python3 demo-refrigeration-calculator-signature.py
The calculator computes from the numbers given.
"""
# refrigeration-calculator-signature record 1: What A Refrigeration Calculator Is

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
    # recomputable from its printed inputs (needed for beam inertias,
    # viscosities, and other tiny values, where 5-decimal printing loses
    # precision).
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    qc = inp.get("cooling_capacity_kw")
    w = inp.get("power_input_kw")
    hours = inp.get("hours_per_day")
    if not _is_num(qc) or qc < 0:
        return {"error": "The cooling capacity must be a number zero or larger."}
    if not _is_num(w) or w <= 0:
        return {"error": "The power input must be a number larger than zero."}
    if not _is_num(hours) or hours < 0 or hours > 24:
        return {"error": "The hours per day must be a number from zero to twenty-four."}
    cop = qc / w
    qh = qc + w
    energy = w * hours
    return {"cooling_capacity_kw": qc, "power_input_kw": w,
            "hours_per_day": hours, "coefficient_of_performance": _r5(cop),
            "heat_rejected_kw": _r5(qh), "daily_energy_kwh": _r5(energy)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A cooler giving " + _fmt(res["cooling_capacity_kw"]) + " kilowatts of cooling on " +
            _fmt(res["power_input_kw"]) + " kilowatts of power, running " +
            _fmt(res["hours_per_day"]) + " hours a day, gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The coefficient of performance is the cooling capacity over the power input: " +
            _fmt(res["cooling_capacity_kw"]) + " over " + _fmt(res["power_input_kw"]) +
            " is " + _fmt(res["coefficient_of_performance"]) + ".")

def reject_line(inp, res):
    return (f"A cooler giving {_fmt(inp.get('cooling_capacity_kw'))} kilowatts of cooling on " +
            f"{_fmt(inp.get('power_input_kw'))} kilowatts of power is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The textbook cooler gives 10 kilowatts of cooling on 2.5 kilowatts of power, running 8 hours a day.",
            "The coefficient of performance is 10 over 2.5, which is 4.",
            "The heat rejected is 10 plus 2.5, which is 12.5 kilowatts.",
            "The daily energy is 2.5 times 8, which is 20 kilowatt hours."]

def alt_line(inp, res):
    return ("The heat rejected minus the power input is " +
            _fmt(res["heat_rejected_kw"] - res["power_input_kw"]) +
            " kilowatts, the same cooling capacity.")

def alt_agrees(inp, res):
    return abs((res["heat_rejected_kw"] - res["power_input_kw"]) - res["cooling_capacity_kw"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"coefficient of performance {_fmt(res['coefficient_of_performance'])}",
            f"heat rejected {_fmt(res['heat_rejected_kw'])} kW",
            f"daily energy {_fmt(res['daily_energy_kwh'])} kWh"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        qc = rng.choice([3.0, 7.5, 10.0, 20.0, 35.0])
        w = rng.choice([1.0, 2.5, 5.0, 8.75])
        if qc / w > 3.0:
            over += 1
    return f"100 seeded coolers: {over} with a coefficient of performance over 3 and {100 - over} at or under it."

inputs = {'cooling_capacity_kw': 10, 'power_input_kw': 2.5, 'hours_per_day': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

