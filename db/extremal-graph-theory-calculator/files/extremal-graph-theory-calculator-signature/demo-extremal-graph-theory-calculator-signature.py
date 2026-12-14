"""Demo program for the Extremal Graph Theory Calculator Database (extremal-graph-theory-calculator-signature).
Run: python3 demo-extremal-graph-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# extremal-graph-theory-calculator-signature record 1: What An Extremal Graph Theory Calculator Is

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
    parts = inp.get('parts')
    if not _is_whole(parts) or parts < 2 or parts > 50:
        return {"error": 'The parts must be a whole number from two to fifty.'}
    edges = inp.get('edges')
    if not _is_whole(edges) or edges < 0 or edges > 5000:
        return {"error": 'The edges must be a whole number from zero to five thousand.'}
    turan = _r5((1 - 1 / parts) * nodes * nodes / 2)
    complete = nodes * (nodes - 1) // 2
    ratio = _r5(turan / complete)
    missing = _r5(complete - turan)
    return {"nodes": int(nodes), "parts": int(parts),
            "edges": int(edges), "turan_edges": turan,
            "complete_edges": complete, "turan_ratio": ratio,
            "missing_edges": missing}
def _inputs_phrase(inp):
    return f"an extremal graph theory of {_fmt(inp.get('nodes'))} nodes, {_fmt(inp.get('parts'))} parts, and {_fmt(inp.get('edges'))} edges" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The turan edges are one minus one over the parts times the nodes squared over two, which is {_fmt(res['turan_edges'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The turan edges are one minus one over {_fmt(inp.get('parts'))} times the nodes squared over two, which is {_fmt(res['turan_edges'])}." , f"The complete edges are {_fmt(inp.get('nodes'))} times {_fmt(inp.get('nodes') - 1)} over two, which is {_fmt(res['complete_edges'])}." , f"The missing edges are the complete edges minus the turan edges, which is {_fmt(res['missing_edges'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the turan edges plus the missing edges is {_fmt(_r5(res['turan_edges'] + res['missing_edges']))}, which is the complete edges." 
def alt_agrees(inp, res):
    return abs(res["turan_edges"] + res["missing_edges"] - res["complete_edges"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"turan edges {_fmt(res['turan_edges'])}", f"complete edges {_fmt(res['complete_edges'])}", f"turan ratio {_fmt(res['turan_ratio'])}", f"missing edges {_fmt(res['missing_edges'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        nodes = rng.randrange(2, 101)
        parts = rng.randrange(2, 51)
        edges = rng.randrange(0, 5001)
        r = calc_compute(dict(nodes=nodes, parts=parts, edges=edges))
        if r.get('turan_edges', 0) > 37.5:
            over += 1
    return f'100 seeded extremal Graph Theory Calculators: {over} with a turan edges over {_fmt(37.5)} and {100 - over} at or under it.'

inputs = {'nodes': 10, 'parts': 4, 'edges': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

