"""Demo program for the Swarm Optimization Calculator Database (swarm-optimization-calculator-signature).
Run: python3 demo-swarm-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# swarm-optimization-calculator-signature record 1: What A Swarm Optimization Calculator Is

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

def calc_compute(inp):
    n = inp.get("particles")
    d = inp.get("dimensions")
    v = inp.get("velocity")
    w = inp.get("inertia")
    dp = inp.get("pbest_gap")
    dg = inp.get("gbest_gap")
    if not _is_whole(n) or n < 0:
        return {"error": "The particle count must be a whole number that is not negative."}
    if not _is_whole(d) or d < 1:
        return {"error": "The dimension count must be a whole number of one or more."}
    if not _is_num(v):
        return {"error": "The velocity must be a number."}
    if not _is_num(w) or w < 0 or w > 1:
        return {"error": "The inertia must be a number from zero to one."}
    if not _is_num(dp):
        return {"error": "The personal-best gap must be a number."}
    if not _is_num(dg):
        return {"error": "The global-best gap must be a number."}
    new_v = _r5(w * v + dp + dg)
    return {"particles": int(n), "dimensions": int(d), "velocity": v,
            "inertia": w, "pbest_gap": dp, "gbest_gap": dg,
            "new_velocity": new_v, "velocity_change": _r5(new_v - v),
            "search_points": int(n) * int(d)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('particles'))} particles in {_fmt(inp.get('dimensions'))} dimensions, "
            f"velocity {_fmt(inp.get('velocity'))}, inertia {_fmt(inp.get('inertia'))}, "
            f"gaps {_fmt(inp.get('pbest_gap'))} and {_fmt(inp.get('gbest_gap'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The new velocity is {_fmt(inp.get('inertia'))} times {_fmt(inp.get('velocity'))}, "
            f"plus {_fmt(inp.get('pbest_gap'))}, plus {_fmt(inp.get('gbest_gap'))}, "
            f"which is {_fmt(res['new_velocity'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The new velocity is {_fmt(inp.get('inertia'))} times {_fmt(inp.get('velocity'))}, plus {_fmt(inp.get('pbest_gap'))}, plus {_fmt(inp.get('gbest_gap'))}, which is {_fmt(res['new_velocity'])}.",
            f"The velocity change is {_fmt(res['new_velocity'])} minus {_fmt(inp.get('velocity'))}, which is {_fmt(res['velocity_change'])}.",
            f"The search points are {_fmt(inp.get('particles'))} times {_fmt(inp.get('dimensions'))}, which is {_fmt(res['search_points'])}."]

def alt_line(inp, res):
    return (f"Work it from the velocity change: {_fmt(res['velocity_change'])} plus "
            f"{_fmt(inp.get('velocity'))} is {_fmt(_r5(res['velocity_change'] + inp.get('velocity')))}, the same new velocity.")

def alt_agrees(inp, res):
    return abs(res["velocity_change"] + inp.get("velocity") - res["new_velocity"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"new velocity {_fmt(res['new_velocity'])}",
            f"velocity change {_fmt(res['velocity_change'])}",
            f"search points {_fmt(res['search_points'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.randrange(-10, 11)
        w = rng.randrange(0, 101) / 100.0
        dp = rng.randrange(-10, 11)
        dg = rng.randrange(-10, 11)
        if w * v + dp + dg > 10:
            over += 1
    return f"100 seeded swarms: {over} with a new velocity over 10 and {100 - over} at or under it."

inputs = {'particles': 20, 'dimensions': 4, 'velocity': 2, 'inertia': 0.4, 'pbest_gap': 4, 'gbest_gap': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

