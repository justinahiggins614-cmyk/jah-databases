"""Demo program for the Power Semiconductor Thermal Calculator Database (power-semiconductor-thermal-calculator-signature).
Run: python3 demo-power-semiconductor-thermal-calculator-signature.py
The calculator computes from the numbers given.
"""
# power-semiconductor-thermal-calculator-signature record 1: What A Power Semiconductor Thermal Calculator Is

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
    power_w = inp.get("power_w")
    thermal_resistance_c_w = inp.get("thermal_resistance_c_w")
    ambient_c = inp.get("ambient_c")
    max_junction_c = inp.get("max_junction_c")
    if not _is_num(power_w) or power_w <= 0 or power_w > 10000:
        return {"error": "The power must be a number greater than zero and no more than ten thousand."}
    if not _is_num(thermal_resistance_c_w) or thermal_resistance_c_w <= 0 or thermal_resistance_c_w > 100:
        return {"error": "The thermal resistance must be a number greater than zero and no more than one hundred."}
    if not _is_num(ambient_c) or ambient_c < -50 or ambient_c > 100:
        return {"error": "The ambient temperature must be a number from minus fifty to one hundred."}
    if not _is_num(max_junction_c) or max_junction_c <= 0 or max_junction_c > 300:
        return {"error": "The maximum junction temperature must be a number greater than zero and no more than three hundred."}
    junction_temp_c = _r5(ambient_c + power_w * thermal_resistance_c_w)
    temp_rise_c = _r5(power_w * thermal_resistance_c_w)
    power_margin_w = _r5((max_junction_c - junction_temp_c) / thermal_resistance_c_w)
    max_power_w = _r5((max_junction_c - ambient_c) / thermal_resistance_c_w)
    return {"power_w": power_w, "thermal_resistance_c_w": thermal_resistance_c_w, "ambient_c": ambient_c, "max_junction_c": max_junction_c, "junction_temp_c": junction_temp_c, "temp_rise_c": temp_rise_c, "power_margin_w": power_margin_w, "max_power_w": max_power_w}
def _inputs_phrase(inp):
    return f"a power semiconductor thermal with {_fmt(inp.get('power_w'))} watts, {_fmt(inp.get('thermal_resistance_c_w'))} degrees Celsius per watt, {_fmt(inp.get('ambient_c'))} degrees Celsius and {_fmt(inp.get('max_junction_c'))} degrees Celsius" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The junction temperature is the ambient temperature plus the power times the thermal resistance, which is {_fmt(res['junction_temp_c'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The junction temperature is the ambient temperature plus the power times the thermal resistance, which is {_fmt(res['junction_temp_c'])}" , f"The temperature rise is the power times the thermal resistance, which is {_fmt(res['temp_rise_c'])}" , f"The power margin is the maximum junction minus the junction temperature over the thermal resistance, which is {_fmt(res['power_margin_w'])}" ]
def alt_line(inp, res):
    return f"Check the maximum power the other way: the maximum junction minus the ambient over the thermal resistance is {_fmt(_r5((res['max_junction_c'] - res['ambient_c']) / res['thermal_resistance_c_w']))}, which is the maximum power." 
def alt_agrees(inp, res):
    return abs(res["max_power_w"] - (res["max_junction_c"] - res["ambient_c"]) / res["thermal_resistance_c_w"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"junction temperature {_fmt(res['junction_temp_c'])}", f"temperature rise {_fmt(res['temp_rise_c'])}", f"power margin {_fmt(res['power_margin_w'])}", f"maximum power {_fmt(res['max_power_w'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['power_w'] = rng.randrange(int(0.1 * 100), int(10000 * 100) + 1) / 100.0
        d['thermal_resistance_c_w'] = rng.randrange(int(0.01 * 100), int(100 * 100) + 1) / 100.0
        d['ambient_c'] = rng.randrange(int(-50 * 100), int(100 * 100) + 1) / 100.0
        d['max_junction_c'] = rng.randrange(int(50 * 100), int(300 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['junction_temp_c'] > 75.0:
            over += 1
    return f'100 seeded power semiconductor thermal: {over} with junction temperature over {_fmt(75.0)} and {100 - over} at or under it.'

inputs = {'power_w': 50, 'thermal_resistance_c_w': 1, 'ambient_c': 25, 'max_junction_c': 150}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

