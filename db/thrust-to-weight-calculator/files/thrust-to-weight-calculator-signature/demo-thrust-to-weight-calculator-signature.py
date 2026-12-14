"""Demo program for the Thrust-to-Weight Calculator Database (thrust-to-weight-calculator-signature).
Run: python3 demo-thrust-to-weight-calculator-signature.py
The calculator computes from the numbers given.
"""
# thrust-to-weight-calculator-signature record 1: What A Thrust-to-Weight Calculator Is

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
    thrust_n = inp.get("thrust_n")
    mass_kg = inp.get("mass_kg")
    if not _is_num(thrust_n) or thrust_n < 1 or thrust_n > 100000000:
        return {"error": "The thrust must be a number from one to one hundred million."}
    if not _is_whole(mass_kg) or mass_kg < 1 or mass_kg > 1000000:
        return {"error": "The mass must be a whole number from one to one million."}
    tw_ratio = _r5(thrust_n / (mass_kg * 9.80665))
    acceleration_ms2 = _r5(thrust_n / mass_kg - 9.80665)
    hover_margin = _r5(tw_ratio - 1)
    max_mass_kg = _r5(thrust_n / 9.80665)
    return {"thrust_n": thrust_n, "mass_kg": int(mass_kg), "tw_ratio": tw_ratio, "acceleration_ms2": acceleration_ms2, "hover_margin": hover_margin, "max_mass_kg": max_mass_kg}
def _inputs_phrase(inp):
    return f"a thrust-to-weight calculator with thrust {_fmt(inp.get('thrust_n'))} newtons and mass {_fmt(inp.get('mass_kg'))} kilograms" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From thrust {_fmt(inp.get('thrust_n'))} newtons and mass {_fmt(inp.get('mass_kg'))} kilograms, the thrust-to-weight ratio is {_fmt(res['tw_ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Thrust-to-weight ratio is the thrust over the weight, which is {_fmt(res['tw_ratio'])}." , f"Acceleration is the thrust over the mass less gravity, which is {_fmt(res['acceleration_ms2'])} metres per square second." , f"Hover margin is the thrust-to-weight ratio less one, which is {_fmt(res['hover_margin'])}." ]
def alt_line(inp, res):
    return f"Check the thrust-to-weight ratio the other way: the thrust over the weight, which is {_fmt(res['thrust_n'] / (res['mass_kg'] * 9.80665))}." 
def alt_agrees(inp, res):
    return abs(res["tw_ratio"] - (res['thrust_n'] / (res['mass_kg'] * 9.80665))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"thrust-to-weight ratio {_fmt(res['tw_ratio'])}", f"acceleration {_fmt(res['acceleration_ms2'])}", f"hover margin {_fmt(res['hover_margin'])}", f"maximum mass {_fmt(res['max_mass_kg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 100000001) / 1
        if s > 7000000:
            over += 1
    return f'100 seeded thrust-to-weight calculators: {over} above 7000000 and {100 - over} at or under it.'

inputs = {'thrust_n': 7000000, 'mass_kg': 500000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

