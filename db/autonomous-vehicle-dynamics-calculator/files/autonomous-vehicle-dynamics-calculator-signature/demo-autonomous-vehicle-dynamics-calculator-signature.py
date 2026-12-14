"""Demo program for the Autonomous Vehicle Dynamics Calculator Database (autonomous-vehicle-dynamics-calculator-signature).
Run: python3 demo-autonomous-vehicle-dynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# autonomous-vehicle-dynamics-calculator-signature record 1: What A Autonomous Vehicle Dynamics Calculator Is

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
    speed = inp.get("speed_kmh")
    mass = inp.get("mass")
    react = inp.get("reaction_time")
    fric = inp.get("friction")
    if not _is_num(speed) or speed < 0 or speed > 200:
        return {"error": "The speed must be a number from zero to two hundred."}
    if not _is_num(mass) or mass < 0 or mass > 5000:
        return {"error": "The mass must be a number from zero to five thousand."}
    if not _is_num(react) or react < 0 or react > 5:
        return {"error": "The reaction time must be a number from zero to five."}
    if not _is_num(fric) or fric <= 0 or fric > 1:
        return {"error": "The friction coefficient must be a number greater than zero and no more than one."}
    ms = _r5(speed / 3.6)
    ke = _r5(0.5 * mass * ms * ms / 1000)
    braking = _r5(ms * ms / (2 * fric * 9.81))
    reaction = _r5(ms * react)
    stopping = _r5(braking + reaction)
    return {"speed_kmh": speed, "mass": mass, "reaction_time": react, "friction": fric,
            "speed_ms": ms, "kinetic_energy_kj": ke, "braking_distance": braking,
            "reaction_distance": reaction, "stopping_distance": stopping}
def _inputs_phrase(inp):
    return f"a vehicle at {_fmt(inp.get('speed_kmh'))} kilometres per hour with a mass of {_fmt(inp.get('mass'))} kilograms and a friction coefficient of {_fmt(inp.get('friction'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The speed in metres per second is {_fmt(inp.get('speed_kmh'))} over three point six, which is {_fmt(res['speed_ms'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The speed in metres per second is {_fmt(inp.get('speed_kmh'))} over three point six, which is {_fmt(res['speed_ms'])}." , f"The braking distance is {_fmt(res['speed_ms'])} squared over twice {_fmt(inp.get('friction'))} times gravity, which is {_fmt(res['braking_distance'])}." , f"The stopping distance is {_fmt(res['braking_distance'])} plus {_fmt(res['reaction_distance'])}, which is {_fmt(res['stopping_distance'])}." ]
def alt_line(inp, res):
    return f"Add the distances: the braking distance plus the reaction distance is {_fmt(_r5(res['braking_distance'] + res['reaction_distance']))}, the stopping distance." 
def alt_agrees(inp, res):
    return res["stopping_distance"] == _r5(res["braking_distance"] + res["reaction_distance"])
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"speed {_fmt(res['speed_ms'])}", f"kinetic energy {_fmt(res['kinetic_energy_kj'])}", f"braking distance {_fmt(res['braking_distance'])}", f"reaction distance {_fmt(res['reaction_distance'])}", f"stopping distance {_fmt(res['stopping_distance'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(0, 201)
        r = rng.randrange(1, 31) / 10
        f = rng.randrange(10, 101) / 100
        ms = s / 3.6
        if ms * ms / (2 * f * 9.81) + ms * r > 100:
            over += 1
    return f'100 seeded vehicles: {over} with more than a hundred metres of stopping distance and {100 - over} at or under it.'

inputs = {'speed_kmh': 72, 'mass': 1500, 'reaction_time': 1, 'friction': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

