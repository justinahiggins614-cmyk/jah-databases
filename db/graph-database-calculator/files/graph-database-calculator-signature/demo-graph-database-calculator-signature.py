"""Demo program for the Graph Database Calculator Database (graph-database-calculator-signature).
Run: python3 demo-graph-database-calculator-signature.py
The calculator computes from the numbers given.
"""
# graph-database-calculator-signature record 1: What A Graph Database Calculator Is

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
    nodes = inp.get("nodes")
    edges = inp.get("edges")
    traversals = inp.get("traversals")
    if not _is_whole(nodes) or nodes < 1 or nodes > 1000000:
        return {"error": "The nodes must be a whole number from one to one million."}
    if not _is_whole(edges) or edges < 0 or edges > 100000000:
        return {"error": "The edges must be a whole number from zero to one hundred million."}
    if not _is_whole(traversals) or traversals < 1 or traversals > 1000000:
        return {"error": "The traversals must be a whole number from one to one million."}
    if nodes > 1 and edges > nodes * (nodes - 1) // 2:
        return {"error": "The edges must not exceed the most edges for the nodes."}
    if nodes == 1 and edges > 0:
        return {"error": "The edges must not exceed the most edges for the nodes."}
    avg_degree = _r5(2 * edges / nodes)
    density = _r5(2 * edges / (nodes * (nodes - 1))) if nodes > 1 else 0
    traversal_cost = _r5(traversals * avg_degree)
    max_edges = nodes * (nodes - 1) // 2
    return {"nodes": int(nodes), "edges": int(edges), "traversals": int(traversals), "avg_degree": avg_degree, "density": density, "traversal_cost": traversal_cost, "max_edges": max_edges}
def _inputs_phrase(inp):
    return f"a graph of {_fmt(inp.get('nodes'))} nodes and {_fmt(inp.get('edges'))} edges with {_fmt(inp.get('traversals'))} traversals" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The average degree is twice {_fmt(inp.get('edges'))} over {_fmt(inp.get('nodes'))}, which is {_fmt(res['avg_degree'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The average degree is twice the edges over the nodes, which is {_fmt(res['avg_degree'])}." , f"The density is twice the edges over the nodes times the nodes minus one, which is {_fmt(res['density'])}." , f"The traversal cost is the traversals times the average degree, which is {_fmt(res['traversal_cost'])}." ]
def alt_line(inp, res):
    return f"Check the cost the other way: the traversals times the average degree is {_fmt(_r5(res['traversals'] * res['avg_degree']))}, which is the traversal cost." 
def alt_agrees(inp, res):
    return abs(_r5(res["traversals"] * res["avg_degree"]) - res["traversal_cost"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"average degree {_fmt(res['avg_degree'])}", f"density {_fmt(res['density'])}", f"traversal cost {_fmt(res['traversal_cost'])}", f"most edges {_fmt(res['max_edges'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "nodes": rng.randrange(1, 1000001),
        "edges": rng.randrange(0, 100000001),
        "traversals": rng.randrange(1, 1000001),
        }
        res = calc_compute(inp)
        if "error" not in res and res["avg_degree"] > 4:
            over += 1
    return f'100 seeded graph database calculators: {over} with an average degree over four and {100 - over} at or under it.'

inputs = {'nodes': 100, 'edges': 200, 'traversals': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

