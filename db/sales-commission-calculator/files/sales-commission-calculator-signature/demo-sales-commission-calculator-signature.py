"""Demo program for the Sales Commission Calculator Database (sales-commission-calculator-signature).
Run: python3 demo-sales-commission-calculator-signature.py
The calculator computes from the numbers given.
"""
# sales-commission-calculator-signature record 1: What A Sales Commission Calculator Is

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
    v = inp.get("sales_amount")
    if not _is_num(v) or v < 0 or v > 10000000:
        return {"error": "The sales must be a number from zero to ten million dollars."}
    sales_amount = v
    v = inp.get("commission_rate_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The commission rate must be a number from zero to one hundred percent."}
    commission_rate_percent = v
    v = inp.get("base_salary")
    if not _is_num(v) or v < 0 or v > 1000000:
        return {"error": "The base salary must be a number from zero to one million dollars."}
    base_salary = v
    v = inp.get("units_sold")
    if not _is_whole(v) or v < 1 or v > 100000:
        return {"error": "The units sold must be a whole number from one to one hundred thousand."}
    units_sold = int(v)

    commission = sales_amount * commission_rate_percent / 100.0
    total_pay = base_salary + commission
    commission_per_unit = commission / units_sold
    effective_rate = commission / sales_amount * 100.0 if sales_amount else 0.0

    res = {"sales_amount": sales_amount, "commission_rate_percent": commission_rate_percent, "base_salary": base_salary, "units_sold": units_sold}
    res["commission"] = _r5(commission)
    res["total_pay"] = _r5(total_pay)
    res["commission_per_unit"] = _r5(commission_per_unit)
    res["effective_rate"] = _r5(effective_rate)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("sales " + _fmt(res["sales_amount"]) + " dollars")
    parts.append("commission rate " + _fmt(res["commission_rate_percent"]) + " percent")
    parts.append("base salary " + _fmt(res["base_salary"]) + " dollars")
    parts.append("units sold " + _fmt(res["units_sold"]) + " units")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("sales " + _fmt(inp.get("sales_amount")) + " dollars")
    parts.append("commission rate " + _fmt(inp.get("commission_rate_percent")) + " percent")
    parts.append("base salary " + _fmt(inp.get("base_salary")) + " dollars")
    parts.append("units sold " + _fmt(inp.get("units_sold")) + " units")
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
    return [f"commission {_fmt(res['commission'])} dollars", f"total pay {_fmt(res['total_pay'])} dollars", f"commission per unit {_fmt(res['commission_per_unit'])} dollars", f"effective rate {_fmt(res['effective_rate'])} percent"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["commission"] > 1000:
            over += 1
    return f"100 seeded sales commission totals: {over} with commission over 1000 and {100 - over} at or under it."

TABLES = {'sales_amount': [0, 10000, 50000, 200000], 'commission_rate_percent': [0, 2, 5, 10], 'base_salary': [0, 1000, 2000, 5000], 'units_sold': [1, 10, 100, 500]}

inputs = {'sales_amount': 50000, 'commission_rate_percent': 5, 'base_salary': 2000, 'units_sold': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

