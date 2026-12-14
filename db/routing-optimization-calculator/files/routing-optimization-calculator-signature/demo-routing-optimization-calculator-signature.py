"""Demo program for the Routing Optimization Calculator Database (routing-optimization-calculator-signature).
Run: python3 demo-routing-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# routing-optimization-calculator-signature record 1: What A Routing Optimization Calculator Is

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
    nodes = inp.get("nodes")
    current = inp.get("current_cost")
    optimized = inp.get("optimized_cost")
    iters = inp.get("iterations")
    if not _is_whole(nodes) or nodes < 2 or nodes > 100000:
        return {"error": "The nodes must be a whole number from two to one hundred thousand."}
    if not _is_num(current) or current <= 0 or current > 1000000:
        return {"error": "The current cost must be a number greater than zero and no more than one million."}
    if not _is_num(optimized) or optimized < 0 or optimized > 1000000:
        return {"error": "The optimized cost must be a number from zero to one million."}
    if not _is_whole(iters) or iters < 1 or iters > 1000000:
        return {"error": "The iterations must be a whole number from one to one million."}
    if optimized > current:
        return {"error": "The optimized cost must not exceed the current cost."}
    improvement = _r5((current - optimized) / current * 100)
    ratio = _r5(optimized / current)
    savings = _r5(current - optimized)
    per = _r5(iters / savings) if savings > 0 else 0.0
    return {"nodes": int(nodes), "current_cost": current,
            "optimized_cost": optimized, "iterations": int(iters),
            "improvement_pct": improvement, "cost_ratio": ratio,
            "savings": savings, "iterations_per_saving": per}
def _inputs_phrase(inp):
    return f"an optimization of {_fmt(inp.get('nodes'))} nodes from cost {_fmt(inp.get('current_cost'))} to {_fmt(inp.get('optimized_cost'))} in {_fmt(inp.get('iterations'))} iterations" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The improvement is {_fmt(inp.get('current_cost'))} minus {_fmt(inp.get('optimized_cost'))} over {_fmt(inp.get('current_cost'))} times one hundred, which is {_fmt(res['improvement_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The improvement is {_fmt(inp.get('current_cost'))} minus {_fmt(inp.get('optimized_cost'))} over {_fmt(inp.get('current_cost'))} times one hundred, which is {_fmt(res['improvement_pct'])}." , f"The cost ratio is {_fmt(inp.get('optimized_cost'))} over {_fmt(inp.get('current_cost'))}, which is {_fmt(res['cost_ratio'])}." , f"The savings are {_fmt(inp.get('current_cost'))} minus {_fmt(inp.get('optimized_cost'))}, which is {_fmt(res['savings'])}." ]
def alt_line(inp, res):
    return f"Check the savings the other way: the savings over the current cost times one hundred is {_fmt(_r5(res['savings'] / res['current_cost'] * 100))}, which is the improvement." 
def alt_agrees(inp, res):
    return abs(res["savings"] / res["current_cost"] * 100 - res["improvement_pct"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"improvement {_fmt(res['improvement_pct'])}", f"cost ratio {_fmt(res['cost_ratio'])}", f"savings {_fmt(res['savings'])}", f"iterations per saving {_fmt(res['iterations_per_saving'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 1000001)
        o = rng.randrange(0, c + 1)
        if (c - o) / c * 100 > 25:
            over += 1
    return f'100 seeded optimizations: {over} with an improvement over twenty-five percent and {100 - over} at or under it.'

inputs = {'nodes': 50, 'current_cost': 1000, 'optimized_cost': 700, 'iterations': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

