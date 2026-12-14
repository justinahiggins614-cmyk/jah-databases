"""Demo program for the Motor Calculator Database (motor-calculator-signature).
Run: python3 demo-motor-calculator-signature.py
The calculator computes from the numbers given.
"""
# motor-calculator-signature record 1: What A Motor Calculator Is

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
    p = inp.get("power_w")
    rpm = inp.get("speed_rpm")
    v = inp.get("voltage_v")
    if not _is_num(p) or p < 0:
        return {"error": "The power must be a number zero or larger."}
    if not _is_num(rpm) or rpm <= 0:
        return {"error": "The speed must be a number larger than zero."}
    if not _is_num(v) or v <= 0:
        return {"error": "The voltage must be a number larger than zero."}
    w = rpm * 2.0 * math.pi / 60.0
    t = p / w
    i = p / v
    return {"power_w": p, "speed_rpm": rpm, "voltage_v": v,
            "angular_speed_rad_per_s": _r5(w), "torque_nm": _r5(t),
            "current_a": _r5(i)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A motor taking " + _fmt(res["power_w"]) + " watts at " +
            _fmt(res["speed_rpm"]) + " revolutions per minute on " +
            _fmt(res["voltage_v"]) + " volts gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The torque is the power over the angular speed: " +
            _fmt(res["power_w"]) + " over " + _fmt(res["angular_speed_rad_per_s"]) +
            " is " + _fmt(res["torque_nm"]) + " newton metres.")

def reject_line(inp, res):
    return (f"A motor taking {_fmt(inp.get('power_w'))} watts at " +
            f"{_fmt(inp.get('speed_rpm'))} revolutions per minute is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The textbook motor takes 750 watts at 1500 revolutions per minute on 230 volts.",
            "The angular speed is 1500 times two times pi over 60, which is 157.07963 radians per second.",
            "The torque is 750 over 157.07963, which is 4.77465 newton metres.",
            "The current is 750 over 230, which is 3.26087 amperes."]

def alt_line(inp, res):
    return ("The torque times the angular speed is " +
            _fmt(res["torque_nm"] * res["angular_speed_rad_per_s"]) +
            " watts, the same power.")

def alt_agrees(inp, res):
    return abs(res["torque_nm"] * res["angular_speed_rad_per_s"] - res["power_w"]) <= 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"angular speed {_fmt(res['angular_speed_rad_per_s'])} radians per second",
            f"torque {_fmt(res['torque_nm'])} Nm",
            f"current {_fmt(res['current_a'])} A"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.choice([250.0, 750.0, 1500.0, 2200.0, 5000.0])
        rpm = rng.choice([900.0, 1450.0, 1750.0, 2900.0])
        if p / (rpm * 2.0 * math.pi / 60.0) > 5.0:
            over += 1
    return f"100 seeded motors: {over} with a torque over 5 and {100 - over} at or under it."

inputs = {'power_w': 750, 'speed_rpm': 1500, 'voltage_v': 230}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

