"""Demo program for the Boundless Computational Expansion Engine Database (boundless-computational-expansion-engine-signature).
Run: python3 demo-boundless-computational-expansion-engine-signature.py
The calculator computes from the numbers given.
"""
# boundless-computational-expansion-engine-signature record 1: What A Boundless Computational Expansion Engine Is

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
    nod = inp.get("nodes")
    job = inp.get("jobs")
    cor = inp.get("cores")
    if not _is_whole(nod) or nod < 2 or nod > 100:
        return {"error": "The nodes must be a whole number from two to one hundred."}
    if not _is_whole(job) or job < 10 or job > 1000:
        return {"error": "The jobs must be a whole number from ten to one thousand."}
    if not _is_whole(cor) or cor < 1 or cor > 64:
        return {"error": "The cores must be a whole number from one to sixty-four."}
    per_node = _r5(job / nod)
    total_cores = nod * cor
    per_core = _r5(job / total_cores)
    util = _r5(job / nod * 100)
    return {"nodes": nod, "jobs": job, "cores": cor,
            "jobs_per_node": per_node, "total_cores": total_cores,
            "jobs_per_core": per_core, "utilization_pct": util}
def _inputs_phrase(inp):
    return f"a cluster of {_fmt(inp.get('nodes'))} nodes with {_fmt(inp.get('jobs'))} jobs and {_fmt(inp.get('cores'))} cores per node" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The jobs per node are {_fmt(inp.get('jobs'))} over {_fmt(inp.get('nodes'))}, which is {_fmt(res['jobs_per_node'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The jobs per node are {_fmt(inp.get('jobs'))} over {_fmt(inp.get('nodes'))}, which is {_fmt(res['jobs_per_node'])}." , f"The total cores are {_fmt(inp.get('nodes'))} times {_fmt(inp.get('cores'))}, which is {_fmt(res['total_cores'])}." , f"The jobs per core are {_fmt(inp.get('jobs'))} over {_fmt(res['total_cores'])}, which is {_fmt(res['jobs_per_core'])}." ]
def alt_line(inp, res):
    return f"Check the jobs the other way: the jobs per node times the nodes are {_fmt(_r5(res['jobs_per_node'] * res['nodes']))}, which is the jobs." 
def alt_agrees(inp, res):
    return abs(res["jobs"] - res["jobs_per_node"] * res["nodes"]) <= 5
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"jobs per node {_fmt(res['jobs_per_node'])}", f"total cores {_fmt(res['total_cores'])}", f"jobs per core {_fmt(res['jobs_per_core'])}", f"utilization {_fmt(res['utilization_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"nodes": rng.randrange(2, 101), "jobs": rng.randrange(10, 1001), "cores": rng.randrange(1, 65)}
        res = calc_compute(inp)
        if res["total_cores"] > 100:
            over += 1
    return f'100 seeded boundless computational expansion engines: {over} over one hundred cores in total and {100 - over} at or under one hundred cores in total.'

inputs = {'nodes': 10, 'jobs': 100, 'cores': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

