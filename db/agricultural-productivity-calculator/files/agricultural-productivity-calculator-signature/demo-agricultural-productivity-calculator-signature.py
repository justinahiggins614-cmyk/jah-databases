"""Demo program for the Agricultural Productivity Calculator Database (agricultural-productivity-calculator-signature).
Run: python3 demo-agricultural-productivity-calculator-signature.py
The calculator computes from the numbers given.
"""
# agricultural-productivity-calculator-signature record 1: What An Agricultural Productivity Calculator Is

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
    v = inp.get("total_output_kg")
    if not _is_num(v) or v < 0 or v > 1000000000:
        return {"error": "The total output must be a number zero or larger."}
    total_output_kg = v
    v = inp.get("labour_hours")
    if not _is_num(v) or v < 1 or v > 1000000:
        return {"error": "The hours of work must be a number larger than zero."}
    labour_hours = v
    v = inp.get("land_ha")
    if not _is_num(v) or v < 0.1 or v > 1000000:
        return {"error": "The land must be a number from one tenth of a hectare upward."}
    land_ha = v
    v = inp.get("input_cost")
    if not _is_num(v) or v < 1 or v > 1000000000:
        return {"error": "The cost of inputs must be a number larger than zero."}
    input_cost = v

    output_per_hour_kg = total_output_kg / labour_hours
    output_per_ha_kg = total_output_kg / land_ha
    output_per_cost_kg = total_output_kg / input_cost
    labour_per_ha = labour_hours / land_ha

    res = {"total_output_kg": total_output_kg, "labour_hours": labour_hours, "land_ha": land_ha, "input_cost": input_cost}
    res["output_per_hour_kg"] = _r5(output_per_hour_kg)
    res["output_per_ha_kg"] = _r5(output_per_ha_kg)
    res["output_per_cost_kg"] = _r5(output_per_cost_kg)
    res["labour_per_ha"] = _r5(labour_per_ha)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("total output " + _fmt(res["total_output_kg"]) + " kilograms")
    parts.append("hours of work " + _fmt(res["labour_hours"]) + " hours")
    parts.append("land " + _fmt(res["land_ha"]) + " hectares")
    parts.append("cost of inputs " + _fmt(res["input_cost"]) + " currency units")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("total output " + _fmt(inp.get("total_output_kg")) + " kilograms")
    parts.append("hours of work " + _fmt(inp.get("labour_hours")) + " hours")
    parts.append("land " + _fmt(inp.get("land_ha")) + " hectares")
    parts.append("cost of inputs " + _fmt(inp.get("input_cost")) + " currency units")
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
    return [f"output per hour {_fmt(res['output_per_hour_kg'])} kilograms per hour", f"output per hectare {_fmt(res['output_per_ha_kg'])} kilograms per hectare", f"output per cost {_fmt(res['output_per_cost_kg'])} kilograms per currency unit", f"labour per hectare {_fmt(res['labour_per_ha'])} hours per hectare"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["output_per_hour_kg"] > 10:
            over += 1
    return f"100 seeded productivity rates: {over} with output per hour over 10 and {100 - over} at or under it."

TABLES = {'total_output_kg': [0, 1000, 10000, 50000], 'labour_hours': [10, 100, 500, 1000], 'land_ha': [1, 5, 10, 50], 'input_cost': [100, 1000, 5000, 10000]}

inputs = {'total_output_kg': 50000, 'labour_hours': 1000, 'land_ha': 10, 'input_cost': 5000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

