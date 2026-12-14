"""Demo program for the Civilization Infrastructure Simulation Engine Database (civilization-infrastructure-simulation-engine-signature).
Run: python3 demo-civilization-infrastructure-simulation-engine-signature.py
The calculator computes from the numbers given.
"""
# civilization-infrastructure-simulation-engine-signature record 1: What A Civilization Infrastructure Simulation Engine Is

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
    cities = inp.get("cities")
    networks = inp.get("networks")
    citizens = inp.get("citizens")
    services = inp.get("services")
    if not _is_whole(cities) or cities < 2 or cities > 10000:
        return {"error": "The city count must be a whole number from two to ten thousand."}
    if not _is_whole(networks) or networks < 2 or networks > 1000:
        return {"error": "The network count must be a whole number from two to one thousand."}
    if not _is_whole(citizens) or citizens < 2 or citizens > 1000000:
        return {"error": "The citizen count must be a whole number from two to one million."}
    if not _is_whole(services) or services < 2 or services > 100000:
        return {"error": "The service count must be a whole number from two to one hundred thousand."}
    citizens_per_city = _r5(inp.get("citizens") / inp.get("cities") if inp.get("cities") > 0 else 0)
    networks_per_city = _r5(inp.get("networks") / inp.get("cities") if inp.get("cities") > 0 else 0)
    services_per_citizen = _r5(inp.get("services") / inp.get("citizens") if inp.get("citizens") > 0 else 0)
    total_system = _r5(inp.get("citizens") + inp.get("services"))
    return {"cities": cities, "networks": networks, "citizens": citizens, "services": services, "citizens_per_city": citizens_per_city, "networks_per_city": networks_per_city, "services_per_citizen": services_per_citizen, "total_system": total_system}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('cities'))}, {_fmt(inp.get('networks'))}, {_fmt(inp.get('citizens'))}, and {_fmt(inp.get('services'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The citizens per city is {_fmt(res['citizens_per_city'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The citizens per city are the citizens over the cities, which is {_fmt(res['citizens_per_city'])}." , f"The networks per city are the networks over the cities, which is {_fmt(res['networks_per_city'])}." , f"The services per citizen are the services over the citizens, which is {_fmt(res['services_per_citizen'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the citizens per city times the cities gives {_fmt(_r5(res['citizens_per_city'] * (inp.get('cities'))))} which is the citizen count." 
def alt_agrees(inp, res):
    return abs(_r5(res['citizens_per_city'] * (inp.get('cities'))) - (inp.get('citizens'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"citizens per city {_fmt(res['citizens_per_city'])}", f"networks per city {_fmt(res['networks_per_city'])}", f"services per citizen {_fmt(res['services_per_citizen'])}", f"total system {_fmt(res['total_system'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'cities': rng.randrange(2, 10001), 'networks': rng.randrange(2, 1001), 'citizens': rng.randrange(2, 1000001), 'services': rng.randrange(2, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["citizens_per_city"] > 500.0:
            over += 1
    return f'100 seeded sets: {over} have a citizens per city above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'cities': 20, 'networks': 40, 'citizens': 10000, 'services': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

