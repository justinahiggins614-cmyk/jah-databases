"""Demo program for the Neurophysiology Calculator Database (neurophysiology-calculator-signature).
Run: python3 demo-neurophysiology-calculator-signature.py
The calculator computes from the numbers given.
"""
# neurophysiology-calculator-signature record 1: What A Neurophysiology Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    dist = inp.get("distance")
    lat = inp.get("latency")
    amp = inp.get("amplitude")
    dur = inp.get("duration")
    area = inp.get("area")
    for k, val, lo, hi in (("distance", dist, 10, 1000), ("latency", lat, 0.1, 100), ("amplitude", amp, 0.1, 100), ("duration", dur, 0.1, 100), ("area", area, 0.1, 100)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    vel = _r5(dist / lat)
    charge = _r5(amp * dur)
    dens = _r5(amp / area)
    per = _r5(lat / dist)
    return {"distance": dist, "latency": lat, "amplitude": amp, "duration": dur, "area": area,
            "velocity": vel, "charge": charge, "amplitude_density": dens, "latency_per_mm": per}
def _inputs_phrase(inp):
    return f"distance {_fmt(inp.get('distance'))}, latency {_fmt(inp.get('latency'))}, amplitude {_fmt(inp.get('amplitude'))}, duration {_fmt(inp.get('duration'))}, and area {_fmt(inp.get('area'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The speed is the distance over the latency, which is {_fmt(res['velocity'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The speed is the distance over the latency, which is {_fmt(res['velocity'])}." , f"The charge is the amplitude times the duration, which is {_fmt(res['charge'])}." , f"The density is the amplitude over the area, which is {_fmt(res['amplitude_density'])}." ]
def alt_line(inp, res):
    return f"Check the time per length the other way: the latency over the distance is {_fmt(res['latency_per_mm'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["latency"] / res["distance"]) - res["latency_per_mm"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"speed {_fmt(res['velocity'])}", f"charge {_fmt(res['charge'])}", f"amplitude density {_fmt(res['amplitude_density'])}", f"time per length {_fmt(res['latency_per_mm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        dist = rng.randrange(1000, 100001) / 100
        lat = rng.randrange(10, 10001) / 100
        if dist / lat > 50:
            over += 1
    return f'100 seeded nerves: {over} carry their signal faster than fifty and {100 - over} carry it fifty or slower.'

inputs = {'distance': 100, 'latency': 5, 'amplitude': 10, 'duration': 2, 'area': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

