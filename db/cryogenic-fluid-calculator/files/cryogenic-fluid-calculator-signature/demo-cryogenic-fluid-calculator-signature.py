"""Demo program for the Cryogenic Fluid Calculator Database (cryogenic-fluid-calculator-signature).
Run: python3 demo-cryogenic-fluid-calculator-signature.py
The calculator computes from the numbers given.
"""
# cryogenic-fluid-calculator-signature record 1: What A Cryogenic Fluid Calculator Is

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
    temp_k = inp.get("temp_k")
    volume_m3 = inp.get("volume_m3")
    boiloff_pct_day = inp.get("boiloff_pct_day")
    if not _is_num(mass_kg) or mass_kg < 1 or mass_kg > 1000000:
        return {"error": "The mass must be a number from one to one million."}
    if not _is_num(temp_k) or temp_k < 1 or temp_k > 300:
        return {"error": "The temperature must be a number from one to three hundred."}
    if not _is_num(volume_m3) or volume_m3 < 0.01 or volume_m3 > 100000:
        return {"error": "The volume must be a number from one hundredth to one hundred thousand."}
    if not _is_num(boiloff_pct_day) or boiloff_pct_day < 0.01 or boiloff_pct_day > 100:
        return {"error": "The boil-off rate must be a number from one hundredth to one hundred."}
    density_kgm3 = _r5(mass_kg / volume_m3)
    boiloff_kg_day = _r5(mass_kg * boiloff_pct_day / 100)
    heat_leak_w = _r5(boiloff_kg_day * 445000 / 86400)
    remaining_kg = _r5(mass_kg - boiloff_kg_day * 30)
    return {"mass_kg": mass_kg, "temp_k": temp_k, "volume_m3": volume_m3, "boiloff_pct_day": boiloff_pct_day, "density_kgm3": density_kgm3, "boiloff_kg_day": boiloff_kg_day, "heat_leak_w": heat_leak_w, "remaining_kg": remaining_kg}
def _inputs_phrase(inp):
    return f"a cryogenic fluid calculator with mass {_fmt(inp.get('mass_kg'))} kilograms, temperature {_fmt(inp.get('temp_k'))} kelvin, volume {_fmt(inp.get('volume_m3'))} cubic metres and boil-off rate {_fmt(inp.get('boiloff_pct_day'))} percent per day" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From mass {_fmt(inp.get('mass_kg'))} kilograms, temperature {_fmt(inp.get('temp_k'))} kelvin, volume {_fmt(inp.get('volume_m3'))} cubic metres and boil-off rate {_fmt(inp.get('boiloff_pct_day'))} percent per day, the density is {_fmt(res['density_kgm3'])} kilograms per cubic metre." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Density is the mass over the volume, which is {_fmt(res['density_kgm3'])} kilograms per cubic metre." , f"Boil-off per day is the mass times the boil-off rate, which is {_fmt(res['boiloff_kg_day'])} kilograms per day." , f"Heat leak is the boil-off times the latent heat over the seconds in a day, which is {_fmt(res['heat_leak_w'])} watts." ]
def alt_line(inp, res):
    return f"Check the density the other way: the mass over the volume, which is {_fmt(res['mass_kg'] / res['volume_m3'])}." 
def alt_agrees(inp, res):
    return abs(res["density_kgm3"] - (res['mass_kg'] / res['volume_m3'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"density {_fmt(res['density_kgm3'])}", f"boil-off per day {_fmt(res['boiloff_kg_day'])}", f"heat leak {_fmt(res['heat_leak_w'])}", f"remaining mass {_fmt(res['remaining_kg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 1000001) / 1
        if s > 1000:
            over += 1
    return f'100 seeded cryogenic fluid calculators: {over} above 1000 and {100 - over} at or under it.'

inputs = {'mass_kg': 1000, 'temp_k': 20, 'volume_m3': 14, 'boiloff_pct_day': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

