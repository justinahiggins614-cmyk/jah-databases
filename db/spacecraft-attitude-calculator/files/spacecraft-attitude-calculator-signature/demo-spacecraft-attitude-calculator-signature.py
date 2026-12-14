"""Demo program for the Spacecraft Attitude Calculator Database (spacecraft-attitude-calculator-signature).
Run: python3 demo-spacecraft-attitude-calculator-signature.py
The calculator computes from the numbers given.
"""
# spacecraft-attitude-calculator-signature record 1: What A Spacecraft Attitude Calculator Is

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
    roll_deg = inp.get("roll_deg")
    pitch_deg = inp.get("pitch_deg")
    yaw_deg = inp.get("yaw_deg")
    if not _is_num(roll_deg) or roll_deg < -180 or roll_deg > 180:
        return {"error": "The roll must be a number from minus one hundred and eighty to one hundred and eighty."}
    if not _is_num(pitch_deg) or pitch_deg < -90 or pitch_deg > 90:
        return {"error": "The pitch must be a number from minus ninety to ninety."}
    if not _is_num(yaw_deg) or yaw_deg < -180 or yaw_deg > 180:
        return {"error": "The yaw must be a number from minus one hundred and eighty to one hundred and eighty."}
    trace = _r5(math.cos(yaw_deg * math.pi / 180) * math.cos(pitch_deg * math.pi / 180) + math.sin(yaw_deg * math.pi / 180) * math.sin(pitch_deg * math.pi / 180) * math.sin(roll_deg * math.pi / 180) + math.cos(yaw_deg * math.pi / 180) * math.cos(roll_deg * math.pi / 180) + math.cos(pitch_deg * math.pi / 180) * math.cos(roll_deg * math.pi / 180))
    rotation_angle_deg = _r5(math.acos(max(-1.0, min(1.0, (trace - 1) / 2))) * 180 / math.pi)
    quat_scalar = _r5(math.cos(rotation_angle_deg * math.pi / 360))
    quat_vector_mag = _r5(math.sin(rotation_angle_deg * math.pi / 360))
    return {"roll_deg": roll_deg, "pitch_deg": pitch_deg, "yaw_deg": yaw_deg, "trace": trace, "rotation_angle_deg": rotation_angle_deg, "quat_scalar": quat_scalar, "quat_vector_mag": quat_vector_mag}
def _inputs_phrase(inp):
    return f"a spacecraft attitude calculator with roll {_fmt(inp.get('roll_deg'))} degrees, pitch {_fmt(inp.get('pitch_deg'))} degrees and yaw {_fmt(inp.get('yaw_deg'))} degrees" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"From roll {_fmt(inp.get('roll_deg'))} degrees, pitch {_fmt(inp.get('pitch_deg'))} degrees and yaw {_fmt(inp.get('yaw_deg'))} degrees, the rotation angle is {_fmt(res['rotation_angle_deg'])} degrees." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"Rotation matrix trace is the sum of the diagonal of the rotation matrix, which is {_fmt(res['trace'])}." , f"Rotation angle is the angle whose cosine is half of one less than the trace, which is {_fmt(res['rotation_angle_deg'])} degrees." , f"Quaternion scalar is the cosine of half the rotation angle, which is {_fmt(res['quat_scalar'])}." ]
def alt_line(inp, res):
    return f"Check the rotation angle the other way: the angle whose cosine is half of one less than the trace, which is {_fmt(math.acos(max(-1.0, min(1.0, (res['trace'] - 1) / 2))) * 180 / math.pi)}." 
def alt_agrees(inp, res):
    return abs(res["rotation_angle_deg"] - (math.acos(max(-1.0, min(1.0, (res['trace'] - 1) / 2))) * 180 / math.pi)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"rotation matrix trace {_fmt(res['trace'])}", f"rotation angle {_fmt(res['rotation_angle_deg'])}", f"quaternion scalar {_fmt(res['quat_scalar'])}", f"quaternion vector magnitude {_fmt(res['quat_vector_mag'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(-180, 181) / 1
        if s > 10:
            over += 1
    return f'100 seeded spacecraft attitude calculators: {over} above 10 and {100 - over} at or under it.'

inputs = {'roll_deg': 10, 'pitch_deg': 20, 'yaw_deg': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

