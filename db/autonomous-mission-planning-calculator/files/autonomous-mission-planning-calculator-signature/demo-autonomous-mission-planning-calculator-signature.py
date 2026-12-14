"""Demo program for the Autonomous Mission Planning Calculator Database (autonomous-mission-planning-calculator-signature).
Run: python3 demo-autonomous-mission-planning-calculator-signature.py
The calculator computes from the numbers given.
"""
# autonomous-mission-planning-calculator-signature record 1: What An Autonomous Mission Planning Calculator Is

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
    w = inp.get("waypoints")
    d = inp.get("distance")
    s = inp.get("speed")
    r = inp.get("energy_rate")
    if not _is_whole(w) or w < 1 or w > 100:
        return {"error": "The waypoints must be a whole number from one to one hundred."}
    if not _is_num(d) or d <= 0 or d > 10000:
        return {"error": "The distance must be a number greater than zero and no more than ten thousand."}
    if not _is_num(s) or s <= 0 or s > 500:
        return {"error": "The speed must be a number greater than zero and no more than five hundred."}
    if not _is_num(r) or r <= 0 or r > 100:
        return {"error": "The energy rate must be a number greater than zero and no more than one hundred."}
    t = _r5(d / s)
    tpw = _r5(t / w)
    e = _r5(d * r)
    epw = _r5(e / w)
    return {"waypoints": int(w), "distance": d, "speed": s, "energy_rate": r,
            "mission_time": t, "time_per_waypoint": tpw,
            "total_energy": e, "energy_per_waypoint": epw}
def _inputs_phrase(inp):
    return f"a mission of {_fmt(inp.get('distance'))} over {_fmt(inp.get('waypoints'))} waypoints at a speed of {_fmt(inp.get('speed'))} and an energy rate of {_fmt(inp.get('energy_rate'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mission time is {_fmt(inp.get('distance'))} over {_fmt(inp.get('speed'))}, which is {_fmt(res['mission_time'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mission time is {_fmt(inp.get('distance'))} over {_fmt(inp.get('speed'))}, which is {_fmt(res['mission_time'])}." , f"The time per waypoint is {_fmt(res['mission_time'])} over {_fmt(inp.get('waypoints'))}, which is {_fmt(res['time_per_waypoint'])}." , f"The total energy is {_fmt(inp.get('distance'))} times {_fmt(inp.get('energy_rate'))}, which is {_fmt(res['total_energy'])}." ]
def alt_line(inp, res):
    return f"Check the energy per waypoint the other way: the total energy over the waypoints is {_fmt(_r5(res['total_energy'] / res['waypoints']))}, which is the energy per waypoint." 
def alt_agrees(inp, res):
    return abs(res["energy_per_waypoint"] - res["total_energy"] / res["waypoints"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mission time {_fmt(res['mission_time'])}", f"time per waypoint {_fmt(res['time_per_waypoint'])}", f"total energy {_fmt(res['total_energy'])}", f"energy per waypoint {_fmt(res['energy_per_waypoint'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(1, 10001)
        s = rng.randrange(1, 501)
        if d / s > 10:
            over += 1
    return f'100 seeded missions: {over} with a mission time over ten and {100 - over} at or under it.'

inputs = {'waypoints': 4, 'distance': 100, 'speed': 50, 'energy_rate': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

