"""Demo program for the Debt Calculator Database (debt-calculator-signature).
Run: python3 demo-debt-calculator-signature.py
The calculator computes from the numbers given.
"""
# debt-calculator-signature record 1: What A Debt Calculator Is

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
    v = inp.get("total_debt")
    if not _is_num(v) or v < 0 or v > 100000000:
        return {"error": "The total debt must be a number zero or larger."}
    total_debt = v
    v = inp.get("debt_count")
    if not _is_whole(v) or v < 1 or v > 50:
        return {"error": "The debt count must be a whole number from one to fifty."}
    debt_count = int(v)
    v = inp.get("annual_rate_percent")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The annual rate must be a number from zero to one hundred."}
    annual_rate_percent = v
    v = inp.get("monthly_payment")
    if not _is_num(v) or v < 1e-06 or v > 100000000:
        return {"error": "The monthly payment must be a number larger than zero."}
    monthly_payment = v

    r_rate = annual_rate_percent / 1200.0
    if total_debt == 0:
        months_to_payoff = 0.0
    elif r_rate == 0:
        months_to_payoff = total_debt / monthly_payment
    elif monthly_payment <= r_rate * total_debt:
        return {"error": "The monthly payment must be larger than the monthly interest, or the debt never falls."}
    else:
        months_to_payoff = -math.log(1.0 - r_rate * total_debt / monthly_payment) / math.log(1.0 + r_rate)
    total_paid = months_to_payoff * monthly_payment
    total_interest = total_paid - total_debt
    average_debt = total_debt / debt_count

    res = {"total_debt": total_debt, "debt_count": debt_count, "annual_rate_percent": annual_rate_percent, "monthly_payment": monthly_payment}
    res["months_to_payoff"] = _r5(months_to_payoff)
    res["total_paid"] = _r5(total_paid)
    res["total_interest"] = _r5(total_interest)
    res["average_debt"] = _r5(average_debt)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("total debt " + _fmt(res["total_debt"]) + " dollars")
    parts.append("debt count " + _fmt(res["debt_count"]) + " debts")
    parts.append("annual rate " + _fmt(res["annual_rate_percent"]) + " percent")
    parts.append("monthly payment " + _fmt(res["monthly_payment"]) + " dollars")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("total debt " + _fmt(inp.get("total_debt")) + " dollars")
    parts.append("debt count " + _fmt(inp.get("debt_count")) + " debts")
    parts.append("annual rate " + _fmt(inp.get("annual_rate_percent")) + " percent")
    parts.append("monthly payment " + _fmt(inp.get("monthly_payment")) + " dollars")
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
    return [f"months to pay off {_fmt(res['months_to_payoff'])} months", f"total paid {_fmt(res['total_paid'])} dollars", f"total interest {_fmt(res['total_interest'])} dollars", f"average debt {_fmt(res['average_debt'])} dollars"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["months_to_payoff"] > 12:
            over += 1
    return f"100 seeded debt payoffs: {over} with months to pay off over 12 and {100 - over} at or under it."

TABLES = {'total_debt': [0, 1000, 5000, 10000, 20000], 'debt_count': [1, 2, 3, 5], 'annual_rate_percent': [0, 6, 12, 18], 'monthly_payment': [400, 500, 800, 1000]}

inputs = {'total_debt': 5000, 'debt_count': 3, 'annual_rate_percent': 12, 'monthly_payment': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

