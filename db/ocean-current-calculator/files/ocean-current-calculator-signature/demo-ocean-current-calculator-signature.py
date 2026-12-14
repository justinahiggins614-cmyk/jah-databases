"""Demo program for the Ocean Current Calculator Database (ocean-current-calculator-signature).
Run: python3 demo-ocean-current-calculator-signature.py
The calculator computes from the numbers given.
"""
# ocean-current-calculator-signature record 1: What An Ocean Current Calculator Is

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

OMEGA = 7.2921e-5

def calc_compute(inp):
    dh = inp.get("dh")
    dist = inp.get("distance")
    lat = inp.get("latitude")
    if not _is_num(dh):
        return {"error": "The height difference must be a number."}
    if not _is_num(dist):
        return {"error": "The distance must be a number."}
    if not _is_num(lat):
        return {"error": "The latitude must be a number."}
    if dh < 0 or dist <= 0:
        return {"error": "The height difference cannot be negative and the distance must be larger than zero."}
    if lat <= 0 or lat > 90:
        return {"error": "The latitude must lie between zero and ninety degrees."}
    f_raw = 2 * OMEGA * math.sin(math.radians(lat))
    sp_raw = 9.81 * (dh / dist) / f_raw
    return {"dh": dh, "distance": dist, "latitude": lat,
            "coriolis": _r5(f_raw), "slope": _r5(dh / dist * 1000000),
            "speed": _r5(sp_raw), "time": _r5(1000 / sp_raw) if sp_raw != 0 else 0.0}

def _inputs_phrase(inp):
    return (f"A height difference of {_fmt(inp.get('dh'))}, a distance of {_fmt(inp.get('distance'))}, "
            f"and a latitude of {_fmt(inp.get('latitude'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The speed is gravity times the slope over the Coriolis parameter, "
            f"which is {_fmt(res['speed'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The Coriolis parameter is {_fmt(res['coriolis'])} and the slope is {_fmt(res['slope'])} millimetres per kilometre.",
            f"The speed is {_fmt(res['speed'])}.",
            f"The time to travel one kilometre is {_fmt(res['time'])}."]

def alt_line(inp, res):
    if res["speed"] == 0:
        return (f"The height difference is zero, so the speed is zero and the time is zero, "
                f"which is {_fmt(res['time'])}.")
    return (f"Work the time straight from the inputs: one thousand over the unrounded speed "
            f"is {_fmt(res['time'])}, the time.")

def alt_agrees(inp, res):
    f_raw = 2 * OMEGA * math.sin(math.radians(res["latitude"]))
    sp_raw = 9.81 * (res["dh"] / res["distance"]) / f_raw
    if sp_raw == 0:
        return res["time"] == 0.0
    return _r5(1000 / sp_raw) == res["time"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"coriolis {_fmt(res['coriolis'])}",
            f"slope {_fmt(res['slope'])}",
            f"speed {_fmt(res['speed'])}",
            f"time {_fmt(res['time'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        dh = rng.randrange(1, 10) / 10
        dist = rng.randrange(1, 10) * 10000
        lat = rng.randrange(10, 80)
        f_raw = 2 * 7.2921e-5 * math.sin(math.radians(lat))
        if 9.81 * (dh / dist) / f_raw > 0.1:
            over += 1
    return f"100 seeded currents: {over} with a speed above one tenth and {100 - over} at or under it."

inputs = {'dh': 0.1, 'distance': 100000.0, 'latitude': 45.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

