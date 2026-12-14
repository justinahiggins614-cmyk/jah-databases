"""Demo program for the Graph Spectral Theory Calculator Database (graph-spectral-theory-calculator-signature).
Run: python3 demo-graph-spectral-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# graph-spectral-theory-calculator-signature record 1: What A Graph Spectral Theory Calculator Is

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
    nodes = inp.get('nodes')
    if not _is_whole(nodes) or nodes < 2 or nodes > 100:
        return {"error": 'The nodes must be a whole number from two to one hundred.'}
    edges = inp.get('edges')
    if not _is_whole(edges) or edges < 0 or edges > 4950:
        return {"error": 'The edges must be a whole number from zero to four thousand nine hundred fifty.'}
    degree = inp.get('degree')
    if not _is_whole(degree) or degree < 1 or degree > 100:
        return {"error": 'The degree must be a whole number from one to one hundred.'}
    mx = nodes * (nodes - 1) // 2
    dens = _r5(edges / mx)
    avg = _r5(2 * edges / nodes)
    bound = _r5(math.sqrt(2 * edges))
    return {"nodes": int(nodes), "edges": int(edges),
            "degree": int(degree), "density": dens,
            "max_edges": mx, "avg_degree": avg,
            "spectral_radius_bound": bound}
def _inputs_phrase(inp):
    return f"a graph spectral theory of {_fmt(inp.get('nodes'))} nodes, {_fmt(inp.get('edges'))} edges, and degree {_fmt(inp.get('degree'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The density is {_fmt(inp.get('edges'))} over the maximum edges, which is {_fmt(res['density'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The maximum edges are {_fmt(inp.get('nodes'))} times {_fmt(inp.get('nodes') - 1)} over two, which is {_fmt(res['max_edges'])}." , f"The density is {_fmt(inp.get('edges'))} over {_fmt(res['max_edges'])}, which is {_fmt(res['density'])}." , f"The spectral radius bound is the square root of twice the edges, which is {_fmt(res['spectral_radius_bound'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the density times the maximum edges is {_fmt(_r5(res['density'] * res['max_edges']))}, which is the edges." 
def alt_agrees(inp, res):
    return abs(res["density"] * res["max_edges"] - res["edges"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"density {_fmt(res['density'])}", f"max edges {_fmt(res['max_edges'])}", f"avg degree {_fmt(res['avg_degree'])}", f"spectral radius bound {_fmt(res['spectral_radius_bound'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        nodes = rng.randrange(2, 101)
        edges = rng.randrange(0, 4951)
        degree = rng.randrange(1, 101)
        r = calc_compute(dict(nodes=nodes, edges=edges, degree=degree))
        if r.get('density', 0) > 0.44444:
            over += 1
    return f'100 seeded graph Spectral Theory Calculators: {over} with a density over {_fmt(0.44444)} and {100 - over} at or under it.'

inputs = {'nodes': 10, 'edges': 20, 'degree': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

