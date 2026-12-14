"""Demo program for the Nanoscale Physics Calculator Database (nanoscale-physics-calculator-signature).
Run: python3 demo-nanoscale-physics-calculator-signature.py
The calculator computes from the numbers given.
"""
# nanoscale-physics-calculator-signature record 1: What A Nanoscale Physics Calculator Is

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
    length_nm = inp.get("length_nm")
    if not _is_whole(length_nm) or length_nm < 1 or length_nm > 1000:
        return {"error": "The length must be a whole number from one to one thousand."}
    mass_factor = inp.get("mass_factor")
    if not _is_num(mass_factor) or mass_factor < 0.1 or mass_factor > 10:
        return {"error": "The mass factor must be a number from one tenth to ten."}
    temp_k = inp.get("temp_k")
    if not _is_whole(temp_k) or temp_k < 1 or temp_k > 1000:
        return {"error": "The temperature must be a whole number from one to one thousand."}
    energy_ev = inp.get("energy_ev")
    if not _is_num(energy_ev) or energy_ev < 0.01 or energy_ev > 100:
        return {"error": "The energy must be a number from one hundredth to one hundred."}
    wavelength = _r5(1.226 / math.sqrt(energy_ev * mass_factor))
    thermal = _r5(0.00008617 * temp_k)
    confinement = _r5(0.376 / (length_nm * length_nm * mass_factor))
    ratio = _r5(energy_ev / thermal)
    return {"length_nm": int(length_nm), "mass_factor": mass_factor, "temp_k": int(temp_k), "energy_ev": energy_ev, "wavelength": wavelength, "thermal": thermal, "confinement": confinement, "ratio": ratio}
def _inputs_phrase(inp):
    return f"a nanoscale physics calculator with length {_fmt(inp.get('length_nm'))} nanometres, mass factor {_fmt(inp.get('mass_factor'))} factor, temperature {_fmt(inp.get('temp_k'))} kelvin and energy {_fmt(inp.get('energy_ev'))} electronvolts"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavelength is one point two two six over the square root of the energy times the mass factor, which is {_fmt(res['wavelength'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wavelength is one point two two six over the square root of the energy times the mass factor, which is {_fmt(res['wavelength'])}.", f"The thermal energy is eight point six one seven hundred-thousandths times the temperature, which is {_fmt(res['thermal'])}.", f"The confinement energy is zero point three seven six over the length squared times the mass factor, which is {_fmt(res['confinement'])}."]
def alt_line(inp, res):
    return f"Check the energy ratio the other way: the energy over the thermal energy, which is {_fmt(_r5(res['energy_ev'] / res['thermal']))}."
def alt_agrees(inp, res):
    return abs(res['ratio'] - (_r5(res['energy_ev'] / res['thermal']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wavelength {_fmt(res['wavelength'])}", f"thermal energy {_fmt(res['thermal'])}", f"confinement energy {_fmt(res['confinement'])}", f"energy ratio {_fmt(res['ratio'])}"]
def seeded_hundred():
    rng = random.Random(1378)
    over = 0
    for _ in range(100):
        length_nm = rng.randrange(1, 1001)
        mass_factor = rng.randrange(10, 1001) / 100
        temp_k = rng.randrange(1, 1001)
        energy_ev = rng.randrange(1, 10001) / 100
        s = calc_compute({'length_nm': length_nm, 'mass_factor': mass_factor, 'temp_k': temp_k, 'energy_ev': energy_ev})
        if s['wavelength'] > 0.5:
            over += 1
    return f'100 seeded nanoscale physics calculators: {over} with wavelength over one half and {100 - over} at or under it.'

inputs = {'length_nm': 100, 'mass_factor': 1, 'temp_k': 300, 'energy_ev': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

