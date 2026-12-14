"""Demo program for the Materials Phase Diagram Calculator Database (materials-phase-diagram-calculator-signature).
Run: python3 demo-materials-phase-diagram-calculator-signature.py
The calculator computes from the numbers given.
"""
# materials-phase-diagram-calculator-signature record 1: What A Materials Phase Diagram Calculator Is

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
    temp_c = inp.get("temp_c")
    if not _is_whole(temp_c) or temp_c < 0 or temp_c > 3000:
        return {"error": "The temperature must be a whole number from zero to three thousand."}
    composition = inp.get("composition")
    if not _is_num(composition) or composition < 0 or composition > 100:
        return {"error": "The composition must be a number from zero to one hundred."}
    phases = inp.get("phases")
    if not _is_whole(phases) or phases < 1 or phases > 10:
        return {"error": "The phases must be a whole number from one to ten."}
    temp_k = _r5(temp_c + 273.15)
    fraction = _r5(composition / 100)
    phase_amount = _r5(fraction * phases)
    remaining = _r5(phases - phase_amount)
    return {"temp_c": int(temp_c), "composition": composition, "phases": int(phases), "temp_k": temp_k, "fraction": fraction, "phase_amount": phase_amount, "remaining": remaining}
def _inputs_phrase(inp):
    return f"a materials phase diagram calculator with temperature {_fmt(inp.get('temp_c'))} degrees Celsius, composition {_fmt(inp.get('composition'))} percent and phases {_fmt(inp.get('phases'))} phases"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The temperature in kelvin is the temperature plus two hundred seventy three point one five, which is {_fmt(res['temp_k'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The temperature in kelvin is the temperature plus two hundred seventy three point one five, which is {_fmt(res['temp_k'])}.", f"The composition fraction is the composition over one hundred, which is {_fmt(res['fraction'])}.", f"The phase amount is the composition fraction times the phases, which is {_fmt(res['phase_amount'])}."]
def alt_line(inp, res):
    return f"Check the remaining phases the other way: the phases minus the phase amount, which is {_fmt(_r5(res['phases'] - res['phase_amount']))}."
def alt_agrees(inp, res):
    return abs(res['remaining'] - (_r5(res['phases'] - res['phase_amount']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"temperature in kelvin {_fmt(res['temp_k'])}", f"composition fraction {_fmt(res['fraction'])}", f"phase amount {_fmt(res['phase_amount'])}", f"remaining phases {_fmt(res['remaining'])}"]
def seeded_hundred():
    rng = random.Random(1373)
    over = 0
    for _ in range(100):
        temp_c = rng.randrange(0, 3001)
        composition = rng.randrange(0, 10001) / 100
        phases = rng.randrange(1, 11)
        s = calc_compute({'temp_c': temp_c, 'composition': composition, 'phases': phases})
        if s['temp_k'] > 500:
            over += 1
    return f'100 seeded materials phase diagram calculators: {over} with temperature in kelvin over five hundred and {100 - over} at or under it.'

inputs = {'temp_c': 800, 'composition': 40, 'phases': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

