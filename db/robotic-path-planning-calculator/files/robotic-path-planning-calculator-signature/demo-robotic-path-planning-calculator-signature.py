"""Demo program for the Robotic Path Planning Calculator Database (robotic-path-planning-calculator-signature).
Run: python3 demo-robotic-path-planning-calculator-signature.py
The calculator computes from the numbers given.
"""
# robotic-path-planning-calculator-signature record 1: What A Robotic Path Planning Calculator Is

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
    sx = inp.get("start_x")
    sy = inp.get("start_y")
    gx = inp.get("goal_x")
    gy = inp.get("goal_y")
    path = inp.get("path_length")
    if not _is_whole(sx) or sx < 0 or sx > 100:
        return {"error": "Each coordinate must be a whole number from zero to one hundred."}
    if not _is_whole(sy) or sy < 0 or sy > 100:
        return {"error": "Each coordinate must be a whole number from zero to one hundred."}
    if not _is_whole(gx) or gx < 0 or gx > 100:
        return {"error": "Each coordinate must be a whole number from zero to one hundred."}
    if not _is_whole(gy) or gy < 0 or gy > 100:
        return {"error": "Each coordinate must be a whole number from zero to one hundred."}
    if not _is_whole(path) or path < 1 or path > 10000:
        return {"error": "The path length must be a whole number from one to ten thousand."}
    sx, sy, gx, gy, path = int(sx), int(sy), int(gx), int(gy), int(path)
    man = abs(gx - sx) + abs(gy - sy)
    if path < man:
        return {"error": "The path length must be at least the Manhattan distance."}
    return {"start_x": sx, "start_y": sy, "goal_x": gx, "goal_y": gy,
            "path_length": path, "manhattan": man,
            "efficiency": _r5(man / path), "detour": path - man}

def _inputs_phrase(inp):
    return (f"From ({_fmt(inp.get('start_x'))}, {_fmt(inp.get('start_y'))}) to "
            f"({_fmt(inp.get('goal_x'))}, {_fmt(inp.get('goal_y'))}) over a path of {_fmt(inp.get('path_length'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The Manhattan distance is the absolute x gap plus the absolute y gap, "
            f"which is {_fmt(res['manhattan'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The Manhattan distance is the absolute x gap plus the absolute y gap, which is {_fmt(res['manhattan'])}.",
            f"The efficiency is the Manhattan distance over the path length, which is {_fmt(res['efficiency'])}.",
            f"The detour is the path length minus the Manhattan distance, which is {_fmt(res['detour'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the efficiency times the path length is "
            f"{_fmt(res['efficiency'])} times {_fmt(inp.get('path_length'))}, which is "
            f"{_fmt(_r5(res['efficiency'] * inp.get('path_length')))}, the Manhattan distance.")

def alt_agrees(inp, res):
    return _r5(res["efficiency"] * inp.get("path_length")) == res["manhattan"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"Manhattan distance {_fmt(res['manhattan'])}",
            f"efficiency {_fmt(res['efficiency'])}",
            f"detour {_fmt(res['detour'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sx = rng.randrange(0, 10)
        sy = rng.randrange(0, 10)
        gx = sx + rng.randrange(1, 11)
        gy = sy + rng.randrange(1, 11)
        if (gx - sx) + (gy - sy) > 10:
            over += 1
    return f"100 seeded journeys: {over} with a Manhattan distance above ten and {100 - over} at or under it."

inputs = {'start_x': 0, 'start_y': 0, 'goal_x': 4, 'goal_y': 4, 'path_length': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

