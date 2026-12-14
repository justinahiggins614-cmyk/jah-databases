"""Demo program for the Transportation Optimization Calculator Database (transportation-optimization-calculator-signature).
Run: python3 demo-transportation-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# transportation-optimization-calculator-signature record 1: What A Transportation Optimization Calculator Is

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
    supply = inp.get('supply')
    if not _is_whole(supply) or supply < 1 or supply > 10000:
        return {"error": 'The supply must be a whole number from one to ten thousand.'}
    demand = inp.get('demand')
    if not _is_whole(demand) or demand < 1 or demand > 10000:
        return {"error": 'The demand must be a whole number from one to ten thousand.'}
    cost = inp.get('cost')
    if not _is_num(cost) or cost < 0.1 or cost > 1000:
        return {"error": 'The cost must be a number from one tenth to one thousand.'}
    shipped = min(supply, demand)
    total = _r5(shipped * cost)
    surplus = max(0, supply - demand)
    shortage = max(0, demand - supply)
    return {"supply": int(supply), "demand": int(demand),
            "cost": cost, "shipped": shipped,
            "total_cost": total, "surplus": surplus,
            "shortage": shortage}
def _inputs_phrase(inp):
    return f"a transportation optimization of supply {_fmt(inp.get('supply'))}, demand {_fmt(inp.get('demand'))}, and cost {_fmt(inp.get('cost'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The shipped is the smaller of {_fmt(inp.get('supply'))} and {_fmt(inp.get('demand'))}, which is {_fmt(res['shipped'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The shipped is the smaller of {_fmt(inp.get('supply'))} and {_fmt(inp.get('demand'))}, which is {_fmt(res['shipped'])}." , f"The total cost is {_fmt(inp.get('shipped'))} times {_fmt(inp.get('cost'))}, which is {_fmt(res['total_cost'])}." , f"The surplus is {_fmt(inp.get('supply'))} minus {_fmt(inp.get('demand'))}, floored at zero, which is {_fmt(res['surplus'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the shipped plus the surplus is {_fmt(_r5(res['shipped'] + res['surplus']))}, which is the supply." 
def alt_agrees(inp, res):
    return abs((res["shipped"] + res["surplus"]) - res["supply"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"shipped {_fmt(res['shipped'])}", f"total cost {_fmt(res['total_cost'])}", f"surplus {_fmt(res['surplus'])}", f"shortage {_fmt(res['shortage'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        supply = rng.randrange(1, 10001)
        demand = rng.randrange(1, 10001)
        cost = rng.randrange(10, 100001) / 100
        r = calc_compute(dict(supply=supply, demand=demand, cost=cost))
        if r.get('shipped', 0) > 80:
            over += 1
    return f'100 seeded transportation Optimization Calculators: {over} with a shipped over {_fmt(80)} and {100 - over} at or under it.'

inputs = {'supply': 100, 'demand': 80, 'cost': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

