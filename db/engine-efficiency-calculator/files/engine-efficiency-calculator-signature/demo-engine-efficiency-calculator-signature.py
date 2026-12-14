"""Demo program for the Engine Efficiency Calculator Database (engine-efficiency-calculator-signature).
Run: python3 demo-engine-efficiency-calculator-signature.py
The calculator computes from the numbers given.
"""
# engine-efficiency-calculator-signature record 1: What A Engine Efficiency Calculator Is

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
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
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
    fuel = inp.get("fuel_litres")
    power = inp.get("power_kw")
    time = inp.get("time_hours")
    if not _is_num(fuel) or fuel < 0 or fuel > 500:
        return {"error": "The fuel must be a number from zero to five hundred."}
    if not _is_num(power) or power < 0 or power > 1000:
        return {"error": "The power must be a number from zero to one thousand."}
    if not _is_num(time) or time < 0 or time > 24:
        return {"error": "The time must be a number from zero to twenty-four."}
    fuel_kg = _r5(fuel * 0.74)
    energy_kwh = _r5(power * time)
    energy_mj = _r5(energy_kwh * 3.6)
    bsfc = _r5(fuel_kg * 1000 / energy_kwh) if energy_kwh > 0 else 0.0
    eff = _r5(energy_mj / (fuel_kg * 44) * 100) if fuel_kg > 0 else 0.0
    return {"fuel_litres": _r5(fuel), "power_kw": _r5(power), "time_hours": _r5(time),
            "fuel_kg": fuel_kg, "energy_kwh": energy_kwh, "energy_mj": energy_mj,
            "bsfc_g_per_kwh": bsfc, "thermal_efficiency_pct": eff}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('fuel_litres'))} litres of fuel at "
            f"{_fmt(inp.get('power_kw'))} kilowatts for "
            f"{_fmt(inp.get('time_hours'))} hours")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The fuel mass is the fuel times seventy-four hundredths, which is "
            f"{_fmt(res['fuel_kg'])} kilograms.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The fuel mass is {_fmt(inp.get('fuel_litres'))} times seventy-four hundredths, which is {_fmt(res['fuel_kg'])} kilograms.",
            f"The energy is {_fmt(inp.get('power_kw'))} times {_fmt(inp.get('time_hours'))}, which is {_fmt(res['energy_kwh'])} kilowatt-hours.",
            f"The specific consumption is {_fmt(res['fuel_kg'])} times one thousand over {_fmt(res['energy_kwh'])}, which is {_fmt(res['bsfc_g_per_kwh'])} grams per kilowatt-hour."]

def alt_line(inp, res):
    return (f"Work it from the megajoules: {_fmt(res['energy_kwh'])} kilowatt-hours times "
            f"three point six is {_fmt(res['energy_mj'])} megajoules.")

def alt_agrees(inp, res):
    return _r5(res["energy_kwh"] * 3.6) == res["energy_mj"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"fuel mass {_fmt(res['fuel_kg'])} kilograms",
            f"energy {_fmt(res['energy_kwh'])} kilowatt-hours",
            f"energy {_fmt(res['energy_mj'])} megajoules",
            f"specific consumption {_fmt(res['bsfc_g_per_kwh'])} grams per kilowatt-hour",
            f"thermal efficiency {_fmt(res['thermal_efficiency_pct'])} percent"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        fuel = rng.randrange(500, 2001) / 100.0
        power = rng.randrange(20, 61)
        time = rng.randrange(10, 31) / 10.0
        fuel_kg = _r5(fuel * 0.74)
        energy_mj = _r5(_r5(power * time) * 3.6)
        eff = _r5(energy_mj / (fuel_kg * 44) * 100) if fuel_kg > 0 else 0.0
        if eff > 30:
            over += 1
    return f"100 seeded engines: {over} with a thermal efficiency over thirty percent and {100 - over} at or under it."

inputs = {'fuel_litres': 11, 'power_kw': 30, 'time_hours': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

