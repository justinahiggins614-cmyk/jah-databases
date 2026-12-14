"""Demo program for the Autonomous Navigation Calculator Database (autonomous-navigation-calculator-signature).
Run: python3 demo-autonomous-navigation-calculator-signature.py
The calculator computes from the numbers given.
"""
# autonomous-navigation-calculator-signature record 1: What A Autonomous Navigation Calculator Is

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
    dist = inp.get("straight_distance")
    factor = inp.get("detour_factor")
    speed = inp.get("speed")
    turn = inp.get("turn_rate")
    heading = inp.get("heading_change")
    if not _is_num(dist) or dist < 0 or dist > 1000:
        return {"error": "The straight distance must be a number from zero to one thousand."}
    if not _is_num(factor) or factor < 1 or factor > 5:
        return {"error": "The detour factor must be a number from one to five."}
    if not _is_num(speed) or speed <= 0 or speed > 200:
        return {"error": "The speed must be a number greater than zero and no more than two hundred."}
    if not _is_num(turn) or turn <= 0 or turn > 180:
        return {"error": "The turn rate must be a number greater than zero and no more than one hundred and eighty."}
    if not _is_num(heading) or heading < 0 or heading > 360:
        return {"error": "The heading change must be a number from zero to three hundred and sixty."}
    path = _r5(dist * factor)
    travel = _r5(path / speed)
    turn_time = _r5(heading / turn)
    total = _r5(travel + turn_time)
    return {"straight_distance": dist, "detour_factor": factor, "speed": speed,
            "turn_rate": turn, "heading_change": heading, "path_length": path,
            "travel_time": travel, "turn_time": turn_time, "total_time": total}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('straight_distance'))} kilometres straight with a detour factor of {_fmt(inp.get('detour_factor'))} at {_fmt(inp.get('speed'))} kilometres per hour" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The path length is {_fmt(inp.get('straight_distance'))} times {_fmt(inp.get('detour_factor'))}, which is {_fmt(res['path_length'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The path length is {_fmt(inp.get('straight_distance'))} times {_fmt(inp.get('detour_factor'))}, which is {_fmt(res['path_length'])}." , f"The travel time is {_fmt(res['path_length'])} over {_fmt(inp.get('speed'))}, which is {_fmt(res['travel_time'])}." , f"The turn time is {_fmt(inp.get('heading_change'))} over {_fmt(inp.get('turn_rate'))}, which is {_fmt(res['turn_time'])}." ]
def alt_line(inp, res):
    return f"Add the times: the travel time plus the turn time is {_fmt(_r5(res['travel_time'] + res['turn_time']))}, the total time." 
def alt_agrees(inp, res):
    return res["total_time"] == _r5(res["travel_time"] + res["turn_time"])
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"path length {_fmt(res['path_length'])}", f"travel time {_fmt(res['travel_time'])}", f"turn time {_fmt(res['turn_time'])}", f"total time {_fmt(res['total_time'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(0, 501)
        f = rng.randrange(10, 51) / 10
        if d * f > 100:
            over += 1
    return f'100 seeded routes: {over} with more than a hundred kilometres of path and {100 - over} at or under it.'

inputs = {'straight_distance': 100, 'detour_factor': 2, 'speed': 50, 'turn_rate': 30, 'heading_change': 90}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

