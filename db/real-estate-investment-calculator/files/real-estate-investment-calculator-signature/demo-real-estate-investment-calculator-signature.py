"""Demo program for the Real Estate Investment Calculator Database (real-estate-investment-calculator-signature).
Run: python3 demo-real-estate-investment-calculator-signature.py
The calculator computes from the numbers given.
"""
# real-estate-investment-calculator-signature record 1: What A Real Estate Investment Calculator Is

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
    v = inp.get("purchase_price")
    if not _is_num(v) or v < 0 or v > 1000000000:
        return {"error": "The purchase price must be a number zero or larger."}
    purchase_price = v
    v = inp.get("monthly_rent")
    if not _is_num(v) or v < 0 or v > 1000000:
        return {"error": "The monthly rent must be a number zero or larger."}
    monthly_rent = v
    v = inp.get("monthly_expenses")
    if not _is_num(v) or v < 0 or v > 1000000:
        return {"error": "The monthly expenses must be a number zero or larger."}
    monthly_expenses = v

    annual_rent = monthly_rent * 12.0
    net_annual_income = annual_rent - monthly_expenses * 12.0
    if purchase_price == 0:
        cap_rate_percent = 0
        gross_yield_percent = 0
    else:
        cap_rate_percent = net_annual_income / purchase_price * 100.0
        gross_yield_percent = annual_rent / purchase_price * 100.0

    res = {"purchase_price": purchase_price, "monthly_rent": monthly_rent, "monthly_expenses": monthly_expenses}
    res["annual_rent"] = _r5(annual_rent)
    res["net_annual_income"] = _r5(net_annual_income)
    res["cap_rate_percent"] = _r5(cap_rate_percent)
    res["gross_yield_percent"] = _r5(gross_yield_percent)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("purchase price " + _fmt(res["purchase_price"]) + " units")
    parts.append("monthly rent " + _fmt(res["monthly_rent"]) + " units")
    parts.append("monthly expenses " + _fmt(res["monthly_expenses"]) + " units")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("purchase price " + _fmt(inp.get("purchase_price")) + " units")
    parts.append("monthly rent " + _fmt(inp.get("monthly_rent")) + " units")
    parts.append("monthly expenses " + _fmt(inp.get("monthly_expenses")) + " units")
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
    return [f"annual rent {_fmt(res['annual_rent'])} units", f"net annual income {_fmt(res['net_annual_income'])} units", f"cap rate {_fmt(res['cap_rate_percent'])} percent", f"gross yield {_fmt(res['gross_yield_percent'])} percent"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["annual_rent"] > 5000:
            over += 1
    return f"100 seeded rental returns: {over} with annual rent over 5000 and {100 - over} at or under it."

TABLES = {'purchase_price': [10000, 100000, 200000, 500000], 'monthly_rent': [0, 500, 1000, 2000], 'monthly_expenses': [0, 100, 500, 1000]}

inputs = {'purchase_price': 200000, 'monthly_rent': 1500, 'monthly_expenses': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

