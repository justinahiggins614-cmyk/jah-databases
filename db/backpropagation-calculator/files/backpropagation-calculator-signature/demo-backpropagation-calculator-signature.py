"""Demo program for the Backpropagation Calculator Database (backpropagation-calculator-signature).
Run: python3 demo-backpropagation-calculator-signature.py
The calculator computes from the numbers given.
"""
# backpropagation-calculator-signature record 1: What A Backpropagation Calculator Is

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
    x = inp.get("x")
    w = inp.get("w")
    b = inp.get("b")
    y = inp.get("y")
    for _v in (x, w, b, y):
        if not _is_num(_v):
            return {"error": "Each input must be a number."}
    if y < 0 or y > 1:
        return {"error": "The target must be a number from zero to one."}
    z = w * x + b
    a = _sigmoid(z)
    loss = 0.5 * (a - y) * (a - y)
    dldz = (a - y) * a * (1.0 - a)
    return {"x": x, "w": w, "b": b, "y": y,
            "z": _r5(z), "activation": _r5(a), "loss": _r5(loss),
            "grad_w": _r5(dldz * x), "grad_b": _r5(dldz)}

def _inputs_phrase(inp):
    return (f"an input of {_fmt(inp.get('x'))}, a weight of {_fmt(inp.get('w'))}, "
            f"a bias of {_fmt(inp.get('b'))}, and a target of {_fmt(inp.get('y'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"the activation is {_fmt(res['activation'])} for a weighted sum of {_fmt(res['z'])}, "
            f"and the loss is {_fmt(res['loss'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    x = inp.get("x")
    w = inp.get("w")
    b = inp.get("b")
    y = inp.get("y")
    return [f"The weighted sum is {_fmt(w)} times {_fmt(x)} plus {_fmt(b)}, which is {_fmt(res['z'])}.",
            f"The activation is the sigmoid of {_fmt(res['z'])}, which is {_fmt(res['activation'])}.",
            f"The loss is one half of {_fmt(res['activation'])} less {_fmt(y)}, squared, which is {_fmt(res['loss'])}.",
            f"The gradient at the sum is {_fmt(res['activation'])} less {_fmt(y)}, times {_fmt(res['activation'])} times one less {_fmt(res['activation'])}.",
            f"The weight gradient is the sum gradient times the input {_fmt(x)}, which is {_fmt(res['grad_w'])}, and the bias gradient is {_fmt(res['grad_b'])}."]

def alt_line(inp, res):
    x = inp.get("x")
    return (f"Work it from the bias: the bias gradient is {_fmt(res['grad_b'])}, and times "
            f"the input {_fmt(x)} it gives the weight gradient {_fmt(res['grad_w'])}.")

def alt_agrees(inp, res):
    return abs(res["grad_b"] * inp.get("x") - res["grad_w"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"weighted sum {_fmt(res['z'])}",
            f"activation {_fmt(res['activation'])}",
            f"loss {_fmt(res['loss'])}",
            f"weight gradient {_fmt(res['grad_w'])}",
            f"bias gradient {_fmt(res['grad_b'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        x = (rng.randrange(-20, 21)) / 2.0
        w = (rng.randrange(-20, 21)) / 10.0
        b = (rng.randrange(-10, 11)) / 2.0
        y = rng.randrange(0, 101) / 100.0
        z = w * x + b
        a = _sigmoid(z)
        loss = 0.5 * (a - y) * (a - y)
        if loss < 0.05:
            over += 1
    return f"100 seeded neurons: {over} with a loss under 0.05 and {100 - over} at or over it."

inputs = {'x': 1, 'w': 1, 'b': 0, 'y': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

