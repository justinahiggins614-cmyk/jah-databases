"""Demo program for the Exchange Rate Calculator Database (exchange-rate-calculator-signature).
Run: python3 demo-exchange-rate-calculator-signature.py
The calculator computes from the numbers given.
"""
# exchange-rate-calculator-signature record 1: What An Exchange Rate Calculator Is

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
    v = inp.get("amount")
    if not _is_num(v) or v < 0 or v > 1000000000000:
        return {"error": "The amount must be a number zero or larger."}
    amount = v
    v = inp.get("rate")
    if not _is_num(v) or v < 0.01 or v > 1000000:
        return {"error": "The exchange rate must be a number from one hundredth to one million."}
    rate = v
    v = inp.get("fee_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The fee must be a number from zero to one hundred."}
    fee_percent = v

    converted_amount = amount * rate
    fee_amount = converted_amount * fee_percent / 100.0
    total_received = converted_amount - fee_amount

    res = {"amount": amount, "rate": rate, "fee_percent": fee_percent}
    res["converted_amount"] = _r5(converted_amount)
    res["fee_amount"] = _r5(fee_amount)
    res["total_received"] = _r5(total_received)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("amount " + _fmt(res["amount"]) + " units")
    parts.append("exchange rate " + _fmt(res["rate"]) + " units per unit")
    parts.append("fee " + _fmt(res["fee_percent"]) + " percent")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("amount " + _fmt(inp.get("amount")) + " units")
    parts.append("exchange rate " + _fmt(inp.get("rate")) + " units per unit")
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
    return [f"converted amount {_fmt(res['converted_amount'])} units", f"fee amount {_fmt(res['fee_amount'])} units", f"total received {_fmt(res['total_received'])} units"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["converted_amount"] > 100:
            over += 1
    return f"100 seeded exchange rates: {over} with converted amount over 100 and {100 - over} at or under it."

TABLES = {'amount': [0, 10, 100, 500, 1000, 5000], 'rate': [0.5, 0.85, 1, 1.25, 2], 'fee_percent': [0, 0.5, 1, 2, 5]}

inputs = {'amount': 100, 'rate': 0.85, 'fee_percent': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

