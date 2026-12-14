"""Demo program for the Loss Function Calculator Database (loss-function-calculator-signature).
Run: python3 demo-loss-function-calculator-signature.py
The calculator computes from the numbers given.
"""
# loss-function-calculator-signature record 1: What A Loss Function Calculator Is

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

def _sigmoid(z):
    if z >= 0:
        return 1.0 / (1.0 + math.exp(-z))
    ez = math.exp(z)
    return ez / (1.0 + ez)

def calc_compute(inp):
    y = inp.get("actual")
    p = inp.get("predicted")
    if not _is_num(y) or y < 0 or y > 1:
        return {"error": "The actual value must be a number from zero to one."}
    if not _is_num(p) or p < 0 or p > 1:
        return {"error": "The predicted value must be a number from zero to one."}
    if y > 0 and p <= 0:
        return {"error": "The predicted value must be above zero when the actual value is above zero."}
    if y < 1 and p >= 1:
        return {"error": "The predicted value must be below one when the actual value is below one."}
    ce = 0.0
    if y > 0:
        ce -= y * math.log(p)
    if y < 1:
        ce -= (1.0 - y) * math.log(1.0 - p)
    return {"actual": y, "predicted": p,
            "cross_entropy": _r5(ce), "squared_error": _r5((y - p) * (y - p)),
            "absolute_error": _r5(abs(y - p))}

def _inputs_phrase(inp):
    return (f"an actual value of {_fmt(inp.get('actual'))} and a predicted value "
            f"of {_fmt(inp.get('predicted'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"the cross-entropy loss is {_fmt(res['cross_entropy'])} for an actual value of "
            f"{_fmt(inp.get('actual'))} and a predicted value of {_fmt(inp.get('predicted'))}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    y = inp.get("actual")
    p = inp.get("predicted")
    return [f"The actual value is {_fmt(y)} and the predicted value is {_fmt(p)}.",
            f"The first part of the loss is {_fmt(y)} times the logarithm of {_fmt(p)}.",
            f"The second part of the loss is one less {_fmt(y)} times the logarithm of one less {_fmt(p)}.",
            f"The cross-entropy loss is the two parts added and the sign changed, which is {_fmt(res['cross_entropy'])}.",
            f"The squared error is {_fmt(y)} less {_fmt(p)}, squared, which is {_fmt(res['squared_error'])}, and the absolute error is {_fmt(res['absolute_error'])}."]

def alt_line(inp, res):
    return (f"Work it from the absolute error: the absolute error is {_fmt(res['absolute_error'])}, "
            f"and {_fmt(res['absolute_error'])} squared is {_fmt(res['squared_error'])}, the same squared error.")

def alt_agrees(inp, res):
    return abs(res["absolute_error"] * res["absolute_error"] - res["squared_error"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"cross-entropy loss {_fmt(res['cross_entropy'])}",
            f"squared error {_fmt(res['squared_error'])}",
            f"absolute error {_fmt(res['absolute_error'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        y = rng.randrange(0, 101) / 100.0
        p = (1 + rng.randrange(0, 99)) / 100.0
        ce = 0.0
        if y > 0:
            ce -= y * math.log(p)
        if y < 1:
            ce -= (1.0 - y) * math.log(1.0 - p)
        if ce > 1:
            over += 1
    return f"100 seeded losses: {over} with a cross-entropy loss over 1 and {100 - over} at or under it."

inputs = {'actual': 0.25, 'predicted': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

