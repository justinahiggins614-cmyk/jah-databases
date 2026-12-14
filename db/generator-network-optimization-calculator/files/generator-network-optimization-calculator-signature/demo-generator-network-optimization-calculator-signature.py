"""Demo program for the Generator Network Optimization Calculator Database (generator-network-optimization-calculator-signature).
Run: python3 demo-generator-network-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# generator-network-optimization-calculator-signature record 1: What A Generator Network Optimization Calculator Is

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
    n = inp.get("nodes")
    e = inp.get("edges")
    w = inp.get("weight")
    if not _is_whole(n) or n < 1 or n > 100:
        return {"error": "The nodes must be a whole number from one to one hundred."}
    if not _is_whole(e) or e < 0 or e > 4950:
        return {"error": "The edges must be a whole number from zero to four thousand nine hundred and fifty."}
    if not _is_num(w) or w <= 0 or w > 10:
        return {"error": "The weight must be a number more than zero and no more than ten."}
    n = int(n)
    e = int(e)
    w = float(w)
    pairs = n * (n - 1) // 2
    if e > pairs:
        return {"error": "The edges cannot be more than the pairs of nodes."}
    return {"nodes": n, "edges": e, "weight": w,
            "possible_pairs": pairs,
            "density": _r5(e / pairs) if pairs > 0 else 0.0,
            "average_degree": _r5(2 * e / n),
            "total_weight": _r5(e * w)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('nodes'))} nodes with {_fmt(inp.get('edges'))} edges "
            f"at weight {_fmt(inp.get('weight'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The possible pairs are {_fmt(inp.get('nodes'))} times "
            f"{_fmt(int(inp.get('nodes')) - 1)} over two, which is {_fmt(res['possible_pairs'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = int(inp.get("nodes"))
    return [f"The possible pairs are {_fmt(n)} times {_fmt(n - 1)} over two, which is {_fmt(res['possible_pairs'])}.",
            f"The density is {_fmt(inp.get('edges'))} over {_fmt(res['possible_pairs'])}, which is {_fmt(res['density'])}.",
            f"The total weight is {_fmt(inp.get('edges'))} times {_fmt(inp.get('weight'))}, which is {_fmt(res['total_weight'])}."]

def alt_line(inp, res):
    return (f"Multiply back: the average degree times the nodes are "
            f"{_fmt(res['average_degree'])} times {_fmt(inp.get('nodes'))}, which is "
            f"{_fmt(_r5(res['average_degree'] * int(inp.get('nodes'))))}, twice the edges.")

def alt_agrees(inp, res):
    return _r5(res["average_degree"] * int(inp.get("nodes"))) == _r5(2 * int(inp.get("edges")))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"possible pairs {_fmt(res['possible_pairs'])}",
            f"density {_fmt(res['density'])}",
            f"average degree {_fmt(res['average_degree'])}",
            f"total weight {_fmt(res['total_weight'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 31)
        pairs = n * (n - 1) // 2
        e = rng.randrange(0, pairs + 1)
        if pairs > 0 and e / pairs > 0.5:
            over += 1
    return f"100 seeded networks: {over} with a density over one half and {100 - over} at or under it."

inputs = {'nodes': 10, 'edges': 20, 'weight': 2.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

