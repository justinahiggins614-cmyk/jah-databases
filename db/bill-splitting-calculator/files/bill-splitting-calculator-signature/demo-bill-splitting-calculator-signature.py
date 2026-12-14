"""Demo program for the Bill Splitting Calculator Database (bill-splitting-calculator-signature).
Run: python3 demo-bill-splitting-calculator-signature.py
The calculator computes from the numbers given.
"""
# bill-splitting-calculator-signature record 1: What A Bill Splitting Calculator Is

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
    v = inp.get("bill_total")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The bill total must be a number from zero to one hundred thousand dollars."}
    bill_total = v
    v = inp.get("tip_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The tip must be a number from zero to one hundred percent."}
    tip_percent = v
    v = inp.get("tax_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The tax must be a number from zero to one hundred percent."}
    tax_percent = v
    v = inp.get("people")
    if not _is_whole(v) or v < 1 or v > 50:
        return {"error": "The people must be a whole number from one to fifty."}
    people = int(v)

    tip_amount = bill_total * tip_percent / 100.0
    tax_amount = bill_total * tax_percent / 100.0
    total_with_tip_tax = bill_total + tip_amount + tax_amount
    per_person = total_with_tip_tax / people

    res = {"bill_total": bill_total, "tip_percent": tip_percent, "tax_percent": tax_percent, "people": people}
    res["tip_amount"] = _r5(tip_amount)
    res["tax_amount"] = _r5(tax_amount)
    res["total_with_tip_tax"] = _r5(total_with_tip_tax)
    res["per_person"] = _r5(per_person)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("bill total " + _fmt(res["bill_total"]) + " dollars")
    parts.append("tip " + _fmt(res["tip_percent"]) + " percent")
    parts.append("tax " + _fmt(res["tax_percent"]) + " percent")
    parts.append("people " + _fmt(res["people"]) + " people")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("bill total " + _fmt(inp.get("bill_total")) + " dollars")
    parts.append("tip " + _fmt(inp.get("tip_percent")) + " percent")
    parts.append("tax " + _fmt(inp.get("tax_percent")) + " percent")
    parts.append("people " + _fmt(inp.get("people")) + " people")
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
    return [f"tip amount {_fmt(res['tip_amount'])} dollars", f"tax amount {_fmt(res['tax_amount'])} dollars", f"total with tip and tax {_fmt(res['total_with_tip_tax'])} dollars", f"share per person {_fmt(res['per_person'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["tip_amount"] > 20:
            over += 1
    return f"100 seeded bill tips: {over} with tip amount over 20 and {100 - over} at or under it."

TABLES = {'bill_total': [50, 100, 200, 1000], 'tip_percent': [0, 10, 15, 20], 'tax_percent': [0, 5, 8, 10], 'people': [1, 2, 4, 8]}

inputs = {'bill_total': 100, 'tip_percent': 15, 'tax_percent': 0, 'people': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

