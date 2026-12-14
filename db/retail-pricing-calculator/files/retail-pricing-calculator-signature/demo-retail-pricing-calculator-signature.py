"""Demo program for the Retail Pricing Calculator Database (retail-pricing-calculator-signature).
Run: python3 demo-retail-pricing-calculator-signature.py
The calculator computes from the numbers given.
"""
# retail-pricing-calculator-signature record 1: What A Retail Pricing Calculator Is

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
    v = inp.get("cost")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The cost must be a number from zero to one hundred thousand dollars."}
    cost = v
    v = inp.get("markup_percent")
    if not _is_num(v) or v < 0 or v > 500:
        return {"error": "The markup must be a number from zero to five hundred percent."}
    markup_percent = v
    v = inp.get("tax_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The tax must be a number from zero to one hundred percent."}
    tax_percent = v
    v = inp.get("discount_percent")
    if not _is_num(v) or v < 0 or v > 90:
        return {"error": "The discount must be a number from zero to ninety percent."}
    discount_percent = v

    markup_amount = cost * markup_percent / 100.0
    selling_price = cost + markup_amount
    price_after_discount = selling_price * (1.0 - discount_percent / 100.0)
    price_with_tax = price_after_discount * (1.0 + tax_percent / 100.0)

    res = {"cost": cost, "markup_percent": markup_percent, "tax_percent": tax_percent, "discount_percent": discount_percent}
    res["markup_amount"] = _r5(markup_amount)
    res["selling_price"] = _r5(selling_price)
    res["price_after_discount"] = _r5(price_after_discount)
    res["price_with_tax"] = _r5(price_with_tax)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("cost " + _fmt(res["cost"]) + " dollars")
    parts.append("markup " + _fmt(res["markup_percent"]) + " percent")
    parts.append("tax " + _fmt(res["tax_percent"]) + " percent")
    parts.append("discount " + _fmt(res["discount_percent"]) + " percent")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("cost " + _fmt(inp.get("cost")) + " dollars")
    parts.append("markup " + _fmt(inp.get("markup_percent")) + " percent")
    parts.append("tax " + _fmt(inp.get("tax_percent")) + " percent")
    parts.append("discount " + _fmt(inp.get("discount_percent")) + " percent")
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
    return [f"markup amount {_fmt(res['markup_amount'])} dollars", f"selling price {_fmt(res['selling_price'])} dollars", f"price after discount {_fmt(res['price_after_discount'])} dollars", f"price with tax {_fmt(res['price_with_tax'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["markup_amount"] > 10:
            over += 1
    return f"100 seeded retail pricing totals: {over} with markup amount over 10 and {100 - over} at or under it."

TABLES = {'cost': [0, 10, 40, 100], 'markup_percent': [0, 25, 50, 100], 'tax_percent': [0, 5, 20, 25], 'discount_percent': [0, 10, 20, 50]}

inputs = {'cost': 40, 'markup_percent': 50, 'tax_percent': 20, 'discount_percent': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

