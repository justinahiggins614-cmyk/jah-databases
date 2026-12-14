"""Demo program for the High-Performance Computing Calculator Database (high-performance-computing-calculator-signature).
Run: python3 demo-high-performance-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# high-performance-computing-calculator-signature record 1: What A High-Performance Computing Calculator Is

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
    cores = inp.get("cores_per_node")
    mem = inp.get("memory_per_node_gb")
    bw = inp.get("interconnect_gbps")
    if not _is_whole(nodes) or nodes < 1 or nodes > 100000:
        return {"error": "The nodes must be a whole number from one to one hundred thousand."}
    if not _is_whole(cores) or cores < 1 or cores > 1000:
        return {"error": "The cores each must be a whole number from one to one thousand."}
    if not _is_num(mem) or mem <= 0 or mem > 100000:
        return {"error": "The gigabytes each must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(bw) or bw <= 0 or bw > 100000:
        return {"error": "The gigabits each must be a number greater than zero and no more than one hundred thousand."}
    total_cores = _r5(nodes * cores)
    total_mem = _r5(nodes * mem / 1000)
    agg_bw = _r5(nodes * bw / 1000)
    mem_core = _r5(mem / cores)
    return {"nodes": int(nodes), "cores_per_node": int(cores),
            "memory_per_node_gb": mem, "interconnect_gbps": bw,
            "total_cores": total_cores, "total_memory_tb": total_mem,
            "aggregate_bandwidth_tbps": agg_bw, "memory_per_core_gb": mem_core}
def _inputs_phrase(inp):
    return f"a high-performance computing calculator of {_fmt(inp.get('nodes'))} nodes, {_fmt(inp.get('cores_per_node'))} cores each, {_fmt(inp.get('memory_per_node_gb'))} gigabytes each, and {_fmt(inp.get('interconnect_gbps'))} gigabits each"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total cores is the nodes times the cores each, which is {_fmt(res['total_cores'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total cores is the nodes times the cores each, which is {_fmt(res['total_cores'])}.", f"The total memory is the nodes times the gigabytes each over one thousand, which is {_fmt(res['total_memory_tb'])}.", f"The aggregate bandwidth is the nodes times the gigabits each over one thousand, which is {_fmt(res['aggregate_bandwidth_tbps'])}."]
def alt_line(inp, res):
    return f"Check the total memory the other way: the memory each core times the total cores over one thousand is {_fmt(_r5(res['memory_per_core_gb'] * res['total_cores'] / 1000))}, which is the total memory in terabytes."
def alt_agrees(inp, res):
    return abs(res["total_memory_tb"] - res["memory_per_core_gb"] * res["total_cores"] / 1000) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total cores {_fmt(res['total_cores'])}", f"total memory in terabytes {_fmt(res['total_memory_tb'])}", f"aggregate bandwidth in terabits {_fmt(res['aggregate_bandwidth_tbps'])}", f"memory each core in gigabytes {_fmt(res['memory_per_core_gb'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 100001)
        c = rng.randrange(1, 1001)
        if n * c > 100000:
            over += 1
    return f'100 seeded supercomputers: {over} with more than one hundred thousand cores and {100 - over} at or under it.'

inputs = {'nodes': 100, 'cores_per_node': 32, 'memory_per_node_gb': 256, 'interconnect_gbps': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

