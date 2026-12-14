"""Demo program for the Interplanetary Logistics Calculator Database (interplanetary-logistics-calculator-signature).
Run: python3 demo-interplanetary-logistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# interplanetary-logistics-calculator-signature record 1: What An Interplanetary Logistics Calculator Is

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
    routes = inp.get("routes")
    ships = inp.get("ships")
    cargo = inp.get("cargo")
    days = inp.get("days")
    if not _is_whole(routes) or routes < 2 or routes > 1000:
        return {"error": "The route count must be a whole number from two to one thousand."}
    if not _is_whole(ships) or ships < 2 or ships > 10000:
        return {"error": "The ship count must be a whole number from two to ten thousand."}
    if not _is_whole(cargo) or cargo < 2 or cargo > 1000000:
        return {"error": "The cargo count must be a whole number from two to one million."}
    if not _is_whole(days) or days < 2 or days > 10000:
        return {"error": "The day count must be a whole number from two to ten thousand."}
    cargo_per_ship = _r5(inp.get("cargo") / inp.get("ships") if inp.get("ships") > 0 else 0)
    ships_per_route = _r5(inp.get("ships") / inp.get("routes") if inp.get("routes") > 0 else 0)
    cargo_per_day = _r5(inp.get("cargo") / inp.get("days") if inp.get("days") > 0 else 0)
    total_carried = _r5(inp.get("cargo") + inp.get("ships"))
    return {"routes": routes, "ships": ships, "cargo": cargo, "days": days, "cargo_per_ship": cargo_per_ship, "ships_per_route": ships_per_route, "cargo_per_day": cargo_per_day, "total_carried": total_carried}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('routes'))}, {_fmt(inp.get('ships'))}, {_fmt(inp.get('cargo'))}, and {_fmt(inp.get('days'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The cargo per ship is {_fmt(res['cargo_per_ship'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The cargo per ship are the cargo over the ships, which is {_fmt(res['cargo_per_ship'])}." , f"The ships per route are the ships over the routes, which is {_fmt(res['ships_per_route'])}." , f"The cargo per day are the cargo over the days, which is {_fmt(res['cargo_per_day'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the cargo per ship times the ships gives {_fmt(_r5(res['cargo_per_ship'] * (inp.get('ships'))))} which is the cargo count." 
def alt_agrees(inp, res):
    return abs(_r5(res['cargo_per_ship'] * (inp.get('ships'))) - (inp.get('cargo'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"cargo per ship {_fmt(res['cargo_per_ship'])}", f"ships per route {_fmt(res['ships_per_route'])}", f"cargo per day {_fmt(res['cargo_per_day'])}", f"total carried {_fmt(res['total_carried'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'routes': rng.randrange(2, 1001), 'ships': rng.randrange(2, 10001), 'cargo': rng.randrange(2, 1000001), 'days': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["cargo_per_ship"] > 50.0:
            over += 1
    return f'100 seeded sets: {over} have a cargo per ship above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'routes': 10, 'ships': 20, 'cargo': 1000, 'days': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

