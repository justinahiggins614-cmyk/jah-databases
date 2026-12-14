"""Demo program for the Distributed Network Calculator Database (distributed-network-calculator-signature).
Run: python3 demo-distributed-network-calculator-signature.py
The calculator computes from the numbers given.
"""
# distributed-network-calculator-signature record 1: What A Distributed Network Calculator Is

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
    replicas = inp.get("replicas_per_node")
    data = inp.get("data_gb")
    down = inp.get("nodes_down")
    if not _is_whole(nodes) or nodes < 2 or nodes > 100000:
        return {"error": "The nodes must be a whole number from two to one hundred thousand."}
    if not _is_whole(replicas) or replicas < 1 or replicas > 1000:
        return {"error": "The replicas per node must be a whole number from one to one thousand."}
    if not _is_num(data) or data <= 0 or data > 1000000:
        return {"error": "The data must be a number greater than zero and no more than one million."}
    if not _is_whole(down) or down < 0 or down > nodes:
        return {"error": "The nodes down must be a whole number from zero to the nodes."}
    total_rep = _r5(nodes * replicas)
    total_storage = _r5(total_rep * data)
    avail = _r5((nodes - down) / nodes * 100)
    per_node = _r5(total_storage / nodes)
    return {"nodes": int(nodes), "replicas_per_node": int(replicas),
            "data_gb": data, "nodes_down": int(down),
            "total_replicas": total_rep, "total_storage_gb": total_storage,
            "availability_pct": avail, "storage_per_node_gb": per_node}
def _inputs_phrase(inp):
    return f"a distributed network of {_fmt(inp.get('nodes'))} nodes with {_fmt(inp.get('replicas_per_node'))} replicas each, {_fmt(inp.get('data_gb'))} gigabytes of data, and {_fmt(inp.get('nodes_down'))} nodes down" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total replicas are {_fmt(inp.get('nodes'))} times {_fmt(inp.get('replicas_per_node'))}, which is {_fmt(res['total_replicas'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total replicas are {_fmt(inp.get('nodes'))} times {_fmt(inp.get('replicas_per_node'))}, which is {_fmt(res['total_replicas'])}." , f"The total storage is {_fmt(res['total_replicas'])} times {_fmt(inp.get('data_gb'))}, which is {_fmt(res['total_storage_gb'])}." , f"The availability is {_fmt(inp.get('nodes'))} minus {_fmt(inp.get('nodes_down'))} over {_fmt(inp.get('nodes'))} times one hundred, which is {_fmt(res['availability_pct'])}." ]
def alt_line(inp, res):
    return f"Check the storage the other way: the storage per node times the nodes is {_fmt(_r5(res['storage_per_node_gb'] * res['nodes']))}, which is the total storage." 
def alt_agrees(inp, res):
    return abs(res["storage_per_node_gb"] * res["nodes"] - res["total_storage_gb"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total replicas {_fmt(res['total_replicas'])}", f"total storage {_fmt(res['total_storage_gb'])}", f"availability {_fmt(res['availability_pct'])}", f"storage per node {_fmt(res['storage_per_node_gb'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 100002)
        d = rng.randrange(0, n + 1)
        if (n - d) / n * 100 < 99:
            over += 1
    return f'100 seeded distributed networks: {over} with an availability under ninety-nine percent and {100 - over} at or over it.'

inputs = {'nodes': 10, 'replicas_per_node': 4, 'data_gb': 100, 'nodes_down': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

