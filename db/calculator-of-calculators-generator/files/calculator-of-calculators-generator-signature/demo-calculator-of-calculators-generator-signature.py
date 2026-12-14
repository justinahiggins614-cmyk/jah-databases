"""Demo program for the Calculator-of-Calculators Generator Database (calculator-of-calculators-generator-signature).
Run: python3 demo-calculator-of-calculators-generator-signature.py
The calculator computes from the numbers given.
"""
# calculator-of-calculators-generator-signature record 1: What A Calculator-of-Calculators Generator Is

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

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _norm(v):
    if isinstance(v, float) and math.isfinite(v) and v == int(v):
        return int(v)
    return v

def _add(x, y):
    return x + y

def _sub(x, y):
    return x - y

def _mul(x, y):
    return x * y

def _div(x, y):
    if y == 0:
        raise ZeroDivisionError("divide by zero")
    return x / y

def _square(x, y=None):
    return x * x

def _cube(x, y=None):
    return x ** 3

def _sqrt(x, y=None):
    if x < 0:
        raise ValueError("negative root")
    return math.sqrt(x)

def _percent(x, y):
    return x * y / 100

def _circle_area(x, y=None):
    return math.pi * x * x

def _binary(x, y=None):
    if not _is_num(x) or x < 0 or x != int(x):
        raise ValueError("binary needs a whole number")
    return bin(int(x))[2:]

def _hypot(x, y):
    return math.hypot(x, y)

_CALCS = {
    "add": ("arithmetic", 2, _add),
    "subtract": ("arithmetic", 2, _sub),
    "multiply": ("arithmetic", 2, _mul),
    "divide": ("arithmetic", 2, _div),
    "square": ("algebra", 1, _square),
    "cube": ("algebra", 1, _cube),
    "square-root": ("algebra", 1, _sqrt),
    "percent": ("arithmetic", 2, _percent),
    "circle-area": ("geometry", 1, _circle_area),
    "binary": ("number systems", 1, _binary),
    "hypotenuse": ("geometry", 2, _hypot),
}
_DIRECTORY = ["add", "subtract", "multiply", "divide", "square", "cube",
              "square-root", "percent", "circle-area", "binary", "hypotenuse"]

def _call(name, a, b):
    disc, arity, fn = _CALCS[name]
    if arity == 1:
        return fn(a)
    return fn(a, b)

def _route(problem):
    p = problem.lower()
    m = re.search(r"area of a circle(?: with)? radius (\d+(?:\.\d+)?)", p)
    if m:
        r = float(m.group(1))
        return ("circle-area", "geometry", _circle_area(r))
    m = re.search(r"hypotenuse(?: of legs?)? (\d+(?:\.\d+)?) (?:and|,) (\d+(?:\.\d+)?)", p)
    if m:
        return ("hypotenuse", "geometry", _hypot(float(m.group(1)), float(m.group(2))))
    m = re.search(r"binary of (\d+)", p)
    if m:
        return ("binary", "number systems", _binary(int(m.group(1))))
    m = re.search(r"square root of (\d+(?:\.\d+)?)", p)
    if m:
        return ("square-root", "algebra", _sqrt(float(m.group(1))))
    m = re.search(r"square of (\d+(?:\.\d+)?)", p)
    if m:
        return ("square", "algebra", _square(float(m.group(1))))
    m = re.search(r"(\d+(?:\.\d+)?)\s*percent of (\d+(?:\.\d+)?)", p)
    if m:
        return ("percent", "arithmetic", _percent(float(m.group(2)), float(m.group(1))))
    m = re.search(r"(\d+(?:\.\d+)?)\s*plus\s*(\d+(?:\.\d+)?)", p)
    if m:
        return ("add", "arithmetic", _add(float(m.group(1)), float(m.group(2))))
    m = re.search(r"(\d+(?:\.\d+)?)\s*times\s*(\d+(?:\.\d+)?)", p)
    if m:
        return ("multiply", "arithmetic", _mul(float(m.group(1)), float(m.group(2))))
    m = re.search(r"(\d+(?:\.\d+)?)\s*minus\s*(\d+(?:\.\d+)?)", p)
    if m:
        return ("subtract", "arithmetic", _sub(float(m.group(1)), float(m.group(2))))
    m = re.search(r"(\d+(?:\.\d+)?)\s*divided by\s*(\d+(?:\.\d+)?)", p)
    if m:
        if float(m.group(2)) == 0:
            raise ZeroDivisionError("divide by zero")
        return ("divide", "arithmetic", _div(float(m.group(1)), float(m.group(2))))
    return None

