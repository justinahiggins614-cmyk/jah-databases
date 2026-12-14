"""Demo program for the Dynamic Programming Calculator Database (dynamic-programming-calculator-signature).
Run: python3 demo-dynamic-programming-calculator-signature.py
The calculator computes from the numbers given.
"""
# dynamic-programming-calculator-signature record 1: What A Dynamic Programming Calculator Is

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
    items = inp.get('items')
    if not _is_whole(items) or items < 1 or items > 1000:
        return {"error": 'The items must be a whole number from one to one thousand.'}
    capacity = inp.get('capacity')
    if not _is_whole(capacity) or capacity < 1 or capacity > 10000:
        return {"error": 'The capacity must be a whole number from one to ten thousand.'}
    value = inp.get('value')
    if not _is_num(value) or value < 0.1 or value > 1000:
        return {"error": 'The value must be a number from one tenth to one thousand.'}
    states = items * capacity
    vbound = _r5(items * value)
    per = capacity
    dens = _r5(value / capacity)
    return {"items": int(items), "capacity": int(capacity),
            "value": value, "states": states,
            "value_bound": vbound, "states_per_item": per,
            "avg_value_density": dens}
def _inputs_phrase(inp):
    return f"a dynamic programming of {_fmt(inp.get('items'))} items, capacity {_fmt(inp.get('capacity'))}, and value {_fmt(inp.get('value'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The states are {_fmt(inp.get('items'))} times {_fmt(inp.get('capacity'))}, which is {_fmt(res['states'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The states are {_fmt(inp.get('items'))} times {_fmt(inp.get('capacity'))}, which is {_fmt(res['states'])}." , f"The value bound is {_fmt(inp.get('items'))} times {_fmt(inp.get('value'))}, which is {_fmt(res['value_bound'])}." , f"The average value density is {_fmt(inp.get('value'))} over {_fmt(inp.get('capacity'))}, which is {_fmt(res['avg_value_density'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the states over the capacity is {_fmt(_r5(res['states'] / res['capacity']))}, which is the items." 
def alt_agrees(inp, res):
    return abs(res["states"] / res["capacity"] - res["items"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"states {_fmt(res['states'])}", f"value bound {_fmt(res['value_bound'])}", f"states per item {_fmt(res['states_per_item'])}", f"avg value density {_fmt(res['avg_value_density'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        items = rng.randrange(1, 1001)
        capacity = rng.randrange(1, 10001)
        value = rng.randrange(10, 100001) / 100
        r = calc_compute(dict(items=items, capacity=capacity, value=value))
        if r.get('states', 0) > 1000:
            over += 1
    return f'100 seeded dynamic Programming Calculators: {over} with a states over {_fmt(1000)} and {100 - over} at or under it.'

inputs = {'items': 10, 'capacity': 100, 'value': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

