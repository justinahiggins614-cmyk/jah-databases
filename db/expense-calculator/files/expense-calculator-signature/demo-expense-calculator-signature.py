"""Demo program for the Expense Calculator Database (expense-calculator-signature).
Run: python3 demo-expense-calculator-signature.py
The calculator computes from the numbers given.
"""
# expense-calculator-signature record 1: What An Expense Calculator Is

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
    v = inp.get("housing")
    if not _is_num(v) or v < 0 or v > 100000000:
        return {"error": "The housing expense must be a number zero or larger."}
    housing = v
    v = inp.get("food")
    if not _is_num(v) or v < 0 or v > 100000000:
        return {"error": "The food expense must be a number zero or larger."}
    food = v
    v = inp.get("transport")
    if not _is_num(v) or v < 0 or v > 100000000:
        return {"error": "The transport expense must be a number zero or larger."}
    transport = v
    v = inp.get("other")
    if not _is_num(v) or v < 0 or v > 100000000:
        return {"error": "The other expenses must be a number zero or larger."}
    other = v

    total_expenses = housing + food + transport + other
    average_expense = total_expenses / 4.0
    largest_expense = max(housing, food, transport, other)
    if total_expenses == 0:
        largest_share_percent = 0.0
    else:
        largest_share_percent = largest_expense / total_expenses * 100.0

    res = {"housing": housing, "food": food, "transport": transport, "other": other}
    res["total_expenses"] = _r5(total_expenses)
    res["average_expense"] = _r5(average_expense)
    res["largest_expense"] = _r5(largest_expense)
    res["largest_share_percent"] = _r5(largest_share_percent)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("housing " + _fmt(res["housing"]) + " dollars")
    parts.append("food " + _fmt(res["food"]) + " dollars")
    parts.append("transport " + _fmt(res["transport"]) + " dollars")
    parts.append("other expenses " + _fmt(res["other"]) + " dollars")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("housing " + _fmt(inp.get("housing")) + " dollars")
    parts.append("food " + _fmt(inp.get("food")) + " dollars")
    parts.append("transport " + _fmt(inp.get("transport")) + " dollars")
    parts.append("other expenses " + _fmt(inp.get("other")) + " dollars")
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
    return [f"total expenses {_fmt(res['total_expenses'])} dollars", f"average expense {_fmt(res['average_expense'])} dollars", f"largest expense {_fmt(res['largest_expense'])} dollars", f"largest share {_fmt(res['largest_share_percent'])} percent"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["total_expenses"] > 1000:
            over += 1
    return f"100 seeded expense totals: {over} with total expenses over 1000 and {100 - over} at or under it."

TABLES = {'housing': [0, 500, 1200, 2000, 5000], 'food': [0, 200, 400, 800], 'transport': [0, 100, 300, 600], 'other': [0, 100, 200, 500]}

inputs = {'housing': 1200, 'food': 400, 'transport': 300, 'other': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

