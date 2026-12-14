"""Demo program for the Ice Sheet Modeling Calculator Database (ice-sheet-modeling-calculator-signature).
Run: python3 demo-ice-sheet-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# ice-sheet-modeling-calculator-signature record 1: What An Ice Sheet Modeling Calculator Is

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
    area_km2 = inp.get("area_km2")
    thickness_m = inp.get("thickness_m")
    smb_myr = inp.get("smb_myr")
    if not _is_num(area_km2) or area_km2 <= 0 or area_km2 > 10000000:
        return {"error": "The area must be a number greater than zero and no more than ten million."}
    if not _is_num(thickness_m) or thickness_m <= 0 or thickness_m > 4000:
        return {"error": "The thickness must be a number greater than zero and no more than four thousand."}
    if not _is_num(smb_myr) or smb_myr < -5 or smb_myr > 5:
        return {"error": "The surface mass balance must be a number from minus five to five."}
    volume_km3 = _r5(area_km2 * thickness_m / 1000)
    mass_gt = _r5(volume_km3 * 0.917)
    sea_level_mm = _r5(mass_gt / 360)
    annual_balance_gt = _r5(area_km2 * smb_myr * 0.917 / 1000)
    return {"area_km2": area_km2, "thickness_m": thickness_m, "smb_myr": smb_myr, "volume_km3": volume_km3, "mass_gt": mass_gt, "sea_level_mm": sea_level_mm, "annual_balance_gt": annual_balance_gt}
def _inputs_phrase(inp):
    return f"a ice sheet modeling with {_fmt(inp.get('area_km2'))} square kilometres, {_fmt(inp.get('thickness_m'))} metres and {_fmt(inp.get('smb_myr'))} metres per year" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The volume is the area times the thickness over a thousand, which is {_fmt(res['volume_km3'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The volume is the area times the thickness over a thousand, which is {_fmt(res['volume_km3'])}" , f"The mass is the volume times the ice density share, which is {_fmt(res['mass_gt'])}" , f"The sea level equivalent is the mass over three hundred sixty, which is {_fmt(res['sea_level_mm'])}" ]
def alt_line(inp, res):
    return f"Check the mass the other way: the sea level equivalent times three hundred sixty is {_fmt(_r5(res['sea_level_mm'] * 360))}, which is the mass." 
def alt_agrees(inp, res):
    return abs(res["mass_gt"] - res["sea_level_mm"] * 360) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"volume {_fmt(res['volume_km3'])}", f"mass {_fmt(res['mass_gt'])}", f"sea level equivalent {_fmt(res['sea_level_mm'])}", f"annual balance {_fmt(res['annual_balance_gt'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['area_km2'] = rng.randrange(int(100 * 100), int(10000000 * 100) + 1) / 100.0
        d['thickness_m'] = rng.randrange(int(10 * 100), int(4000 * 100) + 1) / 100.0
        d['smb_myr'] = rng.randrange(int(-5 * 100), int(5 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['volume_km3'] > 2000000.0:
            over += 1
    return f'100 seeded ice sheet modeling: {over} with volume over {_fmt(2000000.0)} and {100 - over} at or under it.'

inputs = {'area_km2': 1000000, 'thickness_m': 2000, 'smb_myr': 0.3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

