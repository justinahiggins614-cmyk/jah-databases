"""Demo program for the Supply Chain Simulation Calculator Database (supply-chain-simulation-calculator-signature).
Run: python3 demo-supply-chain-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# supply-chain-simulation-calculator-signature record 1: What A Supply Chain Simulation Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    annual_demand = inp.get("annual_demand")
    order_cost = inp.get("order_cost")
    holding_cost = inp.get("holding_cost")
    lead_time_days = inp.get("lead_time_days")
    if not _is_whole(annual_demand) or annual_demand < 100 or annual_demand > 1000000:
        return {"error": "The annual demand must be a whole number from one hundred to one million."}
    if not _is_num(order_cost) or order_cost < 1 or order_cost > 10000:
        return {"error": "The order cost must be a number from one to ten thousand."}
    if not _is_num(holding_cost) or holding_cost < 0.1 or holding_cost > 100:
        return {"error": "The holding cost must be a number from one tenth to one hundred."}
    if not _is_whole(lead_time_days) or lead_time_days < 1 or lead_time_days > 365:
        return {"error": "The lead time must be a whole number from one to three hundred and sixty-five."}
    eoq = _r5(math.sqrt(2 * annual_demand * order_cost / holding_cost))
    orders_per_year = _r5(annual_demand / eoq)
    reorder_point = _r5((annual_demand / 365) * lead_time_days)
    total_cost = _r5((annual_demand / eoq) * order_cost + (eoq / 2) * holding_cost)
    return {"annual_demand": int(annual_demand), "order_cost": order_cost, "holding_cost": holding_cost, "lead_time_days": int(lead_time_days), "eoq": eoq, "orders_per_year": orders_per_year, "reorder_point": reorder_point, "total_cost": total_cost}
def _inputs_phrase(inp):
    return f"a supply chain simulation calculator with annual demand {_fmt(inp.get('annual_demand'))} units per year, order cost {_fmt(inp.get('order_cost'))} cost units, holding cost {_fmt(inp.get('holding_cost'))} cost units per unit per year and lead time {_fmt(inp.get('lead_time_days'))} days" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From annual demand {_fmt(inp.get('annual_demand'))} units per year, order cost {_fmt(inp.get('order_cost'))} cost units, holding cost {_fmt(inp.get('holding_cost'))} cost units per unit per year and lead time {_fmt(inp.get('lead_time_days'))} days, the economic order quantity is {_fmt(res['eoq'])} units." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Economic order quantity is the root of twice the annual demand times the order cost over the holding cost, which is {_fmt(res['eoq'])} units." , f"Orders per year is the annual demand over the economic order quantity, which is {_fmt(res['orders_per_year'])} orders." , f"Reorder point is the daily demand times the lead time, which is {_fmt(res['reorder_point'])} units." ]
def alt_line(inp, res):
    return f"Check the economic order quantity the other way: the root of twice the annual demand times the order cost over the holding cost, which is {_fmt(math.sqrt(2 * res['annual_demand'] * res['order_cost'] / res['holding_cost']))}." 
def alt_agrees(inp, res):
    return abs(res["eoq"] - (math.sqrt(2 * res['annual_demand'] * res['order_cost'] / res['holding_cost']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"economic order quantity {_fmt(res['eoq'])}", f"orders per year {_fmt(res['orders_per_year'])}", f"reorder point {_fmt(res['reorder_point'])}", f"total cost {_fmt(res['total_cost'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(100, 1000001)
        if s > 10000:
            over += 1
    return f'100 seeded supply chain simulation calculators: {over} above 10000 and {100 - over} at or under it.'

inputs = {'annual_demand': 10000, 'order_cost': 50, 'holding_cost': 2, 'lead_time_days': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

