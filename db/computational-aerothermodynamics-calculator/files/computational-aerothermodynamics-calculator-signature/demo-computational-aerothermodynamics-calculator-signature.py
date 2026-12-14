"""Demo program for the Computational Aerothermodynamics Calculator Database (computational-aerothermodynamics-calculator-signature).
Run: python3 demo-computational-aerothermodynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-aerothermodynamics-calculator-signature record 1: What A Computational Aerothermodynamics Calculator Is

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
    mach = inp.get("mach")
    temp_k = inp.get("temp_k")
    density_kgm3 = inp.get("density_kgm3")
    nose_radius_m = inp.get("nose_radius_m")
    if not _is_num(mach) or mach < 1 or mach > 50:
        return {"error": "The Mach number must be a number from one to fifty."}
    if not _is_num(temp_k) or temp_k < 100 or temp_k > 1000:
        return {"error": "The temperature must be a number from one hundred to one thousand."}
    if not _is_num(density_kgm3) or density_kgm3 < 0.001 or density_kgm3 > 10:
        return {"error": "The density must be a number from one thousandth to ten."}
    if not _is_num(nose_radius_m) or nose_radius_m < 0.01 or nose_radius_m > 10:
        return {"error": "The nose radius must be a number from one hundredth to ten."}
    heat_flux_wcm2 = _r5(1.7415e-8 * math.sqrt(density_kgm3 / nose_radius_m) * (mach * math.sqrt(1.4 * 287.05 * temp_k)) ** 3)
    stagnation_temp_k = _r5(temp_k * (1 + (1.4 - 1) / 2 * mach * mach))
    dynamic_pressure_pa = _r5(0.5 * density_kgm3 * (mach * math.sqrt(1.4 * 287.05 * temp_k)) * (mach * math.sqrt(1.4 * 287.05 * temp_k)))
    total_energy_mjkg = _r5((mach * math.sqrt(1.4 * 287.05 * temp_k)) ** 2 / 2 / 1000000)
    return {"mach": mach, "temp_k": temp_k, "density_kgm3": density_kgm3, "nose_radius_m": nose_radius_m, "heat_flux_wcm2": heat_flux_wcm2, "stagnation_temp_k": stagnation_temp_k, "dynamic_pressure_pa": dynamic_pressure_pa, "total_energy_mjkg": total_energy_mjkg}
def _inputs_phrase(inp):
    return f"a computational aerothermodynamics calculator with mach number {_fmt(inp.get('mach'))}, temperature {_fmt(inp.get('temp_k'))} kelvin, density {_fmt(inp.get('density_kgm3'))} kilograms per cubic metre and nose radius {_fmt(inp.get('nose_radius_m'))} metres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From mach number {_fmt(inp.get('mach'))}, temperature {_fmt(inp.get('temp_k'))} kelvin, density {_fmt(inp.get('density_kgm3'))} kilograms per cubic metre and nose radius {_fmt(inp.get('nose_radius_m'))} metres, the stagnation heat flux is {_fmt(res['heat_flux_wcm2'])} watts per square centimetre." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Stagnation heat flux is the Sutton-Graves constant times the root of the density over the nose radius times the velocity cubed, which is {_fmt(res['heat_flux_wcm2'])} watts per square centimetre." , f"Stagnation temperature is the temperature times one plus the heat-ratio term times the Mach number squared, which is {_fmt(res['stagnation_temp_k'])} kelvin." , f"Dynamic pressure is half the density times the velocity squared, which is {_fmt(res['dynamic_pressure_pa'])} pascals." ]
def alt_line(inp, res):
    return f"Check the stagnation heat flux the other way: the Sutton-Graves constant times the root of the density over the nose radius times the velocity cubed, which is {_fmt(1.7415e-8 * math.sqrt(res['density_kgm3'] / res['nose_radius_m']) * (res['mach'] * math.sqrt(1.4 * 287.05 * res['temp_k'])) ** 3)}." 
def alt_agrees(inp, res):
    return abs(res["heat_flux_wcm2"] - (1.7415e-8 * math.sqrt(res['density_kgm3'] / res['nose_radius_m']) * (res['mach'] * math.sqrt(1.4 * 287.05 * res['temp_k'])) ** 3)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"stagnation heat flux {_fmt(res['heat_flux_wcm2'])}", f"stagnation temperature {_fmt(res['stagnation_temp_k'])}", f"dynamic pressure {_fmt(res['dynamic_pressure_pa'])}", f"total energy {_fmt(res['total_energy_mjkg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 51) / 1
        if s > 10:
            over += 1
    return f'100 seeded computational aerothermodynamics calculators: {over} above 10 and {100 - over} at or under it.'

inputs = {'mach': 10, 'temp_k': 300, 'density_kgm3': 0.01, 'nose_radius_m': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

