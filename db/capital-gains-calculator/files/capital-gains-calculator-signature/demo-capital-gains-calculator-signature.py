"""Demo program for the Capital Gains Calculator Database (capital-gains-calculator-signature).
Run: python3 demo-capital-gains-calculator-signature.py
The calculator computes from the numbers given.
"""
# capital-gains-calculator-signature record 1: What A Capital Gains Calculator Is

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
    if not _is_num(v) or v < 0 or v > 1000000000000:
        return {"error": "The purchase price must be a number zero or larger."}
    purchase_price = v
    v = inp.get("sale_price")
    if not _is_num(v) or v < 0 or v > 1000000000000:
        return {"error": "The sale price must be a number zero or larger."}
    sale_price = v
    v = inp.get("tax_rate_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The tax rate must be a number from zero to one hundred."}
    tax_rate_percent = v

    gain = sale_price - purchase_price
    if gain > 0:
        tax_owed = gain * tax_rate_percent / 100.0
    else:
        tax_owed = 0
    net_proceeds = sale_price - tax_owed

    res = {"purchase_price": purchase_price, "sale_price": sale_price, "tax_rate_percent": tax_rate_percent}
    res["gain"] = _r5(gain)
    res["tax_owed"] = _r5(tax_owed)
    res["net_proceeds"] = _r5(net_proceeds)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("purchase price " + _fmt(res["purchase_price"]) + " units")
    parts.append("sale price " + _fmt(res["sale_price"]) + " units")
    parts.append("tax rate " + _fmt(res["tax_rate_percent"]) + " percent")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("purchase price " + _fmt(inp.get("purchase_price")) + " units")
    parts.append("sale price " + _fmt(inp.get("sale_price")) + " units")
    parts.append("tax rate " + _fmt(inp.get("tax_rate_percent")) + " percent")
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
    return [f"gain {_fmt(res['gain'])} units", f"tax owed {_fmt(res['tax_owed'])} units", f"net proceeds {_fmt(res['net_proceeds'])} units"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["gain"] > 1000:
            over += 1
    return f"100 seeded capital gains: {over} with gain over 1000 and {100 - over} at or under it."

TABLES = {'purchase_price': [0, 1000, 10000, 50000], 'sale_price': [0, 500, 12000, 60000], 'tax_rate_percent': [0, 10, 15, 20]}

inputs = {'purchase_price': 10000, 'sale_price': 15000, 'tax_rate_percent': 15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

