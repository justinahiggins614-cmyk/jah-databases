"""Demo program for the Inventory Valuation Calculator Database (inventory-valuation-calculator-signature).
Run: python3 demo-inventory-valuation-calculator-signature.py
The calculator computes from the numbers given.
"""
# inventory-valuation-calculator-signature record 1: What An Inventory Valuation Calculator Is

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
    beginning_inventory = inp.get("beginning_inventory")
    if not _is_num(beginning_inventory) or beginning_inventory < 0 or beginning_inventory > 100000000:
        return {"error": "The beginning inventory must be a number from zero to one hundred million."}
    purchases = inp.get("purchases")
    if not _is_num(purchases) or purchases < 0 or purchases > 100000000:
        return {"error": "The purchases must be a number from zero to one hundred million."}
    ending_inventory = inp.get("ending_inventory")
    if not _is_num(ending_inventory) or ending_inventory < 0 or ending_inventory > 100000000:
        return {"error": "The ending inventory must be a number from zero to one hundred million."}
    units_sold = inp.get("units_sold")
    if not _is_whole(units_sold) or units_sold < 1 or units_sold > 1000000:
        return {"error": "The units sold must be a whole number from one to one million."}
    goods_available = _r5(beginning_inventory + purchases)
    cogs = _r5(goods_available - ending_inventory)
    avg_unit_cost = _r5(cogs / units_sold)
    inventory_turnover = _r5(cogs / ((beginning_inventory + ending_inventory) / 2)) if (beginning_inventory + ending_inventory) != 0 else 0.0
    return {"beginning_inventory": beginning_inventory, "purchases": purchases, "ending_inventory": ending_inventory, "units_sold": int(units_sold), "goods_available": goods_available, "cogs": cogs, "avg_unit_cost": avg_unit_cost, "inventory_turnover": inventory_turnover}
def _inputs_phrase(inp):
    return f"an inventory with a beginning value of {_fmt(inp.get('beginning_inventory'))}, purchases of {_fmt(inp.get('purchases'))}, an ending value of {_fmt(inp.get('ending_inventory'))} and {_fmt(inp.get('units_sold'))} units sold" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cost of goods sold is {_fmt(res['goods_available'])} minus {_fmt(inp.get('ending_inventory'))}, which is {_fmt(res['cogs'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The goods available are {_fmt(inp.get('beginning_inventory'))} plus {_fmt(inp.get('purchases'))}, which is {_fmt(res['goods_available'])}." , f"The cost of goods sold is {_fmt(res['goods_available'])} minus {_fmt(inp.get('ending_inventory'))}, which is {_fmt(res['cogs'])}." , f"The average unit cost is {_fmt(res['cogs'])} over {_fmt(inp.get('units_sold'))}, which is {_fmt(res['avg_unit_cost'])}." ]
def alt_line(inp, res):
    return f"Check the goods available the other way: the cost of goods sold plus the ending inventory is {_fmt(_r5(res['cogs'] + res['ending_inventory']))}, which is the goods available." 
def alt_agrees(inp, res):
    return abs(res["goods_available"] - _r5(res["cogs"] + res["ending_inventory"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"goods available {_fmt(res['goods_available'])}", f"cost of goods sold {_fmt(res['cogs'])}", f"average unit cost {_fmt(res['avg_unit_cost'])}", f"inventory turnover {_fmt(res['inventory_turnover'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'beginning_inventory': 10000, 'purchases': 40000, 'ending_inventory': 15000, 'units_sold': 1000}
        inp2['beginning_inventory'] = rng.randrange(0, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['goods_available'] > 50000.0:
            over += 1
    return f'100 seeded inventory valuation calculators: {over} above the textbook goods available and {100 - over} at or under it.'

inputs = {'beginning_inventory': 10000, 'purchases': 40000, 'ending_inventory': 15000, 'units_sold': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

