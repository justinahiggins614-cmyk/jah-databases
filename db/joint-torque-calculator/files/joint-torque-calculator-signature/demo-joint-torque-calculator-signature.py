"""Demo program for the Joint Torque Calculator Database (joint-torque-calculator-signature).
Run: python3 demo-joint-torque-calculator-signature.py
The calculator computes from the numbers given.
"""
# joint-torque-calculator-signature record 1: What A Joint Torque Calculator Is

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
    force = inp.get("force")
    arm = inp.get("arm")
    omega = inp.get("angular_velocity")
    if not _is_num(force) or force < 0 or force > 500:
        return {"error": "The force must be a number from zero to five hundred."}
    if not _is_num(arm) or arm < 0 or arm > 10:
        return {"error": "The lever arm must be a number from zero to ten."}
    if not _is_num(omega) or omega < 0 or omega > 20:
        return {"error": "The angular velocity must be a number from zero to twenty."}
    torque = _r5(force * arm)
    power = _r5(torque * omega)
    work = _r5(torque * 2 * math.pi)
    return {"force": force, "arm": arm, "angular_velocity": omega,
            "torque": torque, "power": power, "work_per_revolution": work,
            "double_arm_torque": _r5(force * 2 * arm)}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('force'))} newtons of force on {_fmt(inp.get('arm'))} metres of arm at {_fmt(inp.get('angular_velocity'))} radians per second"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The torque is {_fmt(inp.get('force'))} times {_fmt(inp.get('arm'))}, which is {_fmt(res['torque'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The torque is {_fmt(inp.get('force'))} times {_fmt(inp.get('arm'))}, which is {_fmt(res['torque'])}." , f"The power is {_fmt(res['torque'])} times {_fmt(inp.get('angular_velocity'))}, which is {_fmt(res['power'])}." , f"The work per revolution is {_fmt(res['torque'])} times a full turn, which is {_fmt(res['work_per_revolution'])}." ]
def alt_line(inp, res):
    return f"Double the arm and the torque doubles: {_fmt(res['double_arm_torque'])} is twice {_fmt(res['torque'])}." 
def alt_agrees(inp, res):
    return res["double_arm_torque"] == 2 * res["torque"]
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"torque {_fmt(res['torque'])}", f"power {_fmt(res['power'])}", f"work per revolution {_fmt(res['work_per_revolution'])}", f"double-arm torque {_fmt(res['double_arm_torque'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(0, 501)
        a = rng.randrange(0, 11)
        if f * a > 100:
            over += 1
    return f'100 seeded joint torques: {over} with more than a hundred newton-metres of torque and {100 - over} at or under it.'

inputs = {'force': 10, 'arm': 2, 'angular_velocity': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

