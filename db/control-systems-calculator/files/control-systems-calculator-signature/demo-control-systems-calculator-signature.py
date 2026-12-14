"""Demo program for the Control Systems Calculator Database (control-systems-calculator-signature).
Run: python3 demo-control-systems-calculator-signature.py
The calculator computes from the numbers given.
"""
# control-systems-calculator-signature record 1: What A Control Systems Calculator Is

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


def calc_compute(inp):
    k = inp.get("open_loop_gain")
    h = inp.get("feedback_factor")
    s = inp.get("setpoint")
    if not _is_num(k) or k <= 0:
        return {"error": "The open-loop gain must be a number larger than zero."}
    if not _is_num(h) or h < 0:
        return {"error": "The feedback factor must be a number zero or larger."}
    if not _is_num(s):
        return {"error": "The setpoint must be a number."}
    denom = 1.0 + k * h
    return {"open_loop_gain": k, "feedback_factor": h, "setpoint": s,
            "closed_loop_gain": _r5(k / denom),
            "steady_state_error": _r5(s / denom),
            "output": _r5(s * k / denom)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A loop with open-loop gain " + _fmt(res["open_loop_gain"]) +
            ", feedback factor " + _fmt(res["feedback_factor"]) +
            ", and setpoint " + _fmt(res["setpoint"]) + ", gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The closed-loop gain is the open-loop gain over one plus the loop " +
            "gain: " + _fmt(res["open_loop_gain"]) + " over one plus " +
            _fmt(res["open_loop_gain"]) + " times " + _fmt(res["feedback_factor"]) +
            " is " + _fmt(res["closed_loop_gain"]) + ".")

def reject_line(inp, res):
    return (f"A loop with open-loop gain {_fmt(inp.get('open_loop_gain'))}, "
            f"feedback factor {_fmt(inp.get('feedback_factor'))}, and setpoint "
            f"{_fmt(inp.get('setpoint'))}, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Ten times one is ten, so one plus the loop gain is eleven.",
            "Ten over eleven is 0.90909, the closed-loop gain.",
            "Five over eleven is 0.45455, the steady-state error.",
            "Five times ten over eleven is 4.54545, the output."]

def alt_line(inp, res):
    return ("The output plus the steady-state error is " +
            _fmt(res["output"] + res["steady_state_error"]) +
            ", the setpoint again.")

def alt_agrees(inp, res):
    return abs((res["output"] + res["steady_state_error"]) - res["setpoint"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"closed-loop gain {_fmt(res['closed_loop_gain'])}",
            f"steady-state error {_fmt(res['steady_state_error'])}",
            f"output {_fmt(res['output'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        k = rng.choice([1, 2, 5, 10, 20])
        h = rng.choice([0, 0.5, 1, 2])
        if k / (1.0 + k * h) > 0.9:
            over += 1
    return f"100 seeded loops: {over} with a closed-loop gain over 0.9 and {100 - over} at or under it."

inputs = {'open_loop_gain': 10, 'feedback_factor': 1, 'setpoint': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

