"""Demo program for the Aerodynamic Drag Calculator Database (aerodynamic-drag-calculator-signature).
Run: python3 demo-aerodynamic-drag-calculator-signature.py
The calculator computes from the numbers given.
"""
# aerodynamic-drag-calculator-signature record 1: What A Aerodynamic Drag Calculator Is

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
    cd = inp.get("drag_coefficient")
    area = inp.get("frontal_area_m2")
    speed = inp.get("speed_mph")
    rho = inp.get("air_density")
    if not _is_num(cd) or cd < 0.05 or cd > 2:
        return {"error": "The drag coefficient must be a number from five hundredths to two."}
    if not _is_num(area) or area < 0.1 or area > 10:
        return {"error": "The frontal area must be a number from one tenth to ten."}
    if not _is_whole(speed) or speed < 0 or speed > 300:
        return {"error": "The speed must be a whole number from zero to three hundred."}
    if not _is_num(rho) or rho < 0.5 or rho > 3:
        return {"error": "The air density must be a number from one half to three."}
    v = _r5(speed * 0.44704)
    q = _r5(0.5 * rho * v * v)
    drag = _r5(q * cd * area)
    power_w = _r5(drag * v)
    power_hp = _r5(power_w / 745.7)
    return {"drag_coefficient": _r5(cd), "frontal_area_m2": _r5(area),
            "speed_mph": int(speed), "air_density": _r5(rho),
            "speed_ms": v, "dynamic_pressure": q, "drag_force_n": drag,
            "power_w": power_w, "power_hp": power_hp}

def _inputs_phrase(inp):
    return (f"drag coefficient {_fmt(inp.get('drag_coefficient'))} with "
            f"{_fmt(inp.get('frontal_area_m2'))} square metres at "
            f"{_fmt(inp.get('speed_mph'))} miles per hour in air of density "
            f"{_fmt(inp.get('air_density'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The drag force is the dynamic pressure times the drag coefficient "
            f"times the frontal area, which is {_fmt(res['dynamic_pressure'])} times "
            f"{_fmt(inp.get('drag_coefficient'))} times {_fmt(inp.get('frontal_area_m2'))}, "
            f"which is {_fmt(res['drag_force_n'])} newtons.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The speed in metres per second is {_fmt(inp.get('speed_mph'))} times zero point four four seven zero four, which is {_fmt(res['speed_ms'])}.",
            f"The dynamic pressure is one half times {_fmt(inp.get('air_density'))} times {_fmt(res['speed_ms'])} times {_fmt(res['speed_ms'])}, which is {_fmt(res['dynamic_pressure'])} pascals.",
            f"The drag force is {_fmt(res['dynamic_pressure'])} times {_fmt(inp.get('drag_coefficient'))} times {_fmt(inp.get('frontal_area_m2'))}, which is {_fmt(res['drag_force_n'])} newtons."]

def alt_line(inp, res):
    return (f"Work it from the power: {_fmt(res['drag_force_n'])} newtons times "
            f"{_fmt(res['speed_ms'])} metres per second is {_fmt(res['power_w'])} watts.")

def alt_agrees(inp, res):
    return _r5(res["drag_force_n"] * res["speed_ms"]) == res["power_w"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"speed {_fmt(res['speed_ms'])} metres per second",
            f"dynamic pressure {_fmt(res['dynamic_pressure'])} pascals",
            f"drag force {_fmt(res['drag_force_n'])} newtons",
            f"power {_fmt(res['power_w'])} watts",
            f"power {_fmt(res['power_hp'])} horsepower"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        cd = rng.randrange(20, 61) / 100.0
        area = rng.randrange(150, 301) / 100.0
        speed = rng.randrange(30, 121)
        rho = rng.randrange(110, 131) / 100.0
        v = _r5(speed * 0.44704)
        q = _r5(0.5 * rho * v * v)
        drag = _r5(q * cd * area)
        if drag > 300:
            over += 1
    return f"100 seeded drag cases: {over} with a drag force over three hundred newtons and {100 - over} at or under it."

inputs = {'drag_coefficient': 0.3, 'frontal_area_m2': 2.2, 'speed_mph': 60, 'air_density': 1.225}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

