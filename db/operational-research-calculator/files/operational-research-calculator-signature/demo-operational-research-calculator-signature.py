"""Demo program for the Operational Research Calculator Database (operational-research-calculator-signature).
Run: python3 demo-operational-research-calculator-signature.py
The calculator computes from the numbers given.
"""
# operational-research-calculator-signature record 1: What An Operational Research Calculator Is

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
    D = inp.get("demand")
    S = inp.get("order_cost")
    H = inp.get("holding_cost")
    if not _is_whole(D) or D < 1 or D > 100000:
        return {"error": "The demand must be a whole number from one to one hundred thousand."}
    if not _is_num(S) or S <= 0 or S > 1000:
        return {"error": "The order cost must be a number greater than zero and no more than one thousand."}
    if not _is_num(H) or H <= 0 or H > 100:
        return {"error": "The holding cost must be a number greater than zero and no more than one hundred."}
    eoq = _r5(math.sqrt(2 * D * S / H))
    orders = _r5(D / eoq)
    cost = _r5(math.sqrt(2 * D * S * H))
    cycle = _r5(365 / orders)
    return {"demand": int(D), "order_cost": S, "holding_cost": H,
            "eoq": eoq, "orders": orders,
            "total_cost": cost, "cycle_days": cycle}
def _inputs_phrase(inp):
    return f"a store with a demand of {_fmt(inp.get('demand'))}, an order cost of {_fmt(inp.get('order_cost'))}, and a holding cost of {_fmt(inp.get('holding_cost'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The order quantity is the root of two times {_fmt(inp.get('demand'))} times {_fmt(inp.get('order_cost'))} over {_fmt(inp.get('holding_cost'))}, which is {_fmt(res['eoq'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The order quantity is the root of two times {_fmt(inp.get('demand'))} times {_fmt(inp.get('order_cost'))} over {_fmt(inp.get('holding_cost'))}, which is {_fmt(res['eoq'])}." , f"The orders are {_fmt(inp.get('demand'))} over {_fmt(res['eoq'])}, which is {_fmt(res['orders'])}." , f"The cycle is three hundred sixty-five over {_fmt(res['orders'])}, which is {_fmt(res['cycle_days'])}." ]
def alt_line(inp, res):
    return f"Check the total cost the other way: the root of two times the demand times the order cost times the holding cost is {_fmt(_r5(math.sqrt(2 * res['demand'] * res['order_cost'] * res['holding_cost'])))}, which is the total cost." 
def alt_agrees(inp, res):
    return abs(res["total_cost"] - math.sqrt(2 * res["demand"] * res["order_cost"] * res["holding_cost"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"economic order quantity {_fmt(res['eoq'])}", f"orders per year {_fmt(res['orders'])}", f"total cost {_fmt(res['total_cost'])}", f"cycle days {_fmt(res['cycle_days'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        D = rng.randrange(1, 100001)
        S = rng.randrange(1, 1001)
        H = rng.randrange(1, 10001) / 100
        if math.sqrt(2 * D * S / H) > 500:
            over += 1
    return f'100 seeded stores: {over} with an order quantity over five hundred and {100 - over} at or under it.'

inputs = {'demand': 1000, 'order_cost': 50, 'holding_cost': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

