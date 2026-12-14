"""Demo program for the Data Lineage Calculator Database (data-lineage-calculator-signature).
Run: python3 demo-data-lineage-calculator-signature.py
The calculator computes from the numbers given.
"""
# data-lineage-calculator-signature record 1: What A Data Lineage Calculator Is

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
    sources = inp.get("sources")
    transforms = inp.get("transforms")
    downstream = inp.get("downstream")
    if not _is_whole(sources) or sources < 1 or sources > 10000:
        return {"error": "The sources must be a whole number from one to ten thousand."}
    if not _is_whole(transforms) or transforms < 1 or transforms > 100000:
        return {"error": "The transforms must be a whole number from one to one hundred thousand."}
    if not _is_whole(downstream) or downstream < 1 or downstream > 10000:
        return {"error": "The downstream systems must be a whole number from one to ten thousand."}
    total_nodes = sources + transforms + downstream
    lineage_paths = sources * downstream
    avg_depth = _r5(total_nodes / sources)
    transforms_per_source = _r5(transforms / sources)
    return {"sources": int(sources), "transforms": int(transforms), "downstream": int(downstream), "total_nodes": total_nodes, "lineage_paths": lineage_paths, "avg_depth": avg_depth, "transforms_per_source": transforms_per_source}
def _inputs_phrase(inp):
    return f"a lineage of {_fmt(inp.get('sources'))} sources, {_fmt(inp.get('transforms'))} transforms, and {_fmt(inp.get('downstream'))} downstream systems" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total nodes are {_fmt(inp.get('sources'))} plus {_fmt(inp.get('transforms'))} plus {_fmt(inp.get('downstream'))}, which is {_fmt(res['total_nodes'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total nodes is the sources plus the transforms plus the downstream systems, which is {_fmt(res['total_nodes'])}." , f"The lineage paths is the sources times the downstream systems, which is {_fmt(res['lineage_paths'])}." , f"The average depth is the total nodes over the sources, which is {_fmt(res['avg_depth'])}." ]
def alt_line(inp, res):
    return f"Check the nodes the other way: the sources plus the transforms plus the downstream systems is {_fmt(_r5(res['sources'] + res['transforms'] + res['downstream']))}, which is the total nodes." 
def alt_agrees(inp, res):
    return abs(_r5(res["sources"] + res["transforms"] + res["downstream"]) - res["total_nodes"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total nodes {_fmt(res['total_nodes'])}", f"lineage paths {_fmt(res['lineage_paths'])}", f"average depth {_fmt(res['avg_depth'])}", f"transforms per source {_fmt(res['transforms_per_source'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "sources": rng.randrange(1, 10001),
        "transforms": rng.randrange(1, 100001),
        "downstream": rng.randrange(1, 10001),
        }
        res = calc_compute(inp)
        if "error" not in res and res["total_nodes"] > 100:
            over += 1
    return f'100 seeded data lineage calculators: {over} with a total over one hundred nodes and {100 - over} at or under it.'

inputs = {'sources': 10, 'transforms': 50, 'downstream': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

