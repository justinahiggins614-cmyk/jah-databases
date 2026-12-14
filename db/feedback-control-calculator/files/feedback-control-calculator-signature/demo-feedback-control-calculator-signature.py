"""Demo program for the Feedback Control Calculator Database (feedback-control-calculator-signature).
Run: python3 demo-feedback-control-calculator-signature.py
The calculator computes from the numbers given.
"""
# feedback-control-calculator-signature record 1: What A Feedback Control Calculator Is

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
    setp = inp.get("setpoint")
    meas = inp.get("measured")
    kp = inp.get("kp")
    ki = inp.get("ki")
    dt = inp.get("dt")
    if not _is_num(setp) or setp < -1000 or setp > 1000:
        return {"error": "The setpoint must be a number from minus one thousand to one thousand."}
    if not _is_num(meas) or meas < -1000 or meas > 1000:
        return {"error": "The measured value must be a number from minus one thousand to one thousand."}
    if not _is_num(kp) or kp < 0 or kp > 100:
        return {"error": "The proportional gain must be a number from zero to one hundred."}
    if not _is_num(ki) or ki < 0 or ki > 100:
        return {"error": "The integral gain must be a number from zero to one hundred."}
    if not _is_num(dt) or dt <= 0 or dt > 10:
        return {"error": "The step time must be a number greater than zero and no more than ten."}
    err = _r5(setp - meas)
    prop = _r5(kp * err)
    integ = _r5(ki * err * dt)
    out = _r5(prop + integ)
    return {"setpoint": setp, "measured": meas, "kp": kp, "ki": ki, "dt": dt,
            "control_error": err, "proportional": prop, "integral": integ, "output": out}
def _inputs_phrase(inp):
    return f"a controller with a setpoint of {_fmt(inp.get('setpoint'))} and a measured value of {_fmt(inp.get('measured'))}, gains {_fmt(inp.get('kp'))} and {_fmt(inp.get('ki'))}, step time {_fmt(inp.get('dt'))} seconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The error is {_fmt(inp.get('setpoint'))} minus {_fmt(inp.get('measured'))}, which is {_fmt(res['control_error'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The error is {_fmt(inp.get('setpoint'))} minus {_fmt(inp.get('measured'))}, which is {_fmt(res['control_error'])}." , f"The proportional term is {_fmt(inp.get('kp'))} times {_fmt(res['control_error'])}, which is {_fmt(res['proportional'])}." , f"The output is {_fmt(res['proportional'])} plus {_fmt(res['integral'])}, which is {_fmt(res['output'])}." ]
def alt_line(inp, res):
    return f"Add the terms: the proportional term plus the integral term is {_fmt(_r5(res['proportional'] + res['integral']))}, the output." 
def alt_agrees(inp, res):
    return res["output"] == _r5(res["proportional"] + res["integral"])
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"error {_fmt(res['control_error'])}", f"proportional {_fmt(res['proportional'])}", f"integral {_fmt(res['integral'])}", f"output {_fmt(res['output'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sp = rng.randrange(0, 201)
        me = rng.randrange(0, 201)
        kp = rng.randrange(1, 51) / 10
        ki = rng.randrange(0, 51) / 10
        if (sp - me) * kp + (sp - me) * ki > 100:
            over += 1
    return f'100 seeded controllers: {over} with more than a hundred of output and {100 - over} at or under it.'

inputs = {'setpoint': 100, 'measured': 80, 'kp': 2, 'ki': 0.5, 'dt': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

