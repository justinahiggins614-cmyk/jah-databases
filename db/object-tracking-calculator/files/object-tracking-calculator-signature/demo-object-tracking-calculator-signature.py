"""Demo program for the Object Tracking Calculator Database (object-tracking-calculator-signature).
Run: python3 demo-object-tracking-calculator-signature.py
The calculator computes from the numbers given.
"""
# object-tracking-calculator-signature record 1: What A Object Tracking Calculator Is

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
    x1 = inp.get("x1")
    y1 = inp.get("y1")
    x2 = inp.get("x2")
    y2 = inp.get("y2")
    dt = inp.get("dt")
    for key, val in (("first x", x1), ("first y", y1), ("second x", x2), ("second y", y2)):
        if not _is_num(val) or val < -1000 or val > 1000:
            return {"error": f"The {key} must be a number from minus one thousand to one thousand."}
    if not _is_num(dt) or dt <= 0 or dt > 100:
        return {"error": "The time must be a number greater than zero and no more than one hundred."}
    dx = x2 - x1
    dy = y2 - y1
    dist = _r5(math.sqrt(dx * dx + dy * dy))
    speed = _r5(dist / dt)
    vx = _r5(dx / dt)
    vy = _r5(dy / dt)
    direction = _r5(math.atan2(dy, dx) * 180 / math.pi)
    return {"x1": x1, "y1": y1, "x2": x2, "y2": y2, "dt": dt,
            "distance": dist, "speed": speed, "velocity_x": vx,
            "velocity_y": vy, "direction_deg": direction}
def _inputs_phrase(inp):
    return f"from ({_fmt(inp.get('x1'))}, {_fmt(inp.get('y1'))}) to ({_fmt(inp.get('x2'))}, {_fmt(inp.get('y2'))}) in {_fmt(inp.get('dt'))} seconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The distance is the straight line between the two positions, which is {_fmt(res['distance'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The distance is the straight line between the two positions, which is {_fmt(res['distance'])}." , f"The speed is {_fmt(res['distance'])} over {_fmt(inp.get('dt'))}, which is {_fmt(res['speed'])}." , f"The direction is the angle of the motion, which is {_fmt(res['direction_deg'])}." ]
def alt_line(inp, res):
    return f"Check the speed the other way: the distance over the speed is {_fmt(_r5(res['distance'] / res['speed'])) if res['speed'] else 'none'}, the time." 
def alt_agrees(inp, res):
    return res["speed"] == _r5(res["distance"] / res["dt"])
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"distance {_fmt(res['distance'])}", f"speed {_fmt(res['speed'])}", f"velocity east {_fmt(res['velocity_x'])}", f"velocity north {_fmt(res['velocity_y'])}", f"direction {_fmt(res['direction_deg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        dx = rng.randrange(-20, 21)
        dy = rng.randrange(-20, 21)
        if math.sqrt(dx * dx + dy * dy) > 10:
            over += 1
    return f'100 seeded tracks: {over} with more than ten metres of travel and {100 - over} at or under it.'

inputs = {'x1': 0, 'y1': 0, 'x2': 3, 'y2': 4, 'dt': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

