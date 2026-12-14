"""Demo program for the Aircraft Performance Envelope Calculator Database (aircraft-performance-envelope-calculator-signature).
Run: python3 demo-aircraft-performance-envelope-calculator-signature.py
The calculator computes from the numbers given.
"""
# aircraft-performance-envelope-calculator-signature record 1: What An Aircraft Performance Envelope Calculator Is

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
    st = inp.get("stall")
    vm = inp.get("vmax")
    ld = inp.get("load")
    wt = inp.get("weight")
    if not _is_num(st) or st < 0 or st > 100:
        return {"error": "The stall speed must be a number from zero to one hundred."}
    if not _is_num(vm) or vm < 0 or vm > 300:
        return {"error": "The maximum speed must be a number from zero to three hundred."}
    if not _is_num(ld) or ld < 0 or ld > 10:
        return {"error": "The maximum load factor must be a number from zero to ten."}
    if not _is_num(wt) or wt < 0 or wt > 500000:
        return {"error": "The weight must be a number from zero to five hundred thousand."}
    maneuver = _r5(st * math.sqrt(ld))
    margin = _r5(vm - maneuver)
    force = _r5(ld * wt * 9.81)
    return {"stall": st, "vmax": vm, "load": ld, "weight": wt,
            "maneuver": maneuver, "margin": margin, "force": force}
def _inputs_phrase(inp):
    return f"a stall speed of {_fmt(inp.get('stall'))}, a maximum speed of {_fmt(inp.get('vmax'))}, a maximum load factor of {_fmt(inp.get('load'))}, and a weight of {_fmt(inp.get('weight'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The manoeuvre speed is the stall speed times the root of the load factor, which is {_fmt(res['maneuver'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The manoeuvre speed is the stall speed times the root of the load factor, which is {_fmt(res['maneuver'])}." , f"The speed margin is the maximum speed less the manoeuvre speed, which is {_fmt(res['margin'])}." , f"The maximum load force is the load factor times the weight times nine point eight one, which is {_fmt(res['force'])}." ]
def alt_line(inp, res):
    return f"Check the speed margin the other way: the maximum speed less the manoeuvre speed is {_fmt(_r5(inp.get('vmax') - res['maneuver']))}, which is the speed margin." 
def alt_agrees(inp, res):
    return abs(res["margin"] - _r5(inp["vmax"] - res["maneuver"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"manoeuvre speed {_fmt(res['maneuver'])}", f"speed margin {_fmt(res['margin'])}", f"maximum load force {_fmt(res['force'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'stall': 30, 'vmax': 90, 'load': 2.5, 'weight': 10000}
    ref = calc_compute(tb)['maneuver']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'stall': round(rng.uniform(0, 100), 2), 'vmax': round(rng.uniform(0, 300), 2), 'load': round(rng.uniform(0, 10), 2), 'weight': round(rng.uniform(0, 500000), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['maneuver'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a manoeuvre speed above the textbook set and {100 - over} give one at or below it.'

inputs = {'stall': 30, 'vmax': 90, 'load': 2.5, 'weight': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

