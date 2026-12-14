"""Demo program for the Robotics Engineering Calculator Database (robotics-engineering-calculator-signature).
Run: python3 demo-robotics-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# robotics-engineering-calculator-signature record 1: What A Robotics Engineering Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs.
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


GRAVITY = 9.81

def calc_compute(inp):
    l1 = inp.get("link1_m")
    l2 = inp.get("link2_m")
    a1 = inp.get("angle1_deg")
    a2 = inp.get("angle2_deg")
    m = inp.get("payload_kg")
    if not _is_num(l1) or l1 <= 0:
        return {"error": "The first link length must be a number larger than zero."}
    if not _is_num(l2) or l2 <= 0:
        return {"error": "The second link length must be a number larger than zero."}
    if not _is_num(a1) or a1 < -180 or a1 > 180:
        return {"error": "The first joint angle must be a number from minus one hundred and eighty to one hundred and eighty degrees."}
    if not _is_num(a2) or a2 < -180 or a2 > 180:
        return {"error": "The second joint angle must be a number from minus one hundred and eighty to one hundred and eighty degrees."}
    if not _is_num(m) or m < 0:
        return {"error": "The payload must be a number zero or larger."}
    r1 = math.radians(a1)
    r2 = math.radians(a1 + a2)
    x = l1 * math.cos(r1) + l2 * math.cos(r2)
    y = l1 * math.sin(r1) + l2 * math.sin(r2)
    d = math.hypot(x, y)
    return {"link1_m": l1, "link2_m": l2, "angle1_deg": a1, "angle2_deg": a2,
            "payload_kg": m, "end_x_m": _r5(x), "end_y_m": _r5(y),
            "reach_m": _r5(d), "torque_nm": _r5(m * GRAVITY * d)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A two-link arm with links of " + _fmt(res["link1_m"]) + " and " +
            _fmt(res["link2_m"]) + " metres, joint angles of " +
            _fmt(res["angle1_deg"]) + " and " + _fmt(res["angle2_deg"]) +
            " degrees, carrying " + _fmt(res["payload_kg"]) + " kilograms, gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The reach is the distance from the base to the end of the arm: " +
            "the square root of " + _fmt(res["end_x_m"]) + " squared plus " +
            _fmt(res["end_y_m"]) + " squared is " + _fmt(res["reach_m"]) + " metres.")

def reject_line(inp, res):
    return (f"A two-link arm with links of {_fmt(inp.get('link1_m'))} and "
            f"{_fmt(inp.get('link2_m'))} metres, joint angles of "
            f"{_fmt(inp.get('angle1_deg'))} and {_fmt(inp.get('angle2_deg'))} "
            f"degrees, carrying {_fmt(inp.get('payload_kg'))} kilograms, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The first link is one metre long at zero degrees, so its end sits one metre along the base line.",
            "The second link is one metre long at a right angle, so its end sits one metre up from there.",
            "The end of the arm sits at one metre across and one metre up.",
            "The reach is the square root of two, which is 1.41421 metres, and the torque is two times 9.81 times 1.41421, which is 27.74687 newton metres."]

def alt_line(inp, res):
    return ("The reach squared is " +
            _fmt(res["reach_m"] * res["reach_m"]) +
            " square metres, the sum of the squares of the two end positions.")

def alt_agrees(inp, res):
    return abs(res["reach_m"] * res["reach_m"] - (res["end_x_m"] * res["end_x_m"] + res["end_y_m"] * res["end_y_m"])) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"end position {_fmt(res['end_x_m'])} m across, {_fmt(res['end_y_m'])} m up",
            f"reach {_fmt(res['reach_m'])} m",
            f"holding torque {_fmt(res['torque_nm'])} Nm"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        l1 = rng.choice([0.5, 1.0, 1.5, 2.0])
        l2 = rng.choice([0.5, 1.0, 1.5, 2.0])
        a1 = rng.randrange(-180, 181, 15)
        a2 = rng.randrange(-180, 181, 15)
        x = l1 * math.cos(math.radians(a1)) + l2 * math.cos(math.radians(a1 + a2))
        y = l1 * math.sin(math.radians(a1)) + l2 * math.sin(math.radians(a1 + a2))
        if math.hypot(x, y) > 2.0:
            over += 1
    return f"100 seeded arm poses: {over} with a reach over 2 metres and {100 - over} at or under it."

inputs = {'link1_m': 1, 'link2_m': 1, 'angle1_deg': 0, 'angle2_deg': 90, 'payload_kg': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

