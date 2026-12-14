"""Demo program for the Grocery Budget Calculator Database (grocery-budget-calculator-signature).
Run: python3 demo-grocery-budget-calculator-signature.py
The calculator computes from the numbers given.
"""
# grocery-budget-calculator-signature record 1: What A Grocery Budget Calculator Is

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
    v = inp.get("weekly_budget")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The weekly budget must be a number from zero to ten thousand dollars."}
    weekly_budget = v
    v = inp.get("weekly_spend")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The weekly spend must be a number from zero to ten thousand dollars."}
    weekly_spend = v
    v = inp.get("weeks")
    if not _is_whole(v) or v < 1 or v > 52:
        return {"error": "The weeks must be a whole number from one to fifty-two."}
    weeks = int(v)
    v = inp.get("items_per_week")
    if not _is_whole(v) or v < 1 or v > 200:
        return {"error": "The items per week must be a whole number from one to two hundred."}
    items_per_week = int(v)

    total_budget = weekly_budget * weeks
    total_spend = weekly_spend * weeks
    total_remaining = total_budget - total_spend
    budget_per_item = weekly_budget / items_per_week

    res = {"weekly_budget": weekly_budget, "weekly_spend": weekly_spend, "weeks": weeks, "items_per_week": items_per_week}
    res["total_budget"] = _r5(total_budget)
    res["total_spend"] = _r5(total_spend)
    res["total_remaining"] = _r5(total_remaining)
    res["budget_per_item"] = _r5(budget_per_item)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("weekly budget " + _fmt(res["weekly_budget"]) + " dollars")
    parts.append("weekly spend " + _fmt(res["weekly_spend"]) + " dollars")
    parts.append("weeks " + _fmt(res["weeks"]) + " weeks")
    parts.append("items per week " + _fmt(res["items_per_week"]) + " items")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("weekly budget " + _fmt(inp.get("weekly_budget")) + " dollars")
    parts.append("weekly spend " + _fmt(inp.get("weekly_spend")) + " dollars")
    parts.append("weeks " + _fmt(inp.get("weeks")) + " weeks")
    parts.append("items per week " + _fmt(inp.get("items_per_week")) + " items")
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
    return [f"total budget {_fmt(res['total_budget'])} dollars", f"total spend {_fmt(res['total_spend'])} dollars", f"total remaining {_fmt(res['total_remaining'])} dollars", f"budget per item {_fmt(res['budget_per_item'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["total_budget"] > 500:
            over += 1
    return f"100 seeded grocery budgets: {over} with total budget over 500 and {100 - over} at or under it."

TABLES = {'weekly_budget': [50, 100, 150, 300], 'weekly_spend': [40, 80, 120, 250], 'weeks': [1, 4, 12, 52], 'items_per_week': [10, 20, 30, 50]}

inputs = {'weekly_budget': 150, 'weekly_spend': 120, 'weeks': 4, 'items_per_week': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

