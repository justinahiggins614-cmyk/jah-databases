"""Demo program for the Reaction Wheel Calculator Database (reaction-wheel-calculator-signature).
Run: python3 demo-reaction-wheel-calculator-signature.py
The calculator computes from the numbers given.
"""
# reaction-wheel-calculator-signature record 1: What A Reaction Wheel Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    inertia_kgm2 = inp.get("inertia_kgm2")
    spin_rpm = inp.get("spin_rpm")
    torque_nm = inp.get("torque_nm")
    slew_angle_deg = inp.get("slew_angle_deg")
    if not _is_num(inertia_kgm2) or inertia_kgm2 < 0.001 or inertia_kgm2 > 100:
        return {"error": "The inertia must be a number from one thousandth to one hundred."}
    if not _is_whole(spin_rpm) or spin_rpm < 0 or spin_rpm > 10000:
        return {"error": "The spin rate must be a whole number from zero to ten thousand."}
    if not _is_num(torque_nm) or torque_nm < 0.001 or torque_nm > 100:
        return {"error": "The torque must be a number from one thousandth to one hundred."}
    if not _is_num(slew_angle_deg) or slew_angle_deg < 1 or slew_angle_deg > 360:
        return {"error": "The slew angle must be a number from one to three hundred and sixty."}
    momentum_nms = _r5(inertia_kgm2 * spin_rpm * 2 * math.pi / 60)
    angular_accel = _r5(torque_nm / inertia_kgm2)
    slew_time_s = _r5(math.sqrt(2 * slew_angle_deg * math.pi / 180 / angular_accel))
    max_slew_rate_degs = _r5(math.sqrt(2 * angular_accel * slew_angle_deg * math.pi / 180) * 180 / math.pi)
    return {"inertia_kgm2": inertia_kgm2, "spin_rpm": int(spin_rpm), "torque_nm": torque_nm, "slew_angle_deg": slew_angle_deg, "momentum_nms": momentum_nms, "angular_accel": angular_accel, "slew_time_s": slew_time_s, "max_slew_rate_degs": max_slew_rate_degs}
def _inputs_phrase(inp):
    return f"a reaction wheel calculator with inertia {_fmt(inp.get('inertia_kgm2'))} kilogram square metres, spin rate {_fmt(inp.get('spin_rpm'))} revolutions per minute, torque {_fmt(inp.get('torque_nm'))} newton metres and slew angle {_fmt(inp.get('slew_angle_deg'))} degrees" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From inertia {_fmt(inp.get('inertia_kgm2'))} kilogram square metres, spin rate {_fmt(inp.get('spin_rpm'))} revolutions per minute, torque {_fmt(inp.get('torque_nm'))} newton metres and slew angle {_fmt(inp.get('slew_angle_deg'))} degrees, the angular momentum is {_fmt(res['momentum_nms'])} newton metre seconds." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Angular momentum is the inertia times the spin rate in radians per second, which is {_fmt(res['momentum_nms'])} newton metre seconds." , f"Angular acceleration is the torque over the inertia, which is {_fmt(res['angular_accel'])} radians per square second." , f"Slew time is the root of twice the slew angle over the angular acceleration, which is {_fmt(res['slew_time_s'])} seconds." ]
def alt_line(inp, res):
    return f"Check the angular momentum the other way: the inertia times the spin rate in radians per second, which is {_fmt(res['inertia_kgm2'] * res['spin_rpm'] * 2 * math.pi / 60)}." 
def alt_agrees(inp, res):
    return abs(res["momentum_nms"] - (res['inertia_kgm2'] * res['spin_rpm'] * 2 * math.pi / 60)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"angular momentum {_fmt(res['momentum_nms'])}", f"angular acceleration {_fmt(res['angular_accel'])}", f"slew time {_fmt(res['slew_time_s'])}", f"maximum slew rate {_fmt(res['max_slew_rate_degs'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 100001) / 1000
        if s > 0.05:
            over += 1
    return f'100 seeded reaction wheel calculators: {over} above 0.05 and {100 - over} at or under it.'

inputs = {'inertia_kgm2': 0.05, 'spin_rpm': 3000, 'torque_nm': 0.1, 'slew_angle_deg': 90}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

