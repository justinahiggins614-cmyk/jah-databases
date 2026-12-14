"""Demo program for the Distributed Graph Processing Calculator Database (distributed-graph-processing-calculator-signature).
Run: python3 demo-distributed-graph-processing-calculator-signature.py
The calculator computes from the numbers given.
"""
# distributed-graph-processing-calculator-signature record 1: What A Distributed Graph Processing Calculator Is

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
    verts = inp.get("vertices")
    edges = inp.get("edges")
    parts = inp.get("partitions")
    if not _is_whole(verts) or verts < 100 or verts > 100000000:
        return {"error": "The vertices must be a whole number from one hundred to one hundred million."}
    if not _is_whole(edges) or edges < 100 or edges > 1000000000:
        return {"error": "The edges must be a whole number from one hundred to one billion."}
    if not _is_whole(parts) or parts < 1 or parts > 10000:
        return {"error": "The partitions must be a whole number from one to ten thousand."}
    degree = _r5(2 * edges / verts)
    epp = _r5(edges / parts)
    vpp = _r5(verts / parts)
    density = _r5(edges / (verts * (verts - 1) / 2) * 100)
    return {"vertices": verts, "edges": edges, "partitions": parts,
            "avg_degree": degree, "edges_per_partition": epp,
            "vertices_per_partition": vpp, "density": density}
def _inputs_phrase(inp):
    return f"a graph with {_fmt(inp.get('vertices'))} vertices and {_fmt(inp.get('edges'))} edges split over {_fmt(inp.get('partitions'))} partitions" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The average degree is twice {_fmt(inp.get('edges'))} over {_fmt(inp.get('vertices'))}, which is {_fmt(res['avg_degree'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The average degree is twice {_fmt(inp.get('edges'))} over {_fmt(inp.get('vertices'))}, which is {_fmt(res['avg_degree'])}." , f"The edges per partition are {_fmt(inp.get('edges'))} over {_fmt(inp.get('partitions'))}, which is {_fmt(res['edges_per_partition'])}." , f"The vertices per partition are {_fmt(inp.get('vertices'))} over {_fmt(inp.get('partitions'))}, which is {_fmt(res['vertices_per_partition'])}." ]
def alt_line(inp, res):
    return f"Check the edges the other way: the edges per partition times the partitions is {_fmt(_r5(res['edges_per_partition'] * res['partitions']))}, which is close to the edges." 
def alt_agrees(inp, res):
    return abs(res["edges"] - res["edges_per_partition"] * res["partitions"]) <= 0.1
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"average degree {_fmt(res['avg_degree'])}", f"edges per partition {_fmt(res['edges_per_partition'])}", f"vertices per partition {_fmt(res['vertices_per_partition'])}", f"density {_fmt(res['density'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"vertices": rng.randrange(100, 100000001), "edges": rng.randrange(100, 1000000001), "partitions": rng.randrange(1, 10001)}
        res = calc_compute(inp)
        if res["avg_degree"] > 50:
            over += 1
    return f'100 seeded distributed graph processing calculators: {over} over fifty edges per vertex and {100 - over} at or under fifty edges per vertex.'

inputs = {'vertices': 10000, 'edges': 50000, 'partitions': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

