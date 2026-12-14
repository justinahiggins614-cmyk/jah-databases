"""Demo program for the Markdown Calculator Database (markdown-calculator-signature).
Run: python3 demo-markdown-calculator-signature.py
The calculator computes from the numbers given.
"""
# markdown-calculator-signature record 1: What A Markdown Calculator Is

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
    v = inp.get("original_price")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The original price must be a number from zero to one hundred thousand dollars."}
    original_price = v
    v = inp.get("markdown_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The markdown must be a number from zero to one hundred percent."}
    markdown_percent = v
    v = inp.get("quantity")
    if not _is_whole(v) or v < 1 or v > 10000:
        return {"error": "The quantity must be a whole number from one to ten thousand."}
    quantity = int(v)
    v = inp.get("tax_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The tax must be a number from zero to one hundred percent."}
    tax_percent = v

    markdown_amount = original_price * markdown_percent / 100.0
    sale_price = original_price - markdown_amount
    total_for_quantity = sale_price * quantity
    total_with_tax = total_for_quantity * (1.0 + tax_percent / 100.0)

    res = {"original_price": original_price, "markdown_percent": markdown_percent, "quantity": quantity, "tax_percent": tax_percent}
    res["markdown_amount"] = _r5(markdown_amount)
    res["sale_price"] = _r5(sale_price)
    res["total_for_quantity"] = _r5(total_for_quantity)
    res["total_with_tax"] = _r5(total_with_tax)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("original price " + _fmt(res["original_price"]) + " dollars")
    parts.append("markdown " + _fmt(res["markdown_percent"]) + " percent")
    parts.append("quantity " + _fmt(res["quantity"]) + " items")
    parts.append("tax " + _fmt(res["tax_percent"]) + " percent")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("original price " + _fmt(inp.get("original_price")) + " dollars")
    parts.append("markdown " + _fmt(inp.get("markdown_percent")) + " percent")
    parts.append("quantity " + _fmt(inp.get("quantity")) + " items")
    parts.append("tax " + _fmt(inp.get("tax_percent")) + " percent")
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
    return [f"markdown amount {_fmt(res['markdown_amount'])} dollars", f"sale price {_fmt(res['sale_price'])} dollars", f"total for the quantity {_fmt(res['total_for_quantity'])} dollars", f"total with tax {_fmt(res['total_with_tax'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["markdown_amount"] > 10:
            over += 1
    return f"100 seeded markdown totals: {over} with markdown amount over 10 and {100 - over} at or under it."

TABLES = {'original_price': [0, 20, 80, 200], 'markdown_percent': [0, 10, 25, 50], 'quantity': [1, 2, 4, 10], 'tax_percent': [0, 5, 10, 20]}

inputs = {'original_price': 80, 'markdown_percent': 25, 'quantity': 4, 'tax_percent': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