def calc_compute(inp):
    mode = inp.get("mode")
    if mode == "compose":
        a = inp.get("a")
        b = inp.get("b")
        x = inp.get("x")
        y = inp.get("y")
        z = inp.get("z")
        if a not in _CALCS:
            return {"error": f"Calculator {a} is not in the directory."}
        if b not in _CALCS:
            return {"error": f"Calculator {b} is not in the directory."}
        if not _is_num(x) or not _is_num(y) or not _is_num(z):
            return {"error": "Inputs must be numbers."}
        try:
            a_res = _norm(_call(a, x, y))
        except ZeroDivisionError:
            return {"error": "Division by zero is not allowed."}
        except ValueError as e:
            return {"error": f"The first calculator could not run: {e}."}
        if not _is_num(a_res):
            return {"error": "The first calculator gave text, not a number, so the second calculator cannot use it."}
        try:
            b_res = _norm(_call(b, a_res, z))
        except ZeroDivisionError:
            return {"error": "Division by zero is not allowed."}
        except ValueError as e:
            return {"error": f"The second calculator could not run: {e}."}
        return {"calculator_a": a, "calculator_b": b, "a_result": a_res,
                "b_result": b_res, "composed": b_res,
                "steps": f"{a} gives {_fmt(a_res)}; {b} gives {_fmt(b_res)}"}
    if mode == "route":
        problem = inp.get("problem")
        if not isinstance(problem, str) or not problem.strip():
            return {"error": "A problem is needed before routing can begin."}
        try:
            found = _route(problem)
        except ZeroDivisionError:
            return {"error": "Division by zero is not allowed."}
        except ValueError as e:
            return {"error": f"The routed calculator could not run: {e}."}
        if found is None:
            return {"error": "No calculator in the directory matches that problem."}
        calc, disc, ans = found
        return {"calculator": calc, "discipline": disc, "answer": _norm(ans), "problem": problem}
    if mode == "register":
        name = inp.get("name")
        disc = inp.get("discipline")
        if not isinstance(name, str) or not name.strip():
            return {"error": "A name is needed to register a calculator."}
        if name in _CALCS:
            return {"error": f"Calculator {name} is already in the directory."}
        if not isinstance(disc, str) or not disc.strip():
            return {"error": "A discipline is needed to register a calculator."}
        return {"registered": name, "discipline": disc,
                "directory_count": len(_DIRECTORY) + 1,
                "directory": _DIRECTORY + [name]}
    return {"error": "Mode must be compose, route, or register."}

def _arity(name):
    return _CALCS[name][1]

def _call_str(name, a, b):
    if _arity(name) == 1:
        return f"{name}({_fmt(a)})"
    return f"{name}({_fmt(a)}, {_fmt(b)})"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    if mode == "compose":
        a, b = inp.get("a"), inp.get("b")
        x, y, z = inp.get("x"), inp.get("y"), inp.get("z")
        first = _call_str(a, x, y)
        second = _call_str(b, res["a_result"], z)
        return (f"{first} is {_fmt(res['a_result'])}, then {second} is {_fmt(res['b_result'])}: "
                f"the composed answer is {_fmt(res['composed'])}.")
    if mode == "route":
        return (f"the problem '{inp.get('problem')}' goes to the {res['calculator']} calculator "
                f"({res['discipline']}): the answer is {_fmt(res['answer'])}.")
    return (f"the calculator {res['registered']} is registered under {res['discipline']}: "
            f"the directory now holds {res['directory_count']} calculators.")

def record_equation(inp, res):
    mode = inp.get("mode")
    if mode == "compose":
        a, b = inp.get("a"), inp.get("b")
        x, y, z = inp.get("x"), inp.get("y"), inp.get("z")
        first = _call_str(a, x, y)
        if _arity(b) == 1:
            return f"{first} then {b} = {_fmt(res['composed'])}."
        return f"{first} then {b} by {_fmt(z)} = {_fmt(res['composed'])}."
    if mode == "route":
        return f"{inp.get('problem')}: {res['calculator']} gives {_fmt(res['answer'])}."
    return (f"register {res['registered']} under {res['discipline']}: "
            f"directory count {res['directory_count']}.")

def reject_line(inp, res):
    mode = inp.get("mode")
    if mode == "compose":
        bad = _call_str(inp.get("a"), inp.get("x"), inp.get("y"))
    elif mode == "route":
        bad = f"'{inp.get('problem')}'"
    elif mode == "register":
        bad = str(inp.get("name"))
    else:
        bad = str(inp)
    return f"{bad} is rejected: {res['error']}"

def step_lines(inp, res):
    a, b = inp.get("a"), inp.get("b")
    x, y, z = inp.get("x"), inp.get("y"), inp.get("z")
    return [f"{_call_str(a, x, y)} is {_fmt(res['a_result'])}.",
            f"{_call_str(b, res['a_result'], z)} is {_fmt(res['b_result'])}.",
            f"The composed answer is {_fmt(res['composed'])}."]

def alt_line(inp, res):
    # Textbook case only: add then multiply, checked a second way by sharing.
    x, y, z = inp.get("x"), inp.get("y"), inp.get("z")
    return (f"By the second way, {x} times {z} is {x * z} and {y} times {z} is {y * z}, "
            f"and {x * z} plus {y * z} is {x * z + y * z}.")

def alt_agrees(inp, res):
    x, y, z = inp.get("x"), inp.get("y"), inp.get("z")
    return x * z + y * z == res["composed"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    if "composed" in res:
        return [f"first {_fmt(res['a_result'])}", f"composed {_fmt(res['composed'])}"]
    if "answer" in res:
        return [f"calculator {res['calculator']}", f"answer {_fmt(res['answer'])}"]
    return [f"registered {res['registered']}", f"directory count {res['directory_count']}"]

def seeded_hundred():
    rng = random.Random(7)
    two = ["add", "subtract", "multiply", "divide", "percent", "hypotenuse"]
    one = ["square", "circle-area"]
    over = 0
    for _ in range(100):
        a = rng.choice(two)
        b = rng.choice(two + one)
        x = rng.randrange(1, 21)
        y = rng.randrange(1, 21)
        z = rng.randrange(1, 21)
        try:
            a_res = _call(a, x, y)
            b_res = _call(b, a_res, z)
        except (ZeroDivisionError, ValueError):
            continue
        if _is_num(b_res) and b_res > 100:
            over += 1
    return (f"100 composed calculators: {over} give an answer over 100 "
            f"and {100 - over} give 100 or under.")

inputs = {'mode': 'compose', 'a': 'add', 'b': 'multiply', 'x': 3, 'y': 4, 'z': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

