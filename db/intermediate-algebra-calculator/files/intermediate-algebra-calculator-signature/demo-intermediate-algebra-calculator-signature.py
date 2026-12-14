"""Demo program for the Intermediate Algebra Calculator Database (intermediate-algebra-calculator-signature).
Run: python3 demo-intermediate-algebra-calculator-signature.py
The calculator computes from the numbers given.
"""
# intermediate-algebra-calculator-signature record 1: What An Intermediate Algebra Calculator Is

import math, re, random

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v)
    return str(v)

def _num(v):
    if isinstance(v, float) and v.is_integer():
        return int(v)
    return v

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def calc_compute(inp):
    mode = inp.get("mode")
    if mode == "system":
        a1, b1, c1 = inp.get("a1"), inp.get("b1"), inp.get("c1")
        a2, b2, c2 = inp.get("a2"), inp.get("b2"), inp.get("c2")
        for v in (a1, b1, c1, a2, b2, c2):
            if not _is_num(v):
                return {"error": "Every number in the system must be a number."}
        det = a1 * b2 - a2 * b1
        if det == 0:
            return {"error": "The two lines are parallel, so the system has no single solution."}
        x = (c1 * b2 - c2 * b1) / det
        y = (a1 * c2 - a2 * c1) / det
        return {"x": _num(x), "y": _num(y), "determinant": _num(det)}
    if mode == "quadratic":
        a, b, c = inp.get("a"), inp.get("b"), inp.get("c")
        if not _is_num(a) or not _is_num(b) or not _is_num(c):
            return {"error": "The coefficients must all be numbers."}
        if a == 0:
            return {"error": "The number in front of x squared must not be zero, or the equation is not quadratic."}
        disc = b * b - 4 * a * c
        if disc < 0:
            return {"error": "The discriminant is below zero, so there is no real root."}
        r = math.sqrt(disc)
        roots = sorted([_num((-b - r) / (2 * a)), _num((-b + r) / (2 * a))])
        return {"discriminant": _num(disc), "roots": roots}
    if mode == "vertex":
        a, b, c = inp.get("a"), inp.get("b"), inp.get("c")
        if not _is_num(a) or not _is_num(b) or not _is_num(c):
            return {"error": "The coefficients must all be numbers."}
        if a == 0:
            return {"error": "The number in front of x squared must not be zero, or there is no vertex to find."}
        vx = -b / (2 * a)
        vy = a * vx * vx + b * vx + c
        return {"vertex_x": _num(vx), "vertex_y": _num(vy), "a": a, "b": b, "c": c}
    return {"error": "Mode must be system, quadratic, or vertex."}

def _sys_line(a, b, c):
    parts = []
    if a != 0:
        parts.append(("x", a))
    if b != 0:
        parts.append(("y", b))
    s = ""
    for i, (var, coef) in enumerate(parts):
        coef_s = "" if abs(coef) == 1 else _fmt(abs(coef))
        term = f"{coef_s}{var}"
        if i == 0:
            s = ("-" if coef < 0 else "") + term
        else:
            s += (" - " if coef < 0 else " + ") + term
    if not parts:
        s = "0"
    return f"{s} = {_fmt(c)}"

def _sys_text(inp):
    return (f"{_sys_line(inp.get('a1'), inp.get('b1'), inp.get('c1'))} ; "
            f"{_sys_line(inp.get('a2'), inp.get('b2'), inp.get('c2'))}")

def _quad_text(a, b, c):
    s = f"{_fmt(a)}x squared"
    s += f" + {_fmt(b)}x" if b >= 0 else f" - {_fmt(-b)}x"
    s += f" + {_fmt(c)}" if c >= 0 else f" - {_fmt(-c)}"
    return s + " = 0"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    if mode == "system":
        return (f"{_sys_text(inp)} gives x = {_fmt(res['x'])} and y = {_fmt(res['y'])}.")
    if mode == "quadratic":
        return (f"{_quad_text(inp.get('a'), inp.get('b'), inp.get('c'))} has discriminant "
                f"{_fmt(res['discriminant'])} and roots {_fmt(res['roots'])}.")
    return (f"The vertex of {_quad_text(inp.get('a'), inp.get('b'), inp.get('c'))} is "
            f"({_fmt(res['vertex_x'])}, {_fmt(res['vertex_y'])}).")

def record_equation(inp, res):
    mode = inp.get("mode")
    if mode == "system":
        return f"{_sys_text(inp)}: x = {_fmt(res['x'])}, y = {_fmt(res['y'])}."
    if mode == "quadratic":
        return (f"{_quad_text(inp.get('a'), inp.get('b'), inp.get('c'))}: "
                f"roots {_fmt(res['roots'])}.")
    return (f"vertex of {_quad_text(inp.get('a'), inp.get('b'), inp.get('c'))} = "
            f"({_fmt(res['vertex_x'])}, {_fmt(res['vertex_y'])}).")

def reject_line(inp, res):
    if inp.get("mode") == "system":
        return f"{_sys_text(inp)} is rejected: {res['error']}"
    return (f"{_quad_text(inp.get('a'), inp.get('b'), inp.get('c'))} is rejected: "
            f"{res['error']}")

def step_lines(inp, res):
    a1, b1, c1 = inp.get("a1"), inp.get("b1"), inp.get("c1")
    a2, b2, c2 = inp.get("a2"), inp.get("b2"), inp.get("c2")
    det = res["determinant"]
    return [f"Multiply the first line by {_fmt(b2)} and the second by {_fmt(b1)} to line up the y terms.",
            f"Take one line from the other: the x term is {_fmt(det)}x = {_fmt(c1 * b2 - c2 * b1)}.",
            f"Divide by {_fmt(det)}: x = {_fmt(res['x'])}, and then y = {_fmt(res['y'])}."]

def alt_line(inp, res):
    a1, b1, c1 = inp.get("a1"), inp.get("b1"), inp.get("c1")
    a2, b2, c2 = inp.get("a2"), inp.get("b2"), inp.get("c2")
    x, y = res["x"], res["y"]
    return (f"Check by putting x = {_fmt(x)} and y = {_fmt(y)} back: the first line gives "
            f"{_fmt(a1 * x + b1 * y)} which is {_fmt(c1)}, and the second gives "
            f"{_fmt(a2 * x + b2 * y)} which is {_fmt(c2)}.")

def alt_agrees(inp, res):
    a1, b1, c1 = inp.get("a1"), inp.get("b1"), inp.get("c1")
    a2, b2, c2 = inp.get("a2"), inp.get("b2"), inp.get("c2")
    x, y = res["x"], res["y"]
    return (abs(a1 * x + b1 * y - c1) <= 0.000000001 * max(1, abs(c1)) and
            abs(a2 * x + b2 * y - c2) <= 0.000000001 * max(1, abs(c2)))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if "x" in res:
        return [f"x = {_fmt(res['x'])}", f"y = {_fmt(res['y'])}"]
    if "roots" in res:
        return [f"roots {_fmt(res['roots'])}"]
    return [f"vertex ({_fmt(res['vertex_x'])}, {_fmt(res['vertex_y'])})"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        x = rng.randrange(1, 10)
        y = rng.randrange(1, 10)
        if x + y > 10:
            over += 1
    return (f"100 systems: {over} with x plus y over 10 and "
            f"{100 - over} at or under it.")

inputs = {'mode': 'system', 'a1': 1, 'b1': 1, 'c1': 5, 'a2': 1, 'b2': -1, 'c2': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

