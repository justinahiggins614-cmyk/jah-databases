"""Demo program for the Hypergraph Calculator Database (hypergraph-calculator-signature).
Run: python3 demo-hypergraph-calculator-signature.py
The calculator computes from the numbers given.
"""
# hypergraph-calculator-signature record 1: What A Hypergraph Calculator Is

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

def calc_compute(inp):
    n = inp.get("nodes")
    h = inp.get("hyperedges")
    s = inp.get("size")
    if not _is_whole(n) or n < 2:
        return {"error": "The node count must be a whole number of two or more."}
    if not _is_whole(h) or h < 0:
        return {"error": "The hyperedge count must be a whole number that is not negative."}
    if not _is_whole(s) or s < 1:
        return {"error": "The hyperedge size must be a whole number of one or more."}
    if int(s) > int(n):
        return {"error": "The hyperedge size cannot pass the node count."}
    possible = int(n) * (int(n) - 1) // 2
    memberships = int(h) * int(s)
    return {"nodes": int(n), "hyperedges": int(h), "size": int(s),
            "possible_pairs": possible, "memberships": memberships,
            "average_degree": _r5(memberships / int(n)),
            "coverage": _r5(memberships / possible)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('nodes'))} nodes, {_fmt(inp.get('hyperedges'))} hyperedges, "
            f"and a hyperedge size of {_fmt(inp.get('size'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('hyperedges'))} hyperedges of size {_fmt(inp.get('size'))} "
            f"give {_fmt(res['memberships'])} memberships.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = inp.get("nodes")
    return [f"The possible pairs from {_fmt(n)} nodes are {_fmt(n)} times {_fmt(n - 1)} over 2, which is {_fmt(res['possible_pairs'])}.",
            f"The memberships are {_fmt(inp.get('hyperedges'))} times {_fmt(inp.get('size'))}, which is {_fmt(res['memberships'])}.",
            f"The average degree is {_fmt(res['memberships'])} over {_fmt(n)}, which is {_fmt(res['average_degree'])}.",
            f"The coverage is {_fmt(res['memberships'])} over {_fmt(res['possible_pairs'])}, which is {_fmt(res['coverage'])}."]

def alt_line(inp, res):
    return (f"Work it from the average degree: {_fmt(res['average_degree'])} times "
            f"{_fmt(inp.get('nodes'))} is {_fmt(_r5(res['average_degree'] * inp.get('nodes')))} memberships, the same count.")

def alt_agrees(inp, res):
    return abs(res["average_degree"] * inp.get("nodes") - res["memberships"]) <= 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"possible pairs {_fmt(res['possible_pairs'])}",
            f"memberships {_fmt(res['memberships'])}",
            f"average degree {_fmt(res['average_degree'])}",
            f"coverage {_fmt(res['coverage'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = 2 + rng.randrange(0, 29)
        h = rng.randrange(0, 21)
        s = 1 + rng.randrange(0, n)
        if h * s / (n * (n - 1) // 2) > 1:
            over += 1
    return f"100 seeded hypergraphs: {over} with a coverage over 1 and {100 - over} at or under it."

inputs = {'nodes': 6, 'hyperedges': 4, 'size': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

