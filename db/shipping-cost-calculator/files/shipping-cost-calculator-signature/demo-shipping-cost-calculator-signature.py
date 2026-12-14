"""Demo program for the Shipping Cost Calculator Database (shipping-cost-calculator-signature).
Run: python3 demo-shipping-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# shipping-cost-calculator-signature record 1: What A Shipping Cost Calculator Is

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
    v = inp.get("weight_kg")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The weight must be a number from zero to one hundred kilograms."}
    weight_kg = v
    v = inp.get("distance_km")
    if not _is_num(v) or v < 0 or v > 20000:
        return {"error": "The distance must be a number from zero to twenty thousand kilometres."}
    distance_km = v
    v = inp.get("zone")
    if not _is_whole(v) or v < 1 or v > 5:
        return {"error": "The zone must be a whole number from one to five."}
    zone = int(v)

    shipping_cost = 5.0 + 1.2 * weight_kg + 0.02 * distance_km + 3.0 * zone
    surcharge = shipping_cost * 0.10
    total_cost = shipping_cost * 1.10

    res = {"weight_kg": weight_kg, "distance_km": distance_km, "zone": zone}
    res["shipping_cost"] = _r5(shipping_cost)
    res["surcharge"] = _r5(surcharge)
    res["total_cost"] = _r5(total_cost)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("weight " + _fmt(res["weight_kg"]) + " kilograms")
    parts.append("distance " + _fmt(res["distance_km"]) + " kilometres")
    parts.append("zone " + _fmt(res["zone"]) + " zone")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("weight " + _fmt(inp.get("weight_kg")) + " kilograms")
    parts.append("distance " + _fmt(inp.get("distance_km")) + " kilometres")
    parts.append("zone " + _fmt(inp.get("zone")) + " zone")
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
    return [f"shipping cost {_fmt(res['shipping_cost'])} dollars", f"surcharge {_fmt(res['surcharge'])} dollars", f"total cost {_fmt(res['total_cost'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["shipping_cost"] > 50:
            over += 1
    return f"100 seeded shipping costs: {over} with shipping cost over 50 and {100 - over} at or under it."

TABLES = {'weight_kg': [0, 5, 10, 50], 'distance_km': [0, 100, 500, 5000], 'zone': [1, 2, 3, 5]}

inputs = {'weight_kg': 10, 'distance_km': 500, 'zone': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

