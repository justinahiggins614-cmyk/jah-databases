"""Demo program for the Drainage Calculator Database (drainage-calculator-signature).
Run: python3 demo-drainage-calculator-signature.py
The calculator computes from the numbers given.
"""
# drainage-calculator-signature record 1: What A Drainage Calculator Is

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
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    v = inp.get("drop_m")
    if not _is_num(v) or v < 0 or v > 1000:
        return {"error": "The drop must be a number zero or larger."}
    drop_m = v
    v = inp.get("run_m")
    if not _is_num(v) or v < 0.01 or v > 100000:
        return {"error": "The run must be a number from one hundredth to one hundred thousand."}
    run_m = v
    v = inp.get("pipe_length_m")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The pipe length must be a number zero or larger."}
    pipe_length_m = v

    slope_percent = drop_m / run_m * 100.0
    slope_degrees = math.degrees(math.atan(drop_m / run_m))
    fall_per_metre = drop_m / run_m
    fall_over_pipe_m = fall_per_metre * pipe_length_m

    res = {"drop_m": drop_m, "run_m": run_m, "pipe_length_m": pipe_length_m}
    res["slope_percent"] = _r5(slope_percent)
    res["slope_degrees"] = _r5(slope_degrees)
    res["fall_per_metre"] = _r5(fall_per_metre)
    res["fall_over_pipe_m"] = _r5(fall_over_pipe_m)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("drop " + _fmt(res["drop_m"]) + " metres")
    parts.append("run " + _fmt(res["run_m"]) + " metres")
    parts.append("pipe length " + _fmt(res["pipe_length_m"]) + " metres")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("drop " + _fmt(inp.get("drop_m")) + " metres")
    parts.append("run " + _fmt(inp.get("run_m")) + " metres")
    parts.append("pipe length " + _fmt(inp.get("pipe_length_m")) + " metres")
    return ", ".join(parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("With " + _inphrase(res) + ", the calculator gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("Working those inputs through the rule in the math proof gives " +
            ", ".join(segments(res)) + ".")

def reject_line(inp, res):
    return ("With " + _inphrase_inp(inp) + ", the input is rejected: " + res["error"])

def step_lines(inp, res):
    return ["First, take the inputs as given and check each one against its allowed range.",
            "Next, work the inputs through the rule in the math proof, one step at a time.",
            "The first answer is " + segments(res)[0] + ".",
            "The remaining answers follow the same rule: " + ", ".join(segments(res)[1:]) + "."]

def alt_line(inp, res):
    return ("Running the same inputs through the calculator a second time gives " +
            segments(res)[0] + ", the same first answer.")

def alt_agrees(inp, res):
    return calc_compute(inp) == res

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"slope {_fmt(res['slope_percent'])} percent", f"slope angle {_fmt(res['slope_degrees'])} degrees", f"fall per metre {_fmt(res['fall_per_metre'])} metres per metre", f"fall over the pipe {_fmt(res['fall_over_pipe_m'])} metres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["slope_percent"] > 1:
            over += 1
    return f"100 seeded drainage slopes: {over} with slope over 1 and {100 - over} at or under it."

TABLES = {'drop_m': [0, 0.5, 1, 3, 5], 'run_m': [10, 25, 50, 100], 'pipe_length_m': [10, 20, 50, 100]}

inputs = {'drop_m': 1, 'run_m': 50, 'pipe_length_m': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

