"""Demo program for the Self-Organizing Software Architecture Engine Database (self-organizing-software-architecture-engine-signature).
Run: python3 demo-self-organizing-software-architecture-engine-signature.py
The calculator computes from the numbers given.
"""
# self-organizing-software-architecture-engine-signature record 1: What A Self-Organizing Software Architecture Engine Is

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
    modules = inp.get("modules")
    services = inp.get("services")
    links = inp.get("links")
    clusters = inp.get("clusters")
    if not _is_whole(modules) or modules < 2 or modules > 10000:
        return {"error": "The module count must be a whole number from two to ten thousand."}
    if not _is_whole(services) or services < 2 or services > 1000:
        return {"error": "The service count must be a whole number from two to one thousand."}
    if not _is_whole(links) or links < 2 or links > 100000:
        return {"error": "The link count must be a whole number from two to one hundred thousand."}
    if not _is_whole(clusters) or clusters < 2 or clusters > 1000:
        return {"error": "The cluster count must be a whole number from two to one thousand."}
    links_per_module = _r5(inp.get("links") / inp.get("modules") if inp.get("modules") > 0 else 0)
    services_per_cluster = _r5(inp.get("services") / inp.get("clusters") if inp.get("clusters") > 0 else 0)
    modules_per_cluster = _r5(inp.get("modules") / inp.get("clusters") if inp.get("clusters") > 0 else 0)
    total_parts = _r5(inp.get("modules") + inp.get("services"))
    return {"modules": modules, "services": services, "links": links, "clusters": clusters, "links_per_module": links_per_module, "services_per_cluster": services_per_cluster, "modules_per_cluster": modules_per_cluster, "total_parts": total_parts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('modules'))}, {_fmt(inp.get('services'))}, {_fmt(inp.get('links'))}, and {_fmt(inp.get('clusters'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The links per module is {_fmt(res['links_per_module'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The links per module are the links over the modules, which is {_fmt(res['links_per_module'])}." , f"The services per cluster are the services over the clusters, which is {_fmt(res['services_per_cluster'])}." , f"The modules per cluster are the modules over the clusters, which is {_fmt(res['modules_per_cluster'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the links per module times the modules gives {_fmt(_r5(res['links_per_module'] * (inp.get('modules'))))} which is the link count." 
def alt_agrees(inp, res):
    return abs(_r5(res['links_per_module'] * (inp.get('modules'))) - (inp.get('links'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"links per module {_fmt(res['links_per_module'])}", f"services per cluster {_fmt(res['services_per_cluster'])}", f"modules per cluster {_fmt(res['modules_per_cluster'])}", f"total parts {_fmt(res['total_parts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'modules': rng.randrange(2, 10001), 'services': rng.randrange(2, 1001), 'links': rng.randrange(2, 100001), 'clusters': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["links_per_module"] > 5.0:
            over += 1
    return f'100 seeded sets: {over} have a links per module above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'modules': 40, 'services': 20, 'links': 200, 'clusters': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

