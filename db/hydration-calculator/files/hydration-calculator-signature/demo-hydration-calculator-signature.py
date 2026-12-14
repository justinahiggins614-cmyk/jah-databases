"""Demo program for the Hydration Calculator Database (hydration-calculator-signature).
Run: python3 demo-hydration-calculator-signature.py
The calculator computes from the numbers given.
"""
# hydration-calculator-signature record 1: What A Hydration Calculator Is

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
    v = inp.get("body_weight_kg")
    if not _is_num(v) or v < 1 or v > 500:
        return {"error": "The body weight must be a number from one to five hundred."}
    body_weight_kg = v
    v = inp.get("activity_minutes")
    if not _is_num(v) or v < 0 or v > 1440:
        return {"error": "The activity must be a number from zero to fourteen hundred forty."}
    activity_minutes = v

    base_water_ml = body_weight_kg * 35.0
    activity_water_ml = activity_minutes * 10.0
    total_water_ml = base_water_ml + activity_water_ml
    total_water_litres = total_water_ml / 1000.0

    res = {"body_weight_kg": body_weight_kg, "activity_minutes": activity_minutes}
    res["base_water_ml"] = _r5(base_water_ml)
    res["activity_water_ml"] = _r5(activity_water_ml)
    res["total_water_ml"] = _r5(total_water_ml)
    res["total_water_litres"] = _r5(total_water_litres)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("body weight " + _fmt(res["body_weight_kg"]) + " kilograms")
    parts.append("activity " + _fmt(res["activity_minutes"]) + " minutes")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("body weight " + _fmt(inp.get("body_weight_kg")) + " kilograms")
    parts.append("activity " + _fmt(inp.get("activity_minutes")) + " minutes")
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
    return [f"base water {_fmt(res['base_water_ml'])} millilitres", f"activity water {_fmt(res['activity_water_ml'])} millilitres", f"total water {_fmt(res['total_water_ml'])} millilitres", f"total water in litres {_fmt(res['total_water_litres'])} litres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["base_water_ml"] > 2000:
            over += 1
    return f"100 seeded hydration needs: {over} with base water over 2000 and {100 - over} at or under it."

TABLES = {'body_weight_kg': [40, 50, 70, 80, 100], 'activity_minutes': [0, 30, 60, 90, 120]}

inputs = {'body_weight_kg': 70, 'activity_minutes': 60}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

