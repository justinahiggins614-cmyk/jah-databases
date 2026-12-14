"""Demo program for the Purchasing Power Calculator Database (purchasing-power-calculator-signature).
Run: python3 demo-purchasing-power-calculator-signature.py
The calculator computes from the numbers given.
"""
# purchasing-power-calculator-signature record 1: What A Purchasing Power Calculator Is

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
    v = inp.get("amount")
    if not _is_num(v) or v < 0 or v > 100000000:
        return {"error": "The amount must be a number zero or larger."}
    amount = v
    v = inp.get("inflation_rate_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The inflation rate must be a number from zero to one hundred."}
    inflation_rate_percent = v
    v = inp.get("years")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The years must be a number from zero to one hundred."}
    years = v

    factor = (1.0 + inflation_rate_percent / 100.0) ** years
    future_value = amount / factor
    value_lost = amount - future_value
    purchasing_power_percent = 100.0 / factor

    res = {"amount": amount, "inflation_rate_percent": inflation_rate_percent, "years": years}
    res["future_value"] = _r5(future_value)
    res["value_lost"] = _r5(value_lost)
    res["purchasing_power_percent"] = _r5(purchasing_power_percent)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("amount " + _fmt(res["amount"]) + " dollars")
    parts.append("inflation rate " + _fmt(res["inflation_rate_percent"]) + " percent")
    parts.append("years " + _fmt(res["years"]) + " years")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("amount " + _fmt(inp.get("amount")) + " dollars")
    parts.append("inflation rate " + _fmt(inp.get("inflation_rate_percent")) + " percent")
    parts.append("years " + _fmt(inp.get("years")) + " years")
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
    return [f"future value {_fmt(res['future_value'])} dollars", f"value lost {_fmt(res['value_lost'])} dollars", f"purchasing power {_fmt(res['purchasing_power_percent'])} percent"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["future_value"] > 500:
            over += 1
    return f"100 seeded purchasing powers: {over} with future value over 500 and {100 - over} at or under it."

TABLES = {'amount': [0, 100, 500, 1000, 10000], 'inflation_rate_percent': [0, 2, 3, 5, 10], 'years': [0, 1, 5, 10, 20]}

inputs = {'amount': 1000, 'inflation_rate_percent': 3, 'years': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

