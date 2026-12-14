"""Demo program for the Distributed Quantum Computing Calculator Database (distributed-quantum-computing-calculator-signature).
Run: python3 demo-distributed-quantum-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# distributed-quantum-computing-calculator-signature record 1: What A Distributed Quantum Computing Calculator Is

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
    qubits = inp.get("qubits")
    links = inp.get("links")
    jobs = inp.get("jobs")
    if not _is_whole(nodes) or nodes < 2 or nodes > 1000:
        return {"error": "The node count must be a whole number from two to one thousand."}
    if not _is_whole(qubits) or qubits < 2 or qubits > 100000:
        return {"error": "The qubit count must be a whole number from two to one hundred thousand."}
    if not _is_whole(links) or links < 2 or links > 10000:
        return {"error": "The link count must be a whole number from two to ten thousand."}
    if not _is_whole(jobs) or jobs < 2 or jobs > 10000:
        return {"error": "The job count must be a whole number from two to ten thousand."}
    qubits_per_node = _r5(inp.get("qubits") / inp.get("nodes") if inp.get("nodes") > 0 else 0)
    links_per_node = _r5(inp.get("links") / inp.get("nodes") if inp.get("nodes") > 0 else 0)
    jobs_per_node = _r5(inp.get("jobs") / inp.get("nodes") if inp.get("nodes") > 0 else 0)
    total_units = _r5(inp.get("qubits") + inp.get("links"))
    return {"nodes": nodes, "qubits": qubits, "links": links, "jobs": jobs, "qubits_per_node": qubits_per_node, "links_per_node": links_per_node, "jobs_per_node": jobs_per_node, "total_units": total_units}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('nodes'))}, {_fmt(inp.get('qubits'))}, {_fmt(inp.get('links'))}, and {_fmt(inp.get('jobs'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The qubits per node is {_fmt(res['qubits_per_node'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The qubits per node are the qubits over the nodes, which is {_fmt(res['qubits_per_node'])}." , f"The links per node are the links over the nodes, which is {_fmt(res['links_per_node'])}." , f"The jobs per node are the jobs over the nodes, which is {_fmt(res['jobs_per_node'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the qubits per node times the nodes gives {_fmt(_r5(res['qubits_per_node'] * (inp.get('nodes'))))} which is the qubit count." 
def alt_agrees(inp, res):
    return abs(_r5(res['qubits_per_node'] * (inp.get('nodes'))) - (inp.get('qubits'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"qubits per node {_fmt(res['qubits_per_node'])}", f"links per node {_fmt(res['links_per_node'])}", f"jobs per node {_fmt(res['jobs_per_node'])}", f"total units {_fmt(res['total_units'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'nodes': rng.randrange(2, 1001), 'qubits': rng.randrange(2, 100001), 'links': rng.randrange(2, 10001), 'jobs': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["qubits_per_node"] > 20.0:
            over += 1
    return f'100 seeded sets: {over} have a qubits per node above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'nodes': 8, 'qubits': 160, 'links': 56, 'jobs': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

