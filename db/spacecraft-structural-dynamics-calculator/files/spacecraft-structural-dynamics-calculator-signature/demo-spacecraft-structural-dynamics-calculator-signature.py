"""Demo program for the Spacecraft Structural Dynamics Calculator Database (spacecraft-structural-dynamics-calculator-signature).
Run: python3 demo-spacecraft-structural-dynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# spacecraft-structural-dynamics-calculator-signature record 1: What A Spacecraft Structural Dynamics Calculator Is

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
    mass_kg = inp.get("mass_kg")
    if not _is_whole(mass_kg) or mass_kg < 10 or mass_kg > 10000:
        return {"error": "The mass must be a whole number from ten to ten thousand."}
    stiffness_n_m = inp.get("stiffness_n_m")
    if not _is_whole(stiffness_n_m) or stiffness_n_m < 100 or stiffness_n_m > 1000000:
        return {"error": "The stiffness must be a whole number from one hundred to one million."}
    damping_ratio = inp.get("damping_ratio")
    if not _is_num(damping_ratio) or damping_ratio < 0.01 or damping_ratio > 1:
        return {"error": "The damping ratio must be a number from one hundredth to one."}
    angular_frequency = _r5(math.sqrt(stiffness_n_m / mass_kg))
    natural_frequency = _r5(angular_frequency / (2 * math.pi))
    period = _r5(1 / natural_frequency)
    magnification = _r5(1 / (2 * damping_ratio))
    return {"mass_kg": int(mass_kg), "stiffness_n_m": int(stiffness_n_m), "damping_ratio": damping_ratio, "angular_frequency": angular_frequency, "natural_frequency": natural_frequency, "period": period, "magnification": magnification}
def _inputs_phrase(inp):
    return f"a spacecraft structural dynamics calculator with mass {_fmt(inp.get('mass_kg'))} kilograms, stiffness {_fmt(inp.get('stiffness_n_m'))} newtons per metre and damping ratio {_fmt(inp.get('damping_ratio'))} ratio"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The angular frequency is the square root of the stiffness over the mass, which is {_fmt(res['angular_frequency'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The angular frequency is the square root of the stiffness over the mass, which is {_fmt(res['angular_frequency'])}.", f"The natural frequency is the angular frequency over two pi, which is {_fmt(res['natural_frequency'])}.", f"The period is one over the natural frequency, which is {_fmt(res['period'])}."]
def alt_line(inp, res):
    return f"Check the period the other way: one over the natural frequency, which is {_fmt(_r5(1 / res['natural_frequency']))}."
def alt_agrees(inp, res):
    return abs(res['period'] - (_r5(1 / res['natural_frequency']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"angular frequency {_fmt(res['angular_frequency'])}", f"natural frequency {_fmt(res['natural_frequency'])}", f"period {_fmt(res['period'])}", f"magnification {_fmt(res['magnification'])}"]
def seeded_hundred():
    rng = random.Random(1348)
    over = 0
    for _ in range(100):
        mass_kg = rng.randrange(10, 10001)
        stiffness_n_m = rng.randrange(100, 1000001)
        damping_ratio = rng.randrange(1, 101) / 100
        s = calc_compute({'mass_kg': mass_kg, 'stiffness_n_m': stiffness_n_m, 'damping_ratio': damping_ratio})
        if s['angular_frequency'] > 5:
            over += 1
    return f'100 seeded spacecraft structural dynamics calculators: {over} with angular frequency over five and {100 - over} at or under it.'

inputs = {'mass_kg': 100, 'stiffness_n_m': 10000, 'damping_ratio': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

