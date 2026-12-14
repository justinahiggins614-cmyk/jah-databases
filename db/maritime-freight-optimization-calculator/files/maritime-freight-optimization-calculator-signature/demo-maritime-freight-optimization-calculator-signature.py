"""Demo program for the Maritime Freight Optimization Calculator Database (maritime-freight-optimization-calculator-signature).
Run: python3 demo-maritime-freight-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# maritime-freight-optimization-calculator-signature record 1: What A Maritime Freight Optimization Calculator Is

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
    ships = inp.get("ships")
    containers = inp.get("containers")
    tonnes = inp.get("tonnes")
    ports = inp.get("ports")
    if not _is_whole(ships) or ships < 1 or ships > 500:
        return {"error": "The ship count must be a whole number from one to five hundred."}
    if not _is_whole(containers) or containers < 1 or containers > 100000:
        return {"error": "The container count must be a whole number from one to one hundred thousand."}
    if not _is_num(tonnes) or tonnes < 0 or tonnes > 1000000:
        return {"error": "The tonnage must be a number from zero to one million."}
    if not _is_whole(ports) or ports < 1 or ports > 200:
        return {"error": "The port count must be a whole number from one to two hundred."}
    containers_per_ship = _r5(inp.get("containers") / inp.get("ships") if inp.get("ships") > 0 else 0)
    tonnes_per_container = _r5(inp.get("tonnes") / inp.get("containers") if inp.get("containers") > 0 else 0)
    containers_per_port = _r5(inp.get("containers") / inp.get("ports") if inp.get("ports") > 0 else 0)
    tonnes_per_ship = _r5(inp.get("tonnes") / inp.get("ships") if inp.get("ships") > 0 else 0)
    return {"ships": ships, "containers": containers, "tonnes": tonnes, "ports": ports, "containers_per_ship": containers_per_ship, "tonnes_per_container": tonnes_per_container, "containers_per_port": containers_per_port, "tonnes_per_ship": tonnes_per_ship}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('ships'))}, {_fmt(inp.get('containers'))}, {_fmt(inp.get('tonnes'))}, and {_fmt(inp.get('ports'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The containers per ship is {_fmt(res['containers_per_ship'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The containers per ship are the containers over the ships, which is {_fmt(res['containers_per_ship'])}." , f"The tonnes per container are the tonnes over the containers, which is {_fmt(res['tonnes_per_container'])}." , f"The containers per port are the containers over the ports, which is {_fmt(res['containers_per_port'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the containers per ship times the ships gives {_fmt(_r5(res['containers_per_ship'] * (inp.get('ships'))))} which is the container count." 
def alt_agrees(inp, res):
    return abs(_r5(res['containers_per_ship'] * (inp.get('ships'))) - (inp.get('containers'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"containers per ship {_fmt(res['containers_per_ship'])}", f"tonnes per container {_fmt(res['tonnes_per_container'])}", f"containers per port {_fmt(res['containers_per_port'])}", f"tonnes per ship {_fmt(res['tonnes_per_ship'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'ships': rng.randrange(1, 501), 'containers': rng.randrange(1, 100001), 'tonnes': rng.randrange(0, 100000001) / 100, 'ports': rng.randrange(1, 201)}
        res = calc_compute(vs)
        if "error" not in res and res["containers_per_ship"] > 200.0:
            over += 1
    return f'100 seeded sets: {over} have a containers per ship above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'ships': 10, 'containers': 2000, 'tonnes': 40000, 'ports': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

