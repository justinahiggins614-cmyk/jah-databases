"""Demo program for the Cryptocurrency Calculator Database (cryptocurrency-calculator-signature).
Run: python3 demo-cryptocurrency-calculator-signature.py
The calculator computes from the numbers given.
"""
# cryptocurrency-calculator-signature record 1: What A Cryptocurrency Calculator Is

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
    v = inp.get("coin_amount")
    if not _is_num(v) or v < 0 or v > 1000000000:
        return {"error": "The coin amount must be a number zero or larger."}
    coin_amount = v
    v = inp.get("stated_price_usd")
    if not _is_num(v) or v < 0 or v > 1000000000:
        return {"error": "The stated price must be a number zero or larger."}
    stated_price_usd = v
    v = inp.get("fee_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The fee must be a number from zero to one hundred."}
    fee_percent = v

    value_usd = coin_amount * stated_price_usd
    fee_amount = value_usd * fee_percent / 100.0
    net_value = value_usd - fee_amount

    res = {"coin_amount": coin_amount, "stated_price_usd": stated_price_usd, "fee_percent": fee_percent}
    res["value_usd"] = _r5(value_usd)
    res["fee_amount"] = _r5(fee_amount)
    res["net_value"] = _r5(net_value)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("coin amount " + _fmt(res["coin_amount"]) + " coins")
    parts.append("stated price " + _fmt(res["stated_price_usd"]) + " dollars")
    parts.append("fee " + _fmt(res["fee_percent"]) + " percent")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("coin amount " + _fmt(inp.get("coin_amount")) + " coins")
    parts.append("stated price " + _fmt(inp.get("stated_price_usd")) + " dollars")
    parts.append("fee " + _fmt(inp.get("fee_percent")) + " percent")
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
    return [f"value {_fmt(res['value_usd'])} dollars", f"fee amount {_fmt(res['fee_amount'])} dollars", f"net value {_fmt(res['net_value'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["value_usd"] > 1000:
            over += 1
    return f"100 seeded crypto values: {over} with value over 1000 and {100 - over} at or under it."

TABLES = {'coin_amount': [0, 0.5, 1, 2, 10], 'stated_price_usd': [0, 100, 1000, 30000], 'fee_percent': [0, 0.5, 1, 2]}

inputs = {'coin_amount': 2, 'stated_price_usd': 30000, 'fee_percent': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

