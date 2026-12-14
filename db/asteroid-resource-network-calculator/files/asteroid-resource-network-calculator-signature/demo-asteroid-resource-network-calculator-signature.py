"""Demo program for the Asteroid Resource Network Calculator Database (asteroid-resource-network-calculator-signature).
Run: python3 demo-asteroid-resource-network-calculator-signature.py
The calculator computes from the numbers given.
"""
# asteroid-resource-network-calculator-signature record 1: What An Asteroid Resource Network Calculator Is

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
    asteroids = inp.get("asteroids")
    mines = inp.get("mines")
    tonnes = inp.get("tonnes")
    shipments = inp.get("shipments")
    if not _is_whole(asteroids) or asteroids < 2 or asteroids > 10000:
        return {"error": "The asteroid count must be a whole number from two to ten thousand."}
    if not _is_whole(mines) or mines < 2 or mines > 1000:
        return {"error": "The mine count must be a whole number from two to one thousand."}
    if not _is_whole(tonnes) or tonnes < 2 or tonnes > 1000000:
        return {"error": "The tonne count must be a whole number from two to one million."}
    if not _is_whole(shipments) or shipments < 2 or shipments > 10000:
        return {"error": "The shipment count must be a whole number from two to ten thousand."}
    tonnes_per_mine = _r5(inp.get("tonnes") / inp.get("mines") if inp.get("mines") > 0 else 0)
    mines_per_asteroid = _r5(inp.get("mines") / inp.get("asteroids") if inp.get("asteroids") > 0 else 0)
    shipments_per_mine = _r5(inp.get("shipments") / inp.get("mines") if inp.get("mines") > 0 else 0)
    total_hauled = _r5(inp.get("tonnes") + inp.get("shipments"))
    return {"asteroids": asteroids, "mines": mines, "tonnes": tonnes, "shipments": shipments, "tonnes_per_mine": tonnes_per_mine, "mines_per_asteroid": mines_per_asteroid, "shipments_per_mine": shipments_per_mine, "total_hauled": total_hauled}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('asteroids'))}, {_fmt(inp.get('mines'))}, {_fmt(inp.get('tonnes'))}, and {_fmt(inp.get('shipments'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tonnes per mine is {_fmt(res['tonnes_per_mine'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tonnes per mine are the tonnes over the mines, which is {_fmt(res['tonnes_per_mine'])}." , f"The mines per asteroid are the mines over the asteroids, which is {_fmt(res['mines_per_asteroid'])}." , f"The shipments per mine are the shipments over the mines, which is {_fmt(res['shipments_per_mine'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the tonnes per mine times the mines gives {_fmt(_r5(res['tonnes_per_mine'] * (inp.get('mines'))))} which is the tonne count." 
def alt_agrees(inp, res):
    return abs(_r5(res['tonnes_per_mine'] * (inp.get('mines'))) - (inp.get('tonnes'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tonnes per mine {_fmt(res['tonnes_per_mine'])}", f"mines per asteroid {_fmt(res['mines_per_asteroid'])}", f"shipments per mine {_fmt(res['shipments_per_mine'])}", f"total hauled {_fmt(res['total_hauled'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'asteroids': rng.randrange(2, 10001), 'mines': rng.randrange(2, 1001), 'tonnes': rng.randrange(2, 1000001), 'shipments': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["tonnes_per_mine"] > 50.0:
            over += 1
    return f'100 seeded sets: {over} have a tonnes per mine above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'asteroids': 10, 'mines': 20, 'tonnes': 1000, 'shipments': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

