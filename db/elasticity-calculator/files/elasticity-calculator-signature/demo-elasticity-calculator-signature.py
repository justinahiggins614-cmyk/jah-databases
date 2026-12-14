"""Demo program for the Elasticity Calculator Database (elasticity-calculator-signature).
Run: python3 demo-elasticity-calculator-signature.py
The calculator computes from the numbers given.
"""
# elasticity-calculator-signature record 1: What A Elasticity Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    p1 = inp.get("price1")
    p2 = inp.get("price2")
    q1 = inp.get("quantity1")
    q2 = inp.get("quantity2")
    if not _is_num(p1) or p1 < 0 or p1 > 100000:
        return {"error": "The first price must be a number from zero to one hundred thousand."}
    if not _is_num(p2) or p2 < 0 or p2 > 100000:
        return {"error": "The second price must be a number from zero to one hundred thousand."}
    if not _is_num(q1) or q1 < 0 or q1 > 1000000:
        return {"error": "The first quantity must be a number from zero to one million."}
    if not _is_num(q2) or q2 < 0 or q2 > 1000000:
        return {"error": "The second quantity must be a number from zero to one million."}
    p1 = float(p1)
    p2 = float(p2)
    q1 = float(q1)
    q2 = float(q2)
    avg_q = _r5((q1 + q2) / 2)
    avg_p = _r5((p1 + p2) / 2)
    pct_q = _r5((q2 - q1) / avg_q * 100) if avg_q > 0 else 0
    pct_p = _r5((p2 - p1) / avg_p * 100) if avg_p > 0 else 0
    elast = _r5(pct_q / pct_p) if pct_p != 0 else 0
    return {"price1": p1, "price2": p2, "quantity1": q1, "quantity2": q2,
            "percent_quantity": pct_q, "percent_price": pct_p,
            "elasticity": elast}

def _inputs_phrase(inp):
    return (f"price {_fmt(inp.get('price1'))} to {_fmt(inp.get('price2'))} and quantity "
            f"{_fmt(inp.get('quantity1'))} to {_fmt(inp.get('quantity2'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The percent change in quantity is the second quantity minus the first over the "
            f"average quantity times one hundred, which is {_fmt(res['quantity2'])} minus "
            f"{_fmt(res['quantity1'])} over the average, which is {_fmt(res['percent_quantity'])} percent.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    lines = []
    avg_q = _r5((inp.get("quantity1") + inp.get("quantity2")) / 2)
    avg_p = _r5((inp.get("price1") + inp.get("price2")) / 2)
    if avg_q > 0:
        lines.append(f"The percent change in quantity is {_fmt(inp.get('quantity2'))} minus {_fmt(inp.get('quantity1'))} over {_fmt(avg_q)} times one hundred, which is {_fmt(res['percent_quantity'])} percent.")
    else:
        lines.append("With no quantity there is no percent change in quantity to take.")
    if avg_p > 0:
        lines.append(f"The percent change in price is {_fmt(inp.get('price2'))} minus {_fmt(inp.get('price1'))} over {_fmt(avg_p)} times one hundred, which is {_fmt(res['percent_price'])} percent.")
    else:
        lines.append("With no price there is no percent change in price to take.")
    if res["percent_price"] != 0:
        lines.append(f"The elasticity is {_fmt(res['percent_quantity'])} over {_fmt(res['percent_price'])}, which is {_fmt(res['elasticity'])}.")
    else:
        lines.append("With no price change there is no elasticity to take.")
    return lines

def alt_line(inp, res):
    avg_q = _r5((res["quantity1"] + res["quantity2"]) / 2)
    if avg_q > 0:
        return (f"Work it from the quantity: {_fmt(res['quantity2'])} minus {_fmt(res['quantity1'])} "
                f"over {_fmt(avg_q)} times one hundred is {_fmt(res['percent_quantity'])}, the quantity percent.")
    return "With no quantity there is no percent change in quantity to take."

def alt_agrees(inp, res):
    avg_q = _r5((res["quantity1"] + res["quantity2"]) / 2)
    if avg_q == 0:
        return res["percent_quantity"] == 0
    return _r5((res["quantity2"] - res["quantity1"]) / avg_q * 100) == res["percent_quantity"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"percent change in quantity {_fmt(res['percent_quantity'])} percent",
            f"percent change in price {_fmt(res['percent_price'])} percent",
            f"elasticity {_fmt(res['elasticity'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p1 = rng.randrange(10, 21)
        p2 = rng.randrange(12, 25)
        q1 = rng.randrange(100, 201)
        q2 = rng.randrange(80, 161)
        avg_q = _r5((q1 + q2) / 2)
        avg_p = _r5((p1 + p2) / 2)
        pct_q = _r5((q2 - q1) / avg_q * 100)
        pct_p = _r5((p2 - p1) / avg_p * 100)
        if pct_p != 0 and _r5(pct_q / pct_p) < -1:
            over += 1
    return f"100 seeded changes: {over} are elastic and {100 - over} are not."

inputs = {'price1': 10, 'price2': 12, 'quantity1': 100, 'quantity2': 80}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

