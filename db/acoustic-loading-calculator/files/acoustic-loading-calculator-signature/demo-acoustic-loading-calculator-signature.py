"""Demo program for the Acoustic Loading Calculator Database (acoustic-loading-calculator-signature).
Run: python3 demo-acoustic-loading-calculator-signature.py
The calculator computes from the numbers given.
"""
# acoustic-loading-calculator-signature record 1: What An Acoustic Loading Calculator Is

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
    spl_db = inp.get("spl_db")
    if not _is_whole(spl_db) or spl_db < 50 or spl_db > 300:
        return {"error": "The sound level must be a whole number from fifty to three hundred."}
    area_m2 = inp.get("area_m2")
    if not _is_num(area_m2) or area_m2 < 0.1 or area_m2 > 100:
        return {"error": "The area must be a number from one tenth to one hundred."}
    duration_s = inp.get("duration_s")
    if not _is_whole(duration_s) or duration_s < 1 or duration_s > 10000:
        return {"error": "The duration must be a whole number from one to ten thousand."}
    pressure_pa = _r5(0.00002 * (10 ** (spl_db / 20)))
    force_n = _r5(pressure_pa * area_m2)
    impulse = _r5(force_n * duration_s)
    pressure_kpa = _r5(pressure_pa / 1000)
    return {"spl_db": int(spl_db), "area_m2": area_m2, "duration_s": int(duration_s), "pressure_pa": pressure_pa, "force_n": force_n, "impulse": impulse, "pressure_kpa": pressure_kpa}
def _inputs_phrase(inp):
    return f"a acoustic loading calculator with sound level {_fmt(inp.get('spl_db'))} decibels, area {_fmt(inp.get('area_m2'))} square metres and duration {_fmt(inp.get('duration_s'))} seconds"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The pressure is twenty millionths times ten to the power of the level over twenty, which is {_fmt(res['pressure_pa'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The pressure is twenty millionths times ten to the power of the level over twenty, which is {_fmt(res['pressure_pa'])}.", f"The force is the pressure times the area, which is {_fmt(res['force_n'])}.", f"The impulse is the force times the duration, which is {_fmt(res['impulse'])}."]
def alt_line(inp, res):
    return f"Check the force the other way: the pressure times the area, which is {_fmt(_r5(res['pressure_pa'] * res['area_m2']))}."
def alt_agrees(inp, res):
    return abs(res['force_n'] - (_r5(res['pressure_pa'] * res['area_m2']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"pressure {_fmt(res['pressure_pa'])}", f"force {_fmt(res['force_n'])}", f"impulse {_fmt(res['impulse'])}", f"pressure in kilopascals {_fmt(res['pressure_kpa'])}"]
def seeded_hundred():
    rng = random.Random(1351)
    over = 0
    for _ in range(100):
        spl_db = rng.randrange(50, 301)
        area_m2 = rng.randrange(10, 10001) / 100
        duration_s = rng.randrange(1, 10001)
        s = calc_compute({'spl_db': spl_db, 'area_m2': area_m2, 'duration_s': duration_s})
        if s['pressure_pa'] > 100:
            over += 1
    return f'100 seeded acoustic loading calculators: {over} with pressure over one hundred and {100 - over} at or under it.'

inputs = {'spl_db': 140, 'area_m2': 10, 'duration_s': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

