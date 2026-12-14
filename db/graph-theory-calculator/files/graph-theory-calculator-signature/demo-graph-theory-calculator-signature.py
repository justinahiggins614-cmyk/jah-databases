"""Demo program for the Graph Theory Calculator Database (graph-theory-calculator-signature).
Run: python3 demo-graph-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# graph-theory-calculator-signature record 1: What A Graph Theory Calculator Is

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
    m = inp.get("edges")
    if not _is_whole(n) or n < 2:
        return {"error": "The node count must be a whole number of two or more."}
    if not _is_whole(m) or m < 0:
        return {"error": "The edge count must be a whole number that is not negative."}
    possible = int(n) * (int(n) - 1) // 2
    if int(m) > possible:
        return {"error": "The edge count cannot pass the possible edges."}
    tree = int(n) - 1
    return {"nodes": int(n), "edges": int(m), "possible_edges": possible,
            "density": _r5(int(m) / possible),
            "average_degree": _r5(2 * int(m) / int(n)),
            "tree_edges": tree, "extra_edges": int(m) - tree}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('nodes'))} nodes and {_fmt(inp.get('edges'))} edges"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('edges'))} edges over {_fmt(res['possible_edges'])} "
            f"possible edges give a density of {_fmt(res['density'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = inp.get("nodes")
    return [f"The possible edges from {_fmt(n)} nodes are {_fmt(n)} times {_fmt(n - 1)} over 2, which is {_fmt(res['possible_edges'])}.",
            f"The density is {_fmt(inp.get('edges'))} over {_fmt(res['possible_edges'])}, which is {_fmt(res['density'])}.",
            f"The average degree is 2 times {_fmt(inp.get('edges'))} over {_fmt(n)}, which is {_fmt(res['average_degree'])}.",
            f"A tree on {_fmt(n)} nodes needs {_fmt(n)} minus 1, which is {_fmt(res['tree_edges'])} edges, so the edges beyond a tree are {_fmt(inp.get('edges'))} minus {_fmt(res['tree_edges'])}, which is {_fmt(res['extra_edges'])}."]

def alt_line(inp, res):
    return (f"Work it from the average degree: {_fmt(res['average_degree'])} over "
            f"{_fmt(inp.get('nodes') - 1)} is {_fmt(_r5(res['average_degree'] / (inp.get('nodes') - 1)))}, the same density.")

def alt_agrees(inp, res):
    return abs(res["average_degree"] / (inp.get("nodes") - 1) - res["density"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"possible edges {_fmt(res['possible_edges'])}",
            f"density {_fmt(res['density'])}",
            f"average degree {_fmt(res['average_degree'])}",
            f"tree edges {_fmt(res['tree_edges'])}",
            f"extra edges {_fmt(res['extra_edges'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = 2 + rng.randrange(0, 29)
        possible = n * (n - 1) // 2
        m = rng.randrange(0, possible + 1)
        if m > n - 1:
            over += 1
    return f"100 seeded graphs: {over} with more edges than a tree needs and {100 - over} at or under it."

inputs = {'nodes': 10, 'edges': 16}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

