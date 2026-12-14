"""Demo program for the Flight Planning Calculator Database (flight-planning-calculator-signature).
Run: python3 demo-flight-planning-calculator-signature.py
The calculator computes from the numbers given.
"""
# flight-planning-calculator-signature record 1: What A Flight Planning Calculator Is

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
    speed = inp.get("ground_speed_knots")
    burn = inp.get("fuel_burn_gph")
    reserve = inp.get("reserve_minutes")
    if not _is_whole(dist) or dist < 0 or dist > 10000:
        return {"error": "The distance must be a whole number from zero to ten thousand."}
    if not _is_whole(speed) or speed < 1 or speed > 1000:
        return {"error": "The ground speed must be a whole number from one to one thousand."}
    if not _is_num(burn) or burn < 0 or burn > 100:
        return {"error": "The fuel burn must be a number from zero to one hundred."}
    if not _is_num(reserve) or reserve < 0 or reserve > 600:
        return {"error": "The reserve must be a number from zero to six hundred."}
    dist = int(dist)
    speed = int(speed)
    time_h = _r5(dist / speed)
    time_m = _r5(time_h * 60)
    fuel = _r5(time_h * burn)
    reserve_fuel = _r5(reserve / 60 * burn)
    total = _r5(fuel + reserve_fuel)
    return {"distance_nm": dist, "ground_speed_knots": speed,
            "fuel_burn_gph": _r5(burn), "reserve_minutes": _r5(reserve),
            "time_hours": time_h, "time_minutes": time_m,
            "fuel_gallons": fuel, "reserve_gallons": reserve_fuel,
            "total_fuel_gallons": total}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('distance_nm'))} nautical miles at "
            f"{_fmt(inp.get('ground_speed_knots'))} knots burning "
            f"{_fmt(inp.get('fuel_burn_gph'))} gallons per hour with "
            f"{_fmt(inp.get('reserve_minutes'))} minutes of reserve")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The time is the distance over the ground speed, which is "
            f"{_fmt(inp.get('distance_nm'))} over {_fmt(inp.get('ground_speed_knots'))}, "
            f"which is {_fmt(res['time_hours'])} hours.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The time is {_fmt(inp.get('distance_nm'))} over {_fmt(inp.get('ground_speed_knots'))}, which is {_fmt(res['time_hours'])} hours.",
            f"The fuel is {_fmt(res['time_hours'])} times {_fmt(inp.get('fuel_burn_gph'))}, which is {_fmt(res['fuel_gallons'])} gallons.",
            f"The total fuel is {_fmt(res['fuel_gallons'])} plus {_fmt(res['reserve_gallons'])}, which is {_fmt(res['total_fuel_gallons'])} gallons."]

def alt_line(inp, res):
    return (f"Check the total: the total fuel minus the reserve fuel is "
            f"{_fmt(res['total_fuel_gallons'])} minus {_fmt(res['reserve_gallons'])}, "
            f"which is {_fmt(res['fuel_gallons'])} gallons.")

def alt_agrees(inp, res):
    return _r5(res["total_fuel_gallons"] - res["reserve_gallons"]) == res["fuel_gallons"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"time {_fmt(res['time_hours'])} hours",
            f"time {_fmt(res['time_minutes'])} minutes",
            f"fuel {_fmt(res['fuel_gallons'])} gallons",
            f"reserve fuel {_fmt(res['reserve_gallons'])} gallons",
            f"total fuel {_fmt(res['total_fuel_gallons'])} gallons"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        dist = rng.randrange(100, 1001)
        speed = rng.randrange(80, 251)
        burn = rng.randrange(500, 2001) / 100.0
        reserve = rng.randrange(30, 91)
        time_h = _r5(dist / speed)
        fuel = _r5(time_h * burn)
        total = _r5(fuel + _r5(reserve / 60 * burn))
        if total > 50:
            over += 1
    return f"100 seeded flight plans: {over} with a total fuel over fifty gallons and {100 - over} at or under it."

inputs = {'distance_nm': 300, 'ground_speed_knots': 120, 'fuel_burn_gph': 10, 'reserve_minutes': 45}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

