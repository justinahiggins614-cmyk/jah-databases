"""Demo program for the Braking Distance Calculator Database (braking-distance-calculator-signature).
Run: python3 demo-braking-distance-calculator-signature.py
The calculator computes from the numbers given.
"""
# braking-distance-calculator-signature record 1: What A Braking Distance Calculator Is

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
    speed = inp.get("speed_mph")
    mu = inp.get("friction")
    t = inp.get("reaction_time")
    if not _is_whole(speed) or speed < 0 or speed > 200:
        return {"error": "The speed must be a whole number from zero to two hundred."}
    if not _is_num(mu) or mu < 0.05 or mu > 2:
        return {"error": "The friction must be a number from five hundredths to two."}
    if not _is_num(t) or t < 0 or t > 5:
        return {"error": "The reaction time must be a number from zero to five."}
    speed = int(speed)
    vr = _r5(speed * 22 / 15)
    reaction = _r5(vr * t)
    braking = _r5(vr * vr / (2 * mu * 32.2))
    stopping = _r5(reaction + braking)
    stopping_time = _r5(t + vr / (mu * 32.2))
    return {"speed_mph": speed, "friction": _r5(mu), "reaction_time": _r5(t),
            "speed_fps": vr, "reaction_distance": reaction,
            "braking_distance": braking, "stopping_distance": stopping,
            "stopping_time": stopping_time}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('speed_mph'))} miles per hour with friction "
            f"{_fmt(inp.get('friction'))} and a reaction time of "
            f"{_fmt(inp.get('reaction_time'))} seconds")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The stopping distance is the reaction distance plus the braking "
            f"distance, which is {_fmt(res['reaction_distance'])} plus "
            f"{_fmt(res['braking_distance'])}, which is "
            f"{_fmt(res['stopping_distance'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    speed = int(inp.get("speed_mph"))
    return [f"The speed in feet per second is {_fmt(speed)} times twenty-two over fifteen, which is {_fmt(res['speed_fps'])}.",
            f"The reaction distance is {_fmt(res['speed_fps'])} times {_fmt(inp.get('reaction_time'))}, which is {_fmt(res['reaction_distance'])}.",
            f"The braking distance is {_fmt(res['speed_fps'])} times {_fmt(res['speed_fps'])} over twice {_fmt(inp.get('friction'))} times thirty-two point two, which is {_fmt(res['braking_distance'])}."]

def alt_line(inp, res):
    return (f"Add them back: the reaction distance plus the braking distance is "
            f"{_fmt(res['reaction_distance'] + res['braking_distance'])}, the stopping distance.")

def alt_agrees(inp, res):
    return _r5(res["reaction_distance"] + res["braking_distance"]) == res["stopping_distance"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"speed {_fmt(res['speed_fps'])} feet per second",
            f"reaction distance {_fmt(res['reaction_distance'])} feet",
            f"braking distance {_fmt(res['braking_distance'])} feet",
            f"stopping distance {_fmt(res['stopping_distance'])} feet",
            f"stopping time {_fmt(res['stopping_time'])} seconds"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        speed = rng.randrange(0, 121)
        mu = rng.randrange(30, 91) / 100.0
        t = rng.randrange(10, 21) / 10.0
        vr = _r5(speed * 22 / 15)
        stopping = _r5(_r5(vr * t) + _r5(vr * vr / (2 * mu * 32.2)))
        if stopping > 300:
            over += 1
    return f"100 seeded braking distances: {over} with a stopping distance over three hundred feet and {100 - over} at or under it."

inputs = {'speed_mph': 60, 'friction': 0.4, 'reaction_time': 1.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

