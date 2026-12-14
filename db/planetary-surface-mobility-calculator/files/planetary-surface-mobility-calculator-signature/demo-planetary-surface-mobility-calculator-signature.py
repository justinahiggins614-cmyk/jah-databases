"""Demo program for the Planetary Surface Mobility Calculator Database (planetary-surface-mobility-calculator-signature).
Run: python3 demo-planetary-surface-mobility-calculator-signature.py
The calculator computes from the numbers given.
"""
# planetary-surface-mobility-calculator-signature record 1: What A Planetary Surface Mobility Calculator Is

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
    m = inp.get("mass")
    r = inp.get("wheel_radius")
    slope = inp.get("slope")
    v = inp.get("speed")
    for k, val, lo, hi in (("mass", m, 10, 10000), ("wheel radius", r, 0.05, 2), ("slope", slope, 0, 45), ("speed", v, 0.01, 10)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    wt = _r5(m * 9.81)
    grade = _r5(wt * math.sin(math.radians(slope)))
    torque = _r5(grade * r)
    power = _r5(grade * v)
    return {"mass": m, "wheel_radius": r, "slope": slope, "speed": v,
            "weight": wt, "grade_force": grade, "torque": torque, "power": power}
def _inputs_phrase(inp):
    return f"mass {_fmt(inp.get('mass'))}, wheel {_fmt(inp.get('wheel_radius'))}, slope {_fmt(inp.get('slope'))}, and speed {_fmt(inp.get('speed'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The weight is the mass times nine point eight one, which is {_fmt(res['weight'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The weight is the mass times nine point eight one, which is {_fmt(res['weight'])}." , f"The slope share is the weight times the sine of the slope, which is {_fmt(res['grade_force'])}." , f"The turning force is the slope share times the wheel, which is {_fmt(res['torque'])}." ]
def alt_line(inp, res):
    return f"Check the turning force the other way: the slope share times the wheel is {_fmt(res['torque'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["grade_force"] * res["wheel_radius"]) - res["torque"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"weight {_fmt(res['weight'])}", f"slope share {_fmt(res['grade_force'])}", f"turning force {_fmt(res['torque'])}", f"power {_fmt(res['power'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(1000, 1000001) / 100
        slope = rng.randrange(0, 4501) / 100
        v = rng.randrange(1, 1001) / 100
        if m * 9.81 * math.sin(math.radians(slope)) * v > 1000:
            over += 1
    return f'100 seeded rovers: {over} need more than a thousand of power and {100 - over} need a thousand or less.'

inputs = {'mass': 500, 'wheel_radius': 0.3, 'slope': 10, 'speed': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

