"""Demo program for the Import/Export Calculator Database (import-export-calculator-signature).
Run: python3 demo-import-export-calculator-signature.py
The calculator computes from the numbers given.
"""
# import-export-calculator-signature record 1: What An Import/Export Calculator Is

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
    v = inp.get("goods_value")
    if not _is_num(v) or v < 0 or v > 1000000:
        return {"error": "The goods value must be a number from zero to one million dollars."}
    goods_value = v
    v = inp.get("freight_cost")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The freight cost must be a number from zero to one hundred thousand dollars."}
    freight_cost = v
    v = inp.get("insurance_rate_percent")
    if not _is_num(v) or v < 0 or v > 10:
        return {"error": "The insurance rate must be a number from zero to ten percent."}
    insurance_rate_percent = v
    v = inp.get("units")
    if not _is_whole(v) or v < 1 or v > 10000:
        return {"error": "The units must be a whole number from one to ten thousand."}
    units = int(v)

    insurance_cost = goods_value * insurance_rate_percent / 100.0
    cif_value = goods_value + freight_cost + insurance_cost
    unit_cost = cif_value / units

    res = {"goods_value": goods_value, "freight_cost": freight_cost, "insurance_rate_percent": insurance_rate_percent, "units": units}
    res["insurance_cost"] = _r5(insurance_cost)
    res["cif_value"] = _r5(cif_value)
    res["unit_cost"] = _r5(unit_cost)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("goods value " + _fmt(res["goods_value"]) + " dollars")
    parts.append("freight cost " + _fmt(res["freight_cost"]) + " dollars")
    parts.append("insurance rate " + _fmt(res["insurance_rate_percent"]) + " percent")
    parts.append("units " + _fmt(res["units"]) + " units")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("goods value " + _fmt(inp.get("goods_value")) + " dollars")
    parts.append("freight cost " + _fmt(inp.get("freight_cost")) + " dollars")
    parts.append("insurance rate " + _fmt(inp.get("insurance_rate_percent")) + " percent")
    parts.append("units " + _fmt(inp.get("units")) + " units")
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
    return [f"insurance cost {_fmt(res['insurance_cost'])} dollars", f"cost insurance and freight value {_fmt(res['cif_value'])} dollars", f"cost per unit {_fmt(res['unit_cost'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["insurance_cost"] > 100:
            over += 1
    return f"100 seeded import export insurance costs: {over} with insurance cost over 100 and {100 - over} at or under it."

TABLES = {'goods_value': [1000, 5000, 20000, 100000], 'freight_cost': [0, 500, 1500, 10000], 'insurance_rate_percent': [0, 0.5, 1, 2], 'units': [10, 50, 100, 1000]}

inputs = {'goods_value': 20000, 'freight_cost': 1500, 'insurance_rate_percent': 1, 'units': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

