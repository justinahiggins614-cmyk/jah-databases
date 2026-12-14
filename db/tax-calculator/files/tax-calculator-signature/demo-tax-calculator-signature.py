"""Demo program for the Tax Calculator Database (tax-calculator-signature).
Run: python3 demo-tax-calculator-signature.py
The calculator computes from the numbers given.
"""
# tax-calculator-signature record 25: What A Tax Calculator Is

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
    v = inp.get("income")
    if not _is_num(v) or v < 0 or v > 100000000:
        return {"error": "The income must be a number zero or larger."}
    income = v
    v = inp.get("rate_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The tax rate must be a number from zero to one hundred."}
    rate_percent = v
    v = inp.get("deduction")
    if not _is_num(v) or v < 0 or v > 100000000:
        return {"error": "The deduction must be a number zero or larger."}
    deduction = v
    v = inp.get("credits")
    if not _is_num(v) or v < 0 or v > 100000000:
        return {"error": "The credits must be a number zero or larger."}
    credits = v

    taxable_income = income - deduction
    if taxable_income < 0:
        taxable_income = 0.0
    tax_before = taxable_income * rate_percent / 100.0
    tax_owed = tax_before - credits
    if tax_owed < 0:
        tax_owed = 0.0
    if income == 0:
        effective_rate_percent = 0.0
    else:
        effective_rate_percent = tax_owed / income * 100.0
    monthly_tax = tax_owed / 12.0

    res = {"income": income, "rate_percent": rate_percent, "deduction": deduction, "credits": credits}
    res["taxable_income"] = _r5(taxable_income)
    res["tax_owed"] = _r5(tax_owed)
    res["effective_rate_percent"] = _r5(effective_rate_percent)
    res["monthly_tax"] = _r5(monthly_tax)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("income " + _fmt(res["income"]) + " dollars")
    parts.append("tax rate " + _fmt(res["rate_percent"]) + " percent")
    parts.append("deduction " + _fmt(res["deduction"]) + " dollars")
    parts.append("credits " + _fmt(res["credits"]) + " dollars")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("income " + _fmt(inp.get("income")) + " dollars")
    parts.append("tax rate " + _fmt(inp.get("rate_percent")) + " percent")
    parts.append("deduction " + _fmt(inp.get("deduction")) + " dollars")
    parts.append("credits " + _fmt(inp.get("credits")) + " dollars")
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
    return [f"taxable income {_fmt(res['taxable_income'])} dollars", f"tax owed {_fmt(res['tax_owed'])} dollars", f"effective rate {_fmt(res['effective_rate_percent'])} percent", f"monthly tax {_fmt(res['monthly_tax'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["taxable_income"] > 5000:
            over += 1
    return f"100 seeded tax estimates: {over} with taxable income over 5000 and {100 - over} at or under it."

TABLES = {'income': [0, 5000, 30000, 60000, 100000], 'rate_percent': [0, 10, 20, 25], 'deduction': [0, 5000, 10000, 12000], 'credits': [0, 500, 1000]}

inputs = {'income': 60000, 'rate_percent': 20, 'deduction': 10000, 'credits': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

