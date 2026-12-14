"""Demo program for the Maritime Navigation Calculator Database (maritime-navigation-calculator-signature).
Run: python3 demo-maritime-navigation-calculator-signature.py
The calculator computes from the numbers given.
"""
# maritime-navigation-calculator-signature record 1: What A Maritime Navigation Calculator Is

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
    dist = inp.get("distance_nm")
    speed = inp.get("speed_knots")
    current = inp.get("current_knots")
    burn = inp.get("fuel_burn_lph")
    if not _is_whole(dist) or dist < 0 or dist > 10000:
        return {"error": "The distance must be a whole number from zero to ten thousand."}
    if not _is_whole(speed) or speed < 1 or speed > 100:
        return {"error": "The speed must be a whole number from one to one hundred."}
    if not _is_num(current) or current < 0 or current > 20:
        return {"error": "The current must be a number from zero to twenty."}
    if not _is_num(burn) or burn < 0 or burn > 500:
        return {"error": "The fuel burn must be a number from zero to five hundred."}
    eff = _r5(speed - current)
    if eff <= 0:
        return {"error": "The current cannot be as fast as the ship."}
    time_h = _r5(dist / eff)
    time_m = _r5(time_h * 60)
    fuel = _r5(time_h * burn)
    return {"distance_nm": int(dist), "speed_knots": int(speed),
            "current_knots": _r5(current), "fuel_burn_lph": _r5(burn),
            "effective_speed": eff, "time_hours": time_h,
            "time_minutes": time_m, "fuel_litres": fuel}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('distance_nm'))} nautical miles at "
            f"{_fmt(inp.get('speed_knots'))} knots against "
            f"{_fmt(inp.get('current_knots'))} knots of current burning "
            f"{_fmt(inp.get('fuel_burn_lph'))} litres per hour")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The time is the distance over the effective speed, which is "
            f"{_fmt(inp.get('distance_nm'))} over {_fmt(res['effective_speed'])}, "
            f"which is {_fmt(res['time_hours'])} hours.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The effective speed is {_fmt(inp.get('speed_knots'))} minus {_fmt(inp.get('current_knots'))}, which is {_fmt(res['effective_speed'])} knots.",
            f"The time is {_fmt(inp.get('distance_nm'))} over {_fmt(res['effective_speed'])}, which is {_fmt(res['time_hours'])} hours.",
            f"The fuel is {_fmt(res['time_hours'])} times {_fmt(inp.get('fuel_burn_lph'))}, which is {_fmt(res['fuel_litres'])} litres."]

def alt_line(inp, res):
    return (f"Work it from the fuel: {_fmt(res['fuel_litres'])} litres over "
            f"{_fmt(inp.get('fuel_burn_lph'))} litres per hour is "
            f"{_fmt(res['time_hours'])} hours.")

def alt_agrees(inp, res):
    return _r5(res["fuel_litres"] / res["fuel_burn_lph"]) == res["time_hours"] if res["fuel_burn_lph"] > 0 else res["time_hours"] == 0.0

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"effective speed {_fmt(res['effective_speed'])} knots",
            f"time {_fmt(res['time_hours'])} hours",
            f"time {_fmt(res['time_minutes'])} minutes",
            f"fuel {_fmt(res['fuel_litres'])} litres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        dist = rng.randrange(50, 501)
        speed = rng.randrange(10, 31)
        current = rng.randrange(0, 501) / 100.0
        burn = rng.randrange(500, 3001) / 100.0
        eff = _r5(speed - current)
        if eff <= 0:
            continue
        time_h = _r5(dist / eff)
        fuel = _r5(time_h * burn)
        if fuel > 200:
            over += 1
    return f"100 seeded voyages: {over} with a fuel use over two hundred litres and {100 - over} at or under it."

inputs = {'distance_nm': 100, 'speed_knots': 20, 'current_knots': 2, 'fuel_burn_lph': 15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

