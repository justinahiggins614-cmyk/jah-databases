"""Demo program for the Exercise Energy Calculator Database (exercise-energy-calculator-signature).
Run: python3 demo-exercise-energy-calculator-signature.py
The calculator computes from the numbers given.
"""
# exercise-energy-calculator-signature record 1: What An Exercise Energy Calculator Is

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
    v = inp.get("met_value")
    if not _is_num(v) or v < 0.5 or v > 25:
        return {"error": "The effort level must be a number from one half to twenty-five."}
    met_value = v
    v = inp.get("weight_kg")
    if not _is_num(v) or v < 20 or v > 300:
        return {"error": "The body weight must be a number from twenty to three hundred."}
    weight_kg = v
    v = inp.get("duration_min")
    if not _is_num(v) or v < 0 or v > 600:
        return {"error": "The duration must be a number from zero to six hundred."}
    duration_min = v

    calories = met_value * weight_kg * (duration_min / 60.0)
    calories_per_minute = met_value * weight_kg / 60.0
    kilojoules = calories * 4.184
    duration_hours = duration_min / 60.0

    res = {"met_value": met_value, "weight_kg": weight_kg, "duration_min": duration_min}
    res["calories"] = _r5(calories)
    res["calories_per_minute"] = _r5(calories_per_minute)
    res["kilojoules"] = _r5(kilojoules)
    res["duration_hours"] = _r5(duration_hours)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("effort level " + _fmt(res["met_value"]) + " METs")
    parts.append("body weight " + _fmt(res["weight_kg"]) + " kilograms")
    parts.append("duration " + _fmt(res["duration_min"]) + " minutes")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("effort level " + _fmt(inp.get("met_value")) + " METs")
    parts.append("body weight " + _fmt(inp.get("weight_kg")) + " kilograms")
    parts.append("duration " + _fmt(inp.get("duration_min")) + " minutes")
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
    return [f"energy used {_fmt(res['calories'])} kilocalories", f"energy per minute {_fmt(res['calories_per_minute'])} kilocalories per minute", f"energy used {_fmt(res['kilojoules'])} kilojoules", f"duration {_fmt(res['duration_hours'])} hours"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["calories"] > 200:
            over += 1
    return f"100 seeded exercise energies: {over} with energy used over 200 and {100 - over} at or under it."

TABLES = {'met_value': [1, 3, 6, 8, 12], 'weight_kg': [50, 60, 70, 80, 90], 'duration_min': [10, 30, 60, 90, 120]}

inputs = {'met_value': 8, 'weight_kg': 70, 'duration_min': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

