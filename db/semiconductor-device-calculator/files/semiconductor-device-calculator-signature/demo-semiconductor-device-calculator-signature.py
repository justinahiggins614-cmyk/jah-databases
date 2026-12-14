"""Demo program for the Semiconductor Device Calculator Database (semiconductor-device-calculator-signature).
Run: python3 demo-semiconductor-device-calculator-signature.py
The calculator computes from the numbers given.
"""
# semiconductor-device-calculator-signature record 1: What A Semiconductor Device Calculator Is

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
    voltage_v = inp.get("voltage_v")
    current_a = inp.get("current_a")
    area_mm2 = inp.get("area_mm2")
    if not _is_num(voltage_v) or voltage_v <= 0 or voltage_v > 1000:
        return {"error": "The voltage must be a number greater than zero and no more than one thousand."}
    if not _is_num(current_a) or current_a <= 0 or current_a > 1000:
        return {"error": "The current must be a number greater than zero and no more than one thousand."}
    if not _is_num(area_mm2) or area_mm2 <= 0 or area_mm2 > 10000:
        return {"error": "The area must be a number greater than zero and no more than ten thousand."}
    power_w = _r5(voltage_v * current_a)
    power_density_w_mm2 = _r5(power_w / area_mm2)
    resistance_ohm = _r5(voltage_v / current_a)
    current_density_a_mm2 = _r5(current_a / area_mm2)
    return {"voltage_v": voltage_v, "current_a": current_a, "area_mm2": area_mm2, "power_w": power_w, "power_density_w_mm2": power_density_w_mm2, "resistance_ohm": resistance_ohm, "current_density_a_mm2": current_density_a_mm2}
def _inputs_phrase(inp):
    return f"a semiconductor device with {_fmt(inp.get('voltage_v'))} volts, {_fmt(inp.get('current_a'))} amperes and {_fmt(inp.get('area_mm2'))} square millimetres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The power is the voltage times the current, which is {_fmt(res['power_w'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The power is the voltage times the current, which is {_fmt(res['power_w'])}" , f"The power density is the power over the area, which is {_fmt(res['power_density_w_mm2'])}" , f"The resistance is the voltage over the current, which is {_fmt(res['resistance_ohm'])}" ]
def alt_line(inp, res):
    return f"Check the power density the other way: the power over the area is {_fmt(_r5(res['power_w'] / res['area_mm2']))}, which is the power density." 
def alt_agrees(inp, res):
    return abs(res["power_density_w_mm2"] - res["power_w"] / res["area_mm2"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"power {_fmt(res['power_w'])}", f"power density {_fmt(res['power_density_w_mm2'])}", f"resistance {_fmt(res['resistance_ohm'])}", f"current density {_fmt(res['current_density_a_mm2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['voltage_v'] = rng.randrange(int(0.1 * 100), int(1000 * 100) + 1) / 100.0
        d['current_a'] = rng.randrange(int(0.001 * 100), int(1000 * 100) + 1) / 100.0
        d['area_mm2'] = rng.randrange(int(0.01 * 100), int(10000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['power_w'] > 10.0:
            over += 1
    return f'100 seeded semiconductor device: {over} with power over {_fmt(10.0)} and {100 - over} at or under it.'

inputs = {'voltage_v': 5, 'current_a': 2, 'area_mm2': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

