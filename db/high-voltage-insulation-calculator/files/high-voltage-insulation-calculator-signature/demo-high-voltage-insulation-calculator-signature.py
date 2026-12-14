"""Demo program for the High Voltage Insulation Calculator Database (high-voltage-insulation-calculator-signature).
Run: python3 demo-high-voltage-insulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# high-voltage-insulation-calculator-signature record 1: What A High Voltage Insulation Calculator Is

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
    voltage_kv = inp.get("voltage_kv")
    thickness_mm = inp.get("thickness_mm")
    dielectric_strength_kv_mm = inp.get("dielectric_strength_kv_mm")
    area_cm2 = inp.get("area_cm2")
    er = inp.get("er")
    if not _is_num(voltage_kv) or voltage_kv <= 0 or voltage_kv > 1000:
        return {"error": "The voltage must be a number greater than zero and no more than one thousand."}
    if not _is_num(thickness_mm) or thickness_mm <= 0 or thickness_mm > 100:
        return {"error": "The thickness must be a number greater than zero and no more than one hundred."}
    if not _is_num(dielectric_strength_kv_mm) or dielectric_strength_kv_mm <= 0 or dielectric_strength_kv_mm > 100:
        return {"error": "The dielectric strength must be a number greater than zero and no more than one hundred."}
    if not _is_num(area_cm2) or area_cm2 <= 0 or area_cm2 > 10000:
        return {"error": "The area must be a number greater than zero and no more than ten thousand."}
    if not _is_num(er) or er <= 0 or er > 12:
        return {"error": "The relative permittivity must be a number greater than zero and no more than twelve."}
    electric_field_kv_mm = _r5(voltage_kv / thickness_mm)
    breakdown_voltage_kv = _r5(dielectric_strength_kv_mm * thickness_mm)
    safety_factor = _r5(breakdown_voltage_kv / voltage_kv)
    capacitance_pf = _r5(8.854 * er * area_cm2 / (thickness_mm / 10))
    return {"voltage_kv": voltage_kv, "thickness_mm": thickness_mm, "dielectric_strength_kv_mm": dielectric_strength_kv_mm, "area_cm2": area_cm2, "er": er, "electric_field_kv_mm": electric_field_kv_mm, "breakdown_voltage_kv": breakdown_voltage_kv, "safety_factor": safety_factor, "capacitance_pf": capacitance_pf}
def _inputs_phrase(inp):
    return f"a high voltage insulation with {_fmt(inp.get('voltage_kv'))} kilovolts, {_fmt(inp.get('thickness_mm'))} millimetres, {_fmt(inp.get('dielectric_strength_kv_mm'))} kilovolts per millimetre, {_fmt(inp.get('area_cm2'))} square centimetres and {_fmt(inp.get('er'))} relative" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The electric field is the voltage over the thickness, which is {_fmt(res['electric_field_kv_mm'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The electric field is the voltage over the thickness, which is {_fmt(res['electric_field_kv_mm'])}" , f"The breakdown voltage is the dielectric strength times the thickness, which is {_fmt(res['breakdown_voltage_kv'])}" , f"The safety factor is the breakdown voltage over the working voltage, which is {_fmt(res['safety_factor'])}" ]
def alt_line(inp, res):
    return f"Check the safety factor the other way: the breakdown voltage over the working voltage is {_fmt(_r5(res['breakdown_voltage_kv'] / res['voltage_kv']))}, which is the safety factor." 
def alt_agrees(inp, res):
    return abs(res["safety_factor"] - res["breakdown_voltage_kv"] / res["voltage_kv"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"electric field {_fmt(res['electric_field_kv_mm'])}", f"breakdown voltage {_fmt(res['breakdown_voltage_kv'])}", f"safety factor {_fmt(res['safety_factor'])}", f"capacitance {_fmt(res['capacitance_pf'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['voltage_kv'] = rng.randrange(int(0.1 * 100), int(1000 * 100) + 1) / 100.0
        d['thickness_mm'] = rng.randrange(int(0.1 * 100), int(100 * 100) + 1) / 100.0
        d['dielectric_strength_kv_mm'] = rng.randrange(int(0.1 * 100), int(100 * 100) + 1) / 100.0
        d['area_cm2'] = rng.randrange(int(0.1 * 100), int(10000 * 100) + 1) / 100.0
        d['er'] = rng.randrange(int(1 * 100), int(12 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['electric_field_kv_mm'] > 2.0:
            over += 1
    return f'100 seeded high voltage insulation: {over} with electric field over {_fmt(2.0)} and {100 - over} at or under it.'

inputs = {'voltage_kv': 10, 'thickness_mm': 5, 'dielectric_strength_kv_mm': 20, 'area_cm2': 100, 'er': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

