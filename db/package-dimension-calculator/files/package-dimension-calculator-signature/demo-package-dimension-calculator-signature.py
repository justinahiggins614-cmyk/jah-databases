"""Demo program for the Package Dimension Calculator Database (package-dimension-calculator-signature).
Run: python3 demo-package-dimension-calculator-signature.py
The calculator computes from the numbers given.
"""
# package-dimension-calculator-signature record 1: What A Package Dimension Calculator Is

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
    v = inp.get("length_cm")
    if not _is_num(v) or v < 0 or v > 200:
        return {"error": "The length must be a number from zero to two hundred centimetres."}
    length_cm = v
    v = inp.get("width_cm")
    if not _is_num(v) or v < 0 or v > 200:
        return {"error": "The width must be a number from zero to two hundred centimetres."}
    width_cm = v
    v = inp.get("height_cm")
    if not _is_num(v) or v < 0 or v > 200:
        return {"error": "The height must be a number from zero to two hundred centimetres."}
    height_cm = v
    v = inp.get("weight_kg")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The weight must be a number from zero to one hundred kilograms."}
    weight_kg = v

    volume_cm3 = length_cm * width_cm * height_cm
    dimensional_weight_kg = volume_cm3 / 5000.0
    billable_weight_kg = max(weight_kg, dimensional_weight_kg)

    res = {"length_cm": length_cm, "width_cm": width_cm, "height_cm": height_cm, "weight_kg": weight_kg}
    res["volume_cm3"] = _r5(volume_cm3)
    res["dimensional_weight_kg"] = _r5(dimensional_weight_kg)
    res["billable_weight_kg"] = _r5(billable_weight_kg)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("length " + _fmt(res["length_cm"]) + " centimetres")
    parts.append("width " + _fmt(res["width_cm"]) + " centimetres")
    parts.append("height " + _fmt(res["height_cm"]) + " centimetres")
    parts.append("weight " + _fmt(res["weight_kg"]) + " kilograms")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("length " + _fmt(inp.get("length_cm")) + " centimetres")
    parts.append("width " + _fmt(inp.get("width_cm")) + " centimetres")
    parts.append("height " + _fmt(inp.get("height_cm")) + " centimetres")
    parts.append("weight " + _fmt(inp.get("weight_kg")) + " kilograms")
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
    return [f"volume {_fmt(res['volume_cm3'])} cubic centimetres", f"dimensional weight {_fmt(res['dimensional_weight_kg'])} kilograms", f"billable weight {_fmt(res['billable_weight_kg'])} kilograms"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["volume_cm3"] > 10000:
            over += 1
    return f"100 seeded package volumes: {over} with volume over 10000 and {100 - over} at or under it."

TABLES = {'length_cm': [10, 40, 50, 100], 'width_cm': [10, 30, 40, 60], 'height_cm': [10, 20, 30, 50], 'weight_kg': [1, 2, 5, 20]}

inputs = {'length_cm': 40, 'width_cm': 30, 'height_cm': 20, 'weight_kg': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

