"""Demo program for the Mesh Network Calculator Database (mesh-network-calculator-signature).
Run: python3 demo-mesh-network-calculator-signature.py
The calculator computes from the numbers given.
"""
# mesh-network-calculator-signature record 1: What A Mesh Network Calculator Is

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
    nodes = inp.get("nodes")
    rng = inp.get("range_m")
    area = inp.get("area_km2")
    rate = inp.get("data_rate_mbps")
    if not _is_whole(nodes) or nodes < 2 or nodes > 100000:
        return {"error": "The nodes must be a whole number from two to one hundred thousand."}
    if not _is_num(rng) or rng <= 0 or rng > 100000:
        return {"error": "The range must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(area) or area <= 0 or area > 1000000:
        return {"error": "The area must be a number greater than zero and no more than one million."}
    if not _is_num(rate) or rate <= 0 or rate > 100000:
        return {"error": "The data rate must be a number greater than zero and no more than one hundred thousand."}
    max_links = _r5(nodes * (nodes - 1) / 2)
    coverage = _r5(nodes * math.pi * (rng / 1000) * (rng / 1000))
    density = _r5(nodes / area)
    aggregate = _r5(nodes * rate)
    return {"nodes": int(nodes), "range_m": rng, "area_km2": area,
            "data_rate_mbps": rate, "max_links": max_links,
            "coverage_km2": coverage, "density_per_km2": density,
            "aggregate_rate_mbps": aggregate}
def _inputs_phrase(inp):
    return f"a mesh of {_fmt(inp.get('nodes'))} nodes with range {_fmt(inp.get('range_m'))} metres over {_fmt(inp.get('area_km2'))} square kilometres at {_fmt(inp.get('data_rate_mbps'))} megabits per second" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The maximum links are {_fmt(inp.get('nodes'))} times {_fmt(inp.get('nodes'))} minus one over two, which is {_fmt(res['max_links'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The maximum links are {_fmt(inp.get('nodes'))} times {_fmt(inp.get('nodes'))} minus one over two, which is {_fmt(res['max_links'])}." , f"The coverage is {_fmt(inp.get('nodes'))} times pi times the range in kilometres squared, which is {_fmt(res['coverage_km2'])}." , f"The aggregate rate is {_fmt(inp.get('nodes'))} times {_fmt(inp.get('data_rate_mbps'))}, which is {_fmt(res['aggregate_rate_mbps'])}." ]
def alt_line(inp, res):
    return f"Check the rate the other way: the aggregate rate over the nodes is {_fmt(_r5(res['aggregate_rate_mbps'] / res['nodes']))}, which is the data rate." 
def alt_agrees(inp, res):
    return abs(res["aggregate_rate_mbps"] / res["nodes"] - res["data_rate_mbps"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"maximum links {_fmt(res['max_links'])}", f"coverage {_fmt(res['coverage_km2'])}", f"density {_fmt(res['density_per_km2'])}", f"aggregate rate {_fmt(res['aggregate_rate_mbps'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 100002)
        r = rng.randrange(1, 100001) / 10
        if n * math.pi * (r / 1000) * (r / 1000) > 10:
            over += 1
    return f'100 seeded meshes: {over} with a coverage over ten square kilometres and {100 - over} at or under it.'

inputs = {'nodes': 10, 'range_m': 100, 'area_km2': 2, 'data_rate_mbps': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

