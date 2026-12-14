"""Demo program for the Stepper Motor Calculator Database (stepper-motor-calculator-signature).
Run: python3 demo-stepper-motor-calculator-signature.py
The calculator computes from the numbers given.
"""
# stepper-motor-calculator-signature record 1: What A Stepper Motor Calculator Is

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
    steps = inp.get("steps_per_rev")
    micro = inp.get("microsteps")
    rpm = inp.get("rpm")
    if not _is_whole(steps) or steps < 2 or steps > 2000:
        return {"error": "The steps per revolution must be a whole number from two to two thousand."}
    if not _is_whole(micro) or micro < 1 or micro > 256:
        return {"error": "The microsteps must be a whole number from one to two hundred and fifty-six."}
    if not _is_whole(rpm) or rpm < 0 or rpm > 10000:
        return {"error": "The speed must be a whole number from zero to ten thousand."}
    step_angle = _r5(360 / steps)
    micro_angle = _r5(step_angle / micro)
    sps = _r5(steps * rpm / 60)
    rps = _r5(rpm / 60)
    return {"steps_per_rev": int(steps), "microsteps": int(micro), "rpm": int(rpm),
            "step_angle": step_angle, "microstep_angle": micro_angle,
            "steps_per_second": sps, "revolutions_per_second": rps}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('steps_per_rev'))} steps per revolution with {_fmt(inp.get('microsteps'))} microsteps at {_fmt(inp.get('rpm'))} revolutions per minute"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The step angle is a full turn over {_fmt(inp.get('steps_per_rev'))} steps, which is {_fmt(res['step_angle'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The step angle is a full turn over {_fmt(inp.get('steps_per_rev'))} steps, which is {_fmt(res['step_angle'])}." , f"The microstep angle is {_fmt(res['step_angle'])} over {_fmt(inp.get('microsteps'))}, which is {_fmt(res['microstep_angle'])}." , f"The steps per second are {_fmt(inp.get('steps_per_rev'))} times {_fmt(inp.get('rpm'))} over sixty, which is {_fmt(res['steps_per_second'])}." ]
def alt_line(inp, res):
    return f"Count the microsteps: the step angle over the microstep angle is {_fmt(_r5(res['step_angle'] / res['microstep_angle']))}, the microsteps." 
def alt_agrees(inp, res):
    return abs(res["step_angle"] / res["microstep_angle"] - res["microsteps"]) <= 0.00001 if res["microstep_angle"] else False
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"step angle {_fmt(res['step_angle'])}", f"microstep angle {_fmt(res['microstep_angle'])}", f"steps per second {_fmt(res['steps_per_second'])}", f"revolutions per second {_fmt(res['revolutions_per_second'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(2, 2001)
        r = rng.randrange(0, 1001)
        if s * r / 60 > 100:
            over += 1
    return f'100 seeded stepper motors: {over} with more than a hundred steps per second and {100 - over} at or under it.'

inputs = {'steps_per_rev': 200, 'microsteps': 16, 'rpm': 120}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

