"""Demo program for the Thermal Protection System Calculator Database (thermal-protection-system-calculator-signature).
Run: python3 demo-thermal-protection-system-calculator-signature.py
The calculator computes from the numbers given.
"""
# thermal-protection-system-calculator-signature record 1: What A Thermal Protection System Calculator Is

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
    heat_flux_kw_m2 = inp.get("heat_flux_kw_m2")
    area_m2 = inp.get("area_m2")
    thickness_cm = inp.get("thickness_cm")
    conductivity_wmk = inp.get("conductivity_wmk")
    if not _is_num(heat_flux_kw_m2) or heat_flux_kw_m2 < 1 or heat_flux_kw_m2 > 1000:
        return {"error": "The heat flux must be a number from one to one thousand."}
    if not _is_num(area_m2) or area_m2 < 0.1 or area_m2 > 10000:
        return {"error": "The area must be a number from one tenth to ten thousand."}
    if not _is_num(thickness_cm) or thickness_cm < 0.1 or thickness_cm > 100:
        return {"error": "The thickness must be a number from one tenth to one hundred."}
    if not _is_num(conductivity_wmk) or conductivity_wmk < 0.01 or conductivity_wmk > 100:
        return {"error": "The conductivity must be a number from one hundredth to one hundred."}
    heat_conducted_kw = _r5(conductivity_wmk * area_m2 * (heat_flux_kw_m2 * 1000 * (thickness_cm / 100) / conductivity_wmk) / (thickness_cm / 100) / 1000)
    temp_drop_k = _r5(heat_flux_kw_m2 * 1000 * (thickness_cm / 100) / conductivity_wmk)
    insulation_mass_kg = _r5(100 * area_m2 * (thickness_cm / 100))
    required_thickness_cm = _r5(conductivity_wmk * 500 / (heat_flux_kw_m2 * 1000) * 100)
    return {"heat_flux_kw_m2": heat_flux_kw_m2, "area_m2": area_m2, "thickness_cm": thickness_cm, "conductivity_wmk": conductivity_wmk, "heat_conducted_kw": heat_conducted_kw, "temp_drop_k": temp_drop_k, "insulation_mass_kg": insulation_mass_kg, "required_thickness_cm": required_thickness_cm}
def _inputs_phrase(inp):
    return f"a thermal protection system calculator with heat flux {_fmt(inp.get('heat_flux_kw_m2'))} kilowatts per square metre, area {_fmt(inp.get('area_m2'))} square metres, thickness {_fmt(inp.get('thickness_cm'))} centimetres and conductivity {_fmt(inp.get('conductivity_wmk'))} watts per metre kelvin" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From heat flux {_fmt(inp.get('heat_flux_kw_m2'))} kilowatts per square metre, area {_fmt(inp.get('area_m2'))} square metres, thickness {_fmt(inp.get('thickness_cm'))} centimetres and conductivity {_fmt(inp.get('conductivity_wmk'))} watts per metre kelvin, the heat conducted is {_fmt(res['heat_conducted_kw'])} kilowatts." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Heat conducted is the conductivity times the area times the temperature drop over the thickness, which is {_fmt(res['heat_conducted_kw'])} kilowatts." , f"Temperature drop is the flux over the area times the thickness over the conductivity, which is {_fmt(res['temp_drop_k'])} kelvin." , f"Insulation mass is the density times the area times the thickness, which is {_fmt(res['insulation_mass_kg'])} kilograms." ]
def alt_line(inp, res):
    return f"Check the heat conducted the other way: the conductivity times the area times the temperature drop over the thickness, which is {_fmt(res['conductivity_wmk'] * res['area_m2'] * (res['heat_flux_kw_m2'] * 1000 * (res['thickness_cm'] / 100) / res['conductivity_wmk']) / (res['thickness_cm'] / 100) / 1000)}." 
def alt_agrees(inp, res):
    return abs(res["heat_conducted_kw"] - (res['conductivity_wmk'] * res['area_m2'] * (res['heat_flux_kw_m2'] * 1000 * (res['thickness_cm'] / 100) / res['conductivity_wmk']) / (res['thickness_cm'] / 100) / 1000)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"heat conducted {_fmt(res['heat_conducted_kw'])}", f"temperature drop {_fmt(res['temp_drop_k'])}", f"insulation mass {_fmt(res['insulation_mass_kg'])}", f"required thickness {_fmt(res['required_thickness_cm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 1001) / 1
        if s > 10:
            over += 1
    return f'100 seeded thermal protection system calculators: {over} above 10 and {100 - over} at or under it.'

inputs = {'heat_flux_kw_m2': 10, 'area_m2': 10, 'thickness_cm': 10, 'conductivity_wmk': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

