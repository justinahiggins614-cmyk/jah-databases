"""Demo program for the Robot Dynamics Calculator Database (robot-dynamics-calculator-signature).
Run: python3 demo-robot-dynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# robot-dynamics-calculator-signature record 1: What A Robot Dynamics Calculator Is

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
    m = inp.get("mass")
    length = inp.get("length")
    alpha = inp.get("angular_accel")
    if not _is_num(m) or m <= 0:
        return {"error": "The mass must be a number greater than zero."}
    if not _is_num(length) or length <= 0:
        return {"error": "The length must be a number greater than zero."}
    if not _is_num(alpha) or alpha < 0:
        return {"error": "The angular acceleration must be a number that is not negative."}
    grav = _r5(m * 9.81 * length)
    iner = _r5((m * length * length / 3) * alpha)
    return {"mass": m, "length": length, "angular_accel": alpha,
            "gravity_torque": grav, "inertia_torque": iner,
            "torque": _r5(m * 9.81 * length + (m * length * length / 3) * alpha)}

def _inputs_phrase(inp):
    return (f"A mass of {_fmt(inp.get('mass'))} on a length of {_fmt(inp.get('length'))} "
            f"with an angular acceleration of {_fmt(inp.get('angular_accel'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The torque is {_fmt(inp.get('mass'))} times nine and eighty-one hundredths times "
            f"{_fmt(inp.get('length'))} plus the inertia term, which is {_fmt(res['torque'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The gravity torque is {_fmt(inp.get('mass'))} times nine and eighty-one hundredths times {_fmt(inp.get('length'))}, which is {_fmt(res['gravity_torque'])}.",
            f"The inertia torque is the mass times the length squared over three times the angular acceleration, which is {_fmt(res['inertia_torque'])}.",
            f"The torque is the gravity torque plus the inertia torque, which is {_fmt(res['torque'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the gravity torque plus the inertia torque is "
            f"{_fmt(res['gravity_torque'])} plus {_fmt(res['inertia_torque'])}, which is "
            f"{_fmt(_r5(res['gravity_torque'] + res['inertia_torque']))}, the torque.")

def alt_agrees(inp, res):
    return _r5(res["gravity_torque"] + res["inertia_torque"]) == res["torque"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"torque {_fmt(res['torque'])}",
            f"gravity torque {_fmt(res['gravity_torque'])}",
            f"inertia torque {_fmt(res['inertia_torque'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = (rng.randrange(10, 100)) / 10
        length = (rng.randrange(10, 100)) / 10
        if m * 9.81 * length > 100:
            over += 1
    return f"100 seeded arms: {over} with a gravity torque above one hundred and {100 - over} at or under it."

inputs = {'mass': 2, 'length': 1, 'angular_accel': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

