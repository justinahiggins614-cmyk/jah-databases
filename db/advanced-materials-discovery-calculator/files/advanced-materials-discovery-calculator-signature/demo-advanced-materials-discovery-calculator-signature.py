"""Demo program for the Advanced Materials Discovery Calculator Database (advanced-materials-discovery-calculator-signature).
Run: python3 demo-advanced-materials-discovery-calculator-signature.py
The calculator computes from the numbers given.
"""
# advanced-materials-discovery-calculator-signature record 1: What An Advanced Materials Discovery Calculator Is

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
    candidates = inp.get("candidates")
    if not _is_whole(candidates) or candidates < 10 or candidates > 100000:
        return {"error": "The candidates must be a whole number from ten to one hundred thousand."}
    hit_rate = inp.get("hit_rate")
    if not _is_num(hit_rate) or hit_rate < 0.01 or hit_rate > 1:
        return {"error": "The hit rate must be a number from one hundredth to one."}
    cost = inp.get("cost")
    if not _is_whole(cost) or cost < 1 or cost > 10000:
        return {"error": "The cost per candidate must be a whole number from one to ten thousand."}
    days = inp.get("days")
    if not _is_whole(days) or days < 1 or days > 1000:
        return {"error": "The days must be a whole number from one to one thousand."}
    hits = _r5(candidates * hit_rate)
    total_cost = _r5(candidates * cost)
    cost_per_hit = _r5(total_cost / hits)
    throughput = _r5(candidates / days)
    return {"candidates": int(candidates), "hit_rate": hit_rate, "cost": int(cost), "days": int(days), "hits": hits, "total_cost": total_cost, "cost_per_hit": cost_per_hit, "throughput": throughput}
def _inputs_phrase(inp):
    return f"a advanced materials discovery calculator with candidates {_fmt(inp.get('candidates'))} candidates, hit rate {_fmt(inp.get('hit_rate'))} rate, cost per candidate {_fmt(inp.get('cost'))} currency and days {_fmt(inp.get('days'))} days"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The hits is the candidates times the hit rate, which is {_fmt(res['hits'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The hits is the candidates times the hit rate, which is {_fmt(res['hits'])}.", f"The total cost is the candidates times the cost per candidate, which is {_fmt(res['total_cost'])}.", f"The cost per hit is the total cost over the hits, which is {_fmt(res['cost_per_hit'])}."]
def alt_line(inp, res):
    return f"Check the cost per hit the other way: the total cost over the hits, which is {_fmt(_r5(res['total_cost'] / res['hits']))}."
def alt_agrees(inp, res):
    return abs(res['cost_per_hit'] - (_r5(res['total_cost'] / res['hits']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"hits {_fmt(res['hits'])}", f"total cost {_fmt(res['total_cost'])}", f"cost per hit {_fmt(res['cost_per_hit'])}", f"throughput {_fmt(res['throughput'])}"]
def seeded_hundred():
    rng = random.Random(1371)
    over = 0
    for _ in range(100):
        candidates = rng.randrange(10, 100001)
        hit_rate = rng.randrange(1, 101) / 100
        cost = rng.randrange(1, 10001)
        days = rng.randrange(1, 1001)
        s = calc_compute({'candidates': candidates, 'hit_rate': hit_rate, 'cost': cost, 'days': days})
        if s['hits'] > 25:
            over += 1
    return f'100 seeded advanced materials discovery calculators: {over} with hits over twenty-five and {100 - over} at or under it.'

inputs = {'candidates': 1000, 'hit_rate': 0.05, 'cost': 100, 'days': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

