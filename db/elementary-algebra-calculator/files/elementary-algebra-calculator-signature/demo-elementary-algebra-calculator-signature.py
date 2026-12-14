"""Demo program for the Elementary Algebra Calculator Database (elementary-algebra-calculator-signature).
Run: python3 demo-elementary-algebra-calculator-signature.py
The calculator computes from the numbers given.
"""
# elementary-algebra-calculator-signature record 1: What An Elementary Algebra Calculator Is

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
        x1 = (-b - r) / (2 * a)
        x2 = (-b + r) / (2 * a)
        roots = sorted([_num(x1), _num(x2)])
        return {"discriminant": _num(disc), "roots": roots, "a": a, "b": b, "c": c}
    if mode == "linear":
        a, b, c = inp.get("a"), inp.get("b"), inp.get("c")
        if not _is_num(a) or not _is_num(b) or not _is_num(c):
            return {"error": "The numbers in the equation must all be numbers."}
        if a == 0:
            return {"error": "The number in front of x must not be zero, or there is no x to solve for."}
        return {"x": _num((c - b) / a), "a": a, "b": b, "c": c}
    if mode == "evaluate":
        a, b, c, x = inp.get("a"), inp.get("b"), inp.get("c"), inp.get("x")
        if not _is_num(a) or not _is_num(b) or not _is_num(c) or not _is_num(x):
            return {"error": "The coefficients and the value of x must all be numbers."}
        return {"value": _num(a * x * x + b * x + c), "a": a, "b": b, "c": c, "x": x}
    return {"error": "Mode must be quadratic, linear, or evaluate."}

def _quad_text(a, b, c):
    s = f"{_fmt(a)}x squared"
    if b >= 0:
        s += f" + {_fmt(b)}x"
    else:
        s += f" - {_fmt(-b)}x"
    if c >= 0:
        s += f" + {_fmt(c)}"
    else:
        s += f" - {_fmt(-c)}"
    return s + " = 0"

def _poly_text(a, b, c):
    return _quad_text(a, b, c)[:-4]

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    if mode == "quadratic":
        return (f"{_quad_text(inp.get('a'), inp.get('b'), inp.get('c'))} has discriminant "
                f"{_fmt(res['discriminant'])} and roots {_fmt(res['roots'])}.")
    if mode == "linear":
        return (f"{_fmt(inp.get('a'))}x + {_fmt(inp.get('b'))} = {_fmt(inp.get('c'))} gives "
                f"x = {_fmt(res['x'])}.")
    return (f"{_poly_text(inp.get('a'), inp.get('b'), inp.get('c'))} "
            f"at x = {_fmt(inp.get('x'))} gives {_fmt(res['value'])}.")

def record_equation(inp, res):
    mode = inp.get("mode")
    if mode == "quadratic":
        return (f"{_quad_text(inp.get('a'), inp.get('b'), inp.get('c'))}: "
                f"roots {_fmt(res['roots'])}.")
    if mode == "linear":
        return (f"{_fmt(inp.get('a'))}x + {_fmt(inp.get('b'))} = {_fmt(inp.get('c'))}, "
                f"so x = {_fmt(res['x'])}.")
    return (f"{_poly_text(inp.get('a'), inp.get('b'), inp.get('c'))} "
            f"at x = {_fmt(inp.get('x'))} = {_fmt(res['value'])}.")

def reject_line(inp, res):
    if inp.get("mode") == "quadratic":
        return (f"{_quad_text(inp.get('a'), inp.get('b'), inp.get('c'))} is rejected: "
                f"{res['error']}")
    return (f"{_fmt(inp.get('a'))}x + {_fmt(inp.get('b'))} = {_fmt(inp.get('c'))} "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    a, b, c = inp.get("a"), inp.get("b"), inp.get("c")
    disc = res["discriminant"]
    return [f"The discriminant is {_fmt(b)} squared minus four times {_fmt(a)} times {_fmt(c)}, which is {_fmt(disc)}.",
            f"The square root of {_fmt(disc)} is {_fmt(math.sqrt(disc))}.",
            f"The roots are {_fmt(res['roots'])}."]

def alt_line(inp, res):
    a, b, c = inp.get("a"), inp.get("b"), inp.get("c")
    r1, r2 = res["roots"]
    return (f"Factor instead: (x - {_fmt(r1)})(x - {_fmt(r2)}) expands to "
            f"{_quad_text(1, -(r1 + r2), r1 * r2)}, the same equation.")

def alt_agrees(inp, res):
    r1, r2 = res["roots"]
    a, b, c = inp.get("a"), inp.get("b"), inp.get("c")
    return (abs(a * (r1 + r2) + b) <= 0.000000001 * max(1, abs(b)) and
            abs(a * r1 * r2 - c) <= 0.000000001 * max(1, abs(c)))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if "roots" in res:
        return [f"roots {_fmt(res['roots'])}", f"discriminant {_fmt(res['discriminant'])}"]
    if "x" in res and "value" not in res:
        return [f"x = {_fmt(res['x'])}"]
    return [f"value {_fmt(res['value'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r1 = rng.randrange(1, 10)
        r2 = rng.randrange(1, 10)
        if r1 + r2 > 10:
            over += 1
    return (f"100 quadratics: {over} with roots adding to over 10 and "
            f"{100 - over} at or under it.")

inputs = {'mode': 'quadratic', 'a': 1, 'b': -5, 'c': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

