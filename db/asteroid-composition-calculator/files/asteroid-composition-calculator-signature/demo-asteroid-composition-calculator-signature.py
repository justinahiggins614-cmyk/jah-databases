"""Demo program for the Asteroid Composition Calculator Database (asteroid-composition-calculator-signature).
Run: python3 demo-asteroid-composition-calculator-signature.py
The calculator computes from the numbers given.
"""
# asteroid-composition-calculator-signature record 1: What An Asteroid Composition Calculator Is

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
    rock = inp.get("rock_pct")
    metal = inp.get("metal_pct")
    ice = inp.get("ice_pct")
    total = inp.get("total_mass_tonnes")
    if not _is_num(rock) or rock < 0 or rock > 100:
        return {"error": "The rock share must be a number from zero to one hundred."}
    if not _is_num(metal) or metal < 0 or metal > 100:
        return {"error": "The metal share must be a number from zero to one hundred."}
    if not _is_num(ice) or ice < 0 or ice > 100:
        return {"error": "The ice share must be a number from zero to one hundred."}
    if rock + metal + ice > 100:
        return {"error": "The rock, metal, and ice shares must add to no more than one hundred."}
    if not _is_num(total) or total <= 0 or total > 1000000000:
        return {"error": "The total mass must be a number greater than zero and no more than one billion."}
    other = _r5(100 - rock - metal - ice)
    rock_m = _r5(total * rock / 100)
    metal_m = _r5(total * metal / 100)
    ice_m = _r5(total * ice / 100)
    other_m = _r5(total * other / 100)
    density = _r5(100 / (rock / 3000 + metal / 8000 + ice / 1000 + other / 2000))
    return {"rock_pct": rock, "metal_pct": metal, "ice_pct": ice,
            "total_mass_tonnes": total, "other_pct": other,
            "rock_tonnes": rock_m, "metal_tonnes": metal_m,
            "ice_tonnes": ice_m, "other_tonnes": other_m,
            "density_kg_m3": density}
def _inputs_phrase(inp):
    return f"an asteroid of {_fmt(inp.get('total_mass_tonnes'))} tonnes, {_fmt(inp.get('rock_pct'))} percent rock, {_fmt(inp.get('metal_pct'))} percent metal, and {_fmt(inp.get('ice_pct'))} percent ice" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The rest is one hundred minus {_fmt(inp.get('rock_pct'))} minus {_fmt(inp.get('metal_pct'))} minus {_fmt(inp.get('ice_pct'))}, which is {_fmt(res['other_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The rest is one hundred minus {_fmt(inp.get('rock_pct'))} minus {_fmt(inp.get('metal_pct'))} minus {_fmt(inp.get('ice_pct'))}, which is {_fmt(res['other_pct'])}." , f"The rock mass is {_fmt(inp.get('total_mass_tonnes'))} times {_fmt(inp.get('rock_pct'))} over one hundred, which is {_fmt(res['rock_tonnes'])}." , f"The density is one hundred over the sum of each share over its material density, which is {_fmt(res['density_kg_m3'])}." ]
def alt_line(inp, res):
    return f"Check the shares the other way: the rock plus metal plus ice plus rest is {_fmt(_r5(res['rock_pct'] + res['metal_pct'] + res['ice_pct'] + res['other_pct']))}, which is one hundred." 
def alt_agrees(inp, res):
    return abs((res["rock_pct"] + res["metal_pct"] + res["ice_pct"] + res["other_pct"]) - 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"rest share {_fmt(res['other_pct'])}", f"rock mass {_fmt(res['rock_tonnes'])}", f"metal mass {_fmt(res['metal_tonnes'])}", f"ice mass {_fmt(res['ice_tonnes'])}", f"rest mass {_fmt(res['other_tonnes'])}", f"density {_fmt(res['density_kg_m3'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(0, 34)
        if r > 15:
            over += 1
    return f'100 seeded asteroids: {over} with a rock share over fifteen percent and {100 - over} at or under it.'

inputs = {'rock_pct': 30, 'metal_pct': 15, 'ice_pct': 5, 'total_mass_tonnes': 1000000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

