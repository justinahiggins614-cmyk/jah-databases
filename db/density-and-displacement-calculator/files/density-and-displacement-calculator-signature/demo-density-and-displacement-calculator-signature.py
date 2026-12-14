"""Demo program for the Density and Displacement Calculator Database (density-and-displacement-calculator-signature).
Run: python3 demo-density-and-displacement-calculator-signature.py
The calculator computes from the numbers given.
"""
# density-and-displacement-calculator-signature record 1: What A Density and Displacement Calculator Is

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
    mass = inp.get("mass")
    volume = inp.get("volume")
    if not _is_num(mass) or mass < 0 or mass > 1000000:
        return {"error": "The mass must be a number from 0 to 1000000."}
    if not _is_num(volume) or volume < 0.1 or volume > 1000000:
        return {"error": "The volume must be a number from 0.1 to 1000000."}
    density_u = mass / volume
    density = _r5(density_u)
    double_mass = _r5(density_u * 2 * volume)
    return {"mass": mass, "volume": volume, "density": density, "double_mass": double_mass}
def _inputs_phrase(inp):
    return f"a density and displacement calculator with mass {_fmt(inp.get('mass'))} and volume {_fmt(inp.get('volume'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The density is {_fmt(res['density'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The density is {_fmt(res['density'])}.", f"The volume is {_fmt(res['volume'])}.", f"The mass is {_fmt(res['mass'])}."]
def alt_line(inp, res):
    return f"Check the density the other way: the density times the volume is {_fmt(_r5(res['density'] * res['volume']))}, which is the mass."
def alt_agrees(inp, res):
    return abs(res["density"] * res["volume"] - res["mass"]) <= 0.01 * max(1.0, abs(res["mass"]))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"density {_fmt(res['density'])}", f"volume {_fmt(res['volume'])}", f"mass {_fmt(res['mass'])}", f"mass at double volume {_fmt(res['double_mass'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['mass'] = rng.randrange(0, 100000000 + 1) / 100
        inp['volume'] = rng.randrange(10, 100000000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['density'] > 2:
            over += 1
    return f'100 seeded density and displacement calculators: {over} with density over 2 and {100 - over} at or under it.'

inputs = {'mass': 50, 'volume': 25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

