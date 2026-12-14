"""Demo program for the Unit Rate Calculator Database (unit-rate-calculator-signature).
Run: python3 demo-unit-rate-calculator-signature.py
The calculator computes from the numbers given.
"""
# unit-rate-calculator-signature record 1: What An Unit Rate Calculator Is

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
    cost = inp.get("cost")
    qty = inp.get("qty")
    if not _is_num(cost) or cost < 0 or cost > 100000:
        return {"error": "The total cost must be a number from 0 to 100000."}
    if not _is_num(qty) or qty < 0.1 or qty > 100000:
        return {"error": "The quantity must be a number from 0.1 to 100000."}
    unit_u = cost / qty
    unit_rate = _r5(unit_u)
    per_ten = _r5(unit_u * 10)
    per_hundred = _r5(unit_u * 100)
    inv = _r5(qty / cost) if cost != 0 else 0.0
    return {"cost": cost, "qty": qty, "unit_rate": unit_rate, "per_ten": per_ten, "per_hundred": per_hundred, "inv": inv}
def _inputs_phrase(inp):
    return f"a unit rate calculator with total cost {_fmt(inp.get('cost'))} and quantity {_fmt(inp.get('qty'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The unit rate is {_fmt(res['unit_rate'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The unit rate is {_fmt(res['unit_rate'])}.", f"The cost for ten is {_fmt(res['per_ten'])}.", f"The cost for one hundred is {_fmt(res['per_hundred'])}."]
def alt_line(inp, res):
    return f"Check the unit rate the other way: the unit rate times the quantity is {_fmt(_r5(res['unit_rate'] * res['qty']))}, which is the total cost."
def alt_agrees(inp, res):
    return abs(res["unit_rate"] * res["qty"] - res["cost"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"unit rate {_fmt(res['unit_rate'])}", f"cost for ten {_fmt(res['per_ten'])}", f"cost for one hundred {_fmt(res['per_hundred'])}", f"quantity per cost unit {_fmt(res['inv'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['cost'] = rng.randrange(0, 10000000 + 1) / 100
        inp['qty'] = rng.randrange(10, 10000000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['unit_rate'] > 3:
            over += 1
    return f'100 seeded unit rate calculators: {over} with unit rate over 3 and {100 - over} at or under it.'

inputs = {'cost': 12, 'qty': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

