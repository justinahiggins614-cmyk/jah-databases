"""Demo program for the Content Delivery Network Calculator Database (content-delivery-network-calculator-signature).
Run: python3 demo-content-delivery-network-calculator-signature.py
The calculator computes from the numbers given.
"""
# content-delivery-network-calculator-signature record 1: What A Content Delivery Network Calculator Is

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
    edge_servers = inp.get("edge_servers")
    if not _is_whole(edge_servers) or edge_servers < 1 or edge_servers > 10000:
        return {"error": "The edge servers must be a whole number from one to ten thousand."}
    edge_servers = int(edge_servers)
    requests_per_server = inp.get("requests_per_server")
    if not _is_num(requests_per_server) or requests_per_server < 1 or requests_per_server > 100000:
        return {"error": "The requests per server must be a number from one to one hundred thousand."}
    cache_hit_pct = inp.get("cache_hit_pct")
    if not _is_num(cache_hit_pct) or cache_hit_pct < 0 or cache_hit_pct > 100:
        return {"error": "The cache hit share must be a number from zero to one hundred."}
    total_requests = _r5(edge_servers * requests_per_server)
    cache_hits = _r5(total_requests * cache_hit_pct / 100)
    origin_requests = _r5(total_requests - cache_hits)
    hits_per_server = _r5(cache_hits / edge_servers)
    return {"edge_servers": edge_servers, "requests_per_server": requests_per_server, "cache_hit_pct": cache_hit_pct, "total_requests": total_requests, "cache_hits": cache_hits, "origin_requests": origin_requests, "hits_per_server": hits_per_server}
def _inputs_phrase(inp):
    return f"a content delivery network calculator of {_fmt(inp.get('edge_servers'))} servers, {_fmt(inp.get('requests_per_server'))} requests, and {_fmt(inp.get('cache_hit_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total requests are {_fmt(inp.get('edge_servers'))} times {_fmt(inp.get('requests_per_server'))}, which is {_fmt(res['total_requests'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total requests are {_fmt(inp.get('edge_servers'))} times {_fmt(inp.get('requests_per_server'))}, which is {_fmt(res['total_requests'])}." , f"The cache hits are {_fmt(res['total_requests'])} times {_fmt(inp.get('cache_hit_pct'))} over one hundred, which is {_fmt(res['cache_hits'])}." , f"The origin requests are {_fmt(res['total_requests'])} minus {_fmt(res['cache_hits'])}, which is {_fmt(res['origin_requests'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the cache hits plus the origin requests is {_fmt(_r5(res['cache_hits'] + res['origin_requests']))}, which is the total requests." 
def alt_agrees(inp, res):
    return abs(res["cache_hits"] + res["origin_requests"] - res["total_requests"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total requests {_fmt(res['total_requests'])}", f"cache hits {_fmt(res['cache_hits'])}", f"origin requests {_fmt(res['origin_requests'])}", f"hits per server {_fmt(res['hits_per_server'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        edge_servers = rng.randrange(1, 10001)
        requests_per_server = rng.randrange(100, 10000001) / 100
        cache_hit_pct = rng.randrange(0, 10001) / 100
        res = calc_compute({"edge_servers": edge_servers, "requests_per_server": requests_per_server, "cache_hit_pct": cache_hit_pct})
        if "error" not in res and res["total_requests"] > 10000.0:
            over += 1
    return f'100 seeded content delivery network calculators: {over} with total requests over 10000 and {100 - over} at or under it.'

inputs = {'edge_servers': 10, 'requests_per_server': 1000, 'cache_hit_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

