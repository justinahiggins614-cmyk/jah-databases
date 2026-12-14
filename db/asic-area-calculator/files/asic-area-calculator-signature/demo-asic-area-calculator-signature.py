"""Demo program for the ASIC Area Calculator Database (asic-area-calculator-signature).
Run: python3 demo-asic-area-calculator-signature.py
The calculator computes from the numbers given.
"""
# asic-area-calculator-signature record 1: What An ASIC Area Calculator Is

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
    gates = inp.get("gates")
    die_width_mm = inp.get("die_width_mm")
    die_height_mm = inp.get("die_height_mm")
    total_power_w = inp.get("total_power_w")
    if not _is_whole(gates) or gates < 100 or gates > 100000000:
        return {"error": "The gates must be a whole number from one hundred to one hundred million."}
    if not _is_num(die_width_mm) or die_width_mm <= 0 or die_width_mm > 100:
        return {"error": "The die width must be a number greater than zero and no more than one hundred."}
    if not _is_num(die_height_mm) or die_height_mm <= 0 or die_height_mm > 100:
        return {"error": "The die height must be a number greater than zero and no more than one hundred."}
    if not _is_num(total_power_w) or total_power_w <= 0 or total_power_w > 10000:
        return {"error": "The total power must be a number greater than zero and no more than ten thousand."}
    die_area_mm2 = _r5(die_width_mm * die_height_mm)
    die_area_cm2 = _r5(die_area_mm2 / 100)
    gate_density_per_mm2 = _r5(gates / die_area_mm2)
    power_density_w_mm2 = _r5(total_power_w / die_area_mm2)
    return {"gates": int(gates), "die_width_mm": die_width_mm, "die_height_mm": die_height_mm, "total_power_w": total_power_w, "die_area_mm2": die_area_mm2, "die_area_cm2": die_area_cm2, "gate_density_per_mm2": gate_density_per_mm2, "power_density_w_mm2": power_density_w_mm2}
def _inputs_phrase(inp):
    return f"a asic area with {_fmt(inp.get('gates'))} gates, {_fmt(inp.get('die_width_mm'))} millimetres, {_fmt(inp.get('die_height_mm'))} millimetres and {_fmt(inp.get('total_power_w'))} watts" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The die area is the die width times the die height, which is {_fmt(res['die_area_mm2'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The die area is the die width times the die height, which is {_fmt(res['die_area_mm2'])}" , f"The die area in square centimetres is the die area over a hundred, which is {_fmt(res['die_area_cm2'])}" , f"The gate density is the gates over the die area, which is {_fmt(res['gate_density_per_mm2'])}" ]
def alt_line(inp, res):
    return f"Check the die area in square centimetres the other way: the die area over a hundred is {_fmt(_r5(res['die_area_mm2'] / 100))}, which is the die area in square centimetres." 
def alt_agrees(inp, res):
    return abs(res["die_area_cm2"] - res["die_area_mm2"] / 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"die area {_fmt(res['die_area_mm2'])}", f"die area in square centimetres {_fmt(res['die_area_cm2'])}", f"gate density {_fmt(res['gate_density_per_mm2'])}", f"power density {_fmt(res['power_density_w_mm2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['gates'] = rng.randrange(100, 100000000 + 1)
        d['die_width_mm'] = rng.randrange(int(0.1 * 100), int(100 * 100) + 1) / 100.0
        d['die_height_mm'] = rng.randrange(int(0.1 * 100), int(100 * 100) + 1) / 100.0
        d['total_power_w'] = rng.randrange(int(0.01 * 100), int(10000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['die_area_mm2'] > 100.0:
            over += 1
    return f'100 seeded asic area: {over} with die area over {_fmt(100.0)} and {100 - over} at or under it.'

inputs = {'gates': 1000000, 'die_width_mm': 10, 'die_height_mm': 10, 'total_power_w': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

