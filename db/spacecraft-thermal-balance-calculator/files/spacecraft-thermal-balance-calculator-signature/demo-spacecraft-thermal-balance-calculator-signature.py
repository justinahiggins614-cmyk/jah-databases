"""Demo program for the Spacecraft Thermal Balance Calculator Database (spacecraft-thermal-balance-calculator-signature).
Run: python3 demo-spacecraft-thermal-balance-calculator-signature.py
The calculator computes from the numbers given.
"""
# spacecraft-thermal-balance-calculator-signature record 1: What A Spacecraft Thermal Balance Calculator Is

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
    solar_flux_wm2 = inp.get("solar_flux_wm2")
    internal_heat_w = inp.get("internal_heat_w")
    area_m2 = inp.get("area_m2")
    emissivity = inp.get("emissivity")
    if not _is_num(solar_flux_wm2) or solar_flux_wm2 < 10 or solar_flux_wm2 > 10000:
        return {"error": "The solar flux must be a number from ten to ten thousand."}
    if not _is_num(internal_heat_w) or internal_heat_w < 0 or internal_heat_w > 100000:
        return {"error": "The internal heat must be a number from zero to one hundred thousand."}
    if not _is_num(area_m2) or area_m2 < 0.1 or area_m2 > 10000:
        return {"error": "The area must be a number from one tenth to ten thousand."}
    if not _is_num(emissivity) or emissivity < 0.01 or emissivity > 1:
        return {"error": "The emissivity must be a number from one hundredth to one."}
    solar_input_w = _r5(solar_flux_wm2 * area_m2 * 0.5)
    total_heat_in_w = _r5(solar_input_w + internal_heat_w)
    equilibrium_temp_k = _r5((total_heat_in_w / (emissivity * 5.67e-8 * area_m2)) ** 0.25)
    radiator_area_m2 = _r5(total_heat_in_w / (emissivity * 5.67e-8 * equilibrium_temp_k ** 4))
    return {"solar_flux_wm2": solar_flux_wm2, "internal_heat_w": internal_heat_w, "area_m2": area_m2, "emissivity": emissivity, "solar_input_w": solar_input_w, "total_heat_in_w": total_heat_in_w, "equilibrium_temp_k": equilibrium_temp_k, "radiator_area_m2": radiator_area_m2}
def _inputs_phrase(inp):
    return f"a spacecraft thermal balance calculator with solar flux {_fmt(inp.get('solar_flux_wm2'))} watts per square metre, internal heat {_fmt(inp.get('internal_heat_w'))} watts, area {_fmt(inp.get('area_m2'))} square metres and emissivity {_fmt(inp.get('emissivity'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From solar flux {_fmt(inp.get('solar_flux_wm2'))} watts per square metre, internal heat {_fmt(inp.get('internal_heat_w'))} watts, area {_fmt(inp.get('area_m2'))} square metres and emissivity {_fmt(inp.get('emissivity'))}, the equilibrium temperature is {_fmt(res['equilibrium_temp_k'])} kelvin." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Solar input is the solar flux times the area times the absorptivity, which is {_fmt(res['solar_input_w'])} watts." , f"Total heat in is the solar input plus the internal heat, which is {_fmt(res['total_heat_in_w'])} watts." , f"Equilibrium temperature is the fourth root of the total heat over the emissivity times the radiation constant times the area, which is {_fmt(res['equilibrium_temp_k'])} kelvin." ]
def alt_line(inp, res):
    return f"Check the equilibrium temperature the other way: the fourth root of the total heat over the emissivity times the radiation constant times the area, which is {_fmt((res['total_heat_in_w'] / (res['emissivity'] * 5.67e-8 * res['area_m2'])) ** 0.25)}." 
def alt_agrees(inp, res):
    return abs(res["equilibrium_temp_k"] - ((res['total_heat_in_w'] / (res['emissivity'] * 5.67e-8 * res['area_m2'])) ** 0.25)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"solar input {_fmt(res['solar_input_w'])}", f"total heat in {_fmt(res['total_heat_in_w'])}", f"equilibrium temperature {_fmt(res['equilibrium_temp_k'])}", f"radiator area {_fmt(res['radiator_area_m2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(10, 10001) / 1
        if s > 1000:
            over += 1
    return f'100 seeded spacecraft thermal balance calculators: {over} above 1000 and {100 - over} at or under it.'

inputs = {'solar_flux_wm2': 1000, 'internal_heat_w': 500, 'area_m2': 10, 'emissivity': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

