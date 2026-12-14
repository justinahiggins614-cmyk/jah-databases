"""Demo program for the Plasma Dynamics Calculator Database (plasma-dynamics-calculator-signature).
Run: python3 demo-plasma-dynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# plasma-dynamics-calculator-signature record 1: What A Plasma Dynamics Calculator Is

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
    n = inp.get("density")
    t = inp.get("temperature_ev")
    if not _is_num(n) or n < 0:
        return {"error": "The density must be a number that is not negative."}
    if not _is_num(t) or t < 0:
        return {"error": "The temperature must be a number that is not negative."}
    freq = _r5(8.98 * math.sqrt(n))
    debye = _r5(7.43 * math.sqrt(t / n)) if n > 0 else 0.0
    return {"density": n, "temperature_ev": t,
            "plasma_frequency_ghz": freq,
            "debye_length_mm": debye,
            "thermal_speed_kms": _r5(593 * math.sqrt(t))}

def _inputs_phrase(inp):
    return (f"A density of {_fmt(inp.get('density'))} with a temperature of "
            f"{_fmt(inp.get('temperature_ev'))} electronvolts")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The plasma frequency is the constant times the square root of the density, "
            f"which is {_fmt(res['plasma_frequency_ghz'])} gigahertz.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The plasma frequency is the constant times the square root of {_fmt(inp.get('density'))}, which is {_fmt(res['plasma_frequency_ghz'])} gigahertz.",
            f"The Debye length is the constant times the square root of {_fmt(inp.get('temperature_ev'))} over {_fmt(inp.get('density'))}, which is {_fmt(res['debye_length_mm'])} millimetres.",
            f"The thermal speed is the constant times the square root of {_fmt(inp.get('temperature_ev'))}, which is {_fmt(res['thermal_speed_kms'])} kilometres per second."]

def alt_line(inp, res):
    return (f"Work it the other way: the plasma frequency squared over the constant squared is "
            f"{_fmt(_r5(res['plasma_frequency_ghz'] * res['plasma_frequency_ghz'] / (8.98 * 8.98)))}, the density.")

def alt_agrees(inp, res):
    return _r5(res["plasma_frequency_ghz"] * res["plasma_frequency_ghz"] / (8.98 * 8.98)) == _r5(inp.get("density"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"plasma frequency {_fmt(res['plasma_frequency_ghz'])} gigahertz",
            f"Debye length {_fmt(res['debye_length_mm'])} millimetres",
            f"thermal speed {_fmt(res['thermal_speed_kms'])} kilometres per second"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 100) / 10
        if 8.98 * math.sqrt(n) > 20:
            over += 1
    return f"100 seeded plasmas: {over} with a frequency above twenty gigahertz and {100 - over} at or under it."

inputs = {'density': 1, 'temperature_ev': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

