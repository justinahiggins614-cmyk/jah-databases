"""Demo program for the Postal Logistics Calculator Database (postal-logistics-calculator-signature).
Run: python3 demo-postal-logistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# postal-logistics-calculator-signature record 1: What A Postal Logistics Calculator Is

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
    parcels = inp.get("parcels")
    routes = inp.get("routes")
    depots = inp.get("depots")
    days = inp.get("days")
    if not _is_whole(parcels) or parcels < 1 or parcels > 100000:
        return {"error": "The parcel count must be a whole number from one to one hundred thousand."}
    if not _is_whole(routes) or routes < 1 or routes > 1000:
        return {"error": "The route count must be a whole number from one to one thousand."}
    if not _is_whole(depots) or depots < 1 or depots > 100:
        return {"error": "The depot count must be a whole number from one to one hundred."}
    if not _is_whole(days) or days < 1 or days > 365:
        return {"error": "The day count must be a whole number from one to three hundred sixty-five."}
    parcels_per_route = _r5(inp.get("parcels") / inp.get("routes") if inp.get("routes") > 0 else 0)
    parcels_per_depot = _r5(inp.get("parcels") / inp.get("depots") if inp.get("depots") > 0 else 0)
    routes_per_depot = _r5(inp.get("routes") / inp.get("depots") if inp.get("depots") > 0 else 0)
    parcels_per_day = _r5(inp.get("parcels") / inp.get("days") if inp.get("days") > 0 else 0)
    return {"parcels": parcels, "routes": routes, "depots": depots, "days": days, "parcels_per_route": parcels_per_route, "parcels_per_depot": parcels_per_depot, "routes_per_depot": routes_per_depot, "parcels_per_day": parcels_per_day}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('parcels'))}, {_fmt(inp.get('routes'))}, {_fmt(inp.get('depots'))}, and {_fmt(inp.get('days'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The parcels per route is {_fmt(res['parcels_per_route'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The parcels per route are the parcels over the routes, which is {_fmt(res['parcels_per_route'])}." , f"The parcels per depot are the parcels over the depots, which is {_fmt(res['parcels_per_depot'])}." , f"The routes per depot are the routes over the depots, which is {_fmt(res['routes_per_depot'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the parcels per route times the routes gives {_fmt(_r5(res['parcels_per_route'] * (inp.get('routes'))))} which is the parcel count." 
def alt_agrees(inp, res):
    return abs(_r5(res['parcels_per_route'] * (inp.get('routes'))) - (inp.get('parcels'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"parcels per route {_fmt(res['parcels_per_route'])}", f"parcels per depot {_fmt(res['parcels_per_depot'])}", f"routes per depot {_fmt(res['routes_per_depot'])}", f"parcels per day {_fmt(res['parcels_per_day'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'parcels': rng.randrange(1, 100001), 'routes': rng.randrange(1, 1001), 'depots': rng.randrange(1, 101), 'days': rng.randrange(1, 366)}
        res = calc_compute(vs)
        if "error" not in res and res["parcels_per_route"] > 200.0:
            over += 1
    return f'100 seeded sets: {over} have a parcels per route above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'parcels': 10000, 'routes': 50, 'depots': 10, 'days': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

