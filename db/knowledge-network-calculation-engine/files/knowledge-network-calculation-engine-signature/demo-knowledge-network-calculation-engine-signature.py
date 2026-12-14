"""Demo program for the Knowledge Network Calculation Engine Database (knowledge-network-calculation-engine-signature).
Run: python3 demo-knowledge-network-calculation-engine-signature.py
The calculator computes from the numbers given.
"""
# knowledge-network-calculation-engine-signature record 1: What A Knowledge Network Calculation Engine Is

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
    c = inp.get("concepts")
    l = inp.get("links")
    k = inp.get("clusters")
    if not _is_whole(c) or c < 1 or c > 100:
        return {"error": "The concepts must be a whole number from one to one hundred."}
    if not _is_whole(l) or l < 0 or l > 4950:
        return {"error": "The links must be a whole number from zero to four thousand nine hundred and fifty."}
    if not _is_whole(k) or k < 1 or k > 100:
        return {"error": "The clusters must be a whole number from one to one hundred."}
    c = int(c)
    l = int(l)
    k = int(k)
    pairs = c * (c - 1) // 2
    if l > pairs:
        return {"error": "The links cannot be more than the pairs of concepts."}
    return {"concepts": c, "links": l, "clusters": k,
            "density": _r5(l / pairs) if pairs > 0 else 0.0,
            "average_degree": _r5(2 * l / c),
            "links_per_cluster": _r5(l / k),
            "concepts_per_cluster": _r5(c / k)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('concepts'))} concepts with {_fmt(inp.get('links'))} links "
            f"in {_fmt(inp.get('clusters'))} clusters")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The density is {_fmt(inp.get('links'))} over the possible pairs, "
            f"which is {_fmt(res['density'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    c = int(inp.get("concepts"))
    pairs = c * (c - 1) // 2
    return [f"The possible pairs are {_fmt(c)} times {_fmt(c - 1)} over two, which is {_fmt(pairs)}.",
            f"The density is {_fmt(inp.get('links'))} over {_fmt(pairs)}, which is {_fmt(res['density'])}.",
            f"The links per cluster are {_fmt(inp.get('links'))} over {_fmt(inp.get('clusters'))}, which is {_fmt(res['links_per_cluster'])}."]

def alt_line(inp, res):
    return (f"Multiply back: the average degree times the concepts are "
            f"{_fmt(res['average_degree'])} times {_fmt(inp.get('concepts'))}, which is "
            f"{_fmt(_r5(res['average_degree'] * int(inp.get('concepts'))))}, twice the links.")

def alt_agrees(inp, res):
    return _r5(res["average_degree"] * int(inp.get("concepts"))) == _r5(2 * int(inp.get("links")))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"density {_fmt(res['density'])}",
            f"average degree {_fmt(res['average_degree'])}",
            f"links per cluster {_fmt(res['links_per_cluster'])}",
            f"concepts per cluster {_fmt(res['concepts_per_cluster'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 31)
        pairs = c * (c - 1) // 2
        l = rng.randrange(0, pairs + 1)
        if pairs > 0 and l / pairs > 0.5:
            over += 1
    return f"100 seeded knowledge networks: {over} with a density over one half and {100 - over} at or under it."

inputs = {'concepts': 10, 'links': 20, 'clusters': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

