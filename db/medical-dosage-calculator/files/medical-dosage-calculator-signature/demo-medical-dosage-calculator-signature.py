"""Demo program for the Medical Dosage Calculator Database (medical-dosage-calculator-signature).
Run: python3 demo-medical-dosage-calculator-signature.py
The calculator computes from the numbers given.
"""
# medical-dosage-calculator-signature record 1: What A Medical Dosage Calculator Is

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
    if not _is_num(v) or v < 0 or v > 500:
        return {"error": "The weight must be a number from zero to five hundred kilograms."}
    weight_kg = v
    v = inp.get("height_cm")
    if not _is_num(v) or v < 0 or v > 400:
        return {"error": "The height must be a number from zero to four hundred centimetres."}
    height_cm = v
    v = inp.get("dose_per_kg")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The dose per kilogram must be a number zero or larger."}
    dose_per_kg = v
    v = inp.get("dose_per_m2")
    if not _is_num(v) or v < 0 or v > 1000:
        return {"error": "The dose per square metre must be a number zero or larger."}
    dose_per_m2 = v

    weight_based_dose_mg = weight_kg * dose_per_kg
    body_surface_area_m2 = math.sqrt(height_cm * weight_kg / 3600.0)
    bsa_based_dose_mg = body_surface_area_m2 * dose_per_m2
    average_dose_mg = (weight_based_dose_mg + bsa_based_dose_mg) / 2.0

    res = {"weight_kg": weight_kg, "height_cm": height_cm, "dose_per_kg": dose_per_kg, "dose_per_m2": dose_per_m2}
    res["weight_based_dose_mg"] = _r5(weight_based_dose_mg)
    res["body_surface_area_m2"] = _r5(body_surface_area_m2)
    res["bsa_based_dose_mg"] = _r5(bsa_based_dose_mg)
    res["average_dose_mg"] = _r5(average_dose_mg)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("weight " + _fmt(res["weight_kg"]) + " kilograms")
    parts.append("height " + _fmt(res["height_cm"]) + " centimetres")
    parts.append("dose per kilogram " + _fmt(res["dose_per_kg"]) + " milligrams per kilogram")
    parts.append("dose per square metre " + _fmt(res["dose_per_m2"]) + " milligrams per square metre")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("weight " + _fmt(inp.get("weight_kg")) + " kilograms")
    parts.append("height " + _fmt(inp.get("height_cm")) + " centimetres")
    parts.append("dose per kilogram " + _fmt(inp.get("dose_per_kg")) + " milligrams per kilogram")
    parts.append("dose per square metre " + _fmt(inp.get("dose_per_m2")) + " milligrams per square metre")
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
    return [f"weight-based dose {_fmt(res['weight_based_dose_mg'])} milligrams", f"body surface area {_fmt(res['body_surface_area_m2'])} square metres", f"surface-area-based dose {_fmt(res['bsa_based_dose_mg'])} milligrams", f"average of the two doses {_fmt(res['average_dose_mg'])} milligrams"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["weight_based_dose_mg"] > 200:
            over += 1
    return f"100 seeded medical dosages: {over} with weight-based dose over 200 and {100 - over} at or under it."

TABLES = {'weight_kg': [10, 35, 70, 100], 'height_cm': [100, 150, 175, 200], 'dose_per_kg': [1, 2.5, 5, 10], 'dose_per_m2': [50, 100, 200, 500]}

inputs = {'weight_kg': 70, 'height_cm': 175, 'dose_per_kg': 5, 'dose_per_m2': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

