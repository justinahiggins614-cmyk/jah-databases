"""Demo program for the Propellant Tank Calculator Database (propellant-tank-calculator-signature).
Run: python3 demo-propellant-tank-calculator-signature.py
The calculator computes from the numbers given.
"""
# propellant-tank-calculator-signature record 1: What A Propellant Tank Calculator Is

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
    mass_kg = inp.get("mass_kg")
    density_kgm3 = inp.get("density_kgm3")
    pressure_kpa = inp.get("pressure_kpa")
    safety_factor = inp.get("safety_factor")
    if not _is_whole(mass_kg) or mass_kg < 10 or mass_kg > 1000000:
        return {"error": "The propellant mass must be a whole number from ten to one million."}
    if not _is_num(density_kgm3) or density_kgm3 < 10 or density_kgm3 > 10000:
        return {"error": "The density must be a number from ten to ten thousand."}
    if not _is_whole(pressure_kpa) or pressure_kpa < 10 or pressure_kpa > 100000:
        return {"error": "The pressure must be a whole number from ten to one hundred thousand."}
    if not _is_num(safety_factor) or safety_factor < 0.5 or safety_factor > 10:
        return {"error": "The safety factor must be a number from one half to ten."}
    volume_m3 = _r5(mass_kg / density_kgm3)
    radius_m = _r5((3 * volume_m3 / (4 * math.pi)) ** (1 / 3))
    wall_thickness_mm = _r5(pressure_kpa * 1000 * radius_m / (2 * 200000000) * safety_factor * 1000)
    tank_mass_kg = _r5(4 * math.pi * radius_m * radius_m * (wall_thickness_mm / 1000) * 2700)
    return {"mass_kg": int(mass_kg), "density_kgm3": density_kgm3, "pressure_kpa": int(pressure_kpa), "safety_factor": safety_factor, "volume_m3": volume_m3, "radius_m": radius_m, "wall_thickness_mm": wall_thickness_mm, "tank_mass_kg": tank_mass_kg}
def _inputs_phrase(inp):
    return f"a propellant tank calculator with propellant mass {_fmt(inp.get('mass_kg'))} kilograms, density {_fmt(inp.get('density_kgm3'))} kilograms per cubic metre, pressure {_fmt(inp.get('pressure_kpa'))} kilopascals and safety factor {_fmt(inp.get('safety_factor'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From propellant mass {_fmt(inp.get('mass_kg'))} kilograms, density {_fmt(inp.get('density_kgm3'))} kilograms per cubic metre, pressure {_fmt(inp.get('pressure_kpa'))} kilopascals and safety factor {_fmt(inp.get('safety_factor'))}, the volume is {_fmt(res['volume_m3'])} cubic metres." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Volume is the mass over the density, which is {_fmt(res['volume_m3'])} cubic metres." , f"Radius is the cube root of three times the volume over four pi, which is {_fmt(res['radius_m'])} metres." , f"Wall thickness is the pressure times the radius over twice the allowable stress times the safety factor, which is {_fmt(res['wall_thickness_mm'])} millimetres." ]
def alt_line(inp, res):
    return f"Check the volume the other way: the mass over the density, which is {_fmt(res['mass_kg'] / res['density_kgm3'])}." 
def alt_agrees(inp, res):
    return abs(res["volume_m3"] - (res['mass_kg'] / res['density_kgm3'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"volume {_fmt(res['volume_m3'])}", f"radius {_fmt(res['radius_m'])}", f"wall thickness {_fmt(res['wall_thickness_mm'])}", f"tank mass {_fmt(res['tank_mass_kg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(10, 1000001)
        if s > 10000:
            over += 1
    return f'100 seeded propellant tank calculators: {over} above 10000 and {100 - over} at or under it.'

inputs = {'mass_kg': 10000, 'density_kgm3': 70, 'pressure_kpa': 1000, 'safety_factor': 1.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

