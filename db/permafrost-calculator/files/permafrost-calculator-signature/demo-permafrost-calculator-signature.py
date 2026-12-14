"""Demo program for the Permafrost Calculator Database (permafrost-calculator-signature).
Run: python3 demo-permafrost-calculator-signature.py
The calculator computes from the numbers given.
"""
# permafrost-calculator-signature record 1: What A Permafrost Calculator Is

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
    thaw_index_dd = inp.get("thaw_index_dd")
    freeze_index_dd = inp.get("freeze_index_dd")
    conductivity = inp.get("conductivity")
    water_content = inp.get("water_content")
    if not _is_num(thaw_index_dd) or thaw_index_dd <= 0 or thaw_index_dd > 5000:
        return {"error": "The thaw index must be a number greater than zero and no more than five thousand."}
    if not _is_num(freeze_index_dd) or freeze_index_dd <= 0 or freeze_index_dd > 10000:
        return {"error": "The freeze index must be a number greater than zero and no more than ten thousand."}
    if not _is_num(conductivity) or conductivity <= 0 or conductivity > 5:
        return {"error": "The conductivity must be a number greater than zero and no more than five."}
    if not _is_num(water_content) or water_content <= 0 or water_content > 0.5:
        return {"error": "The water content must be a number greater than zero and no more than point five."}
    latent_heat_mjm3 = _r5(334 * water_content)
    thaw_depth_m = _r5(math.sqrt(2 * conductivity * thaw_index_dd * 86400 / (latent_heat_mjm3 * 1000000)))
    freeze_depth_m = _r5(math.sqrt(2 * conductivity * freeze_index_dd * 86400 / (latent_heat_mjm3 * 1000000)))
    heat_input_mjm2 = _r5(conductivity * thaw_index_dd * 86400 / 1000000)
    return {"thaw_index_dd": thaw_index_dd, "freeze_index_dd": freeze_index_dd, "conductivity": conductivity, "water_content": water_content, "latent_heat_mjm3": latent_heat_mjm3, "thaw_depth_m": thaw_depth_m, "freeze_depth_m": freeze_depth_m, "heat_input_mjm2": heat_input_mjm2}
def _inputs_phrase(inp):
    return f"a permafrost with {_fmt(inp.get('thaw_index_dd'))} degree-days, {_fmt(inp.get('freeze_index_dd'))} degree-days, {_fmt(inp.get('conductivity'))} watts per metre kelvin and {_fmt(inp.get('water_content'))} fraction" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The latent heat is three hundred thirty-four times the water content, which is {_fmt(res['latent_heat_mjm3'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The latent heat is three hundred thirty-four times the water content, which is {_fmt(res['latent_heat_mjm3'])}" , f"The thaw depth is the square root of twice the conductivity times the thaw index times the seconds in a day over the latent heat, which is {_fmt(res['thaw_depth_m'])}" , f"The freeze depth is the square root of twice the conductivity times the freeze index times the seconds in a day over the latent heat, which is {_fmt(res['freeze_depth_m'])}" ]
def alt_line(inp, res):
    return f"Check the thaw depth the other way: the square root of twice the heat input over the latent heat is {_fmt(_r5(math.sqrt(2 * res['heat_input_mjm2'] / res['latent_heat_mjm3'])))}, which is the thaw depth." 
def alt_agrees(inp, res):
    return abs(res["thaw_depth_m"] - math.sqrt(2 * res["heat_input_mjm2"] / res["latent_heat_mjm3"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"latent heat {_fmt(res['latent_heat_mjm3'])}", f"thaw depth {_fmt(res['thaw_depth_m'])}", f"freeze depth {_fmt(res['freeze_depth_m'])}", f"heat input {_fmt(res['heat_input_mjm2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['thaw_index_dd'] = rng.randrange(int(100 * 100), int(5000 * 100) + 1) / 100.0
        d['freeze_index_dd'] = rng.randrange(int(100 * 100), int(10000 * 100) + 1) / 100.0
        d['conductivity'] = rng.randrange(int(0.5 * 100), int(5 * 100) + 1) / 100.0
        d['water_content'] = rng.randrange(int(0.05 * 100), int(0.5 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['latent_heat_mjm3'] > 66.8:
            over += 1
    return f'100 seeded permafrost: {over} with latent heat over {_fmt(66.8)} and {100 - over} at or under it.'

inputs = {'thaw_index_dd': 1000, 'freeze_index_dd': 2000, 'conductivity': 2, 'water_content': 0.2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

