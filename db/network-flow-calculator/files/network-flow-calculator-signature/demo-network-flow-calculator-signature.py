"""Demo program for the Network Flow Calculator Database (network-flow-calculator-signature).
Run: python3 demo-network-flow-calculator-signature.py
The calculator computes from the numbers given.
"""
# network-flow-calculator-signature record 1: What A Network Flow Calculator Is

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
    nodes = inp.get('nodes')
    if not _is_whole(nodes) or nodes < 2 or nodes > 100:
        return {"error": 'The nodes must be a whole number from two to one hundred.'}
    edges = inp.get('edges')
    if not _is_whole(edges) or edges < 1 or edges > 1000:
        return {"error": 'The edges must be a whole number from one to one thousand.'}
    capacity = inp.get('capacity')
    if not _is_whole(capacity) or capacity < 1 or capacity > 10000:
        return {"error": 'The capacity must be a whole number from one to ten thousand.'}
    cap_sum = edges * capacity
    flow = _r5(edges * capacity / nodes)
    paths = nodes * (nodes - 1) // 2
    mincut = capacity * (nodes - 1)
    return {"nodes": int(nodes), "edges": int(edges),
            "capacity": int(capacity), "capacity_sum": cap_sum,
            "flow_bound": flow, "possible_paths": paths,
            "min_cut_bound": mincut}
def _inputs_phrase(inp):
    return f"a network flow of {_fmt(inp.get('nodes'))} nodes, {_fmt(inp.get('edges'))} edges, and capacity {_fmt(inp.get('capacity'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The capacity sum is {_fmt(inp.get('edges'))} times {_fmt(inp.get('capacity'))}, which is {_fmt(res['capacity_sum'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The capacity sum is {_fmt(inp.get('edges'))} times {_fmt(inp.get('capacity'))}, which is {_fmt(res['capacity_sum'])}." , f"The flow bound is the capacity sum over {_fmt(inp.get('nodes'))}, which is {_fmt(res['flow_bound'])}." , f"The min cut bound is {_fmt(inp.get('capacity'))} times {_fmt(inp.get('nodes') - 1)}, which is {_fmt(res['min_cut_bound'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the flow bound times the nodes is {_fmt(_r5(res['flow_bound'] * res['nodes']))}, which is the capacity sum." 
def alt_agrees(inp, res):
    return abs(res["flow_bound"] * res["nodes"] - res["capacity_sum"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"capacity sum {_fmt(res['capacity_sum'])}", f"flow bound {_fmt(res['flow_bound'])}", f"possible paths {_fmt(res['possible_paths'])}", f"min cut bound {_fmt(res['min_cut_bound'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        nodes = rng.randrange(2, 101)
        edges = rng.randrange(1, 1001)
        capacity = rng.randrange(1, 10001)
        r = calc_compute(dict(nodes=nodes, edges=edges, capacity=capacity))
        if r.get('capacity_sum', 0) > 2000:
            over += 1
    return f'100 seeded network Flow Calculators: {over} with a capacity sum over {_fmt(2000)} and {100 - over} at or under it.'

inputs = {'nodes': 10, 'edges': 20, 'capacity': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

