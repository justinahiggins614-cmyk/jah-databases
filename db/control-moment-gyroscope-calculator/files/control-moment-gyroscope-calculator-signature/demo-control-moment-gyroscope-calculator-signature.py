"""Demo program for the Control Moment Gyroscope Calculator Database (control-moment-gyroscope-calculator-signature).
Run: python3 demo-control-moment-gyroscope-calculator-signature.py
The calculator computes from the numbers given.
"""
# control-moment-gyroscope-calculator-signature record 1: What A Control Moment Gyroscope Calculator Is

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
    rotor_momentum_nms = inp.get("rotor_momentum_nms")
    gimbal_rate_degs = inp.get("gimbal_rate_degs")
    gimbal_angle_deg = inp.get("gimbal_angle_deg")
    rotor_speed_rpm = inp.get("rotor_speed_rpm")
    if not _is_num(rotor_momentum_nms) or rotor_momentum_nms < 0.1 or rotor_momentum_nms > 10000:
        return {"error": "The rotor momentum must be a number from one tenth to ten thousand."}
    if not _is_num(gimbal_rate_degs) or gimbal_rate_degs < 0.1 or gimbal_rate_degs > 100:
        return {"error": "The gimbal rate must be a number from one tenth to one hundred."}
    if not _is_num(gimbal_angle_deg) or gimbal_angle_deg < 0 or gimbal_angle_deg > 90:
        return {"error": "The gimbal angle must be a number from zero to ninety."}
    if not _is_whole(rotor_speed_rpm) or rotor_speed_rpm < 100 or rotor_speed_rpm > 20000:
        return {"error": "The rotor speed must be a whole number from one hundred to twenty thousand."}
    output_torque_nm = _r5(rotor_momentum_nms * gimbal_rate_degs * math.pi / 180 * math.sin(gimbal_angle_deg * math.pi / 180))
    max_torque_nm = _r5(rotor_momentum_nms * gimbal_rate_degs * math.pi / 180)
    gimbal_rate_rads = _r5(gimbal_rate_degs * math.pi / 180)
    momentum_per_rpm = _r5(rotor_momentum_nms / rotor_speed_rpm)
    return {"rotor_momentum_nms": rotor_momentum_nms, "gimbal_rate_degs": gimbal_rate_degs, "gimbal_angle_deg": gimbal_angle_deg, "rotor_speed_rpm": int(rotor_speed_rpm), "output_torque_nm": output_torque_nm, "max_torque_nm": max_torque_nm, "gimbal_rate_rads": gimbal_rate_rads, "momentum_per_rpm": momentum_per_rpm}
def _inputs_phrase(inp):
    return f"a control moment gyroscope calculator with rotor momentum {_fmt(inp.get('rotor_momentum_nms'))} newton metre seconds, gimbal rate {_fmt(inp.get('gimbal_rate_degs'))} degrees per second, gimbal angle {_fmt(inp.get('gimbal_angle_deg'))} degrees and rotor speed {_fmt(inp.get('rotor_speed_rpm'))} revolutions per minute" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From rotor momentum {_fmt(inp.get('rotor_momentum_nms'))} newton metre seconds, gimbal rate {_fmt(inp.get('gimbal_rate_degs'))} degrees per second, gimbal angle {_fmt(inp.get('gimbal_angle_deg'))} degrees and rotor speed {_fmt(inp.get('rotor_speed_rpm'))} revolutions per minute, the output torque is {_fmt(res['output_torque_nm'])} newton metres." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Output torque is the rotor momentum times the gimbal rate times the sine of the gimbal angle, which is {_fmt(res['output_torque_nm'])} newton metres." , f"Maximum torque is the rotor momentum times the gimbal rate, which is {_fmt(res['max_torque_nm'])} newton metres." , f"Gimbal rate is the gimbal rate in radians per second, which is {_fmt(res['gimbal_rate_rads'])} radians per second." ]
def alt_line(inp, res):
    return f"Check the output torque the other way: the rotor momentum times the gimbal rate times the sine of the gimbal angle, which is {_fmt(res['rotor_momentum_nms'] * res['gimbal_rate_degs'] * math.pi / 180 * math.sin(res['gimbal_angle_deg'] * math.pi / 180))}." 
def alt_agrees(inp, res):
    return abs(res["output_torque_nm"] - (res['rotor_momentum_nms'] * res['gimbal_rate_degs'] * math.pi / 180 * math.sin(res['gimbal_angle_deg'] * math.pi / 180))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"output torque {_fmt(res['output_torque_nm'])}", f"maximum torque {_fmt(res['max_torque_nm'])}", f"gimbal rate {_fmt(res['gimbal_rate_rads'])}", f"momentum per revolution {_fmt(res['momentum_per_rpm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 100001) / 10
        if s > 50:
            over += 1
    return f'100 seeded control moment gyroscope calculators: {over} above 50 and {100 - over} at or under it.'

inputs = {'rotor_momentum_nms': 50, 'gimbal_rate_degs': 10, 'gimbal_angle_deg': 45, 'rotor_speed_rpm': 6000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

