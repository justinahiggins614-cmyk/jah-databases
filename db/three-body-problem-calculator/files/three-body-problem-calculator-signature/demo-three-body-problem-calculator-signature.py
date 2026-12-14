"""Demo program for the Three-Body Problem Calculator Database (three-body-problem-calculator-signature).
Run: python3 demo-three-body-problem-calculator-signature.py
The calculator computes from the numbers given.
"""
# three-body-problem-calculator-signature record 1: What A Three-Body Problem Calculator Is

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
    mass1_e24 = inp.get("mass1_e24")
    mass2_e24 = inp.get("mass2_e24")
    separation_mkm = inp.get("separation_mkm")
    if not _is_num(mass1_e24) or mass1_e24 < 0.1 or mass1_e24 > 1000:
        return {"error": "The first mass must be a number from one tenth to one thousand."}
    if not _is_num(mass2_e24) or mass2_e24 < 0.01 or mass2_e24 > 1000:
        return {"error": "The second mass must be a number from one hundredth to one thousand."}
    if not _is_num(separation_mkm) or separation_mkm < 0.1 or separation_mkm > 1000:
        return {"error": "The separation must be a number from one tenth to one thousand."}
    total_mass_e24 = _r5(mass1_e24 + mass2_e24)
    com_distance_mkm = _r5(separation_mkm * mass2_e24 / total_mass_e24)
    reduced_mass_e24 = _r5(mass1_e24 * mass2_e24 / total_mass_e24)
    period_days = _r5(2 * math.pi * math.sqrt((separation_mkm * 1e9) ** 3 / (6.6743e-11 * total_mass_e24 * 1e24)) / 86400)
    return {"mass1_e24": mass1_e24, "mass2_e24": mass2_e24, "separation_mkm": separation_mkm, "total_mass_e24": total_mass_e24, "com_distance_mkm": com_distance_mkm, "reduced_mass_e24": reduced_mass_e24, "period_days": period_days}
def _inputs_phrase(inp):
    return f"a three-body problem calculator with first mass {_fmt(inp.get('mass1_e24'))} units of ten to the twenty-fourth kilograms, second mass {_fmt(inp.get('mass2_e24'))} units of ten to the twenty-fourth kilograms and separation {_fmt(inp.get('separation_mkm'))} million kilometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From first mass {_fmt(inp.get('mass1_e24'))} units of ten to the twenty-fourth kilograms, second mass {_fmt(inp.get('mass2_e24'))} units of ten to the twenty-fourth kilograms and separation {_fmt(inp.get('separation_mkm'))} million kilometres, the period is {_fmt(res['period_days'])} days." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Total mass is the first mass plus the second mass, which is {_fmt(res['total_mass_e24'])} units of ten to the twenty-fourth kilograms." , f"Centre of mass distance is the separation times the second mass over the total mass, which is {_fmt(res['com_distance_mkm'])} million kilometres." , f"Reduced mass is the first mass times the second mass over the total mass, which is {_fmt(res['reduced_mass_e24'])} units of ten to the twenty-fourth kilograms." ]
def alt_line(inp, res):
    return f"Check the period the other way: two pi times the root of the separation cubed over the gravitational constant times the total mass, over eighty-six thousand four hundred, which is {_fmt(2 * math.pi * math.sqrt((res['separation_mkm'] * 1e9) ** 3 / (6.6743e-11 * res['total_mass_e24'] * 1e24)) / 86400)}." 
def alt_agrees(inp, res):
    return abs(res["period_days"] - (2 * math.pi * math.sqrt((res['separation_mkm'] * 1e9) ** 3 / (6.6743e-11 * res['total_mass_e24'] * 1e24)) / 86400)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total mass {_fmt(res['total_mass_e24'])}", f"centre of mass distance {_fmt(res['com_distance_mkm'])}", f"reduced mass {_fmt(res['reduced_mass_e24'])}", f"period {_fmt(res['period_days'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 10001) / 10
        if s > 5.97:
            over += 1
    return f'100 seeded three-body problem calculators: {over} above 5.97 and {100 - over} at or under it.'

inputs = {'mass1_e24': 5.97, 'mass2_e24': 0.073, 'separation_mkm': 0.384}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

