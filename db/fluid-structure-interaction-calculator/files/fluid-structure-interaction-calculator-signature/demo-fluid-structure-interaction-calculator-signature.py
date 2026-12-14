"""Demo program for the Fluid-Structure Interaction Calculator Database (fluid-structure-interaction-calculator-signature).
Run: python3 demo-fluid-structure-interaction-calculator-signature.py
The calculator computes from the numbers given.
"""
# fluid-structure-interaction-calculator-signature record 1: What A Fluid-Structure Interaction Calculator Is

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
    density = inp.get("density")
    if not _is_whole(density) or density < 1 or density > 2000:
        return {"error": "The density must be a whole number from one to two thousand."}
    velocity = inp.get("velocity")
    if not _is_whole(velocity) or velocity < 1 or velocity > 500:
        return {"error": "The velocity must be a whole number from one to five hundred."}
    area_m2 = inp.get("area_m2")
    if not _is_num(area_m2) or area_m2 < 0.1 or area_m2 > 100:
        return {"error": "The area must be a number from one tenth to one hundred."}
    frequency_hz = inp.get("frequency_hz")
    if not _is_whole(frequency_hz) or frequency_hz < 1 or frequency_hz > 1000:
        return {"error": "The frequency must be a whole number from one to one thousand."}
    pressure = _r5(0.5 * density * velocity * velocity)
    force_n = _r5(pressure * area_m2)
    power_w = _r5(force_n * velocity)
    period_s = _r5(1 / frequency_hz)
    return {"density": int(density), "velocity": int(velocity), "area_m2": area_m2, "frequency_hz": int(frequency_hz), "pressure": pressure, "force_n": force_n, "power_w": power_w, "period_s": period_s}
def _inputs_phrase(inp):
    return f"a fluid structure interaction calculator with density {_fmt(inp.get('density'))} kilograms per cubic metre, velocity {_fmt(inp.get('velocity'))} metres per second, area {_fmt(inp.get('area_m2'))} square metres and frequency {_fmt(inp.get('frequency_hz'))} hertz"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The dynamic pressure is one half the density times the velocity squared, which is {_fmt(res['pressure'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The dynamic pressure is one half the density times the velocity squared, which is {_fmt(res['pressure'])}.", f"The force is the dynamic pressure times the area, which is {_fmt(res['force_n'])}.", f"The power is the force times the velocity, which is {_fmt(res['power_w'])}."]
def alt_line(inp, res):
    return f"Check the power the other way: the force times the velocity, which is {_fmt(_r5(res['force_n'] * res['velocity']))}."
def alt_agrees(inp, res):
    return abs(res['power_w'] - (_r5(res['force_n'] * res['velocity']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"dynamic pressure {_fmt(res['pressure'])}", f"force {_fmt(res['force_n'])}", f"power {_fmt(res['power_w'])}", f"period {_fmt(res['period_s'])}"]
def seeded_hundred():
    rng = random.Random(1356)
    over = 0
    for _ in range(100):
        density = rng.randrange(1, 2001)
        velocity = rng.randrange(1, 501)
        area_m2 = rng.randrange(10, 10001) / 100
        frequency_hz = rng.randrange(1, 1001)
        s = calc_compute({'density': density, 'velocity': velocity, 'area_m2': area_m2, 'frequency_hz': frequency_hz})
        if s['pressure'] > 25000:
            over += 1
    return f'100 seeded fluid structure interaction calculators: {over} with dynamic pressure over twenty-five thousand and {100 - over} at or under it.'

inputs = {'density': 1000, 'velocity': 10, 'area_m2': 2, 'frequency_hz': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

