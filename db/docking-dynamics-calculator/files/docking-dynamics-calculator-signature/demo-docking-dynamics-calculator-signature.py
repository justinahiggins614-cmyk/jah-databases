"""Demo program for the Docking Dynamics Calculator Database (docking-dynamics-calculator-signature).
Run: python3 demo-docking-dynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# docking-dynamics-calculator-signature record 1: What A Docking Dynamics Calculator Is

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
    mass_kg = inp.get("mass_kg")
    approach_speed_ms = inp.get("approach_speed_ms")
    distance_m = inp.get("distance_m")
    stopping_distance_m = inp.get("stopping_distance_m")
    if not _is_whole(mass_kg) or mass_kg < 100 or mass_kg > 100000:
        return {"error": "The mass must be a whole number from one hundred to one hundred thousand."}
    if not _is_num(approach_speed_ms) or approach_speed_ms < 0.01 or approach_speed_ms > 10:
        return {"error": "The approach speed must be a number from one hundredth to ten."}
    if not _is_num(distance_m) or distance_m < 1 or distance_m > 10000:
        return {"error": "The distance must be a number from one to ten thousand."}
    if not _is_num(stopping_distance_m) or stopping_distance_m < 0.1 or stopping_distance_m > 100:
        return {"error": "The stopping distance must be a number from one tenth to one hundred."}
    time_to_contact_s = _r5(distance_m / approach_speed_ms)
    kinetic_energy_j = _r5(0.5 * mass_kg * approach_speed_ms * approach_speed_ms)
    deceleration_ms2 = _r5(approach_speed_ms * approach_speed_ms / (2 * stopping_distance_m))
    contact_force_n = _r5(mass_kg * deceleration_ms2)
    return {"mass_kg": int(mass_kg), "approach_speed_ms": approach_speed_ms, "distance_m": distance_m, "stopping_distance_m": stopping_distance_m, "time_to_contact_s": time_to_contact_s, "kinetic_energy_j": kinetic_energy_j, "deceleration_ms2": deceleration_ms2, "contact_force_n": contact_force_n}
def _inputs_phrase(inp):
    return f"a docking dynamics calculator with mass {_fmt(inp.get('mass_kg'))} kilograms, approach speed {_fmt(inp.get('approach_speed_ms'))} metres per second, distance {_fmt(inp.get('distance_m'))} metres and stopping distance {_fmt(inp.get('stopping_distance_m'))} metres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From mass {_fmt(inp.get('mass_kg'))} kilograms, approach speed {_fmt(inp.get('approach_speed_ms'))} metres per second, distance {_fmt(inp.get('distance_m'))} metres and stopping distance {_fmt(inp.get('stopping_distance_m'))} metres, the time to contact is {_fmt(res['time_to_contact_s'])} seconds." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Time to contact is the distance over the approach speed, which is {_fmt(res['time_to_contact_s'])} seconds." , f"Kinetic energy is half the mass times the approach speed squared, which is {_fmt(res['kinetic_energy_j'])} joules." , f"Deceleration is the approach speed squared over twice the stopping distance, which is {_fmt(res['deceleration_ms2'])} metres per square second." ]
def alt_line(inp, res):
    return f"Check the time to contact the other way: the distance over the approach speed, which is {_fmt(res['distance_m'] / res['approach_speed_ms'])}." 
def alt_agrees(inp, res):
    return abs(res["time_to_contact_s"] - (res['distance_m'] / res['approach_speed_ms'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"time to contact {_fmt(res['time_to_contact_s'])}", f"kinetic energy {_fmt(res['kinetic_energy_j'])}", f"deceleration {_fmt(res['deceleration_ms2'])}", f"contact force {_fmt(res['contact_force_n'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(100, 100001)
        if s > 10000:
            over += 1
    return f'100 seeded docking dynamics calculators: {over} above 10000 and {100 - over} at or under it.'

inputs = {'mass_kg': 10000, 'approach_speed_ms': 0.1, 'distance_m': 100, 'stopping_distance_m': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

