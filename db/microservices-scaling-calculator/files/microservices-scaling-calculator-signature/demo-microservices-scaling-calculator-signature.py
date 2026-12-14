"""Demo program for the Microservices Scaling Calculator Database (microservices-scaling-calculator-signature).
Run: python3 demo-microservices-scaling-calculator-signature.py
The calculator computes from the numbers given.
"""
# microservices-scaling-calculator-signature record 1: What A Microservices Scaling Calculator Is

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
    services = inp.get("services")
    instances_per_service = inp.get("instances_per_service")
    capacity_per_instance = inp.get("capacity_per_instance")
    requests_per_sec = inp.get("requests_per_sec")
    if not _is_whole(services) or services < 1 or services > 10000:
        return {"error": "The services must be a whole number from one to ten thousand."}
    if not _is_whole(instances_per_service) or instances_per_service < 1 or instances_per_service > 10000:
        return {"error": "The instances per service must be a whole number from one to ten thousand."}
    if not _is_whole(capacity_per_instance) or capacity_per_instance < 1 or capacity_per_instance > 1000000:
        return {"error": "The capacity per instance must be a whole number from one to one million."}
    if not _is_whole(requests_per_sec) or requests_per_sec < 1 or requests_per_sec > 1000000000:
        return {"error": "The requests per second must be a whole number from one to one billion."}
    total_instances = services * instances_per_service
    total_capacity = total_instances * capacity_per_instance
    utilization_pct = _r5(requests_per_sec / total_capacity * 100)
    requests_per_instance = _r5(requests_per_sec / total_instances)
    return {"services": int(services), "instances_per_service": int(instances_per_service), "capacity_per_instance": int(capacity_per_instance), "requests_per_sec": int(requests_per_sec), "total_instances": total_instances, "total_capacity": total_capacity, "utilization_pct": utilization_pct, "requests_per_instance": requests_per_instance}
def _inputs_phrase(inp):
    return f"a system of {_fmt(inp.get('services'))} services with {_fmt(inp.get('instances_per_service'))} instances each at {_fmt(inp.get('capacity_per_instance'))} requests each and {_fmt(inp.get('requests_per_sec'))} requests a second" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total instances are {_fmt(inp.get('services'))} times {_fmt(inp.get('instances_per_service'))}, which is {_fmt(res['total_instances'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total instances is the services times the instances per service, which is {_fmt(res['total_instances'])}." , f"The total capacity is the total instances times the capacity per instance, which is {_fmt(res['total_capacity'])}." , f"The utilization is the requests over the total capacity, times one hundred, which is {_fmt(res['utilization_pct'])}." ]
def alt_line(inp, res):
    return f"Check the capacity the other way: the total instances times the capacity per instance is {_fmt(_r5(res['total_instances'] * res['capacity_per_instance']))}, which is the total capacity." 
def alt_agrees(inp, res):
    return abs(_r5(res["total_instances"] * res["capacity_per_instance"]) - res["total_capacity"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total instances {_fmt(res['total_instances'])}", f"total capacity {_fmt(res['total_capacity'])}", f"utilization {_fmt(res['utilization_pct'])}", f"requests per instance {_fmt(res['requests_per_instance'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "services": rng.randrange(1, 10001),
        "instances_per_service": rng.randrange(1, 10001),
        "capacity_per_instance": rng.randrange(1, 1000001),
        "requests_per_sec": rng.randrange(1, 1000000001),
        }
        res = calc_compute(inp)
        if "error" not in res and res["total_instances"] > 100:
            over += 1
    return f'100 seeded microservices scaling calculators: {over} with a total over one hundred instances and {100 - over} at or under it.'

inputs = {'services': 20, 'instances_per_service': 6, 'capacity_per_instance': 1000, 'requests_per_sec': 80000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

