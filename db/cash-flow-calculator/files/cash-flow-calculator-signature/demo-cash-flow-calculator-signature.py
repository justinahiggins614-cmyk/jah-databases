"""Demo program for the Cash Flow Calculator Database (cash-flow-calculator-signature).
Run: python3 demo-cash-flow-calculator-signature.py
The calculator computes from the numbers given.
"""
# cash-flow-calculator-signature record 1: What A Cash Flow Calculator Is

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
    v = inp.get("monthly_income")
    if not _is_num(v) or v < 0 or v > 100000000:
        return {"error": "The monthly income must be a number zero or larger."}
    monthly_income = v
    v = inp.get("monthly_expenses")
    if not _is_num(v) or v < 0 or v > 100000000:
        return {"error": "The monthly expenses must be a number zero or larger."}
    monthly_expenses = v

    net_monthly = monthly_income - monthly_expenses
    net_annual = net_monthly * 12.0
    if monthly_income == 0:
        savings_rate_percent = 0.0
        expense_ratio_percent = 0.0
    else:
        savings_rate_percent = net_monthly / monthly_income * 100.0
        expense_ratio_percent = monthly_expenses / monthly_income * 100.0

    res = {"monthly_income": monthly_income, "monthly_expenses": monthly_expenses}
    res["net_monthly"] = _r5(net_monthly)
    res["net_annual"] = _r5(net_annual)
    res["savings_rate_percent"] = _r5(savings_rate_percent)
    res["expense_ratio_percent"] = _r5(expense_ratio_percent)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("monthly income " + _fmt(res["monthly_income"]) + " dollars")
    parts.append("monthly expenses " + _fmt(res["monthly_expenses"]) + " dollars")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("monthly income " + _fmt(inp.get("monthly_income")) + " dollars")
    parts.append("monthly expenses " + _fmt(inp.get("monthly_expenses")) + " dollars")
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
    return [f"net monthly cash flow {_fmt(res['net_monthly'])} dollars", f"net annual cash flow {_fmt(res['net_annual'])} dollars", f"savings rate {_fmt(res['savings_rate_percent'])} percent", f"expense ratio {_fmt(res['expense_ratio_percent'])} percent"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["net_monthly"] > 0:
            over += 1
    return f"100 seeded cash flows: {over} with net monthly cash flow over 0 and {100 - over} at or under it."

TABLES = {'monthly_income': [0, 1000, 3000, 5000, 10000], 'monthly_expenses': [0, 500, 2000, 3500, 8000]}

inputs = {'monthly_income': 5000, 'monthly_expenses': 3500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

