"""Demo program for the Restricted Three-Body Problem Calculator Database (restricted-three-body-problem-calculator-signature).
Run: python3 demo-restricted-three-body-problem-calculator-signature.py
The calculator computes from the numbers given.
"""
# restricted-three-body-problem-calculator-signature record 1: What A Restricted Three-Body Problem Calculator Is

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
    mass_ratio = inp.get("mass_ratio")
    separation_km = inp.get("separation_km")
    if not _is_num(mass_ratio) or mass_ratio < 0.0001 or mass_ratio > 0.49:
        return {"error": "The mass ratio must be a number from one ten-thousandth to forty-nine hundredths."}
    if not _is_whole(separation_km) or separation_km < 100000 or separation_km > 1500000000:
        return {"error": "The separation must be a whole number from one hundred thousand to one billion five hundred million."}
    hill_radius_km = _r5(separation_km * (mass_ratio / 3) ** (1 / 3))
    l1_km = _r5(separation_km - hill_radius_km)
    l2_km = _r5(separation_km + hill_radius_km)
    mass_parameter = _r5(mass_ratio / (1 + mass_ratio))
    return {"mass_ratio": mass_ratio, "separation_km": int(separation_km), "hill_radius_km": hill_radius_km, "l1_km": l1_km, "l2_km": l2_km, "mass_parameter": mass_parameter}
def _inputs_phrase(inp):
    return f"a restricted three-body problem calculator with mass ratio {_fmt(inp.get('mass_ratio'))} and separation {_fmt(inp.get('separation_km'))} kilometres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From mass ratio {_fmt(inp.get('mass_ratio'))} and separation {_fmt(inp.get('separation_km'))} kilometres, the Hill radius is {_fmt(res['hill_radius_km'])} kilometres." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Hill radius is the separation times the cube root of the mass ratio over three, which is {_fmt(res['hill_radius_km'])} kilometres." , f"First Lagrange distance is the separation minus the Hill radius, which is {_fmt(res['l1_km'])} kilometres." , f"Second Lagrange distance is the separation plus the Hill radius, which is {_fmt(res['l2_km'])} kilometres." ]
def alt_line(inp, res):
    return f"Check the Hill radius the other way: the separation times the cube root of the mass ratio over three, which is {_fmt(res['separation_km'] * (res['mass_ratio'] / 3) ** (1 / 3))}." 
def alt_agrees(inp, res):
    return abs(res["hill_radius_km"] - (res['separation_km'] * (res['mass_ratio'] / 3) ** (1 / 3))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Hill radius {_fmt(res['hill_radius_km'])}", f"first Lagrange distance {_fmt(res['l1_km'])}", f"second Lagrange distance {_fmt(res['l2_km'])}", f"mass parameter {_fmt(res['mass_parameter'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 4901) / 10000
        if s > 0.01215:
            over += 1
    return f'100 seeded restricted three-body problem calculators: {over} above 0.01215 and {100 - over} at or under it.'

inputs = {'mass_ratio': 0.01215, 'separation_km': 384400}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

