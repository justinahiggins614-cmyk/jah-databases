"""Demo program for the Material Manufacturing Optimization Calculator Database (material-manufacturing-optimization-calculator-signature).
Run: python3 demo-material-manufacturing-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# material-manufacturing-optimization-calculator-signature record 1: What A Material Manufacturing Optimization Calculator Is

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
    units = inp.get("units")
    if not _is_whole(units) or units < 10 or units > 100000:
        return {"error": "The units must be a whole number from ten to one hundred thousand."}
    cost = inp.get("cost")
    if not _is_whole(cost) or cost < 1 or cost > 10000:
        return {"error": "The cost per unit must be a whole number from one to ten thousand."}
    defect_rate = inp.get("defect_rate")
    if not _is_num(defect_rate) or defect_rate < 0.01 or defect_rate > 0.5:
        return {"error": "The defect rate must be a number from one hundredth to one half."}
    hours = inp.get("hours")
    if not _is_whole(hours) or hours < 1 or hours > 10000:
        return {"error": "The hours must be a whole number from one to ten thousand."}
    good = _r5(units * (1 - defect_rate))
    total_cost = _r5(units * cost)
    cost_per_good = _r5(total_cost / good)
    throughput = _r5(units / hours)
    return {"units": int(units), "cost": int(cost), "defect_rate": defect_rate, "hours": int(hours), "good": good, "total_cost": total_cost, "cost_per_good": cost_per_good, "throughput": throughput}
def _inputs_phrase(inp):
    return f"a material manufacturing optimization calculator with units {_fmt(inp.get('units'))} units, cost per unit {_fmt(inp.get('cost'))} currency, defect rate {_fmt(inp.get('defect_rate'))} rate and hours {_fmt(inp.get('hours'))} hours"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The good units is the units times one minus the defect rate, which is {_fmt(res['good'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The good units is the units times one minus the defect rate, which is {_fmt(res['good'])}.", f"The total cost is the units times the cost per unit, which is {_fmt(res['total_cost'])}.", f"The cost per good unit is the total cost over the good units, which is {_fmt(res['cost_per_good'])}."]
def alt_line(inp, res):
    return f"Check the cost per good unit the other way: the total cost over the good units, which is {_fmt(_r5(res['total_cost'] / res['good']))}."
def alt_agrees(inp, res):
    return abs(res['cost_per_good'] - (_r5(res['total_cost'] / res['good']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"good units {_fmt(res['good'])}", f"total cost {_fmt(res['total_cost'])}", f"cost per good unit {_fmt(res['cost_per_good'])}", f"throughput {_fmt(res['throughput'])}"]
def seeded_hundred():
    rng = random.Random(1391)
    over = 0
    for _ in range(100):
        units = rng.randrange(10, 100001)
        cost = rng.randrange(1, 10001)
        defect_rate = rng.randrange(1, 51) / 100
        hours = rng.randrange(1, 10001)
        s = calc_compute({'units': units, 'cost': cost, 'defect_rate': defect_rate, 'hours': hours})
        if s['good'] > 500:
            over += 1
    return f'100 seeded material manufacturing optimization calculators: {over} with good units over five hundred and {100 - over} at or under it.'

inputs = {'units': 1000, 'cost': 50, 'defect_rate': 0.02, 'hours': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

