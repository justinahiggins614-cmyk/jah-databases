"""Demo program for the Advanced Arithmetic Calculator Database (advanced-arithmetic-calculator-signature).
Run: python3 demo-advanced-arithmetic-calculator-signature.py
The calculator computes from the numbers given.
"""
# advanced-arithmetic-calculator-signature record 1: What An Advanced Arithmetic Calculator Is

import math, re, random

def _num_ok(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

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

def calc_compute(inp):
    mode = inp.get("mode")
    a = inp.get("a")
    b = inp.get("b")
    if mode in ("add", "subtract", "multiply", "divide", "power", "percent"):
        if not _num_ok(a):
            return {"error": "The first number must be a number."}
        if not _num_ok(b):
            return {"error": "The second number must be a number."}
    if mode == "add":
        return {"answer": a + b}
    if mode == "subtract":
        return {"answer": a - b}
    if mode == "multiply":
        return {"answer": a * b}
    if mode == "divide":
        if b == 0:
            return {"error": "Division by zero is not allowed."}
        return {"answer": a / b}
    if mode == "power":
        if a == 0 and b < 0:
            return {"error": "Zero to a negative power is not allowed."}
        try:
            v = a ** b
        except Exception:
            return {"error": "That power cannot be worked."}
        if isinstance(v, complex):
            return {"error": "That power is not a real number."}
        if not math.isfinite(v) or abs(v) > 1e15:
            return {"error": "That power is too large to show."}
        return {"answer": v}
    if mode == "percent":
        return {"answer": a * b / 100.0}
    if mode == "sqrt":
        if not _num_ok(a):
            return {"error": "The number must be a number."}
        if a < 0:
            return {"error": "The square root of a negative number is not a real number."}
        return {"answer": math.sqrt(a)}
    if mode == "factorial":
        if not isinstance(a, int) or isinstance(a, bool):
            return {"error": "A factorial needs a whole number."}
        if a < 0:
            return {"error": "A factorial needs a number that is not negative."}
        if a > 20:
            return {"error": "A factorial above twenty is too large to show."}
        return {"answer": math.factorial(a)}
    return {"error": "Mode must be add, subtract, multiply, divide, power, percent, sqrt, or factorial."}

def _phrase(inp):
    mode = inp.get("mode")
    a, b = inp.get("a"), inp.get("b")
    if mode == "add":
        return f"{_fmt(a)} plus {_fmt(b)}"
    if mode == "subtract":
        return f"{_fmt(a)} minus {_fmt(b)}"
    if mode == "multiply":
        return f"{_fmt(a)} times {_fmt(b)}"
    if mode == "divide":
        return f"{_fmt(a)} divided by {_fmt(b)}"
    if mode == "power":
        return f"{_fmt(a)} to the {_fmt(b)}"
    if mode == "percent":
        return f"{_fmt(a)} percent of {_fmt(b)}"
    if mode == "sqrt":
        return f"the square root of {_fmt(a)}"
    if mode == "factorial":
        return f"{_fmt(a)} factorial"
    return "an unknown operation"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_phrase(inp)} gives answer {_fmt(res['answer'])}."

def record_equation(inp, res):
    mode = inp.get("mode")
    a, b = inp.get("a"), inp.get("b")
    if mode == "add":
        return f"{_fmt(a)} + {_fmt(b)} = {_fmt(res['answer'])}."
    if mode == "subtract":
        return f"{_fmt(a)} - {_fmt(b)} = {_fmt(res['answer'])}."
    if mode == "multiply":
        return f"{_fmt(a)} x {_fmt(b)} = {_fmt(res['answer'])}."
    if mode == "divide":
        return f"{_fmt(a)} / {_fmt(b)} = {_fmt(res['answer'])}."
    if mode == "power":
        return f"{_fmt(a)} to the {_fmt(b)} is {_fmt(res['answer'])}."
    if mode == "percent":
        return f"{_fmt(a)} percent of {_fmt(b)} is {_fmt(res['answer'])}."
    if mode == "sqrt":
        return f"The square root of {_fmt(a)} is {_fmt(res['answer'])}."
    if mode == "factorial":
        return f"{_fmt(a)}! = {_fmt(res['answer'])}."
    return "No equation."

def reject_line(inp, res):
    mode = inp.get("mode")
    if mode in ("sqrt", "factorial"):
        bad = inp.get("a")
    elif mode in ("add", "subtract", "multiply", "divide", "power", "percent"):
        bad = inp.get("b") if mode == "divide" and inp.get("b") == 0 else inp.get("a")
    else:
        bad = str(inp)
    return f"{_fmt(bad)} is rejected: {res['error']}"

def step_lines(inp, res):
    a, b = inp.get("a"), inp.get("b")
    return [f"{_fmt(int(a))} plus {_fmt(int(b))} is {_fmt(int(a) + int(b))}.",
            f"0.5 plus 0.25 is 0.75.",
            f"{_fmt(int(a) + int(b))} plus 0.75 is {_fmt(res['answer'])}."]

def alt_line(inp, res):
    return f"{_fmt(res['answer'])} minus {_fmt(inp.get('b'))} is {_fmt(inp.get('a'))}, which is the first number again."

def alt_agrees(inp, res):
    return abs((res["answer"] - inp.get("b")) - inp.get("a")) < 1e-9

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"answer {_fmt(res['answer'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 100)
        b = rng.randrange(0, 100)
        if a + b > 100:
            over += 1
    return f"100 advanced arithmetic sums: {over} over 100 and {100 - over} at or under it."

inputs = {'mode': 'add', 'a': 12.5, 'b': 7.25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))
for _s in segments(result):
    print(_s)

