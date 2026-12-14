"""Demo program for the Radiation Transport Calculator Database (radiation-transport-calculator-signature).
Run: python3 demo-radiation-transport-calculator-signature.py
The calculator computes from the numbers given.
"""
# radiation-transport-calculator-signature record 1: What A Radiation Transport Calculator Is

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
    dose_rate = inp.get("dose_rate")
    distance_m = inp.get("distance_m")
    shield_cm = inp.get("shield_cm")
    if not _is_num(dose_rate) or dose_rate < 0.1 or dose_rate > 1000:
        return {"error": "The dose rate must be a number from one tenth to one thousand."}
    if not _is_num(distance_m) or distance_m < 0.1 or distance_m > 100:
        return {"error": "The distance must be a number from one tenth to one hundred."}
    if not _is_num(shield_cm) or shield_cm < 0 or shield_cm > 50:
        return {"error": "The shield must be a number from zero to fifty."}
    dose_at_distance = _r5(dose_rate / (distance_m * distance_m))
    attenuated_dose = _r5(dose_at_distance * math.exp(-shield_cm * 0.1))
    half_value_layers = _r5(shield_cm / 5)
    total_dose_8h = _r5(attenuated_dose * 8)
    return {"dose_rate": dose_rate, "distance_m": distance_m, "shield_cm": shield_cm, "dose_at_distance": dose_at_distance, "attenuated_dose": attenuated_dose, "half_value_layers": half_value_layers, "total_dose_8h": total_dose_8h}
def _inputs_phrase(inp):
    return f"A radiation transport calculator with dose rate {_fmt(inp.get('dose_rate'))}, distance {_fmt(inp.get('distance_m'))} metres, shield {_fmt(inp.get('shield_cm'))} centimetres"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The dose at the distance is {_fmt(inp.get('dose_rate'))} over {_fmt(inp.get('distance_m'))} squared, which is {_fmt(res['dose_at_distance'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The dose at the distance is {_fmt(inp.get('dose_rate'))} over {_fmt(inp.get('distance_m'))} squared, which is {_fmt(res['dose_at_distance'])}.", f"The attenuated dose is {_fmt(res['dose_at_distance'])} times the exponential of minus {_fmt(inp.get('shield_cm'))} times nought point one, which is {_fmt(res['attenuated_dose'])}.", f"The half value layers are {_fmt(inp.get('shield_cm'))} over five, which is {_fmt(res['half_value_layers'])}."]
def alt_line(inp, res):
    return f"Check the dose at the distance the other way: the dose rate over the distance squared is {_fmt(_r5(res['dose_rate'] / (res['distance_m'] * res['distance_m'])))}, which is the dose at the distance."
def alt_agrees(inp, res):
    return abs(res['dose_at_distance'] - (res['dose_rate'] / (res['distance_m'] * res['distance_m']))) <= 0.00001 * max(1, abs(res['dose_at_distance']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"dose at the distance {_fmt(res['dose_at_distance'])}", f"attenuated dose {_fmt(res['attenuated_dose'])}", f"half value layers {_fmt(res['half_value_layers'])}", f"total dose over eight hours {_fmt(res['total_dose_8h'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"dose_rate": rng.randrange(10, 100001) / 100, "distance_m": rng.randrange(10, 10001) / 100, "shield_cm": rng.randrange(0, 5001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['dose_at_distance'] > 0.5:
            over += 1
    return f'100 seeded radiation transport calculators: {over} with dose at the distance over 0.5 and {100 - over} at or under it.'

inputs = {'dose_rate': 10, 'distance_m': 5, 'shield_cm': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

