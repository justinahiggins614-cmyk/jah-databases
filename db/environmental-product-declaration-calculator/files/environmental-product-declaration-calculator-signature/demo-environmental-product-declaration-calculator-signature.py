"""Demo program for the Environmental Product Declaration Calculator Database (environmental-product-declaration-calculator-signature).
Run: python3 demo-environmental-product-declaration-calculator-signature.py
The calculator computes from the numbers given.
"""
# environmental-product-declaration-calculator-signature record 1: What An Environmental Product Declaration Calculator Is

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
    ms = inp.get("mass")
    fp = inp.get("footprint")
    wt = inp.get("water")
    rc = inp.get("recyclable")
    if not _is_num(ms) or ms < 0 or ms > 10000:
        return {"error": "The mass must be a number from zero to ten thousand."}
    if not _is_num(fp) or fp < 0 or fp > 100000:
        return {"error": "The carbon footprint must be a number from zero to one hundred thousand."}
    if not _is_num(wt) or wt < 0 or wt > 1000000:
        return {"error": "The water use must be a number from zero to one million."}
    if not _is_num(rc) or rc < 0 or rc > 200:
        return {"error": "The recyclable share must be a number from zero to two hundred."}
    if ms == 0:
        return {"mass": ms, "footprint": fp, "water": wt, "recyclable": rc,
                "per_kg": 0, "water_per_kg": 0, "recyclable_mass": 0}
    per_kg = _r5(fp / ms)
    water_per_kg = _r5(wt / ms)
    recyclable_mass = _r5(ms * rc / 100)
    return {"mass": ms, "footprint": fp, "water": wt, "recyclable": rc,
            "per_kg": per_kg, "water_per_kg": water_per_kg, "recyclable_mass": recyclable_mass}
def _inputs_phrase(inp):
    return f"a mass of {_fmt(inp.get('mass'))}, a carbon footprint of {_fmt(inp.get('footprint'))}, a water use of {_fmt(inp.get('water'))}, and a recyclable share of {_fmt(inp.get('recyclable'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The footprint per kilogram is the carbon footprint over the mass, which is {_fmt(res['per_kg'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The footprint per kilogram is the carbon footprint over the mass, which is {_fmt(res['per_kg'])}." , f"The water per kilogram is the water use over the mass, which is {_fmt(res['water_per_kg'])}." , f"The recyclable mass is the mass times the recyclable share over one hundred, which is {_fmt(res['recyclable_mass'])}." ]
def alt_line(inp, res):
    return f"Check the footprint per kilogram the other way: the carbon footprint over the mass is {_fmt(_r5(inp.get('footprint') / inp.get('mass')))}, which is the footprint per kilogram." 
def alt_agrees(inp, res):
    return inp["mass"] == 0 or abs(res["per_kg"] - _r5(inp["footprint"] / inp["mass"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"footprint per kilogram {_fmt(res['per_kg'])}", f"water per kilogram {_fmt(res['water_per_kg'])}", f"recyclable mass {_fmt(res['recyclable_mass'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'mass': 100, 'footprint': 250, 'water': 5000, 'recyclable': 80}
    ref = calc_compute(tb)['per_kg']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'mass': round(rng.uniform(0, 10000), 2), 'footprint': round(rng.uniform(0, 100000), 2), 'water': round(rng.uniform(0, 1000000), 2), 'recyclable': round(rng.uniform(0, 200), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['per_kg'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a footprint per kilogram above the textbook set and {100 - over} give one at or below it.'

inputs = {'mass': 100, 'footprint': 250, 'water': 5000, 'recyclable': 80}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

