"""Demo program for the Distributed Storage Calculator Database (distributed-storage-calculator-signature).
Run: python3 demo-distributed-storage-calculator-signature.py
The calculator computes from the numbers given.
"""
# distributed-storage-calculator-signature record 1: What A Distributed Storage Calculator Is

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
    if not _is_whole(nodes) or nodes < 1 or nodes > 1000:
        return {"error": "The nodes must be a whole number from one to one thousand."}
    nodes = int(nodes)
    storage_per_node_gb = inp.get("storage_per_node_gb")
    if not _is_num(storage_per_node_gb) or storage_per_node_gb < 1 or storage_per_node_gb > 100000:
        return {"error": "The storage per node must be a number from one to one hundred thousand."}
    replication = inp.get("replication")
    if not _is_whole(replication) or replication < 1 or replication > 10:
        return {"error": "The replication must be a whole number from one to ten."}
    replication = int(replication)
    raw_gb = _r5(nodes * storage_per_node_gb)
    usable_gb = _r5(raw_gb / replication)
    usable_tb = _r5(usable_gb / 1000)
    per_node_usable = _r5(storage_per_node_gb / replication)
    return {"nodes": nodes, "storage_per_node_gb": storage_per_node_gb, "replication": replication, "raw_gb": raw_gb, "usable_gb": usable_gb, "usable_tb": usable_tb, "per_node_usable": per_node_usable}
def _inputs_phrase(inp):
    return f"a distributed storage calculator of {_fmt(inp.get('nodes'))} nodes, {_fmt(inp.get('storage_per_node_gb'))} gigabytes, and {_fmt(inp.get('replication'))} copies"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The raw gigabytes are {_fmt(inp.get('nodes'))} times {_fmt(inp.get('storage_per_node_gb'))}, which is {_fmt(res['raw_gb'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The raw gigabytes are {_fmt(inp.get('nodes'))} times {_fmt(inp.get('storage_per_node_gb'))}, which is {_fmt(res['raw_gb'])}." , f"The usable gigabytes are {_fmt(res['raw_gb'])} over {_fmt(inp.get('replication'))}, which is {_fmt(res['usable_gb'])}." , f"The usable terabytes are {_fmt(res['usable_gb'])} over one thousand, which is {_fmt(res['usable_tb'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the usable gigabytes times the replication is {_fmt(_r5(res['usable_gb'] * res['replication']))}, which is the raw gigabytes." 
def alt_agrees(inp, res):
    return abs(res["usable_gb"] * res["replication"] - res["raw_gb"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"raw gigabytes {_fmt(res['raw_gb'])}", f"usable gigabytes {_fmt(res['usable_gb'])}", f"usable terabytes {_fmt(res['usable_tb'])}", f"usable gigabytes per node {_fmt(res['per_node_usable'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        nodes = rng.randrange(1, 1001)
        storage_per_node_gb = rng.randrange(100, 10000001) / 100
        replication = rng.randrange(1, 11)
        res = calc_compute({"nodes": nodes, "storage_per_node_gb": storage_per_node_gb, "replication": replication})
        if "error" not in res and res["raw_gb"] > 10000.0:
            over += 1
    return f'100 seeded distributed storage calculators: {over} with raw gigabytes over 10000 and {100 - over} at or under it.'

inputs = {'nodes': 10, 'storage_per_node_gb': 1000, 'replication': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

