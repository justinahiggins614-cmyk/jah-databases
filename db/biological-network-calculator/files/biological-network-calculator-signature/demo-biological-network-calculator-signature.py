"""Demo program for the Biological Network Calculator Database (biological-network-calculator-signature).
Run: python3 demo-biological-network-calculator-signature.py
The calculator computes from the numbers given.
"""
# biological-network-calculator-signature record 1: What A Biological Network Calculator Is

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
    n = inp.get("nodes")
    E = inp.get("edges")
    K = inp.get("clusters")
    if not _is_whole(n) or n < 2 or n > 1000:
        return {"error": "The nodes must be a whole number from two to one thousand."}
    if not _is_whole(E) or E < 1 or E > 10000:
        return {"error": "The edges must be a whole number from one to ten thousand."}
    if not _is_whole(K) or K < 1 or K > 100:
        return {"error": "The clusters must be a whole number from one to one hundred."}
    dens = _r5(2 * E / (n * (n - 1)))
    deg = _r5(2 * E / n)
    npc = _r5(n / K)
    epc = _r5(E / K)
    return {"nodes": int(n), "edges": int(E), "clusters": int(K),
            "density": dens, "avg_degree": deg,
            "nodes_per_cluster": npc, "edges_per_cluster": epc}
def _inputs_phrase(inp):
    return f"a network of {_fmt(inp.get('nodes'))} nodes with {_fmt(inp.get('edges'))} edges in {_fmt(inp.get('clusters'))} clusters" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The density is twice {_fmt(inp.get('edges'))} over {_fmt(inp.get('nodes'))} times {_fmt(inp.get('nodes'))} minus one, which is {_fmt(res['density'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The density is twice {_fmt(inp.get('edges'))} over {_fmt(inp.get('nodes'))} times {_fmt(inp.get('nodes'))} minus one, which is {_fmt(res['density'])}." , f"The average degree is twice {_fmt(inp.get('edges'))} over {_fmt(inp.get('nodes'))}, which is {_fmt(res['avg_degree'])}." , f"The nodes per cluster are {_fmt(inp.get('nodes'))} over {_fmt(inp.get('clusters'))}, which is {_fmt(res['nodes_per_cluster'])}." ]
def alt_line(inp, res):
    return f"Check the average degree the other way: twice the edges over the nodes is {_fmt(_r5(2 * res['edges'] / res['nodes']))}, which is the average degree." 
def alt_agrees(inp, res):
    return abs(res["avg_degree"] - 2 * res["edges"] / res["nodes"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"density {_fmt(res['density'])}", f"average degree {_fmt(res['avg_degree'])}", f"nodes per cluster {_fmt(res['nodes_per_cluster'])}", f"edges per cluster {_fmt(res['edges_per_cluster'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 1001)
        E = rng.randrange(1, 10001)
        if 2 * E / (n * (n - 1)) > 0.1:
            over += 1
    return f'100 seeded networks: {over} with a density over one tenth and {100 - over} at or under it.'

inputs = {'nodes': 20, 'edges': 40, 'clusters': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

