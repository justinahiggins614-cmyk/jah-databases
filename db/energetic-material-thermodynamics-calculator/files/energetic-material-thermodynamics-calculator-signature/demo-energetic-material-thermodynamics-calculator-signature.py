"""Demo program for the Energetic Material Thermodynamics Calculator Database (energetic-material-thermodynamics-calculator-signature).
Run: python3 demo-energetic-material-thermodynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# energetic-material-thermodynamics-calculator-signature record 1: What An Energetic Material Thermodynamics Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    mass_g = inp.get("mass_g")
    if not _is_whole(mass_g) or mass_g < 1 or mass_g > 10000:
        return {"error": "The mass must be a whole number from one to ten thousand."}
    specific_heat = inp.get("specific_heat")
    if not _is_num(specific_heat) or specific_heat < 0.1 or specific_heat > 10:
        return {"error": "The specific heat must be a number from one tenth to ten."}
    temp_rise = inp.get("temp_rise")
    if not _is_whole(temp_rise) or temp_rise < 1 or temp_rise > 1000:
        return {"error": "The temperature rise must be a whole number from one to one thousand."}
    specific_energy = inp.get("specific_energy")
    if not _is_whole(specific_energy) or specific_energy < 100 or specific_energy > 10000:
        return {"error": "The specific energy must be a whole number from one hundred to ten thousand."}
    heat = _r5(mass_g * specific_heat * temp_rise)
    energy = _r5(mass_g * specific_energy)
    total = _r5(heat + energy)
    adiabatic_rise = _r5(specific_energy / specific_heat)
    return {"mass_g": int(mass_g), "specific_heat": specific_heat, "temp_rise": int(temp_rise), "specific_energy": int(specific_energy), "heat": heat, "energy": energy, "total": total, "adiabatic_rise": adiabatic_rise}
def _inputs_phrase(inp):
    return f"a energetic material thermodynamics calculator with mass {_fmt(inp.get('mass_g'))} grams, specific heat {_fmt(inp.get('specific_heat'))} joules per gram kelvin, temperature rise {_fmt(inp.get('temp_rise'))} kelvin and specific energy {_fmt(inp.get('specific_energy'))} joules per gram"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The heat is the mass times the specific heat times the temperature rise, which is {_fmt(res['heat'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The heat is the mass times the specific heat times the temperature rise, which is {_fmt(res['heat'])}.", f"The stored energy is the mass times the specific energy, which is {_fmt(res['energy'])}.", f"The total energy is the heat plus the stored energy, which is {_fmt(res['total'])}."]
def alt_line(inp, res):
    return f"Check the total energy the other way: the heat plus the stored energy, which is {_fmt(_r5(res['heat'] + res['energy']))}."
def alt_agrees(inp, res):
    return abs(res['total'] - (_r5(res['heat'] + res['energy']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"heat {_fmt(res['heat'])}", f"stored energy {_fmt(res['energy'])}", f"total energy {_fmt(res['total'])}", f"adiabatic rise {_fmt(res['adiabatic_rise'])}"]
def seeded_hundred():
    rng = random.Random(1393)
    over = 0
    for _ in range(100):
        mass_g = rng.randrange(1, 10001)
        specific_heat = rng.randrange(10, 1001) / 100
        temp_rise = rng.randrange(1, 1001)
        specific_energy = rng.randrange(100, 10001)
        s = calc_compute({'mass_g': mass_g, 'specific_heat': specific_heat, 'temp_rise': temp_rise, 'specific_energy': specific_energy})
        if s['heat'] > 50000:
            over += 1
    return f'100 seeded energetic material thermodynamics calculators: {over} with heat over fifty thousand and {100 - over} at or under it.'

inputs = {'mass_g': 100, 'specific_heat': 1, 'temp_rise': 50, 'specific_energy': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

