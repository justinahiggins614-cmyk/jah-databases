"""Demo program for the Portfolio Calculator Database (portfolio-calculator-signature).
Run: python3 demo-portfolio-calculator-signature.py
The calculator computes from the numbers given.
"""
# portfolio-calculator-signature record 1: What A Portfolio Calculator Is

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
    v = inp.get("stock_value")
    if not _is_num(v) or v < 0 or v > 1000000000000:
        return {"error": "The stock value must be a number zero or larger."}
    stock_value = v
    v = inp.get("bond_value")
    if not _is_num(v) or v < 0 or v > 1000000000000:
        return {"error": "The bond value must be a number zero or larger."}
    bond_value = v
    v = inp.get("cash_value")
    if not _is_num(v) or v < 0 or v > 1000000000000:
        return {"error": "The cash value must be a number zero or larger."}
    cash_value = v
    v = inp.get("annual_return_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The annual return must be a number from zero to one hundred."}
    annual_return_percent = v

    total_value = stock_value + bond_value + cash_value
    if total_value == 0:
        stock_share_percent = 0
        bond_share_percent = 0
        cash_share_percent = 0
    else:
        stock_share_percent = stock_value / total_value * 100.0
        bond_share_percent = bond_value / total_value * 100.0
        cash_share_percent = cash_value / total_value * 100.0
    expected_annual_gain = total_value * annual_return_percent / 100.0

    res = {"stock_value": stock_value, "bond_value": bond_value, "cash_value": cash_value, "annual_return_percent": annual_return_percent}
    res["total_value"] = _r5(total_value)
    res["stock_share_percent"] = _r5(stock_share_percent)
    res["bond_share_percent"] = _r5(bond_share_percent)
    res["cash_share_percent"] = _r5(cash_share_percent)
    res["expected_annual_gain"] = _r5(expected_annual_gain)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("stock value " + _fmt(res["stock_value"]) + " units")
    parts.append("bond value " + _fmt(res["bond_value"]) + " units")
    parts.append("cash value " + _fmt(res["cash_value"]) + " units")
    parts.append("annual return " + _fmt(res["annual_return_percent"]) + " percent")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("stock value " + _fmt(inp.get("stock_value")) + " units")
    parts.append("bond value " + _fmt(inp.get("bond_value")) + " units")
    parts.append("cash value " + _fmt(inp.get("cash_value")) + " units")
    parts.append("annual return " + _fmt(inp.get("annual_return_percent")) + " percent")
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
    return [f"total value {_fmt(res['total_value'])} units", f"stock share {_fmt(res['stock_share_percent'])} percent", f"bond share {_fmt(res['bond_share_percent'])} percent", f"cash share {_fmt(res['cash_share_percent'])} percent", f"expected annual gain {_fmt(res['expected_annual_gain'])} units"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["total_value"] > 5000:
            over += 1
    return f"100 seeded portfolios: {over} with total value over 5000 and {100 - over} at or under it."

TABLES = {'stock_value': [0, 1000, 5000, 10000], 'bond_value': [0, 1000, 3000, 5000], 'cash_value': [0, 500, 1000, 2000], 'annual_return_percent': [0, 3, 5, 8]}

inputs = {'stock_value': 6000, 'bond_value': 3000, 'cash_value': 1000, 'annual_return_percent': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

