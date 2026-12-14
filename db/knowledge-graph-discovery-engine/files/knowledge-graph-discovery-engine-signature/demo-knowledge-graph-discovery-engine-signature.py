"""Demo program for the Knowledge Graph Discovery Engine Database (knowledge-graph-discovery-engine-signature).
Run: python3 demo-knowledge-graph-discovery-engine-signature.py
The calculator computes from the numbers given.
"""
# knowledge-graph-discovery-engine-signature record 1: What A Knowledge Graph Discovery Engine Is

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
    relations = inp.get("relations")
    discoveries = inp.get("discoveries")
    if not _is_whole(nodes) or nodes < 2 or nodes > 100000:
        return {"error": "The node count must be a whole number from two to one hundred thousand."}
    if not _is_whole(edges) or edges < 2 or edges > 1000000:
        return {"error": "The edge count must be a whole number from two to one million."}
    if not _is_whole(relations) or relations < 2 or relations > 10000:
        return {"error": "The relation count must be a whole number from two to ten thousand."}
    if not _is_whole(discoveries) or discoveries < 0 or discoveries > 10000:
        return {"error": "The discovery count must be a whole number from zero to ten thousand."}
    edges_per_node = _r5(inp.get("edges") / inp.get("nodes") if inp.get("nodes") > 0 else 0)
    relations_per_node = _r5(inp.get("relations") / inp.get("nodes") if inp.get("nodes") > 0 else 0)
    discovery_rate = _r5(inp.get("discoveries") / inp.get("relations") * 100 if inp.get("relations") > 0 else 0)
    total_links = _r5(inp.get("edges") + inp.get("relations"))
    return {"nodes": nodes, "edges": edges, "relations": relations, "discoveries": discoveries, "edges_per_node": edges_per_node, "relations_per_node": relations_per_node, "discovery_rate": discovery_rate, "total_links": total_links}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('nodes'))}, {_fmt(inp.get('edges'))}, {_fmt(inp.get('relations'))}, and {_fmt(inp.get('discoveries'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The edges per node is {_fmt(res['edges_per_node'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The edges per node are the edges over the nodes, which is {_fmt(res['edges_per_node'])}." , f"The relations per node are the relations over the nodes, which is {_fmt(res['relations_per_node'])}." , f"The discovery rate is the discoveries over the relations, times one hundred, which is {_fmt(res['discovery_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the edges per node times the nodes gives {_fmt(_r5(res['edges_per_node'] * (inp.get('nodes'))))} which is the edge count." 
def alt_agrees(inp, res):
    return abs(_r5(res['edges_per_node'] * (inp.get('nodes'))) - (inp.get('edges'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"edges per node {_fmt(res['edges_per_node'])}", f"relations per node {_fmt(res['relations_per_node'])}", f"discovery rate {_fmt(res['discovery_rate'])}", f"total links {_fmt(res['total_links'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'nodes': rng.randrange(2, 100001), 'edges': rng.randrange(2, 1000001), 'relations': rng.randrange(2, 10001), 'discoveries': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["edges_per_node"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a edges per node above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'nodes': 100, 'edges': 1000, 'relations': 50, 'discoveries': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

