"""Demo program for the Edge Network Optimization Calculator Database (edge-network-optimization-calculator-signature).
Run: python3 demo-edge-network-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# edge-network-optimization-calculator-signature record 1: What A Edge Network Optimization Calculator Is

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
    edge_nodes = inp.get("edge_nodes")
    latency_ms = inp.get("latency_ms")
    bandwidth_mbps = inp.get("bandwidth_mbps")
    cache_hit_pct = inp.get("cache_hit_pct")
    if not _is_whole(edge_nodes) or edge_nodes < 1 or edge_nodes > 100000:
        return {"error": "The edge nodes must be a whole number from one to one hundred thousand."}
    if not _is_num(latency_ms) or latency_ms < 0.01 or latency_ms > 10000:
        return {"error": "The latency must be a number greater than zero and no more than ten thousand."}
    if not _is_num(bandwidth_mbps) or bandwidth_mbps < 0.01 or bandwidth_mbps > 100000:
        return {"error": "The bandwidth per node must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(cache_hit_pct) or cache_hit_pct < 0 or cache_hit_pct > 100:
        return {"error": "The cache hit rate must be a number from zero to one hundred."}
    total_bandwidth = _r5(edge_nodes * bandwidth_mbps)
    effective_latency = _r5(latency_ms * (1 - cache_hit_pct / 100))
    latency_saved = _r5(latency_ms * cache_hit_pct / 100)
    bandwidth_saved = _r5(total_bandwidth * cache_hit_pct / 100)
    return {"edge_nodes": int(edge_nodes), "latency_ms": latency_ms, "bandwidth_mbps": bandwidth_mbps, "cache_hit_pct": cache_hit_pct, "total_bandwidth": total_bandwidth, "effective_latency": effective_latency, "latency_saved": latency_saved, "bandwidth_saved": bandwidth_saved}
def _inputs_phrase(inp):
    return f"an edge network of {_fmt(inp.get('edge_nodes'))} nodes at {_fmt(inp.get('latency_ms'))} milliseconds and {_fmt(inp.get('bandwidth_mbps'))} megabits per node with a cache hit rate of {_fmt(inp.get('cache_hit_pct'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total bandwidth is {_fmt(inp.get('edge_nodes'))} times {_fmt(inp.get('bandwidth_mbps'))}, which is {_fmt(res['total_bandwidth'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total bandwidth is the edge nodes times the bandwidth per node, which is {_fmt(res['total_bandwidth'])}." , f"The effective latency is the latency times one minus the cache hit rate over one hundred, which is {_fmt(res['effective_latency'])}." , f"The latency saved is the latency times the cache hit rate over one hundred, which is {_fmt(res['latency_saved'])}." ]
def alt_line(inp, res):
    return f"Check the latency the other way: the effective latency plus the latency saved is {_fmt(_r5(res['effective_latency'] + res['latency_saved']))}, which is the latency." 
def alt_agrees(inp, res):
    return abs(_r5(res["effective_latency"] + res["latency_saved"]) - res["latency_ms"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total bandwidth {_fmt(res['total_bandwidth'])}", f"effective latency {_fmt(res['effective_latency'])}", f"latency saved {_fmt(res['latency_saved'])}", f"bandwidth saved {_fmt(res['bandwidth_saved'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "edge_nodes": rng.randrange(1, 100001),
        "latency_ms": rng.randrange(1, 1000001) / 100.0,
        "bandwidth_mbps": rng.randrange(1, 10000001) / 100.0,
        "cache_hit_pct": rng.randrange(0, 10001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["total_bandwidth"] > 10000:
            over += 1
    return f'100 seeded edge network optimization calculators: {over} with a total bandwidth over ten thousand megabits per second and {100 - over} at or under it.'

inputs = {'edge_nodes': 100, 'latency_ms': 50, 'bandwidth_mbps': 100, 'cache_hit_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

