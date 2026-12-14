"""Demo program for the Supply and Demand Calculator Database (supply-and-demand-calculator-signature).
Run: python3 demo-supply-and-demand-calculator-signature.py
The calculator computes from the numbers given.
"""
# supply-and-demand-calculator-signature record 1: What A Supply and Demand Calculator Is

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
    a = inp.get("demand_intercept")
    b = inp.get("demand_slope")
    c = inp.get("supply_intercept")
    d = inp.get("supply_slope")
    if not _is_num(a) or a < 0 or a > 100000:
        return {"error": "The demand intercept must be a number from zero to one hundred thousand."}
    if not _is_num(b) or b < 0.01 or b > 1000:
        return {"error": "The demand slope must be a number from zero point zero one to one thousand."}
    if not _is_num(c) or c < -100000 or c > 100000:
        return {"error": "The supply intercept must be a number from minus one hundred thousand to one hundred thousand."}
    if not _is_num(d) or d < 0.01 or d > 1000:
        return {"error": "The supply slope must be a number from zero point zero one to one thousand."}
    a = float(a)
    b = float(b)
    c = float(c)
    d = float(d)
    price = _r5((a - c) / (b + d))
    quantity = _r5(a - b * price)
    return {"demand_intercept": a, "demand_slope": b, "supply_intercept": c,
            "supply_slope": d, "equilibrium_price": price,
            "equilibrium_quantity": quantity}

def _inputs_phrase(inp):
    return (f"demand {_fmt(inp.get('demand_intercept'))} minus {_fmt(inp.get('demand_slope'))} times price, "
            f"supply {_fmt(inp.get('supply_intercept'))} plus {_fmt(inp.get('supply_slope'))} times price")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The equilibrium price is the demand intercept minus the supply intercept over the "
            f"demand slope plus the supply slope, which is {_fmt(res['demand_intercept'])} minus "
            f"{_fmt(res['supply_intercept'])} over {_fmt(res['demand_slope'])} plus "
            f"{_fmt(res['supply_slope'])}, which is {_fmt(res['equilibrium_price'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The equilibrium price is {_fmt(inp.get('demand_intercept'))} minus {_fmt(inp.get('supply_intercept'))} over {_fmt(inp.get('demand_slope'))} plus {_fmt(inp.get('supply_slope'))}, which is {_fmt(res['equilibrium_price'])}.",
            f"The equilibrium quantity is {_fmt(inp.get('demand_intercept'))} minus {_fmt(inp.get('demand_slope'))} times {_fmt(res['equilibrium_price'])}, which is {_fmt(res['equilibrium_quantity'])}.",
            "The price and the quantity together clear the market."]

def alt_line(inp, res):
    return (f"Work it from the quantity: {_fmt(res['demand_intercept'])} minus "
            f"{_fmt(res['demand_slope'])} times {_fmt(res['equilibrium_price'])} is "
            f"{_fmt(res['equilibrium_quantity'])}, the equilibrium quantity.")

def alt_agrees(inp, res):
    return _r5(res["demand_intercept"] - res["demand_slope"] * res["equilibrium_price"]) == res["equilibrium_quantity"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"equilibrium price {_fmt(res['equilibrium_price'])}",
            f"equilibrium quantity {_fmt(res['equilibrium_quantity'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(50, 201)
        b = rng.randrange(1, 6)
        c = rng.randrange(0, 51)
        d = rng.randrange(1, 6)
        if _r5((a - c) / (b + d)) > 50:
            over += 1
    return f"100 seeded markets: {over} with an equilibrium price over fifty and {100 - over} at or under it."

inputs = {'demand_intercept': 100, 'demand_slope': 2, 'supply_intercept': 10, 'supply_slope': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

