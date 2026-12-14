"""Demo program for the Inventory Calculator Database (inventory-calculator-signature).
Run: python3 demo-inventory-calculator-signature.py
The calculator computes from the numbers given.
"""
# inventory-calculator-signature record 1: What An Inventory Calculator Is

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
    v = inp.get("beginning_inventory")
    if not _is_num(v) or v < 0 or v > 10000000:
        return {"error": "The beginning inventory must be a number from zero to ten million dollars."}
    beginning_inventory = v
    v = inp.get("purchases")
    if not _is_num(v) or v < 0 or v > 10000000:
        return {"error": "The purchases must be a number from zero to ten million dollars."}
    purchases = v
    v = inp.get("ending_inventory")
    if not _is_num(v) or v < 0 or v > 10000000:
        return {"error": "The ending inventory must be a number from zero to ten million dollars."}
    ending_inventory = v
    v = inp.get("days_in_period")
    if not _is_num(v) or v < 1 or v > 3650:
        return {"error": "The days in the period must be a number from one to three thousand six hundred and fifty."}
    days_in_period = v

    cogs = beginning_inventory + purchases - ending_inventory
    average_inventory = (beginning_inventory + ending_inventory) / 2.0
    turnover_ratio = cogs / average_inventory
    days_of_supply = days_in_period / turnover_ratio

    res = {"beginning_inventory": beginning_inventory, "purchases": purchases, "ending_inventory": ending_inventory, "days_in_period": days_in_period}
    res["cogs"] = _r5(cogs)
    res["average_inventory"] = _r5(average_inventory)
    res["turnover_ratio"] = _r5(turnover_ratio)
    res["days_of_supply"] = _r5(days_of_supply)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("beginning inventory " + _fmt(res["beginning_inventory"]) + " dollars")
    parts.append("purchases " + _fmt(res["purchases"]) + " dollars")
    parts.append("ending inventory " + _fmt(res["ending_inventory"]) + " dollars")
    parts.append("days in the period " + _fmt(res["days_in_period"]) + " days")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("beginning inventory " + _fmt(inp.get("beginning_inventory")) + " dollars")
    parts.append("purchases " + _fmt(inp.get("purchases")) + " dollars")
    parts.append("ending inventory " + _fmt(inp.get("ending_inventory")) + " dollars")
    parts.append("days in the period " + _fmt(inp.get("days_in_period")) + " days")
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
    return [f"cost of goods sold {_fmt(res['cogs'])} dollars", f"average inventory {_fmt(res['average_inventory'])} dollars", f"turnover {_fmt(res['turnover_ratio'])} times", f"days of supply {_fmt(res['days_of_supply'])} days"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["cogs"] > 10000:
            over += 1
    return f"100 seeded inventory totals: {over} with cost of goods sold over 10000 and {100 - over} at or under it."

TABLES = {'beginning_inventory': [50000, 100000, 200000, 500000], 'purchases': [20000, 40000, 100000, 200000], 'ending_inventory': [0, 8000, 12000, 40000], 'days_in_period': [30, 90, 365, 730]}

inputs = {'beginning_inventory': 10000, 'purchases': 40000, 'ending_inventory': 12000, 'days_in_period': 365}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

