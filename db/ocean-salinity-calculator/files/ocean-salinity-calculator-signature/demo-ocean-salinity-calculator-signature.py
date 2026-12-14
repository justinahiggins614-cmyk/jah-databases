"""Demo program for the Ocean Salinity Calculator Database (ocean-salinity-calculator-signature).
Run: python3 demo-ocean-salinity-calculator-signature.py
The calculator computes from the numbers given.
"""
# ocean-salinity-calculator-signature record 1: What A Ocean Salinity Calculator Is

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
    salt = inp.get("salt_mass_g")
    water = inp.get("water_volume_l")
    if not _is_num(salt) or salt < 0 or salt > 100000:
        return {"error": "The salt mass must be a number from zero to one hundred thousand."}
    if not _is_num(water) or water <= 0 or water > 100000:
        return {"error": "The water volume must be a number greater than zero and no more than one hundred thousand."}
    total = _r5((salt + water * 1000) / 1000)
    sal = _r5(salt / (salt + water * 1000) * 1000)
    pct = _r5(sal / 10)
    per_l = _r5(salt / water)
    return {"salt_mass_g": salt, "water_volume_l": water,
            "total_mass_kg": total, "salinity_ppt": sal,
            "salt_pct": pct, "salt_per_litre_g": per_l}
def _inputs_phrase(inp):
    return f"a sea with {_fmt(inp.get('salt_mass_g'))} grams of salt in {_fmt(inp.get('water_volume_l'))} litres of water" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total mass is {_fmt(inp.get('salt_mass_g'))} plus {_fmt(inp.get('water_volume_l'))} times one thousand, over one thousand, which is {_fmt(res['total_mass_kg'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total mass is {_fmt(inp.get('salt_mass_g'))} plus {_fmt(inp.get('water_volume_l'))} times one thousand, over one thousand, which is {_fmt(res['total_mass_kg'])}." , f"The salinity is {_fmt(inp.get('salt_mass_g'))} over {_fmt(inp.get('salt_mass_g'))} plus {_fmt(inp.get('water_volume_l'))} times one thousand, times one thousand, which is {_fmt(res['salinity_ppt'])}." , f"The salt percent is {_fmt(res['salinity_ppt'])} over ten, which is {_fmt(res['salt_pct'])}." ]
def alt_line(inp, res):
    return f"Check the salt percent the other way: the salt percent times ten is {_fmt(_r5(res['salt_pct'] * 10))}, near the salinity." 
def alt_agrees(inp, res):
    return abs(res["salt_pct"] * 10 - res["salinity_ppt"]) <= 0.0001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total mass {_fmt(res['total_mass_kg'])}", f"salinity {_fmt(res['salinity_ppt'])}", f"salt in percent {_fmt(res['salt_pct'])}", f"salt per litre {_fmt(res['salt_per_litre_g'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        salt = rng.randrange(0, 10000001) / 100
        water = rng.randrange(1, 10000001) / 100
        if salt / (salt + water * 1000) * 1000 > 35:
            over += 1
    return f'100 seeded seas: {over} saltier than thirty-five parts per thousand and {100 - over} at or under it.'

inputs = {'salt_mass_g': 3500, 'water_volume_l': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

