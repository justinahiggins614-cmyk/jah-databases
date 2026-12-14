"""Demo program for the Pre-Algebra Calculator Database (pre-algebra-calculator-signature).
Run: python3 demo-pre-algebra-calculator-signature.py
The calculator computes from the numbers given.
"""
# pre-algebra-calculator-signature record 1: What A Pre-Algebra Calculator Is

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

PATTERNS = ["add-multiply", "brackets-first", "subtract-divide", "divide-add"]

def _eval_pattern(pattern, a, b, c):
    if pattern == "add-multiply":
        return a + b * c
    if pattern == "brackets-first":
        return (a + b) * c
    if pattern == "subtract-divide":
        if c == 0:
            return None
        return a - b / c
    if pattern == "divide-add":
        if b == 0:
            return None
        return a / b + c
    return None

def _pattern_text(pattern, a, b, c):
    if pattern == "add-multiply":
        return f"{_fmt(a)} + {_fmt(b)} x {_fmt(c)}"
    if pattern == "brackets-first":
        return f"({_fmt(a)} + {_fmt(b)}) x {_fmt(c)}"
    if pattern == "subtract-divide":
        return f"{_fmt(a)} - {_fmt(b)} / {_fmt(c)}"
    return f"{_fmt(a)} / {_fmt(b)} + {_fmt(c)}"

def calc_compute(inp):
    mode = inp.get("mode")
    if mode == "solve":
        a, b, c = inp.get("a"), inp.get("b"), inp.get("c")
        if not _is_num(a) or not _is_num(b) or not _is_num(c):
            return {"error": "The numbers in the equation must all be numbers."}
        if a == 0:
            return {"error": "The number in front of x must not be zero, or there is no x to solve for."}
        return {"x": _num((c - b) / a), "a": a, "b": b, "c": c}
    if mode == "evaluate":
        pattern = inp.get("pattern")
        a, b, c = inp.get("a"), inp.get("b"), inp.get("c")
        if pattern not in PATTERNS:
            return {"error": "Pattern must be add-multiply, brackets-first, subtract-divide, or divide-add."}
        if not _is_num(a) or not _is_num(b) or not _is_num(c):
            return {"error": "The numbers in the expression must all be numbers."}
        v = _eval_pattern(pattern, a, b, c)
        if v is None:
            return {"error": "Division by zero is not allowed."}
        return {"value": _num(v), "pattern": pattern, "a": a, "b": b, "c": c}
    return {"error": "Mode must be solve or evaluate."}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    if inp.get("mode") == "solve":
        a, b, c = inp.get("a"), inp.get("b"), inp.get("c")
        return (f"{_fmt(a)}x + {_fmt(b)} = {_fmt(c)} gives x = {_fmt(res['x'])}: "
                f"take {_fmt(b)} from {_fmt(c)} to get {_fmt(c - b)}, then divide by {_fmt(a)}.")
    return (f"{_pattern_text(inp.get('pattern'), inp.get('a'), inp.get('b'), inp.get('c'))} "
            f"gives {_fmt(res['value'])}.")

def record_equation(inp, res):
    if inp.get("mode") == "solve":
        return f"{_fmt(inp.get('a'))}x + {_fmt(inp.get('b'))} = {_fmt(inp.get('c'))}, so x = {_fmt(res['x'])}."
    return (f"{_pattern_text(inp.get('pattern'), inp.get('a'), inp.get('b'), inp.get('c'))} "
            f"= {_fmt(res['value'])}.")

def reject_line(inp, res):
    if inp.get("mode") == "solve":
        return (f"{_fmt(inp.get('a'))}x + {_fmt(inp.get('b'))} = {_fmt(inp.get('c'))} "
                f"is rejected: {res['error']}")
    return (f"{_pattern_text(inp.get('pattern'), inp.get('a'), inp.get('b'), inp.get('c'))} "
            f"is rejected: {res['error']}")

def step_lines(inp, res):
    a, b, c = inp.get("a"), inp.get("b"), inp.get("c")
    return [f"Start from {_fmt(a)}x + {_fmt(b)} = {_fmt(c)}.",
            f"Take {_fmt(b)} from both sides: {_fmt(a)}x = {_fmt(c - b)}.",
            f"Divide both sides by {_fmt(a)}: x = {_fmt(res['x'])}."]

def alt_line(inp, res):
    a, b, c = inp.get("a"), inp.get("b"), inp.get("c")
    return (f"Check by putting x = {_fmt(res['x'])} back: {_fmt(a)} times {_fmt(res['x'])} "
            f"plus {_fmt(b)} is {_fmt(a * res['x'] + b)}, which is {_fmt(c)}.")

def alt_agrees(inp, res):
    a, b, c = inp.get("a"), inp.get("b"), inp.get("c")
    return abs(a * res["x"] + b - c) <= 0.000000001 * max(1, abs(c))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if "x" in res:
        return [f"x = {_fmt(res['x'])}"]
    return [f"value {_fmt(res['value'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 10)
        x = rng.randrange(1, 10)
        b = rng.randrange(0, 10)
        if a * x + b > 50:
            over += 1
    return (f"100 one-step equations: {over} with an answer over 50 and "
            f"{100 - over} at or under it.")

inputs = {'mode': 'solve', 'a': 2, 'b': 3, 'c': 7}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

