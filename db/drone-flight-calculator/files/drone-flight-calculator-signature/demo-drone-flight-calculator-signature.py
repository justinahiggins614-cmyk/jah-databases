"""Demo program for the Drone Flight Calculator Database (drone-flight-calculator-signature).
Run: python3 demo-drone-flight-calculator-signature.py
The calculator computes from the numbers given.
"""
# drone-flight-calculator-signature record 1: What A Drone Flight Calculator Is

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
    cap = inp.get("battery_mah")
    curr = inp.get("current_draw")
    speed = inp.get("speed_ms")
    wind = inp.get("wind_ms")
    if not _is_whole(cap) or cap < 100 or cap > 50000:
        return {"error": "The battery capacity must be a whole number from one hundred to fifty thousand."}
    if not _is_num(curr) or curr <= 0 or curr > 100:
        return {"error": "The current draw must be a number greater than zero and no more than one hundred."}
    if not _is_num(speed) or speed < 0 or speed > 50:
        return {"error": "The airspeed must be a number from zero to fifty."}
    if not _is_num(wind) or wind < 0 or wind > 50:
        return {"error": "The wind speed must be a number from zero to fifty."}
    flight = _r5(cap / 1000 / curr * 60)
    ground = _r5(max(0, speed - wind))
    rng = _r5(ground * flight * 60 / 1000)
    per_km = _r5(100 / rng) if rng > 0 else 0.0
    return {"battery_mah": int(cap), "current_draw": curr, "speed_ms": speed,
            "wind_ms": wind, "flight_time_min": flight, "ground_speed": ground,
            "range_km": rng, "battery_per_km": per_km}
def _inputs_phrase(inp):
    return f"a drone with {_fmt(inp.get('battery_mah'))} milliamp-hours drawing {_fmt(inp.get('current_draw'))} amps at {_fmt(inp.get('speed_ms'))} metres per second against {_fmt(inp.get('wind_ms'))} metres per second of wind" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The flight time is {_fmt(inp.get('battery_mah'))} over a thousand over {_fmt(inp.get('current_draw'))} times sixty, which is {_fmt(res['flight_time_min'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The flight time is {_fmt(inp.get('battery_mah'))} over a thousand over {_fmt(inp.get('current_draw'))} times sixty, which is {_fmt(res['flight_time_min'])}." , f"The ground speed is {_fmt(inp.get('speed_ms'))} minus {_fmt(inp.get('wind_ms'))}, which is {_fmt(res['ground_speed'])}." , f"The range is {_fmt(res['ground_speed'])} times {_fmt(res['flight_time_min'])} minutes, which is {_fmt(res['range_km'])}." ]
def alt_line(inp, res):
    return f"Check the flight time the other way: the flight time in hours times the current is {_fmt(_r5(res['flight_time_min'] / 60 * res['current_draw']))} amp-hours, the battery." 
def alt_agrees(inp, res):
    return _r5(res["flight_time_min"] / 60 * res["current_draw"]) == _r5(res["battery_mah"] / 1000)
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"flight time {_fmt(res['flight_time_min'])}", f"ground speed {_fmt(res['ground_speed'])}", f"range {_fmt(res['range_km'])}", f"battery per kilometre {_fmt(res['battery_per_km'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        cap = rng.randrange(100, 10001)
        cur = rng.randrange(1, 101) / 10
        if cap / 1000 / cur * 60 > 20:
            over += 1
    return f'100 seeded drones: {over} with more than twenty minutes of flight time and {100 - over} at or under it.'

inputs = {'battery_mah': 5000, 'current_draw': 20, 'speed_ms': 15, 'wind_ms': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

