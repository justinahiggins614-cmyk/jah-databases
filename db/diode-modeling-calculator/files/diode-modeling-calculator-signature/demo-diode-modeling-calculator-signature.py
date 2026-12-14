"""Demo program for the Diode Modeling Calculator Database (diode-modeling-calculator-signature).
Run: python3 demo-diode-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# diode-modeling-calculator-signature record 1: What A Diode Modeling Calculator Is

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
    is_na = inp.get("is_na")
    voltage_v = inp.get("voltage_v")
    temp_c = inp.get("temp_c")
    if not _is_num(is_na) or is_na <= 0 or is_na > 100:
        return {"error": "The saturation current must be a number greater than zero and no more than one hundred."}
    if not _is_num(voltage_v) or voltage_v < 0 or voltage_v > 0.6:
        return {"error": "The voltage must be a number from zero to point six."}
    if not _is_num(temp_c) or temp_c < 0 or temp_c > 150:
        return {"error": "The temperature must be a number from zero to one hundred fifty."}
    thermal_voltage_v = _r5(8.617333e-5 * (temp_c + 273.15))
    current_ma = _r5(is_na * 1e-9 * (math.exp(voltage_v / thermal_voltage_v) - 1) * 1000)
    dynamic_resistance_ohm = _r5(thermal_voltage_v / (current_ma / 1000)) if current_ma > 0 else 0.0
    power_mw = _r5(voltage_v * current_ma)
    return {"is_na": is_na, "voltage_v": voltage_v, "temp_c": temp_c, "thermal_voltage_v": thermal_voltage_v, "current_ma": current_ma, "dynamic_resistance_ohm": dynamic_resistance_ohm, "power_mw": power_mw}
def _inputs_phrase(inp):
    return f"a diode modeling with {_fmt(inp.get('is_na'))} nanoamperes, {_fmt(inp.get('voltage_v'))} volts and {_fmt(inp.get('temp_c'))} degrees Celsius" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The thermal voltage is the Boltzmann constant over charge times the absolute temperature, which is {_fmt(res['thermal_voltage_v'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The thermal voltage is the Boltzmann constant over charge times the absolute temperature, which is {_fmt(res['thermal_voltage_v'])}" , f"The current is the saturation current times the exponential of voltage over thermal voltage minus one, in milliamperes, which is {_fmt(res['current_ma'])}" , f"The dynamic resistance is the thermal voltage over the current in amperes, or zero at zero current, which is {_fmt(res['dynamic_resistance_ohm'])}" ]
def alt_line(inp, res):
    return f"Check the power the other way: the voltage times the current is {_fmt(_r5(res['voltage_v'] * res['current_ma']))}, which is the power." 
def alt_agrees(inp, res):
    return abs(res["power_mw"] - res["voltage_v"] * res["current_ma"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"thermal voltage {_fmt(res['thermal_voltage_v'])}", f"current {_fmt(res['current_ma'])}", f"dynamic resistance {_fmt(res['dynamic_resistance_ohm'])}", f"power {_fmt(res['power_mw'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['is_na'] = rng.randrange(int(0.001 * 100), int(100 * 100) + 1) / 100.0
        d['voltage_v'] = rng.randrange(int(0 * 100), int(0.6 * 100) + 1) / 100.0
        d['temp_c'] = rng.randrange(int(0 * 100), int(150 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['thermal_voltage_v'] > 0.02569:
            over += 1
    return f'100 seeded diode modeling: {over} with thermal voltage over {_fmt(0.02569)} and {100 - over} at or under it.'

inputs = {'is_na': 10, 'voltage_v': 0.3, 'temp_c': 25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

