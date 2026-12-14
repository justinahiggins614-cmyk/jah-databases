"""Demo program for the Inventory Optimization Calculator Database (inventory-optimization-calculator-signature).
Run: python3 demo-inventory-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# inventory-optimization-calculator-signature record 1: What An Inventory Optimization Calculator Is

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
    demand = inp.get('demand')
    if not _is_whole(demand) or demand < 1 or demand > 100000:
        return {"error": 'The demand must be a whole number from one to one hundred thousand.'}
    ordering_cost = inp.get('ordering_cost')
    if not _is_num(ordering_cost) or ordering_cost < 0.1 or ordering_cost > 10000:
        return {"error": 'The ordering cost must be a number from one tenth to ten thousand.'}
    holding_cost = inp.get('holding_cost')
    if not _is_num(holding_cost) or holding_cost < 0.1 or holding_cost > 1000:
        return {"error": 'The holding cost must be a number from one tenth to one thousand.'}
    eoq = _r5(math.sqrt(2 * demand * ordering_cost / holding_cost))
    orders = _r5(demand / eoq)
    total = _r5(math.sqrt(2 * demand * ordering_cost * holding_cost))
    cycle = _r5(eoq / demand)
    return {"demand": int(demand), "ordering_cost": ordering_cost,
            "holding_cost": holding_cost, "eoq": eoq,
            "orders_per_year": orders, "total_cost": total,
            "cycle_time": cycle}
def _inputs_phrase(inp):
    return f"an inventory optimization of demand {_fmt(inp.get('demand'))}, ordering cost {_fmt(inp.get('ordering_cost'))}, and holding cost {_fmt(inp.get('holding_cost'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The eoq is the square root of twice {_fmt(inp.get('demand'))} times {_fmt(inp.get('ordering_cost'))} over {_fmt(inp.get('holding_cost'))}, which is {_fmt(res['eoq'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The eoq is the square root of twice {_fmt(inp.get('demand'))} times {_fmt(inp.get('ordering_cost'))} over {_fmt(inp.get('holding_cost'))}, which is {_fmt(res['eoq'])}." , f"The orders per year are {_fmt(inp.get('demand'))} over the eoq, which is {_fmt(res['orders_per_year'])}." , f"The cycle time is the eoq over {_fmt(inp.get('demand'))}, which is {_fmt(res['cycle_time'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the orders per year times the eoq is {_fmt(_r5(res['orders_per_year'] * res['eoq']))}, which is the demand." 
def alt_agrees(inp, res):
    return abs(res["orders_per_year"] * res["eoq"] - res["demand"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"eoq {_fmt(res['eoq'])}", f"orders per year {_fmt(res['orders_per_year'])}", f"total cost {_fmt(res['total_cost'])}", f"cycle time {_fmt(res['cycle_time'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        demand = rng.randrange(1, 100001)
        ordering_cost = rng.randrange(10, 1000001) / 100
        holding_cost = rng.randrange(10, 100001) / 100
        r = calc_compute(dict(demand=demand, ordering_cost=ordering_cost, holding_cost=holding_cost))
        if r.get('eoq', 0) > 223.6068:
            over += 1
    return f'100 seeded inventory Optimization Calculators: {over} with a eoq over {_fmt(223.6068)} and {100 - over} at or under it.'

inputs = {'demand': 1000, 'ordering_cost': 50, 'holding_cost': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

