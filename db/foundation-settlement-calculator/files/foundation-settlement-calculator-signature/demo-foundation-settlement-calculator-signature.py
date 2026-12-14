"""Demo program for the Foundation Settlement Calculator Database (foundation-settlement-calculator-signature).
Run: python3 demo-foundation-settlement-calculator-signature.py
The calculator computes from the numbers given.
"""
# foundation-settlement-calculator-signature record 1: What A Foundation Settlement Calculator Is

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
    load = inp.get("load_kips")
    area = inp.get("area_sqft")
    mod = inp.get("modulus_ksf")
    th = inp.get("thickness_ft")
    if not _is_num(load) or load <= 0 or load > 10000:
        return {"error": "The load must be a number greater than zero and no more than ten thousand."}
    if not _is_num(area) or area <= 0 or area > 10000:
        return {"error": "The area must be a number greater than zero and no more than ten thousand."}
    if not _is_num(mod) or mod < 10 or mod > 10000:
        return {"error": "The soil modulus must be a number from ten to ten thousand."}
    if not _is_num(th) or th <= 0 or th > 100:
        return {"error": "The layer thickness must be a number greater than zero and no more than one hundred."}
    press = _r5(load / area)
    settle = _r5(press * th * 12 / mod)
    ratio = _r5(settle / 1)
    allow = _r5(mod * area / (th * 12))
    return {"load_kips": load, "area_sqft": area, "modulus_ksf": mod,
            "thickness_ft": th, "pressure_ksf": press, "settlement_in": settle,
            "settlement_ratio": ratio, "allowable_load_kips": allow}
def _inputs_phrase(inp):
    return f"a load of {_fmt(inp.get('load_kips'))} kips on {_fmt(inp.get('area_sqft'))} square feet, a soil modulus of {_fmt(inp.get('modulus_ksf'))}, and a layer thickness of {_fmt(inp.get('thickness_ft'))} feet" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The bearing pressure is {_fmt(inp.get('load_kips'))} over {_fmt(inp.get('area_sqft'))}, which is {_fmt(res['pressure_ksf'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The bearing pressure is {_fmt(inp.get('load_kips'))} over {_fmt(inp.get('area_sqft'))}, which is {_fmt(res['pressure_ksf'])}." , f"The settlement is {_fmt(res['pressure_ksf'])} times {_fmt(inp.get('thickness_ft'))} times twelve over {_fmt(inp.get('modulus_ksf'))}, which is {_fmt(res['settlement_in'])}." , f"The allowable load is {_fmt(inp.get('modulus_ksf'))} times {_fmt(inp.get('area_sqft'))} over {_fmt(inp.get('thickness_ft'))} times twelve, which is {_fmt(res['allowable_load_kips'])}." ]
def alt_line(inp, res):
    return f"Check the settlement the other way: the settlement times the modulus is {_fmt(_r5(res['settlement_in'] * res['modulus_ksf']))}, which is the pressure times the thickness times twelve." 
def alt_agrees(inp, res):
    return abs(res["settlement_in"] * res["modulus_ksf"] - res["pressure_ksf"] * res["thickness_ft"] * 12) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"bearing pressure {_fmt(res['pressure_ksf'])}", f"settlement {_fmt(res['settlement_in'])}", f"settlement ratio {_fmt(res['settlement_ratio'])}", f"allowable load {_fmt(res['allowable_load_kips'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        load = rng.randrange(100, 1000001) / 100
        area = rng.randrange(100, 1000001) / 100
        if load / area > 1:
            over += 1
    return f'100 seeded footings: {over} with a bearing pressure over one and {100 - over} at or under it.'

inputs = {'load_kips': 100, 'area_sqft': 100, 'modulus_ksf': 1000, 'thickness_ft': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

