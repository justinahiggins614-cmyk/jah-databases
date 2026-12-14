"""Demo program for the Crop Yield Calculator Database (crop-yield-calculator-signature).
Run: python3 demo-crop-yield-calculator-signature.py
The calculator computes from the numbers given.
"""
# crop-yield-calculator-signature record 1: What A Crop Yield Calculator Is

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
    v = inp.get("area_ha")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The field area must be a number zero or larger."}
    area_ha = v
    v = inp.get("yield_per_ha_kg")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The yield of one hectare must be a number zero or larger."}
    yield_per_ha_kg = v
    v = inp.get("price_per_kg")
    if not _is_num(v) or v < 0 or v > 1000:
        return {"error": "The price of one kilogram must be a number zero or larger."}
    price_per_kg = v
    v = inp.get("loss_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The lost share must be a number from zero to one hundred."}
    loss_percent = v

    total_yield_kg = area_ha * yield_per_ha_kg
    marketable_yield_kg = total_yield_kg * (1.0 - loss_percent / 100.0)
    total_yield_tonnes = total_yield_kg / 1000.0
    gross_value = marketable_yield_kg * price_per_kg

    res = {"area_ha": area_ha, "yield_per_ha_kg": yield_per_ha_kg, "price_per_kg": price_per_kg, "loss_percent": loss_percent}
    res["total_yield_kg"] = _r5(total_yield_kg)
    res["marketable_yield_kg"] = _r5(marketable_yield_kg)
    res["total_yield_tonnes"] = _r5(total_yield_tonnes)
    res["gross_value"] = _r5(gross_value)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("field area " + _fmt(res["area_ha"]) + " hectares")
    parts.append("yield of one hectare " + _fmt(res["yield_per_ha_kg"]) + " kilograms per hectare")
    parts.append("price of one kilogram " + _fmt(res["price_per_kg"]) + " currency units per kilogram")
    parts.append("lost share " + _fmt(res["loss_percent"]) + " percent")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("field area " + _fmt(inp.get("area_ha")) + " hectares")
    parts.append("yield of one hectare " + _fmt(inp.get("yield_per_ha_kg")) + " kilograms per hectare")
    parts.append("price of one kilogram " + _fmt(inp.get("price_per_kg")) + " currency units per kilogram")
    parts.append("lost share " + _fmt(inp.get("loss_percent")) + " percent")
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
    return [f"total yield {_fmt(res['total_yield_kg'])} kilograms", f"marketable yield {_fmt(res['marketable_yield_kg'])} kilograms", f"yield in tonnes {_fmt(res['total_yield_tonnes'])} tonnes", f"gross value {_fmt(res['gross_value'])} currency units"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["total_yield_kg"] > 10000:
            over += 1
    return f"100 seeded crop yields: {over} with total yield over 10000 and {100 - over} at or under it."

TABLES = {'area_ha': [1, 5, 10, 20], 'yield_per_ha_kg': [1000, 3000, 5000, 8000], 'price_per_kg': [0.2, 0.5, 1, 2], 'loss_percent': [0, 5, 10, 20]}

inputs = {'area_ha': 10, 'yield_per_ha_kg': 5000, 'price_per_kg': 0.5, 'loss_percent': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

