"""Demo program for the Animation Physics Calculator Database (animation-physics-calculator-signature).
Run: python3 demo-animation-physics-calculator-signature.py
The calculator computes from the numbers given.
"""
# animation-physics-calculator-signature record 1: What A Animation Physics Calculator Is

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
    mass = inp.get("mass_kg")
    gravity = inp.get("gravity")
    time_s = inp.get("time_s")
    v0 = inp.get("initial_velocity")
    if not _is_num(mass) or mass < 0 or mass > 10000:
        return {"error": "The mass must be a number from zero to ten thousand."}
    if not _is_num(gravity) or gravity < 0 or gravity > 100:
        return {"error": "The gravity must be a number from zero to one hundred."}
    if not _is_num(time_s) or time_s < 0 or time_s > 100:
        return {"error": "The time must be a number from zero to one hundred."}
    if not _is_num(v0) or v0 < 0 or v0 > 1000:
        return {"error": "The initial velocity must be a number from zero to one thousand."}
    mass = float(mass)
    gravity = float(gravity)
    time_s = float(time_s)
    v0 = float(v0)
    velocity = _r5(v0 + gravity * time_s)
    distance = _r5(v0 * time_s + 0.5 * gravity * time_s * time_s)
    kinetic = _r5(0.5 * mass * velocity * velocity)
    momentum = _r5(mass * velocity)
    return {"mass_kg": mass, "gravity": gravity, "time_s": time_s,
            "initial_velocity": v0, "velocity": velocity, "distance": distance,
            "kinetic_energy": kinetic, "momentum": momentum}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('mass_kg'))} kilograms, gravity {_fmt(inp.get('gravity'))}, "
            f"{_fmt(inp.get('time_s'))} seconds, and initial velocity {_fmt(inp.get('initial_velocity'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The velocity is the initial velocity plus gravity times time, which is "
            f"{_fmt(res['initial_velocity'])} plus {_fmt(res['gravity'])} times {_fmt(res['time_s'])}, "
            f"which is {_fmt(res['velocity'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The velocity is {_fmt(inp.get('initial_velocity'))} plus {_fmt(inp.get('gravity'))} times {_fmt(inp.get('time_s'))}, which is {_fmt(res['velocity'])}.",
            f"The distance is {_fmt(inp.get('initial_velocity'))} times {_fmt(inp.get('time_s'))} plus half of {_fmt(inp.get('gravity'))} times {_fmt(inp.get('time_s'))} squared, which is {_fmt(res['distance'])}.",
            f"The kinetic energy is half of {_fmt(inp.get('mass_kg'))} times {_fmt(res['velocity'])} squared, which is {_fmt(res['kinetic_energy'])}."]

def alt_line(inp, res):
    return (f"Work it from the momentum: {_fmt(res['mass_kg'])} times {_fmt(res['velocity'])} "
            f"is {_fmt(res['momentum'])}, the momentum.")

def alt_agrees(inp, res):
    return _r5(res["mass_kg"] * res["velocity"]) == res["momentum"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"velocity {_fmt(res['velocity'])}",
            f"distance {_fmt(res['distance'])}",
            f"kinetic energy {_fmt(res['kinetic_energy'])}",
            f"momentum {_fmt(res['momentum'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        mass = rng.randrange(1, 11)
        time_s = rng.randrange(1, 6)
        v0 = rng.randrange(0, 11)
        velocity = _r5(v0 + 9.81 * time_s)
        if _r5(0.5 * mass * velocity * velocity) > 1000:
            over += 1
    return f"100 seeded falls: {over} with kinetic energy over one thousand and {100 - over} at or under it."

inputs = {'mass_kg': 2, 'gravity': 9.81, 'time_s': 3, 'initial_velocity': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

