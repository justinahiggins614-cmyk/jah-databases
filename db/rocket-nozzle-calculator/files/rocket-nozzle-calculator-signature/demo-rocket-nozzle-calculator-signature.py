"""Demo program for the Rocket Nozzle Calculator Database (rocket-nozzle-calculator-signature).
Run: python3 demo-rocket-nozzle-calculator-signature.py
The calculator computes from the numbers given.
"""
# rocket-nozzle-calculator-signature record 1: What A Rocket Nozzle Calculator Is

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
    chamber_pressure_kpa = inp.get("chamber_pressure_kpa")
    exit_pressure_kpa = inp.get("exit_pressure_kpa")
    throat_area_cm2 = inp.get("throat_area_cm2")
    if not _is_whole(chamber_pressure_kpa) or chamber_pressure_kpa < 100 or chamber_pressure_kpa > 50000:
        return {"error": "The chamber pressure must be a whole number from one hundred to fifty thousand."}
    if not _is_num(exit_pressure_kpa) or exit_pressure_kpa < 0.1 or exit_pressure_kpa > 10000:
        return {"error": "The exit pressure must be a number from one tenth to ten thousand."}
    if not _is_num(throat_area_cm2) or throat_area_cm2 < 1 or throat_area_cm2 > 100000:
        return {"error": "The throat area must be a number from one to one hundred thousand."}
    if exit_pressure_kpa >= chamber_pressure_kpa:
        return {"error": "The exit pressure must be below the chamber pressure."}
    exit_mach = _r5(math.sqrt(2 / (1.2 - 1) * ((chamber_pressure_kpa / exit_pressure_kpa) ** ((1.2 - 1) / 1.2) - 1)))
    area_ratio = _r5((1 / exit_mach) * ((2 / (1.2 + 1)) * (1 + (1.2 - 1) / 2 * exit_mach * exit_mach)) ** ((1.2 + 1) / (2 * (1.2 - 1))))
    exit_area_cm2 = _r5(throat_area_cm2 * area_ratio)
    thrust_coefficient = _r5(math.sqrt(2 * 1.2 * 1.2 / (1.2 - 1) * (2 / (1.2 + 1)) ** ((1.2 + 1) / (1.2 - 1)) * (1 - (exit_pressure_kpa / chamber_pressure_kpa) ** ((1.2 - 1) / 1.2))))
    return {"chamber_pressure_kpa": int(chamber_pressure_kpa), "exit_pressure_kpa": exit_pressure_kpa, "throat_area_cm2": throat_area_cm2, "exit_mach": exit_mach, "area_ratio": area_ratio, "exit_area_cm2": exit_area_cm2, "thrust_coefficient": thrust_coefficient}
def _inputs_phrase(inp):
    return f"a rocket nozzle calculator with chamber pressure {_fmt(inp.get('chamber_pressure_kpa'))} kilopascals, exit pressure {_fmt(inp.get('exit_pressure_kpa'))} kilopascals and throat area {_fmt(inp.get('throat_area_cm2'))} square centimetres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From chamber pressure {_fmt(inp.get('chamber_pressure_kpa'))} kilopascals, exit pressure {_fmt(inp.get('exit_pressure_kpa'))} kilopascals and throat area {_fmt(inp.get('throat_area_cm2'))} square centimetres, the exit Mach number is {_fmt(res['exit_mach'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Exit Mach number is the root of twice the pressure term over the heat ratio less one, which is {_fmt(res['exit_mach'])}." , f"Area ratio is one over the exit Mach number times the expansion term to the heat-ratio power, which is {_fmt(res['area_ratio'])}." , f"Exit area is the throat area times the area ratio, which is {_fmt(res['exit_area_cm2'])} square centimetres." ]
def alt_line(inp, res):
    return f"Check the exit Mach number the other way: the root of twice the pressure term over the heat ratio less one, which is {_fmt(math.sqrt(2 / (1.2 - 1) * ((res['chamber_pressure_kpa'] / res['exit_pressure_kpa']) ** ((1.2 - 1) / 1.2) - 1)))}." 
def alt_agrees(inp, res):
    return abs(res["exit_mach"] - (math.sqrt(2 / (1.2 - 1) * ((res['chamber_pressure_kpa'] / res['exit_pressure_kpa']) ** ((1.2 - 1) / 1.2) - 1)))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"exit Mach number {_fmt(res['exit_mach'])}", f"area ratio {_fmt(res['area_ratio'])}", f"exit area {_fmt(res['exit_area_cm2'])}", f"thrust coefficient {_fmt(res['thrust_coefficient'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(100, 50001)
        if s > 5000:
            over += 1
    return f'100 seeded rocket nozzle calculators: {over} above 5000 and {100 - over} at or under it.'

inputs = {'chamber_pressure_kpa': 5000, 'exit_pressure_kpa': 100, 'throat_area_cm2': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

