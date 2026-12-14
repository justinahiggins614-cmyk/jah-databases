"""Demo program for the Asset Allocation Calculator Database (asset-allocation-calculator-signature).
Run: python3 demo-asset-allocation-calculator-signature.py
The calculator computes from the numbers given.
"""
# asset-allocation-calculator-signature record 1: What An Asset Allocation Calculator Is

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
    v = inp.get("total_amount")
    if not _is_num(v) or v < 0 or v > 1000000000000:
        return {"error": "The total amount must be a number zero or larger."}
    total_amount = v
    v = inp.get("stocks_target_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The stocks target must be a number from zero to one hundred."}
    stocks_target_percent = v
    v = inp.get("bonds_target_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The bonds target must be a number from zero to one hundred."}
    bonds_target_percent = v

    if stocks_target_percent + bonds_target_percent > 100:
        return {"error": "The two target percents must add to one hundred or less."}
    stock_amount = total_amount * stocks_target_percent / 100.0
    bond_amount = total_amount * bonds_target_percent / 100.0
    cash_amount = total_amount - stock_amount - bond_amount
    cash_percent = 100.0 - stocks_target_percent - bonds_target_percent

    res = {"total_amount": total_amount, "stocks_target_percent": stocks_target_percent, "bonds_target_percent": bonds_target_percent}
    res["stock_amount"] = _r5(stock_amount)
    res["bond_amount"] = _r5(bond_amount)
    res["cash_amount"] = _r5(cash_amount)
    res["cash_percent"] = _r5(cash_percent)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("total amount " + _fmt(res["total_amount"]) + " units")
    parts.append("stocks target " + _fmt(res["stocks_target_percent"]) + " percent")
    parts.append("bonds target " + _fmt(res["bonds_target_percent"]) + " percent")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("total amount " + _fmt(inp.get("total_amount")) + " units")
    parts.append("stocks target " + _fmt(inp.get("stocks_target_percent")) + " percent")
    parts.append("bonds target " + _fmt(inp.get("bonds_target_percent")) + " percent")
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
    return [f"stock amount {_fmt(res['stock_amount'])} units", f"bond amount {_fmt(res['bond_amount'])} units", f"cash amount {_fmt(res['cash_amount'])} units", f"cash percent {_fmt(res['cash_percent'])} percent"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["stock_amount"] > 5000:
            over += 1
    return f"100 seeded allocations: {over} with stock amount over 5000 and {100 - over} at or under it."

TABLES = {'total_amount': [1000, 5000, 10000, 50000], 'stocks_target_percent': [0, 20, 50, 60], 'bonds_target_percent': [0, 10, 30, 40]}

inputs = {'total_amount': 10000, 'stocks_target_percent': 30, 'bonds_target_percent': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

