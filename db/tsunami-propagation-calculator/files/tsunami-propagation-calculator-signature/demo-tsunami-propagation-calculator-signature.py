"""Demo program for the Tsunami Propagation Calculator Database (tsunami-propagation-calculator-signature).
Run: python3 demo-tsunami-propagation-calculator-signature.py
The calculator computes from the numbers given.
"""
# tsunami-propagation-calculator-signature record 1: What A Tsunami Propagation Calculator Is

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
    depth = inp.get("depth_m")
    dist = inp.get("distance_km")
    period = inp.get("period_s")
    if not _is_num(depth) or depth <= 0 or depth > 10000:
        return {"error": "The depth must be a number greater than zero and no more than ten thousand."}
    if not _is_num(dist) or dist <= 0 or dist > 100000:
        return {"error": "The distance must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(period) or period <= 0 or period > 10000:
        return {"error": "The period must be a number greater than zero and no more than ten thousand."}
    speed = _r5(math.sqrt(9.81 * depth))
    kmh = _r5(speed * 3.6)
    time_h = _r5(dist * 1000 / speed / 3600)
    wl = _r5(speed * period / 1000)
    return {"depth_m": depth, "distance_km": dist,
            "period_s": period, "wave_speed_ms": speed,
            "wave_speed_kmh": kmh, "travel_time_h": time_h,
            "wavelength_km": wl}
def _inputs_phrase(inp):
    return f"a wave over {_fmt(inp.get('depth_m'))} metres of water, travelling {_fmt(inp.get('distance_km'))} kilometres, with a period of {_fmt(inp.get('period_s'))} seconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wave speed is the square root of nine point eight one times {_fmt(inp.get('depth_m'))}, which is {_fmt(res['wave_speed_ms'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wave speed is the square root of nine point eight one times {_fmt(inp.get('depth_m'))}, which is {_fmt(res['wave_speed_ms'])}." , f"The wave speed in kilometres per hour is {_fmt(res['wave_speed_ms'])} times three point six, which is {_fmt(res['wave_speed_kmh'])}." , f"The travel time is {_fmt(inp.get('distance_km'))} times one thousand over {_fmt(res['wave_speed_ms'])} over three thousand six hundred, which is {_fmt(res['travel_time_h'])}." ]
def alt_line(inp, res):
    return f"Check the speed the other way: the speed in kilometres per hour over three point six is {_fmt(_r5(res['wave_speed_kmh'] / 3.6))}, which is the wave speed." 
def alt_agrees(inp, res):
    return abs(res["wave_speed_kmh"] / 3.6 - res["wave_speed_ms"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wave speed {_fmt(res['wave_speed_ms'])}", f"wave speed per hour {_fmt(res['wave_speed_kmh'])}", f"travel time {_fmt(res['travel_time_h'])}", f"wavelength {_fmt(res['wavelength_km'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        depth = rng.randrange(1, 1000001) / 100
        if math.sqrt(9.81 * depth) > 100:
            over += 1
    return f'100 seeded waves: {over} faster than one hundred metres per second and {100 - over} at or under it.'

inputs = {'depth_m': 4000, 'distance_km': 1000, 'period_s': 1800}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

