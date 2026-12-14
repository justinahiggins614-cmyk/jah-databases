"""Demo program for the AI Energy Consumption Calculator Database (ai-energy-consumption-calculator-signature).
Run: python3 demo-ai-energy-consumption-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-energy-consumption-calculator-signature record 1: What An AI Energy Consumption Calculator Is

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
    # values pass through unchanged so the caller's finite check can
    # refuse them honestly instead of math.floor(inf) raising.
    fv = float(v)
    if not math.isfinite(fv):
        return fv
    r = math.floor(fv * 100000 + 0.5) / 100000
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
    power = inp.get("power_watts")
    hours = inp.get("hours")
    intensity = inp.get("carbon_intensity")
    if not _is_num(power) or power < 0 or power > 100000:
        return {"error": "The power must be a number from zero to one hundred thousand."}
    if not _is_num(hours) or hours < 0 or hours > 8760:
        return {"error": "The hours must be a number from zero to eight thousand seven hundred and sixty."}
    if not _is_num(intensity) or intensity < 0 or intensity > 2000:
        return {"error": "The carbon intensity must be a number from zero to two thousand."}
    kwh = power * hours / 1000.0
    joules = kwh * 3600000.0
    co2 = kwh * intensity / 1000.0
    if not (math.isfinite(kwh) and math.isfinite(joules) and math.isfinite(co2)):
        return {"error": "The calculation grew too large to give a finite answer."}
    return {"power_watts": power, "hours": hours, "carbon_intensity": intensity,
            "energy_kwh": _r5(kwh), "energy_joules": _r5(joules), "co2_kg": _r5(co2)}

def _inputs_phrase(inp):
    return (f"power {_fmt(inp.get('power_watts'))} watts for {_fmt(inp.get('hours'))} hours at "
            f"a carbon intensity of {_fmt(inp.get('carbon_intensity'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The energy is {_fmt(inp.get('power_watts'))} watts times {_fmt(inp.get('hours'))} hours "
            f"over one thousand, which is {_fmt(res['energy_kwh'])} kilowatt-hours.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    p = inp.get("power_watts")
    h = inp.get("hours")
    c = inp.get("carbon_intensity")
    return [f"The power is {_fmt(p)} watts.",
            f"The time is {_fmt(h)} hours.",
            f"The energy is {_fmt(p)} times {_fmt(h)} over one thousand, which is {_fmt(res['energy_kwh'])} kilowatt-hours.",
            f"The energy in joules is the kilowatt-hours times three million six hundred thousand, which is {_fmt(res['energy_joules'])} joules.",
            f"The carbon is the kilowatt-hours times {_fmt(c)} over one thousand, which is {_fmt(res['co2_kg'])} kilograms."]

def alt_line(inp, res):
    p = inp.get("power_watts")
    h = inp.get("hours")
    joules_alt = p * h * 3600.0
    return (f"Work it straight from watts: {_fmt(p)} watts times {_fmt(h)} hours times three "
            f"thousand six hundred is {_fmt(_r5(joules_alt))} joules, the same energy.")

def alt_agrees(inp, res):
    p = inp.get("power_watts")
    h = inp.get("hours")
    return abs(_r5(p * h * 3600.0) - res["energy_joules"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"energy {_fmt(res['energy_kwh'])} kilowatt-hours",
            f"energy {_fmt(res['energy_joules'])} joules",
            f"carbon {_fmt(res['co2_kg'])} kilograms"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = 10 + rng.randrange(0, 9990)
        h = 1 + rng.randrange(0, 24)
        if p * h / 1000.0 > 10:
            over += 1
    return f"100 seeded runs: {over} with an energy over 10 kilowatt-hours and {100 - over} at or under it."

inputs = {'power_watts': 400, 'hours': 24, 'carbon_intensity': 400}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

