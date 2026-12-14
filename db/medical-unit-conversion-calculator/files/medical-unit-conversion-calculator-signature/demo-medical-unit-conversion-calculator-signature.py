"""Demo program for the Medical Unit Conversion Calculator Database (medical-unit-conversion-calculator-signature).
Run: python3 demo-medical-unit-conversion-calculator-signature.py
The calculator computes from the numbers given.
"""
# medical-unit-conversion-calculator-signature record 1: What A Medical Unit Conversion Calculator Is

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
    v = inp.get("value")
    if not _is_num(v) or v < 0 or v > 1000000000:
        return {"error": "The amount must be a number zero or larger."}
    value = v
    v = inp.get("from_code")
    if not _is_whole(v) or v < 1 or v > 5:
        return {"error": "The from unit must be a whole number from one to five."}
    from_code = int(v)
    v = inp.get("to_code")
    if not _is_whole(v) or v < 1 or v > 5:
        return {"error": "The to unit must be a whole number from one to five."}
    to_code = int(v)

    grams = {1: 0.001, 2: 1.0, 3: 1000.0, 4: 453.59237, 5: 28.349523125}
    conversion_factor = grams[from_code] / grams[to_code]
    converted_value = value * conversion_factor
    value_in_grams = value * grams[from_code]

    res = {"value": value, "from_code": from_code, "to_code": to_code}
    res["converted_value"] = _r5(converted_value)
    res["value_in_grams"] = _r5(value_in_grams)
    res["conversion_factor"] = _r5(conversion_factor)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("amount " + _fmt(res["value"]) + " units")
    parts.append("from unit " + _fmt(res["from_code"]) + " code")
    parts.append("to unit " + _fmt(res["to_code"]) + " code")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("amount " + _fmt(inp.get("value")) + " units")
    parts.append("from unit " + _fmt(inp.get("from_code")) + " code")
    parts.append("to unit " + _fmt(inp.get("to_code")) + " code")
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
    return [f"converted amount {_fmt(res['converted_value'])} units", f"amount in grams {_fmt(res['value_in_grams'])} grams", f"conversion factor {_fmt(res['conversion_factor'])} factor"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["converted_value"] > 100:
            over += 1
    return f"100 seeded medical unit conversions: {over} with converted amount over 100 and {100 - over} at or under it."

TABLES = {'value': [0, 1, 100, 500, 1000], 'from_code': [1, 2, 3, 4, 5], 'to_code': [1, 2, 3, 4, 5]}

inputs = {'value': 500, 'from_code': 1, 'to_code': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

