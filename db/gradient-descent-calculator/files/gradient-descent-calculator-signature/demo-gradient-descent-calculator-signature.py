"""Demo program for the Gradient Descent Calculator Database (gradient-descent-calculator-signature).
Run: python3 demo-gradient-descent-calculator-signature.py
The calculator computes from the numbers given.
"""
# gradient-descent-calculator-signature record 1: What A Gradient Descent Calculator Is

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
    a = inp.get("a")
    b = inp.get("b")
    c = inp.get("c")
    x0 = inp.get("x0")
    h = inp.get("h")
    for _v in (a, b, c, x0, h):
        if not _is_num(_v):
            return {"error": "Each input must be a number."}
    if a <= 0:
        return {"error": "The leading coefficient must be above zero."}
    if h <= 0:
        return {"error": "The step size must be above zero."}
    f0 = a * x0 * x0 + b * x0 + c
    grad = 2.0 * a * x0 + b
    x1 = x0 - h * grad
    f1 = a * x1 * x1 + b * x1 + c
    return {"a": a, "b": b, "c": c, "x0": x0, "h": h,
            "f_at_start": _r5(f0), "gradient": _r5(grad),
            "x_after_step": _r5(x1), "f_after_step": _r5(f1)}

def _inputs_phrase(inp):
    return (f"coefficients {_fmt(inp.get('a'))}, {_fmt(inp.get('b'))}, and {_fmt(inp.get('c'))}, "
            f"a start of {_fmt(inp.get('x0'))}, and a step size of {_fmt(inp.get('h'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"one step from {_fmt(inp.get('x0'))} is {_fmt(inp.get('x0'))} less "
            f"{_fmt(inp.get('h'))} times {_fmt(res['gradient'])}, which is {_fmt(res['x_after_step'])}, "
            f"and the value there is {_fmt(res['f_after_step'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    a = inp.get("a")
    b = inp.get("b")
    c = inp.get("c")
    x0 = inp.get("x0")
    h = inp.get("h")
    return [f"The value at the start is {_fmt(a)} times {_fmt(x0)} squared plus {_fmt(b)} times {_fmt(x0)} plus {_fmt(c)}, which is {_fmt(res['f_at_start'])}.",
            f"The gradient at the start is twice {_fmt(a)} times {_fmt(x0)} plus {_fmt(b)}, which is {_fmt(res['gradient'])}.",
            f"One step moves to {_fmt(x0)} less {_fmt(h)} times {_fmt(res['gradient'])}, which is {_fmt(res['x_after_step'])}.",
            f"The value after the step follows from the same formula, which is {_fmt(res['f_after_step'])}.",
            f"The step lowered the value from {_fmt(res['f_at_start'])} to {_fmt(res['f_after_step'])}."]

def alt_line(inp, res):
    a = inp.get("a")
    b = inp.get("b")
    c = inp.get("c")
    vx = -b / (2.0 * a)
    mv = c - (b * b) / (4.0 * a)
    return (f"Work it from the vertex: the vertex is at {_fmt(_r5(vx))}, and the minimum value "
            f"there is {_fmt(_r5(mv))}.")

def alt_agrees(inp, res):
    a = inp.get("a")
    b = inp.get("b")
    c = inp.get("c")
    vx = -b / (2.0 * a)
    mv = c - (b * b) / (4.0 * a)
    return abs(_r5(vx) - res["x_after_step"]) <= 0.00001 and abs(_r5(mv) - res["f_after_step"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"value at the start {_fmt(res['f_at_start'])}",
            f"gradient {_fmt(res['gradient'])}",
            f"step to {_fmt(res['x_after_step'])}",
            f"value after the step {_fmt(res['f_after_step'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = 1 + rng.randrange(0, 5)
        b = rng.randrange(-5, 6)
        c = rng.randrange(-5, 6)
        x0 = rng.randrange(-5, 6)
        h = (1 + rng.randrange(0, 10)) / 10.0
        grad = 2.0 * a * x0 + b
        x1 = x0 - h * grad
        f1 = a * x1 * x1 + b * x1 + c
        f0 = a * x0 * x0 + b * x0 + c
        if f1 < f0:
            over += 1
    return f"100 seeded descents: {over} lowered the value in one step and {100 - over} did not."

inputs = {'a': 1, 'b': 2, 'c': 3, 'x0': 1, 'h': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

