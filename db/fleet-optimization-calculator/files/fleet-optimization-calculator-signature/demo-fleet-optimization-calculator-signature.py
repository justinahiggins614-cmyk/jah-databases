"""Demo program for the Fleet Optimization Calculator Database (fleet-optimization-calculator-signature).
Run: python3 demo-fleet-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# fleet-optimization-calculator-signature record 1: What A Fleet Optimization Calculator Is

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
    vehicles = inp.get("vehicles")
    km_day = inp.get("km_per_day")
    days = inp.get("days")
    cost = inp.get("cost_per_km")
    if not _is_whole(vehicles) or vehicles < 1 or vehicles > 1000:
        return {"error": "The vehicles must be a whole number from one to one thousand."}
    if not _is_num(km_day) or km_day < 1 or km_day > 1000:
        return {"error": "The kilometres a day must be a number from one to one thousand."}
    if not _is_whole(days) or days < 1 or days > 365:
        return {"error": "The days must be a whole number from one to three hundred and sixty-five."}
    if not _is_num(cost) or cost < 0.01 or cost > 10:
        return {"error": "The cost per kilometre must be a number from one hundredth to ten."}
    vehicles = int(vehicles)
    days = int(days)
    total_km = _r5(vehicles * km_day * days)
    total_cost = _r5(total_km * cost)
    cost_per_vehicle = _r5(total_cost / vehicles)
    km_per_vehicle = _r5(total_km / vehicles)
    return {"vehicles": vehicles, "km_per_day": _r5(km_day), "days": days,
            "cost_per_km": _r5(cost), "total_km": total_km, "total_cost": total_cost,
            "cost_per_vehicle": cost_per_vehicle, "km_per_vehicle": km_per_vehicle}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('vehicles'))} vehicles at {_fmt(inp.get('km_per_day'))} kilometres a day "
            f"for {_fmt(inp.get('days'))} days at a cost of {_fmt(inp.get('cost_per_km'))} per kilometre")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total kilometres are the vehicles times the kilometres a day times the days, "
            f"which is {_fmt(res['vehicles'])} times {_fmt(res['km_per_day'])} times "
            f"{_fmt(res['days'])}, which is {_fmt(res['total_km'])} kilometres.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total kilometres are {_fmt(inp.get('vehicles'))} times {_fmt(inp.get('km_per_day'))} times {_fmt(inp.get('days'))}, which is {_fmt(res['total_km'])} kilometres.",
            f"The total cost is {_fmt(res['total_km'])} times {_fmt(inp.get('cost_per_km'))}, which is {_fmt(res['total_cost'])}.",
            f"The cost per vehicle is {_fmt(res['total_cost'])} over {_fmt(inp.get('vehicles'))}, which is {_fmt(res['cost_per_vehicle'])}."]

def alt_line(inp, res):
    return (f"Work it from the total cost: {_fmt(res['total_cost'])} over {_fmt(res['vehicles'])} "
            f"is {_fmt(res['cost_per_vehicle'])}, the cost per vehicle.")

def alt_agrees(inp, res):
    return _r5(res["total_cost"] / res["vehicles"]) == res["cost_per_vehicle"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total kilometres {_fmt(res['total_km'])}",
            f"total cost {_fmt(res['total_cost'])}",
            f"cost per vehicle {_fmt(res['cost_per_vehicle'])}",
            f"kilometres per vehicle {_fmt(res['km_per_vehicle'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vehicles = rng.randrange(1, 51)
        km_day = rng.randrange(50, 301)
        days = rng.randrange(10, 61)
        total = _r5(vehicles * km_day * days)
        if total > 100000:
            over += 1
    return f"100 seeded fleets: {over} with a total over one hundred thousand kilometres and {100 - over} at or under it."

inputs = {'vehicles': 12, 'km_per_day': 150, 'days': 30, 'cost_per_km': 0.8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

