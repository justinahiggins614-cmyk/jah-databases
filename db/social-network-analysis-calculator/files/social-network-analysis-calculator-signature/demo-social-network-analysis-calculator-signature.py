"""Demo program for the Social Network Analysis Calculator Database (social-network-analysis-calculator-signature).
Run: python3 demo-social-network-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# social-network-analysis-calculator-signature record 1: What A Social Network Analysis Calculator Is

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
    communities = inp.get("communities")
    if not _is_whole(nodes) or nodes < 1 or nodes > 1000000:
        return {"error": "The nodes must be a whole number from one to one million."}
    if not _is_whole(edges) or edges < 0 or edges > 100000000:
        return {"error": "The edges must be a whole number from zero to one hundred million."}
    if not _is_whole(communities) or communities < 1 or communities > 100000:
        return {"error": "The communities must be a whole number from one to one hundred thousand."}
    if nodes > 1 and edges > nodes * (nodes - 1) // 2:
        return {"error": "The edges must not exceed the most edges for the nodes."}
    if nodes == 1 and edges > 0:
        return {"error": "The edges must not exceed the most edges for the nodes."}
    density = _r5(2 * edges / (nodes * (nodes - 1))) if nodes > 1 else 0
    avg_degree = _r5(2 * edges / nodes)
    edges_per_community = _r5(edges / communities)
    nodes_per_community = _r5(nodes / communities)
    return {"nodes": int(nodes), "edges": int(edges), "communities": int(communities), "density": density, "avg_degree": avg_degree, "edges_per_community": edges_per_community, "nodes_per_community": nodes_per_community}
def _inputs_phrase(inp):
    return f"a network of {_fmt(inp.get('nodes'))} people and {_fmt(inp.get('edges'))} ties in {_fmt(inp.get('communities'))} communities" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The density is twice {_fmt(inp.get('edges'))} over {_fmt(inp.get('nodes'))} times {_fmt(inp.get('nodes'))} minus one, which is {_fmt(res['density'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The density is twice the edges over the nodes times the nodes minus one, which is {_fmt(res['density'])}." , f"The average degree is twice the edges over the nodes, which is {_fmt(res['avg_degree'])}." , f"The edges per community is the edges over the communities, which is {_fmt(res['edges_per_community'])}." ]
def alt_line(inp, res):
    return f"Check the degree the other way: twice the edges over the nodes is {_fmt(_r5(2 * res['edges'] / res['nodes']))}, which is the average degree." 
def alt_agrees(inp, res):
    return abs(_r5(2 * res["edges"] / res["nodes"]) - res["avg_degree"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"density {_fmt(res['density'])}", f"average degree {_fmt(res['avg_degree'])}", f"edges per community {_fmt(res['edges_per_community'])}", f"nodes per community {_fmt(res['nodes_per_community'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "nodes": rng.randrange(1, 1000001),
        "edges": rng.randrange(0, 100000001),
        "communities": rng.randrange(1, 100001),
        }
        res = calc_compute(inp)
        if "error" not in res and res["avg_degree"] > 4:
            over += 1
    return f'100 seeded social network analysis calculators: {over} with an average degree over four and {100 - over} at or under it.'

inputs = {'nodes': 200, 'edges': 1000, 'communities': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

