"""Demo program for the Network Topology Calculator Database (network-topology-calculator-signature).
Run: python3 demo-network-topology-calculator-signature.py
The calculator computes from the numbers given.
"""
# network-topology-calculator-signature record 1: What A Network Topology Calculator Is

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
    edges = inp.get("edges")
    diameter = inp.get("diameter")
    clusters = inp.get("clusters")
    if not _is_whole(nodes) or nodes < 2 or nodes > 100000:
        return {"error": "The nodes must be a whole number from two to one hundred thousand."}
    if not _is_whole(edges) or edges < 1 or edges > 1000000000:
        return {"error": "The edges must be a whole number from one to one billion."}
    if not _is_whole(diameter) or diameter < 1 or diameter > 100000:
        return {"error": "The diameter must be a whole number from one to one hundred thousand."}
    if not _is_whole(clusters) or clusters < 1 or clusters > 100000:
        return {"error": "The clusters must be a whole number from one to one hundred thousand."}
    max_edges = _r5(nodes * (nodes - 1) / 2)
    density = _r5(edges / max_edges)
    degree = _r5(2 * edges / nodes)
    per_cluster = _r5(nodes / clusters)
    return {"nodes": int(nodes), "edges": int(edges),
            "diameter": int(diameter), "clusters": int(clusters),
            "max_edges": max_edges, "density": density,
            "avg_degree": degree, "nodes_per_cluster": per_cluster}
def _inputs_phrase(inp):
    return f"a topology of {_fmt(inp.get('nodes'))} nodes with {_fmt(inp.get('edges'))} edges, diameter {_fmt(inp.get('diameter'))}, and {_fmt(inp.get('clusters'))} clusters" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The maximum edges are {_fmt(inp.get('nodes'))} times {_fmt(inp.get('nodes'))} minus one over two, which is {_fmt(res['max_edges'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The maximum edges are {_fmt(inp.get('nodes'))} times {_fmt(inp.get('nodes'))} minus one over two, which is {_fmt(res['max_edges'])}." , f"The density is {_fmt(inp.get('edges'))} over {_fmt(res['max_edges'])}, which is {_fmt(res['density'])}." , f"The average degree is twice {_fmt(inp.get('edges'))} over {_fmt(inp.get('nodes'))}, which is {_fmt(res['avg_degree'])}." ]
def alt_line(inp, res):
    return f"Check the density the other way: the density times the maximum edges is {_fmt(_r5(res['density'] * res['max_edges']))}, near the edges." 
def alt_agrees(inp, res):
    return abs(res["density"] * res["max_edges"] - res["edges"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"maximum edges {_fmt(res['max_edges'])}", f"density {_fmt(res['density'])}", f"average degree {_fmt(res['avg_degree'])}", f"nodes per cluster {_fmt(res['nodes_per_cluster'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 100002)
        e = rng.randrange(1, 1000001)
        if e / (n * (n - 1) / 2) > 0.5:
            over += 1
    return f'100 seeded topologies: {over} with a density over one half and {100 - over} at or under it.'

inputs = {'nodes': 12, 'edges': 20, 'diameter': 4, 'clusters': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

