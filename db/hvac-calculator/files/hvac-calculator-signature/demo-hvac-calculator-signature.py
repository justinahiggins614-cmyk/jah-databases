"""Demo program for the HVAC Calculator Database (hvac-calculator-signature).
Run: python3 demo-hvac-calculator-signature.py
The calculator computes from the numbers given.
"""
# hvac-calculator-signature record 1: What An HVAC Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries (e.g. 0.015625
    # -> 0.01562 in Python, 0.01563 in JS).
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs (needed for beam inertias,
    # viscosities, and other tiny values, where 5-decimal printing loses
    # precision).
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    area = inp.get("floor_area_m2")
    height = inp.get("ceiling_height_m")
    dt = inp.get("temperature_difference_c")
    ach = inp.get("air_changes_per_hour")
    if not _is_num(area) or area <= 0:
        return {"error": "The floor area must be a number larger than zero."}
    if not _is_num(height) or height <= 0:
        return {"error": "The ceiling height must be a number larger than zero."}
    if not _is_num(dt) or dt < 0:
        return {"error": "The temperature difference must be a number zero or larger."}
    if not _is_num(ach) or ach < 0:
        return {"error": "The air changes per hour must be a number zero or larger."}
    vol = area * height
    flow = vol * ach
    load = flow * 1.2 * 1.006 * dt / 3.6
    return {"floor_area_m2": area, "ceiling_height_m": height,
            "temperature_difference_c": dt, "air_changes_per_hour": ach,
            "room_volume_m3": _r5(vol), "air_flow_m3_per_h": _r5(flow),
            "cooling_load_w": _r5(load)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A room of " + _fmt(res["floor_area_m2"]) + " square metres with a ceiling " +
            _fmt(res["ceiling_height_m"]) + " metres high, a temperature difference of " +
            _fmt(res["temperature_difference_c"]) + " degrees, and " +
            _fmt(res["air_changes_per_hour"]) + " air changes per hour gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The cooling load is the air flow times the air density times the specific heat times the temperature difference: the load is " +
            _fmt(res["cooling_load_w"]) + " watts.")

def reject_line(inp, res):
    return (f"A room of {_fmt(inp.get('floor_area_m2'))} square metres with a ceiling " +
            f"{_fmt(inp.get('ceiling_height_m'))} metres high is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The textbook room is 50 square metres with a ceiling 2.5 metres high, a temperature difference of 10 degrees, and 4 air changes per hour.",
            "The room volume is 50 times 2.5, which is 125 cubic metres.",
            "The air flow is 125 times 4, which is 500 cubic metres per hour.",
            "The cooling load is 500 times 1.2 times 1.006 times 10 over 3.6, which is 1676.66667 watts."]

def alt_line(inp, res):
    return ("The cooling load times 3.6 over the temperature difference is " +
            _fmt(res["cooling_load_w"] * 3.6 / res["temperature_difference_c"]) +
            " kilojoules per hour per degree, the same air heat flow.")

def alt_agrees(inp, res):
    return abs(res["cooling_load_w"] * 3.6 / res["temperature_difference_c"] - res["air_flow_m3_per_h"] * 1.2 * 1.006) <= 0.01

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"room volume {_fmt(res['room_volume_m3'])} cubic metres",
            f"air flow {_fmt(res['air_flow_m3_per_h'])} cubic metres per hour",
            f"cooling load {_fmt(res['cooling_load_w'])} W"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        area = rng.choice([30.0, 50.0, 100.0, 200.0])
        height = rng.choice([2.5, 3.0, 3.5])
        dt = rng.choice([5.0, 10.0, 12.0, 15.0])
        ach = rng.choice([2.0, 4.0, 5.0, 6.0])
        load = area * height * ach * 1.2 * 1.006 * dt / 3.6
        if load > 5000.0:
            over += 1
    return f"100 seeded rooms: {over} with a cooling load over 5000 and {100 - over} at or under it."

inputs = {'floor_area_m2': 50, 'ceiling_height_m': 2.5, 'temperature_difference_c': 10, 'air_changes_per_hour': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

