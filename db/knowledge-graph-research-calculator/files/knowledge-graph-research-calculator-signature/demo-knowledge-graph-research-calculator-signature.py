"""Demo program for the Knowledge Graph Research Calculator Database (knowledge-graph-research-calculator-signature).
Run: python3 demo-knowledge-graph-research-calculator-signature.py
The calculator computes from the numbers given.
"""
# knowledge-graph-research-calculator-signature record 1: What A Knowledge Graph Research Calculator Is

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
    n = inp.get("entities")
    r = inp.get("relations")
    t = inp.get("triples")
    if not _is_whole(n) or n < 2 or n > 100000:
        return {"error": "The entities must be a whole number from two to one hundred thousand."}
    if not _is_whole(r) or r < 1 or r > 10000:
        return {"error": "The relations must be a whole number from one to ten thousand."}
    if not _is_whole(t) or t < 0 or t > 10000000:
        return {"error": "The triples must be a whole number from zero to ten million."}
    den = _r5(t / (n * (n - 1)))
    deg = _r5(t / n)
    return {"entities": int(n), "relations": int(r), "triples": int(t),
            "graph_density": den, "average_degree": deg, "triples_per_entity": deg}
def _inputs_phrase(inp):
    return f"a graph with {_fmt(inp.get('entities'))} entities, {_fmt(inp.get('relations'))} relations, and {_fmt(inp.get('triples'))} triples" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The graph density is the triples over the entities times one less than the entities, which is {_fmt(res['graph_density'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The graph density is the triples {_fmt(inp.get('triples'))} over the entities {_fmt(inp.get('entities'))} times one less than the entities, which is {_fmt(res['graph_density'])}." , f"The average degree is the triples {_fmt(inp.get('triples'))} over the entities {_fmt(inp.get('entities'))}, which is {_fmt(res['average_degree'])}." , f"The triples per entity are the triples {_fmt(inp.get('triples'))} over the entities {_fmt(inp.get('entities'))}, which is {_fmt(res['triples_per_entity'])}." ]
def alt_line(inp, res):
    return f"Check the average degree the other way: the average degree times the entities is {_fmt(_r5(res['average_degree'] * res['entities']))}, which is the triples." 
def alt_agrees(inp, res):
    return abs(res["triples"] - _r5(res["average_degree"] * res["entities"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"graph density {_fmt(res['graph_density'])}", f"average degree {_fmt(res['average_degree'])}", f"triples per entity {_fmt(res['triples_per_entity'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 100001)
        r = rng.randrange(1, 10001)
        t = rng.randrange(0, 10000001)
        den = _r5(t / (n * (n - 1)))
        if den > 0.01:
            over += 1
    return f'100 seeded samples: {over} over one hundredth density and {100 - over} at or under one hundredth.'

inputs = {'entities': 1000, 'relations': 50, 'triples': 5000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

