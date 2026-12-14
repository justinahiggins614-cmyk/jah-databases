"""Demo program for the Trip Distance Calculator Database (trip-distance-calculator-signature).
Run: python3 demo-trip-distance-calculator-signature.py
The calculator computes from the numbers given.
"""
# trip-distance-calculator-signature record 1: What A Trip Distance Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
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

def calc_compute(inp):
    speed = inp.get("speed")
    hours = inp.get("time_hours")
    if not _is_num(speed) or speed < 0:
        return {"error": "The speed must be a number that is not negative."}
    if not _is_num(hours) or hours < 0:
        return {"error": "The hours must be a number that is not negative."}
    dist = speed * hours
    return {"speed": speed, "time_hours": hours,
            "distance": _r5(dist), "distance_km": _r5(dist * 1.60934),
            "minutes": _r5(hours * 60)}

def _inputs_phrase(inp):
    return (f"speed {_fmt(inp.get('speed'))} miles an hour for "
            f"{_fmt(inp.get('time_hours'))} hours")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"speed {_fmt(inp.get('speed'))} miles an hour for "
            f"{_fmt(inp.get('time_hours'))} hours is {_fmt(res['distance'])} miles.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    s = inp.get("speed")
    h = inp.get("time_hours")
    return [f"The speed is {_fmt(s)} miles an hour.",
            f"The time is {_fmt(h)} hours.",
            f"The distance is {_fmt(s)} times {_fmt(h)}, which is {_fmt(res['distance'])} miles.",
            f"The distance in kilometres is {_fmt(res['distance'])} times the mile-to-kilometre factor, which is {_fmt(res['distance_km'])} kilometres.",
            f"The minutes are {_fmt(h)} times sixty, which is {_fmt(res['minutes'])} minutes."]

def alt_line(inp, res):
    return (f"Work it from the minutes: {_fmt(inp.get('speed'))} miles an hour times "
            f"{_fmt(res['minutes'])} minutes over sixty is "
            f"{_fmt(_r5(inp.get('speed') * res['minutes'] / 60))} miles, the same distance.")

def alt_agrees(inp, res):
    return abs(inp.get("speed") * res["minutes"] / 60 - res["distance"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"distance {_fmt(res['distance'])} miles",
            f"distance {_fmt(res['distance_km'])} kilometres",
            f"minutes {_fmt(res['minutes'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = 20 + rng.randrange(0, 101)
        h = 0.5 + rng.randrange(0, 46) / 10.0
        if s * h > 100:
            over += 1
    return f"100 seeded trips: {over} with a distance over 100 miles and {100 - over} at or under it."

inputs = {'speed': 60, 'time_hours': 2.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

