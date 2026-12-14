"""Demo program for the Network Routing Calculator Database (network-routing-calculator-signature).
Run: python3 demo-network-routing-calculator-signature.py
The calculator computes from the numbers given.
"""
# network-routing-calculator-signature record 1: What A Network Routing Calculator Is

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
    links = inp.get("links")
    hops = inp.get("hops")
    delay = inp.get("delay_per_hop_ms")
    if not _is_whole(nodes) or nodes < 2 or nodes > 100000:
        return {"error": "The nodes must be a whole number from two to one hundred thousand."}
    if not _is_whole(links) or links < 1 or links > 1000000000:
        return {"error": "The links must be a whole number from one to one billion."}
    if not _is_whole(hops) or hops < 1 or hops > 100000:
        return {"error": "The hops must be a whole number from one to one hundred thousand."}
    if not _is_num(delay) or delay <= 0 or delay > 1000:
        return {"error": "The delay per hop must be a number greater than zero and no more than one thousand."}
    max_links = _r5(nodes * (nodes - 1) / 2)
    util = _r5(links / max_links * 100)
    total = _r5(hops * delay)
    routes = _r5(nodes * (nodes - 1))
    return {"nodes": int(nodes), "links": int(links), "hops": int(hops),
            "delay_per_hop_ms": delay, "max_links": max_links,
            "link_utilization_pct": util, "total_delay_ms": total,
            "possible_routes": routes}
def _inputs_phrase(inp):
    return f"a routing of {_fmt(inp.get('nodes'))} nodes with {_fmt(inp.get('links'))} links, {_fmt(inp.get('hops'))} hops, and {_fmt(inp.get('delay_per_hop_ms'))} milliseconds per hop" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The maximum links are {_fmt(inp.get('nodes'))} times {_fmt(inp.get('nodes'))} minus one over two, which is {_fmt(res['max_links'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The maximum links are {_fmt(inp.get('nodes'))} times {_fmt(inp.get('nodes'))} minus one over two, which is {_fmt(res['max_links'])}." , f"The utilization is {_fmt(inp.get('links'))} over {_fmt(res['max_links'])} times one hundred, which is {_fmt(res['link_utilization_pct'])}." , f"The total delay is {_fmt(inp.get('hops'))} times {_fmt(inp.get('delay_per_hop_ms'))}, which is {_fmt(res['total_delay_ms'])}." ]
def alt_line(inp, res):
    return f"Check the utilization the other way: the utilization over one hundred times the maximum links is {_fmt(_r5(res['link_utilization_pct'] / 100 * res['max_links']))}, near the links." 
def alt_agrees(inp, res):
    return abs(res["link_utilization_pct"] / 100 * res["max_links"] - res["links"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"maximum links {_fmt(res['max_links'])}", f"link utilization {_fmt(res['link_utilization_pct'])}", f"total delay {_fmt(res['total_delay_ms'])}", f"possible routes {_fmt(res['possible_routes'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 100002)
        l = rng.randrange(1, 1000001)
        if l / (n * (n - 1) / 2) * 100 > 50:
            over += 1
    return f'100 seeded routings: {over} with a link utilization over fifty percent and {100 - over} at or under it.'

inputs = {'nodes': 10, 'links': 20, 'hops': 4, 'delay_per_hop_ms': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

