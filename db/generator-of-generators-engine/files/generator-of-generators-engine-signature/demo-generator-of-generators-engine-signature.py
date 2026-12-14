"""Demo program for the Generator-of-Generators Engine Database (generator-of-generators-engine-signature).
Run: python3 demo-generator-of-generators-engine-signature.py
The calculator computes from the numbers given.
"""
# generator-of-generators-engine-signature record 1: What A Generator-of-Generators Engine Is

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

def _tokenize(s):
    toks = []
    i = 0
    while i < len(s):
        c = s[i]
        if c.isspace():
            i += 1
        elif c.isdigit() or c == ".":
            j = i
            while j < len(s) and (s[j].isdigit() or s[j] == "."):
                j += 1
            toks.append(("num", float(s[i:j])))
            i = j
        elif c == "x":
            toks.append(("var", "x"))
            i += 1
        elif c in "+-*/^()":
            toks.append(("op", c))
            i += 1
        elif c.isalpha():
            j = i
            while j < len(s) and s[j].isalpha():
                j += 1
            toks.append(("name", s[i:j]))
            i = j
        else:
            raise ValueError("unknown character " + repr(c))
    return toks

class _Parser:
    def __init__(self, toks, x):
        self.toks = toks
        self.i = 0
        self.x = x

    def peek(self):
        if self.i < len(self.toks):
            return self.toks[self.i]
        return (None, None)

    def parse(self):
        v = self.expr()
        if self.i != len(self.toks):
            raise ValueError("extra symbols after the formula")
        return v

    def expr(self):
        v = self.term()
        while True:
            kind, val = self.peek()
            if kind == "op" and val in ("+", "-"):
                self.i += 1
                rhs = self.term()
                v = v + rhs if val == "+" else v - rhs
            else:
                return v

    def term(self):
        v = self.factor()
        while True:
            kind, val = self.peek()
            if kind == "op" and val == "*":
                self.i += 1
                v = v * self.factor()
            elif kind == "op" and val == "/":
                self.i += 1
                d = self.factor()
                if d == 0:
                    raise ZeroDivisionError("divide by zero")
                v = v / d
            elif kind in ("num", "var") or (kind == "op" and val == "("):
                v = v * self.factor()
            else:
                return v

    def factor(self):
        kind, val = self.peek()
        if kind == "op" and val == "-":
            self.i += 1
            return -self.factor()
        v = self.atom()
        kind, val = self.peek()
        if kind == "op" and val == "^":
            self.i += 1
            e = self.factor()
            return v ** e
        return v

    def atom(self):
        kind, val = self.peek()
        if kind == "num":
            self.i += 1
            return val
        if kind == "var":
            self.i += 1
            return self.x
        if kind == "op" and val == "(":
            self.i += 1
            v = self.expr()
            kind2, val2 = self.peek()
            if kind2 != "op" or val2 != ")":
                raise ValueError("a closing bracket is missing")
            self.i += 1
            return v
        raise ValueError("a number, x, or bracket was expected")

_CONVERSIONS = {
    "celsius to fahrenheit": ("Celsius to Fahrenheit Calculator", lambda c: c * 9 / 5 + 32, "F = C x 9/5 + 32"),
    "fahrenheit to celsius": ("Fahrenheit to Celsius Calculator", lambda f: (f - 32) * 5 / 9, "C = (F - 32) x 5/9"),
    "meters to feet": ("Meters to Feet Calculator", lambda m: m * 3.28084, "feet = meters x 3.28084"),
    "kilograms to pounds": ("Kilograms to Pounds Calculator", lambda k: k * 2.20462, "pounds = kilograms x 2.20462"),
}

def calc_compute(inp):
    formula = inp.get("formula")
    x = inp.get("x")
    if not isinstance(formula, str) or not formula.strip():
        return {"error": "A formula is needed before a calculator can be made."}
    if not _is_num(x):
        return {"error": "The test value x must be a number."}
    key = formula.strip().lower()
    if key in _CONVERSIONS:
        name, fn, rule = _CONVERSIONS[key]
        try:
            result = _norm(fn(x))
        except Exception:
            return {"error": "The conversion could not be worked."}
        return {"calculator_name": name, "inputs": ["x"], "formula": rule,
                "worked_example": f"{rule} with x = {_fmt(x)} gives {_fmt(result)}",
                "result": result}
    try:
        toks = _tokenize(formula)
    except ValueError as e:
        return {"error": f"The formula could not be read: {e}"}
    for kind, val in toks:
        if kind == "name" and val != "x":
            return {"error": f"The formula uses an unknown symbol: {val}."}
    try:
        result = _Parser(toks, x).parse()
    except ZeroDivisionError:
        return {"error": "Division by zero is not allowed."}
    except Exception:
        return {"error": "The formula could not be read."}
    if not _is_num(result):
        return {"error": "The formula could not be read."}
    result = _norm(result)
    name = f"Calculator from {formula}"
    return {"calculator_name": name, "inputs": ["x"], "formula": formula,
            "worked_example": f"{formula} with x = {_fmt(x)} gives {_fmt(result)}",
            "result": result}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return (f"the formula {inp.get('formula')} makes {res['calculator_name']}, "
            f"with x = {_fmt(inp.get('x'))}: the answer is {_fmt(res['result'])}.")

def record_equation(inp, res):
    return (f"calculator from {inp.get('formula')} at x = {_fmt(inp.get('x'))} "
            f"= {_fmt(res['result'])}.")

def reject_line(inp, res):
    return f"{inp.get('formula')} is rejected: {res['error']}"

def step_lines(inp, res):
    # Textbook case only: 2x + 3 at x = 5.
    m = re.fullmatch(r"(\d+(?:\.\d+)?)x\s*\+\s*(\d+(?:\.\d+)?)", inp.get("formula").replace(" ", ""))
    a = float(m.group(1))
    b = float(m.group(2))
    x = inp.get("x")
    return [f"{_fmt(a)} times {_fmt(x)} is {_fmt(a * x)}.",
            f"{_fmt(a * x)} plus {_fmt(b)} is {_fmt(res['result'])}."]

def alt_line(inp, res):
    # Textbook case only: 2x + 3 is x + (x + 3).
    x = inp.get("x")
    return f"x + 3 is {x + 3}, and {x + 3} plus x is {x + 3 + x}."

def alt_agrees(inp, res):
    x = inp.get("x")
    return x + 3 + x == res["result"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"calculator {res['calculator_name']}", f"result {_fmt(res['result'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 10)
        b = rng.randrange(0, 21)
        x = rng.randrange(1, 21)
        if a * x + b > 50:
            over += 1
    return (f"100 generated calculators: {over} give an answer over 50 "
            f"and {100 - over} give 50 or under.")

inputs = {'formula': '2x + 3', 'x': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

