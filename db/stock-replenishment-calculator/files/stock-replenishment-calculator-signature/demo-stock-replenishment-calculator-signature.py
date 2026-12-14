"""Demo program for the Stock Replenishment Calculator Database (stock-replenishment-calculator-signature).
Run: python3 demo-stock-replenishment-calculator-signature.py
The calculator computes from the numbers given.
"""
# stock-replenishment-calculator-signature record 1: What A Stock Replenishment Calculator Is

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
    v = inp.get("daily_demand")
    if not _is_num(v) or v < 1 or v > 100000:
        return {"error": "The daily demand must be a number from one to one hundred thousand units per day."}
    daily_demand = v
    v = inp.get("lead_time_days")
    if not _is_num(v) or v < 0 or v > 365:
        return {"error": "The lead time must be a number from zero to three hundred and sixty-five days."}
    lead_time_days = v
    v = inp.get("safety_stock")
    if not _is_num(v) or v < 0 or v > 1000000:
        return {"error": "The safety stock must be a number from zero to one million units."}
    safety_stock = v
    v = inp.get("current_stock")
    if not _is_num(v) or v < 0 or v > 10000000:
        return {"error": "The current stock must be a number from zero to ten million units."}
    current_stock = v

    reorder_point = daily_demand * lead_time_days + safety_stock
    order_quantity = max(0.0, reorder_point - current_stock)
    days_of_cover = current_stock / daily_demand
    stock_after_order = current_stock + order_quantity

    res = {"daily_demand": daily_demand, "lead_time_days": lead_time_days, "safety_stock": safety_stock, "current_stock": current_stock}
    res["reorder_point"] = _r5(reorder_point)
    res["order_quantity"] = _r5(order_quantity)
    res["days_of_cover"] = _r5(days_of_cover)
    res["stock_after_order"] = _r5(stock_after_order)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("daily demand " + _fmt(res["daily_demand"]) + " units per day")
    parts.append("lead time " + _fmt(res["lead_time_days"]) + " days")
    parts.append("safety stock " + _fmt(res["safety_stock"]) + " units")
    parts.append("current stock " + _fmt(res["current_stock"]) + " units")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("daily demand " + _fmt(inp.get("daily_demand")) + " units per day")
    parts.append("lead time " + _fmt(inp.get("lead_time_days")) + " days")
    parts.append("safety stock " + _fmt(inp.get("safety_stock")) + " units")
    parts.append("current stock " + _fmt(inp.get("current_stock")) + " units")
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
    return [f"reorder point {_fmt(res['reorder_point'])} units", f"order quantity {_fmt(res['order_quantity'])} units", f"days of cover {_fmt(res['days_of_cover'])} days", f"stock after order {_fmt(res['stock_after_order'])} units"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["reorder_point"] > 100:
            over += 1
    return f"100 seeded stock replenishment totals: {over} with reorder point over 100 and {100 - over} at or under it."

TABLES = {'daily_demand': [1, 10, 50, 200], 'lead_time_days': [0, 3, 7, 14], 'safety_stock': [0, 50, 100, 500], 'current_stock': [0, 100, 300, 1000]}

inputs = {'daily_demand': 50, 'lead_time_days': 7, 'safety_stock': 100, 'current_stock': 300}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

