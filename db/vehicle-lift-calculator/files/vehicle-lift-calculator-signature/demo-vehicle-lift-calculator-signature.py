"""Demo program for the Vehicle Lift Calculator Database (vehicle-lift-calculator-signature).
Run: python3 demo-vehicle-lift-calculator-signature.py
The calculator computes from the numbers given.
"""
# vehicle-lift-calculator-signature record 1: What A Vehicle Lift Calculator Is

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
    cl = inp.get("lift_coefficient")
    area = inp.get("area_m2")
    speed = inp.get("speed_mph")
    rho = inp.get("air_density")
    if not _is_num(cl) or cl < 0.05 or cl > 2:
        return {"error": "The lift coefficient must be a number from five hundredths to two."}
    if not _is_num(area) or area < 0.1 or area > 10:
        return {"error": "The area must be a number from one tenth to ten."}
    if not _is_whole(speed) or speed < 0 or speed > 300:
        return {"error": "The speed must be a whole number from zero to three hundred."}
    if not _is_num(rho) or rho < 0.5 or rho > 3:
        return {"error": "The air density must be a number from one half to three."}
    v = _r5(speed * 0.44704)
    q = _r5(0.5 * rho * v * v)
    lift = _r5(q * cl * area)
    lift_kg = _r5(lift / 9.81)
    per_area = _r5(lift / area)
    return {"lift_coefficient": _r5(cl), "area_m2": _r5(area),
            "speed_mph": int(speed), "air_density": _r5(rho),
            "speed_ms": v, "dynamic_pressure": q, "lift_force_n": lift,
            "lift_kg": lift_kg, "lift_per_area": per_area}

def _inputs_phrase(inp):
    return (f"lift coefficient {_fmt(inp.get('lift_coefficient'))} with "
            f"{_fmt(inp.get('area_m2'))} square metres at "
            f"{_fmt(inp.get('speed_mph'))} miles per hour in air of density "
            f"{_fmt(inp.get('air_density'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The lift force is the dynamic pressure times the lift coefficient "
            f"times the area, which is {_fmt(res['dynamic_pressure'])} times "
            f"{_fmt(inp.get('lift_coefficient'))} times {_fmt(inp.get('area_m2'))}, "
            f"which is {_fmt(res['lift_force_n'])} newtons.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The speed in metres per second is {_fmt(inp.get('speed_mph'))} times zero point four four seven zero four, which is {_fmt(res['speed_ms'])}.",
            f"The dynamic pressure is one half times {_fmt(inp.get('air_density'))} times {_fmt(res['speed_ms'])} times {_fmt(res['speed_ms'])}, which is {_fmt(res['dynamic_pressure'])} pascals.",
            f"The lift force is {_fmt(res['dynamic_pressure'])} times {_fmt(inp.get('lift_coefficient'))} times {_fmt(inp.get('area_m2'))}, which is {_fmt(res['lift_force_n'])} newtons."]

def alt_line(inp, res):
    return (f"Work it from the dynamic pressure: {_fmt(res['dynamic_pressure'])} times "
            f"{_fmt(inp.get('lift_coefficient'))} times {_fmt(inp.get('area_m2'))} is "
            f"{_fmt(res['lift_force_n'])}, the lift force.")

def alt_agrees(inp, res):
    return _r5(res["dynamic_pressure"] * res["lift_coefficient"] * res["area_m2"]) == res["lift_force_n"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"speed {_fmt(res['speed_ms'])} metres per second",
            f"dynamic pressure {_fmt(res['dynamic_pressure'])} pascals",
            f"lift force {_fmt(res['lift_force_n'])} newtons",
            f"lift {_fmt(res['lift_kg'])} kilograms",
            f"lift per square metre {_fmt(res['lift_per_area'])} newtons"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        cl = rng.randrange(20, 81) / 100.0
        area = rng.randrange(50, 201) / 100.0
        speed = rng.randrange(20, 101)
        rho = rng.randrange(110, 131) / 100.0
        v = _r5(speed * 0.44704)
        q = _r5(0.5 * rho * v * v)
        lift = _r5(q * cl * area)
        if lift > 150:
            over += 1
    return f"100 seeded lift cases: {over} with a lift force over one hundred and fifty newtons and {100 - over} at or under it."

inputs = {'lift_coefficient': 0.5, 'area_m2': 1.5, 'speed_mph': 40, 'air_density': 1.225}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

