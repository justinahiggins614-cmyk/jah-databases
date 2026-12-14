"""Demo program for the Geochemical Modeling Calculator Database (geochemical-modeling-calculator-signature).
Run: python3 demo-geochemical-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# geochemical-modeling-calculator-signature record 1: What A Geochemical Modeling Calculator Is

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
    conc_mg_l = inp.get("conc_mg_l")
    volume_l = inp.get("volume_l")
    molar_mass = inp.get("molar_mass")
    dilution_l = inp.get("dilution_l")
    if not _is_num(conc_mg_l) or conc_mg_l <= 0 or conc_mg_l > 10000:
        return {"error": "The concentration must be a number greater than zero and no more than ten thousand."}
    if not _is_num(volume_l) or volume_l <= 0 or volume_l > 1000000:
        return {"error": "The volume must be a number greater than zero and no more than one million."}
    if not _is_num(molar_mass) or molar_mass <= 0 or molar_mass > 500:
        return {"error": "The molar mass must be a number greater than zero and no more than five hundred."}
    if not _is_num(dilution_l) or dilution_l < 0 or dilution_l > 1000000:
        return {"error": "The dilution volume must be a number from zero to one million."}
    mass_mg = _r5(conc_mg_l * volume_l)
    mass_g = _r5(mass_mg / 1000)
    moles = _r5(mass_g / molar_mass)
    final_conc_mg_l = _r5(mass_mg / (volume_l + dilution_l))
    return {"conc_mg_l": conc_mg_l, "volume_l": volume_l, "molar_mass": molar_mass, "dilution_l": dilution_l, "mass_mg": mass_mg, "mass_g": mass_g, "moles": moles, "final_conc_mg_l": final_conc_mg_l}
def _inputs_phrase(inp):
    return f"a geochemical modeling with {_fmt(inp.get('conc_mg_l'))} milligrams per litre, {_fmt(inp.get('volume_l'))} litres, {_fmt(inp.get('molar_mass'))} grams per mole and {_fmt(inp.get('dilution_l'))} litres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mass is the concentration times the volume, which is {_fmt(res['mass_mg'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mass is the concentration times the volume, which is {_fmt(res['mass_mg'])}" , f"The mass in grams is the mass over a thousand, which is {_fmt(res['mass_g'])}" , f"The moles is the mass in grams over the molar mass, which is {_fmt(res['moles'])}" ]
def alt_line(inp, res):
    return f"Check the mass in grams the other way: the mass over a thousand is {_fmt(_r5(res['mass_mg'] / 1000))}, which is the mass in grams." 
def alt_agrees(inp, res):
    return abs(res["mass_g"] - res["mass_mg"] / 1000) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mass {_fmt(res['mass_mg'])}", f"mass in grams {_fmt(res['mass_g'])}", f"moles {_fmt(res['moles'])}", f"final concentration {_fmt(res['final_conc_mg_l'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['conc_mg_l'] = rng.randrange(int(0.01 * 100), int(10000 * 100) + 1) / 100.0
        d['volume_l'] = rng.randrange(int(1 * 100), int(1000000 * 100) + 1) / 100.0
        d['molar_mass'] = rng.randrange(int(1 * 100), int(500 * 100) + 1) / 100.0
        d['dilution_l'] = rng.randrange(int(0 * 100), int(1000000 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['mass_mg'] > 100000.0:
            over += 1
    return f'100 seeded geochemical modeling: {over} with mass over {_fmt(100000.0)} and {100 - over} at or under it.'

inputs = {'conc_mg_l': 50, 'volume_l': 2000, 'molar_mass': 100, 'dilution_l': 8000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

