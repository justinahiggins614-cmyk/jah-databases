"""Demo program for the Lagrange Point Calculator Database (lagrange-point-calculator-signature).
Run: python3 demo-lagrange-point-calculator-signature.py
The calculator computes from the numbers given.
"""
# lagrange-point-calculator-signature record 1: What A Lagrange Point Calculator Is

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
    primary_mass_e24 = inp.get("primary_mass_e24")
    secondary_mass_e24 = inp.get("secondary_mass_e24")
    separation_mkm = inp.get("separation_mkm")
    if not _is_num(primary_mass_e24) or primary_mass_e24 < 100 or primary_mass_e24 > 10000000:
        return {"error": "The primary mass must be a number from one hundred to ten million."}
    if not _is_num(secondary_mass_e24) or secondary_mass_e24 < 0.01 or secondary_mass_e24 > 10000:
        return {"error": "The secondary mass must be a number from one hundredth to ten thousand."}
    if not _is_num(separation_mkm) or separation_mkm < 0.1 or separation_mkm > 10000:
        return {"error": "The separation must be a number from one tenth to ten thousand."}
    mass_ratio_ppm = _r5(secondary_mass_e24 / primary_mass_e24 * 1000000)
    l1_distance_mkm = _r5(separation_mkm * (1 - ((secondary_mass_e24 / primary_mass_e24) / 3) ** (1 / 3)))
    l2_distance_mkm = _r5(separation_mkm * (1 + ((secondary_mass_e24 / primary_mass_e24) / 3) ** (1 / 3)))
    l4_distance_mkm = _r5(separation_mkm)
    return {"primary_mass_e24": primary_mass_e24, "secondary_mass_e24": secondary_mass_e24, "separation_mkm": separation_mkm, "mass_ratio_ppm": mass_ratio_ppm, "l1_distance_mkm": l1_distance_mkm, "l2_distance_mkm": l2_distance_mkm, "l4_distance_mkm": l4_distance_mkm}
def _inputs_phrase(inp):
    return f"a lagrange point calculator with primary mass {_fmt(inp.get('primary_mass_e24'))} units of ten to the twenty-fourth kilograms, secondary mass {_fmt(inp.get('secondary_mass_e24'))} units of ten to the twenty-fourth kilograms and separation {_fmt(inp.get('separation_mkm'))} million kilometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From primary mass {_fmt(inp.get('primary_mass_e24'))} units of ten to the twenty-fourth kilograms, secondary mass {_fmt(inp.get('secondary_mass_e24'))} units of ten to the twenty-fourth kilograms and separation {_fmt(inp.get('separation_mkm'))} million kilometres, the first Lagrange distance is {_fmt(res['l1_distance_mkm'])} million kilometres." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Mass ratio in parts per million is the secondary mass over the primary mass, times one million, which is {_fmt(res['mass_ratio_ppm'])} parts per million." , f"First Lagrange distance is the separation times one minus the cube root of the mass ratio over three, which is {_fmt(res['l1_distance_mkm'])} million kilometres." , f"Second Lagrange distance is the separation times one plus the cube root of the mass ratio over three, which is {_fmt(res['l2_distance_mkm'])} million kilometres." ]
def alt_line(inp, res):
    return f"Check the first Lagrange distance the other way: the separation times one minus the cube root of the mass ratio over three, which is {_fmt(res['separation_mkm'] * (1 - ((res['secondary_mass_e24'] / res['primary_mass_e24']) / 3) ** (1 / 3)))}." 
def alt_agrees(inp, res):
    return abs(res["l1_distance_mkm"] - (res['separation_mkm'] * (1 - ((res['secondary_mass_e24'] / res['primary_mass_e24']) / 3) ** (1 / 3)))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mass ratio in parts per million {_fmt(res['mass_ratio_ppm'])}", f"first Lagrange distance {_fmt(res['l1_distance_mkm'])}", f"second Lagrange distance {_fmt(res['l2_distance_mkm'])}", f"fourth Lagrange distance {_fmt(res['l4_distance_mkm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(100, 10000001) / 1
        if s > 1989000:
            over += 1
    return f'100 seeded lagrange point calculators: {over} above 1989000 and {100 - over} at or under it.'

inputs = {'primary_mass_e24': 1989000, 'secondary_mass_e24': 5.97, 'separation_mkm': 149.6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

